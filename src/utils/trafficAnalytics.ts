import {
  doc,
  getDoc,
  increment,
  serverTimestamp,
  setDoc,
  updateDoc,
  type DocumentReference
} from 'firebase/firestore';
import {
  OperationType,
  buildFirestoreErrorInfo,
  db,
  testConnection
} from '../firebase';

const VISITOR_STORAGE_KEYS = {
  day: 'tqn_vis_day_v1',
  week: 'tqn_vis_week_v1',
  month: 'tqn_vis_month_v1',
  global: 'tqn_vis_global_v1'
} as const;

const GA4_ID_PATTERN = /^G-[A-Z0-9]{4,16}$/;

let pageLoadTracked = false;
let ga4InitializedId: string | null = null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export interface VietnamPeriodKeys {
  dateKey: string;
  weekKey: string;
  weekStartDate: string;
  monthKey: string;
}

export function getVietnamPeriodKeys(now: Date = new Date()): VietnamPeriodKeys {
  const dateKey = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(now);

  const [yearNum, monthNum, dayNum] = dateKey.split('-').map(Number);
  const utcDate = new Date(Date.UTC(yearNum, monthNum - 1, dayNum));

  // ISO 8601 week calculation based on Vietnam calendar date
  const isoDay = utcDate.getUTCDay() === 0 ? 7 : utcDate.getUTCDay();
  const thursday = new Date(utcDate);
  thursday.setUTCDate(utcDate.getUTCDate() + 4 - isoDay);
  const isoYear = thursday.getUTCFullYear();
  const yearStart = new Date(Date.UTC(isoYear, 0, 1));
  const weekNumber = Math.ceil(((thursday.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);

  const monday = new Date(utcDate);
  monday.setUTCDate(utcDate.getUTCDate() - (isoDay - 1));
  const weekStartDate = monday.toISOString().slice(0, 10);

  return {
    dateKey,
    weekKey: `${isoYear}-W${String(weekNumber).padStart(2, '0')}`,
    weekStartDate,
    monthKey: dateKey.slice(0, 7)
  };
}

function isLikelyAutomatedTraffic(): boolean {
  if (typeof navigator === 'undefined') return true;
  if (navigator.webdriver) return true;
  const ua = navigator.userAgent || '';
  return /bot|crawler|spider|headless|lighthouse|pingdom/i.test(ua);
}

function safeReadStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeWriteStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

function getErrorCode(error: unknown): string {
  if (error && typeof error === 'object' && 'code' in error && typeof error.code === 'string') {
    return error.code;
  }
  return '';
}

async function incrementBucket(
  docRef: DocumentReference,
  createPayload: Record<string, unknown>,
  isNewEstimatedUser: boolean,
  path: string
): Promise<boolean> {
  const updatePayload: Record<string, unknown> = {
    pageViews: increment(1),
    updatedAt: serverTimestamp()
  };
  if (isNewEstimatedUser) {
    updatePayload.estimatedUsers = increment(1);
  }

  const createOrRetryUpdate = async (): Promise<boolean> => {
    try {
      await setDoc(docRef, createPayload);
      return true;
    } catch (createErr) {
      const createCode = getErrorCode(createErr);
      // Handle concurrent creation race at start of new day/week/month
      if (createCode === 'permission-denied' || createCode === 'already-exists') {
        try {
          await updateDoc(docRef, updatePayload);
          return true;
        } catch (retryErr) {
          console.warn(
            'Analytics bucket retry skipped:',
            JSON.stringify(buildFirestoreErrorInfo(retryErr, OperationType.UPDATE, path))
          );
          return false;
        }
      }
      console.warn(
        'Analytics bucket create skipped:',
        JSON.stringify(buildFirestoreErrorInfo(createErr, OperationType.CREATE, path))
      );
      return false;
    }
  };

  try {
    const snap = await getDoc(docRef);
    if (!snap.exists()) {
      return await createOrRetryUpdate();
    }
    await updateDoc(docRef, updatePayload);
    return true;
  } catch (err) {
    const code = getErrorCode(err);
    if (code === 'not-found') {
      return await createOrRetryUpdate();
    }
    if (code === 'permission-denied') {
      try {
        await updateDoc(docRef, updatePayload);
        return true;
      } catch (fallbackErr) {
        const fallbackCode = getErrorCode(fallbackErr);
        if (fallbackCode === 'not-found' || fallbackCode === 'permission-denied') {
          return await createOrRetryUpdate();
        }
      }
    }
    console.warn(
      'Analytics bucket update skipped:',
      JSON.stringify(buildFirestoreErrorInfo(err, OperationType.UPDATE, path))
    );
    return false;
  }
}

export function injectGa4Script(measurementId: string): void {
  const cleanId = measurementId.trim().toUpperCase();
  if (!GA4_ID_PATTERN.test(cleanId)) return;
  if (ga4InitializedId === cleanId || typeof document === 'undefined') return;

  ga4InitializedId = cleanId;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', cleanId, {
    anonymize_ip: true,
    page_path: window.location.pathname
  });

  const scriptId = 'tqn-ga4-gtag';
  if (!document.getElementById(scriptId)) {
    const script = document.createElement('script');
    script.id = scriptId;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cleanId)}`;
    document.head.appendChild(script);
  }
}

async function resolveAndInitGa4(): Promise<void> {
  const envMeasurementId = (import.meta.env?.VITE_GA_MEASUREMENT_ID || '').trim().toUpperCase();
  if (GA4_ID_PATTERN.test(envMeasurementId)) {
    injectGa4Script(envMeasurementId);
    return;
  }

  try {
    const snap = await getDoc(doc(db, 'analytics_settings', 'ga4'));
    if (snap.exists()) {
      const data = snap.data() as { ga4MeasurementId?: unknown };
      if (typeof data.ga4MeasurementId === 'string' && GA4_ID_PATTERN.test(data.ga4MeasurementId)) {
        injectGa4Script(data.ga4MeasurementId);
      }
    }
  } catch {
    // Non-blocking: optional GA4 settings lookup failed or not configured
  }
}

export async function trackWebsiteVisit(): Promise<void> {
  if (pageLoadTracked || isLikelyAutomatedTraffic()) return;
  pageLoadTracked = true;

  void testConnection();
  void resolveAndInitGa4();

  const { dateKey, weekKey, weekStartDate, monthKey } = getVietnamPeriodKeys();

  const isNewDailyUser = safeReadStorage(VISITOR_STORAGE_KEYS.day) !== dateKey;
  const isNewWeeklyUser = safeReadStorage(VISITOR_STORAGE_KEYS.week) !== weekKey;
  const isNewMonthlyUser = safeReadStorage(VISITOR_STORAGE_KEYS.month) !== monthKey;
  const isNewGlobalUser = safeReadStorage(VISITOR_STORAGE_KEYS.global) !== '1';

  const dailyPath = `analytics_daily/${dateKey}`;
  const weeklyPath = `analytics_weekly/${weekKey}`;
  const monthlyPath = `analytics_monthly/${monthKey}`;
  const globalPath = 'analytics_totals/global';

  const [dailyOk, weeklyOk, monthlyOk, globalOk] = await Promise.all([
    incrementBucket(
      doc(db, 'analytics_daily', dateKey),
      {
        dateKey,
        weekKey,
        monthKey,
        pageViews: 1,
        estimatedUsers: isNewDailyUser ? 1 : 0,
        updatedAt: serverTimestamp()
      },
      isNewDailyUser,
      dailyPath
    ),
    incrementBucket(
      doc(db, 'analytics_weekly', weekKey),
      {
        weekKey,
        startDate: weekStartDate,
        monthKey,
        pageViews: 1,
        estimatedUsers: isNewWeeklyUser ? 1 : 0,
        updatedAt: serverTimestamp()
      },
      isNewWeeklyUser,
      weeklyPath
    ),
    incrementBucket(
      doc(db, 'analytics_monthly', monthKey),
      {
        monthKey,
        pageViews: 1,
        estimatedUsers: isNewMonthlyUser ? 1 : 0,
        updatedAt: serverTimestamp()
      },
      isNewMonthlyUser,
      monthlyPath
    ),
    incrementBucket(
      doc(db, 'analytics_totals', 'global'),
      {
        scope: 'global',
        pageViews: 1,
        estimatedUsers: isNewGlobalUser ? 1 : 0,
        updatedAt: serverTimestamp()
      },
      isNewGlobalUser,
      globalPath
    )
  ]);

  if (dailyOk && isNewDailyUser) safeWriteStorage(VISITOR_STORAGE_KEYS.day, dateKey);
  if (weeklyOk && isNewWeeklyUser) safeWriteStorage(VISITOR_STORAGE_KEYS.week, weekKey);
  if (monthlyOk && isNewMonthlyUser) safeWriteStorage(VISITOR_STORAGE_KEYS.month, monthKey);
  if (globalOk && isNewGlobalUser) safeWriteStorage(VISITOR_STORAGE_KEYS.global, '1');
}
