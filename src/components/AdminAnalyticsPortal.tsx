import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Calendar,
  Eye,
  Info,
  Lock,
  LogOut,
  RefreshCw,
  Save,
  ShieldAlert,
  TrendingUp,
  Users
} from 'lucide-react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User
} from 'firebase/auth';
import {
  collection,
  doc,
  documentId,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc
} from 'firebase/firestore';
import {
  OperationType,
  auth,
  buildFirestoreErrorInfo,
  db,
  googleProvider,
  testConnection
} from '../firebase';
import { getVietnamPeriodKeys } from '../utils/trafficAnalytics';

interface DailyStatItem {
  dateKey: string;
  weekKey: string;
  monthKey: string;
  pageViews: number;
  estimatedUsers: number;
}

interface WeeklyStatItem {
  weekKey: string;
  startDate: string;
  monthKey: string;
  pageViews: number;
  estimatedUsers: number;
}

interface MonthlyStatItem {
  monthKey: string;
  pageViews: number;
  estimatedUsers: number;
}

interface ChartPoint {
  key: string;
  shortLabel: string;
  fullLabel: string;
  pageViews: number;
  estimatedUsers: number;
}

type PeriodTab = 'day' | 'week' | 'month';

const GA4_ID_PATTERN = /^$|^G-[A-Z0-9]{4,16}$/;

function isPermissionDeniedError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const code = 'code' in err && typeof err.code === 'string' ? err.code : '';
  const msg = 'message' in err && typeof err.message === 'string' ? err.message : '';
  return code === 'permission-denied' || msg.includes('Missing or insufficient permissions');
}

function formatDayShort(dateKey: string): string {
  const parts = dateKey.split('-');
  return parts.length === 3 ? `${parts[2]}/${parts[1]}` : dateKey;
}

function formatDayFull(dateKey: string): string {
  const parts = dateKey.split('-');
  return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : dateKey;
}

function formatWeekShort(weekKey: string): string {
  const parts = weekKey.split('-');
  return parts.length === 2 ? parts[1] : weekKey;
}

function formatMonthShort(monthKey: string): string {
  const parts = monthKey.split('-');
  return parts.length === 2 ? `T${parts[1]}/${parts[0].slice(2)}` : monthKey;
}

export function AdminAnalyticsPortal({ onExitAdmin }: { onExitAdmin: () => void }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [loadingStats, setLoadingStats] = useState(false);
  const [accessDenied, setAccessDenied] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [globalTotals, setGlobalTotals] = useState<{
    pageViews: number;
    estimatedUsers: number;
  }>({ pageViews: 0, estimatedUsers: 0 });
  const [dailyStats, setDailyStats] = useState<DailyStatItem[]>([]);
  const [weeklyStats, setWeeklyStats] = useState<WeeklyStatItem[]>([]);
  const [monthlyStats, setMonthlyStats] = useState<MonthlyStatItem[]>([]);

  const [activeTab, setActiveTab] = useState<PeriodTab>('day');
  const [dayWindow, setDayWindow] = useState<14 | 30>(14);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const envGa4Id = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim().toUpperCase();
  const [ga4Input, setGa4Input] = useState('');
  const [savedGa4Id, setSavedGa4Id] = useState('');
  const [ga4Saving, setGa4Saving] = useState(false);
  const [ga4StatusMsg, setGa4StatusMsg] = useState<string | null>(null);

  const currentKeys = useMemo(() => getVietnamPeriodKeys(), []);

  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      setAuthError(null);
      if (!nextUser) {
        setAccessDenied(false);
        setLoadError(null);
      }
    });
    return unsub;
  }, []);

  const fetchAnalyticsData = useCallback(async () => {
    if (!auth.currentUser) return;
    setLoadingStats(true);
    setAccessDenied(false);
    setLoadError(null);

    try {
      const [globalSnap, dailySnap, weeklySnap, monthlySnap, ga4Snap] = await Promise.all([
        getDoc(doc(db, 'analytics_totals', 'global')),
        getDocs(query(collection(db, 'analytics_daily'), orderBy(documentId(), 'desc'), limit(30))),
        getDocs(query(collection(db, 'analytics_weekly'), orderBy(documentId(), 'desc'), limit(12))),
        getDocs(query(collection(db, 'analytics_monthly'), orderBy(documentId(), 'desc'), limit(12))),
        getDoc(doc(db, 'analytics_settings', 'ga4'))
      ]);

      if (globalSnap.exists()) {
        const d = globalSnap.data();
        setGlobalTotals({
          pageViews: typeof d.pageViews === 'number' ? d.pageViews : 0,
          estimatedUsers: typeof d.estimatedUsers === 'number' ? d.estimatedUsers : 0
        });
      } else {
        setGlobalTotals({ pageViews: 0, estimatedUsers: 0 });
      }

      const dailyList: DailyStatItem[] = dailySnap.docs
        .map((docItem) => {
          const d = docItem.data();
          return {
            dateKey: String(d.dateKey || docItem.id),
            weekKey: String(d.weekKey || ''),
            monthKey: String(d.monthKey || ''),
            pageViews: typeof d.pageViews === 'number' ? d.pageViews : 0,
            estimatedUsers: typeof d.estimatedUsers === 'number' ? d.estimatedUsers : 0
          };
        })
        .sort((a, b) => a.dateKey.localeCompare(b.dateKey));
      setDailyStats(dailyList);

      const weeklyList: WeeklyStatItem[] = weeklySnap.docs
        .map((docItem) => {
          const d = docItem.data();
          return {
            weekKey: String(d.weekKey || docItem.id),
            startDate: String(d.startDate || ''),
            monthKey: String(d.monthKey || ''),
            pageViews: typeof d.pageViews === 'number' ? d.pageViews : 0,
            estimatedUsers: typeof d.estimatedUsers === 'number' ? d.estimatedUsers : 0
          };
        })
        .sort((a, b) => a.weekKey.localeCompare(b.weekKey));
      setWeeklyStats(weeklyList);

      const monthlyList: MonthlyStatItem[] = monthlySnap.docs
        .map((docItem) => {
          const d = docItem.data();
          return {
            monthKey: String(d.monthKey || docItem.id),
            pageViews: typeof d.pageViews === 'number' ? d.pageViews : 0,
            estimatedUsers: typeof d.estimatedUsers === 'number' ? d.estimatedUsers : 0
          };
        })
        .sort((a, b) => a.monthKey.localeCompare(b.monthKey));
      setMonthlyStats(monthlyList);

      if (ga4Snap.exists()) {
        const val = String(ga4Snap.data().ga4MeasurementId || '');
        setSavedGa4Id(val);
        setGa4Input(val);
      } else {
        setSavedGa4Id('');
        setGa4Input('');
      }
    } catch (err) {
      if (isPermissionDeniedError(err)) {
        const errInfo = buildFirestoreErrorInfo(err, OperationType.LIST, 'analytics_totals');
        console.error('Firestore Error: ', JSON.stringify(errInfo));
        setAccessDenied(true);
      } else {
        const errInfo = buildFirestoreErrorInfo(err, OperationType.GET, 'analytics_totals');
        console.error('Firestore Error: ', JSON.stringify(errInfo));
        setLoadError('Không thể tải dữ liệu thống kê lúc này. Vui lòng thử lại.');
      }
    } finally {
      setLoadingStats(false);
    }
  }, []);

  useEffect(() => {
    if (authReady && user) {
      void fetchAnalyticsData();
    }
  }, [authReady, user, fetchAnalyticsData]);

  const handleGoogleSignIn = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code =
        err && typeof err === 'object' && 'code' in err && typeof err.code === 'string'
          ? err.code
          : '';
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Bạn đã đóng cửa sổ đăng nhập Google.');
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          `Tên miền hiện tại (${window.location.hostname}) chưa được thêm vào Authorized Domains trong Firebase Authentication Console.`
        );
      } else {
        setAuthError('Không thể đăng nhập Google lúc này. Vui lòng thử lại.');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    setAuthBusy(true);
    try {
      await signOut(auth);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSaveGa4 = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = ga4Input.trim().toUpperCase();
    if (!GA4_ID_PATTERN.test(normalized)) {
      setGa4StatusMsg('Mã GA4 không hợp lệ. Vui lòng nhập dạng G-XXXXXXXXXX hoặc để trống.');
      return;
    }

    setGa4Saving(true);
    setGa4StatusMsg(null);
    try {
      await setDoc(doc(db, 'analytics_settings', 'ga4'), {
        ga4MeasurementId: normalized,
        updatedAt: serverTimestamp()
      });
      setSavedGa4Id(normalized);
      setGa4Input(normalized);
      setGa4StatusMsg(
        normalized
          ? `Đã lưu mã Google Analytics 4 (${normalized}).`
          : 'Đã xóa mã Google Analytics 4 tùy chỉnh.'
      );
    } catch (err) {
      const errInfo = buildFirestoreErrorInfo(err, OperationType.WRITE, 'analytics_settings/ga4');
      console.error('Firestore Error: ', JSON.stringify(errInfo));
      setGa4StatusMsg('Không thể lưu cấu hình GA4. Kiểm tra lại quyền quản trị.');
    } finally {
      setGa4Saving(false);
    }
  };

  const todayStat = useMemo(
    () =>
      dailyStats.find((d) => d.dateKey === currentKeys.dateKey) || {
        dateKey: currentKeys.dateKey,
        weekKey: currentKeys.weekKey,
        monthKey: currentKeys.monthKey,
        pageViews: 0,
        estimatedUsers: 0
      },
    [dailyStats, currentKeys]
  );

  const thisWeekStat = useMemo(
    () =>
      weeklyStats.find((w) => w.weekKey === currentKeys.weekKey) || {
        weekKey: currentKeys.weekKey,
        startDate: currentKeys.weekStartDate,
        monthKey: currentKeys.monthKey,
        pageViews: 0,
        estimatedUsers: 0
      },
    [weeklyStats, currentKeys]
  );

  const thisMonthStat = useMemo(
    () =>
      monthlyStats.find((m) => m.monthKey === currentKeys.monthKey) || {
        monthKey: currentKeys.monthKey,
        pageViews: 0,
        estimatedUsers: 0
      },
    [monthlyStats, currentKeys]
  );

  const chartPoints = useMemo<ChartPoint[]>(() => {
    if (activeTab === 'day') {
      return dailyStats.slice(-dayWindow).map((d) => ({
        key: d.dateKey,
        shortLabel: formatDayShort(d.dateKey),
        fullLabel: `Ngày ${formatDayFull(d.dateKey)}`,
        pageViews: d.pageViews,
        estimatedUsers: d.estimatedUsers
      }));
    }
    if (activeTab === 'week') {
      return weeklyStats.map((w) => ({
        key: w.weekKey,
        shortLabel: formatWeekShort(w.weekKey),
        fullLabel: `Tuần ${w.weekKey} (từ ${formatDayFull(w.startDate)})`,
        pageViews: w.pageViews,
        estimatedUsers: w.estimatedUsers
      }));
    }
    return monthlyStats.map((m) => ({
      key: m.monthKey,
      shortLabel: formatMonthShort(m.monthKey),
      fullLabel: `Tháng ${m.monthKey.split('-').reverse().join('/')}`,
      pageViews: m.pageViews,
      estimatedUsers: m.estimatedUsers
    }));
  }, [activeTab, dailyStats, dayWindow, weeklyStats, monthlyStats]);

  useEffect(() => {
    setHoveredIdx(null);
  }, [activeTab, dayWindow]);

  const maxChartVal = useMemo(() => {
    const peak = chartPoints.reduce(
      (acc, p) => Math.max(acc, p.pageViews, p.estimatedUsers),
      0
    );
    if (peak <= 5) return 5;
    if (peak <= 20) return Math.ceil(peak / 5) * 5;
    const step = Math.pow(10, Math.floor(Math.log10(peak)));
    return Math.ceil(peak / step) * step;
  }, [chartPoints]);

  const activePoint =
    hoveredIdx !== null && chartPoints[hoveredIdx]
      ? chartPoints[hoveredIdx]
      : chartPoints[chartPoints.length - 1] || null;

  const avgViewsPerUser =
    globalTotals.estimatedUsers > 0
      ? (globalTotals.pageViews / globalTotals.estimatedUsers).toFixed(2)
      : '0.00';

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#141210] text-[#FBF9F5] flex items-center justify-center p-6">
        <p className="text-sm text-[#D6CEBE]">Đang kiểm tra trạng thái xác thực quản trị...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#141210] text-[#FBF9F5] flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl border border-[#D97706]/35 bg-[#1C1917] p-7 shadow-2xl space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#9A2E20]/25 border border-[#D97706]/40 flex items-center justify-center text-[#FDE68A]">
              <Lock className="w-5 h-5" />
            </div>
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#44403C] hover:bg-[#292524] text-xs text-[#D6CEBE] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Về trò chơi
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-[#F59E0B]">
              Khu vực quản trị riêng
            </p>
            <h1 className="font-serif text-2xl font-semibold text-[#FBF9F5]">
              Thống kê Lượt truy cập
            </h1>
            <p className="text-sm text-[#D6CEBE] leading-relaxed">
              Khu vực này tách biệt hoàn toàn với giao diện trò chơi công khai. Vui lòng đăng nhập
              bằng tài khoản Google quản trị để xem dữ liệu thống kê.
            </p>
          </div>

          {authError && (
            <div className="rounded-lg border border-[#DC2626]/50 bg-[#7F1D1D]/25 p-3 text-xs text-[#FCA5A5] leading-relaxed">
              {authError}
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={authBusy}
            className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-[#9A2E20] hover:bg-[#B23525] disabled:opacity-60 text-sm font-semibold text-[#FBF9F5] cursor-pointer transition-colors"
          >
            <ShieldAlert className="w-4 h-4" />
            {authBusy ? 'Đang xác thực...' : 'Đăng nhập bằng Google quản trị'}
          </button>

          <p className="text-[11px] text-[#A8A29E] leading-relaxed">
            Xác thực được thực thi qua Firebase Authentication và Firestore Security Rules — không
            lưu mật khẩu quản trị trong mã nguồn công khai.
          </p>
        </div>
      </div>
    );
  }

  if (accessDenied) {
    return (
      <div className="min-h-screen bg-[#141210] text-[#FBF9F5] flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl border border-[#DC2626]/45 bg-[#1C1917] p-7 shadow-2xl space-y-5">
          <div className="w-11 h-11 rounded-xl bg-[#7F1D1D]/35 border border-[#DC2626]/50 flex items-center justify-center text-[#FCA5A5]">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div className="space-y-2">
            <h1 className="font-serif text-xl font-semibold text-[#FDE68A]">
              Chưa có quyền truy cập quản trị
            </h1>
            <p className="text-sm text-[#D6CEBE] leading-relaxed">
              Tài khoản <span className="font-mono text-[#FBF9F5]">{user.email}</span> chưa nằm
              trong danh sách quản trị viên được phép xem dữ liệu thống kê.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#9A2E20] hover:bg-[#B23525] text-xs font-semibold text-[#FBF9F5] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Đổi tài khoản Google
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#44403C] hover:bg-[#292524] text-xs font-medium text-[#D6CEBE] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Về trò chơi
            </button>
          </div>
        </div>
      </div>
    );
  }

  const svgWidth = 760;
  const svgHeight = 280;
  const padLeft = 48;
  const padRight = 18;
  const padTop = 20;
  const padBottom = 38;
  const plotW = svgWidth - padLeft - padRight;
  const plotH = svgHeight - padTop - padBottom;
  const groupCount = Math.max(chartPoints.length, 1);
  const groupStep = plotW / groupCount;
  const barWidth = Math.max(6, Math.min(20, groupStep * 0.28));
  const barGap = Math.max(2, Math.min(6, groupStep * 0.08));

  return (
    <div className="min-h-screen bg-[#141210] text-[#FBF9F5] pb-12">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-[#D97706]/25 bg-[#171310]/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#9A2E20]/25 border border-[#D97706]/40 flex items-center justify-center text-[#FDE68A]">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div>
              <h1 className="font-serif text-base sm:text-lg font-semibold text-[#FDE68A]">
                Quản trị Thống kê · Sắc Màu Đại Ngàn
              </h1>
              <p className="text-xs text-[#A8A29E] font-mono">{user.email}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void fetchAnalyticsData()}
              disabled={loadingStats}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#44403C] hover:bg-[#24201E] text-xs font-medium text-[#E7E0D3] cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingStats ? 'animate-spin' : ''}`} />
              Làm mới
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#44403C] hover:bg-[#24201E] text-xs font-medium text-[#E7E0D3] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Về trò chơi
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#292524] hover:bg-[#3A3430] text-xs font-medium text-[#FCA5A5] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Đăng xuất
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {loadError && (
          <div className="rounded-xl border border-[#DC2626]/50 bg-[#7F1D1D]/20 p-4 text-sm text-[#FCA5A5]">
            {loadError}
          </div>
        )}

        {/* Metric Distinction Notice */}
        <section className="rounded-xl border border-[#D97706]/30 bg-[#1C1917] p-4 sm:p-5 flex flex-col sm:flex-row gap-3.5 items-start">
          <Info className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-[#D6CEBE] leading-relaxed w-full">
            <div>
              <span className="font-semibold text-[#FDE68A]">Lượt xem trang (Page Views):</span>{' '}
              Tổng số lần website trò chơi được mở hoặc tải lại, bao gồm cả lượt quay lại nhiều lần
              từ cùng một thiết bị.
            </div>
            <div>
              <span className="font-semibold text-[#6EE7B7]">
                Người dùng ước tính (Estimated Users):
              </span>{' '}
              Số trình duyệt riêng biệt ước tính đã truy cập trong từng mốc (ngày, tuần, tháng,
              toàn thời gian), đã khử trùng lặp cục bộ để tránh đếm trùng khi tải lại trang.
            </div>
          </div>
        </section>

        {/* Summary KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-[#D97706]/35 bg-[#1C1917] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#A8A29E]">
              <span>Tổng toàn thời gian</span>
              <TrendingUp className="w-4 h-4 text-[#F59E0B]" />
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <p className="text-[11px] text-[#D6CEBE]">Lượt xem trang</p>
                <p className="font-mono text-2xl font-bold text-[#FDE68A] tabular-nums">
                  {globalTotals.pageViews.toLocaleString('vi-VN')}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-[#D6CEBE]">Người dùng ước tính</p>
                <p className="font-mono text-xl font-semibold text-[#6EE7B7] tabular-nums">
                  {globalTotals.estimatedUsers.toLocaleString('vi-VN')}
                </p>
              </div>
            </div>
            <p className="text-[11px] font-mono text-[#A8A29E] pt-1 border-t border-[#2E2926]">
              Trung bình {avgViewsPerUser} lượt xem / người
            </p>
          </div>

          <div className="rounded-xl border border-[#3A3430] bg-[#1C1917] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#A8A29E]">
              <span>Hôm nay ({formatDayShort(currentKeys.dateKey)})</span>
              <Eye className="w-4 h-4 text-[#F59E0B]" />
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <p className="text-[11px] text-[#D6CEBE]">Lượt xem trang</p>
                <p className="font-mono text-2xl font-bold text-[#FBF9F5] tabular-nums">
                  {todayStat.pageViews.toLocaleString('vi-VN')}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-[#D6CEBE]">Người dùng ước tính</p>
                <p className="font-mono text-xl font-semibold text-[#6EE7B7] tabular-nums">
                  {todayStat.estimatedUsers.toLocaleString('vi-VN')}
                </p>
              </div>
            </div>
            <p className="text-[11px] font-mono text-[#A8A29E] pt-1 border-t border-[#2E2926]">
              Múi giờ Việt Nam (UTC+7)
            </p>
          </div>

          <div className="rounded-xl border border-[#3A3430] bg-[#1C1917] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#A8A29E]">
              <span>Tuần này ({currentKeys.weekKey})</span>
              <Calendar className="w-4 h-4 text-[#F59E0B]" />
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <p className="text-[11px] text-[#D6CEBE]">Lượt xem trang</p>
                <p className="font-mono text-2xl font-bold text-[#FBF9F5] tabular-nums">
                  {thisWeekStat.pageViews.toLocaleString('vi-VN')}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-[#D6CEBE]">Người dùng ước tính</p>
                <p className="font-mono text-xl font-semibold text-[#6EE7B7] tabular-nums">
                  {thisWeekStat.estimatedUsers.toLocaleString('vi-VN')}
                </p>
              </div>
            </div>
            <p className="text-[11px] font-mono text-[#A8A29E] pt-1 border-t border-[#2E2926]">
              Từ {formatDayFull(currentKeys.weekStartDate)}
            </p>
          </div>

          <div className="rounded-xl border border-[#3A3430] bg-[#1C1917] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#A8A29E]">
              <span>Tháng {currentKeys.monthKey.split('-').reverse().join('/')}</span>
              <Users className="w-4 h-4 text-[#6EE7B7]" />
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <p className="text-[11px] text-[#D6CEBE]">Lượt xem trang</p>
                <p className="font-mono text-2xl font-bold text-[#FBF9F5] tabular-nums">
                  {thisMonthStat.pageViews.toLocaleString('vi-VN')}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-[#D6CEBE]">Người dùng ước tính</p>
                <p className="font-mono text-xl font-semibold text-[#6EE7B7] tabular-nums">
                  {thisMonthStat.estimatedUsers.toLocaleString('vi-VN')}
                </p>
              </div>
            </div>
            <p className="text-[11px] font-mono text-[#A8A29E] pt-1 border-t border-[#2E2926]">
              Khử trùng lặp theo tháng
            </p>
          </div>
        </section>

        {/* Chart Section */}
        <section className="rounded-xl border border-[#3A3430] bg-[#1C1917] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-lg font-semibold text-[#FDE68A]">
                Biểu đồ Lượt xem trang & Người dùng ước tính
              </h2>
              <p className="text-xs text-[#A8A29E]">
                Di chuột hoặc chạm vào cột để xem chi tiết từng mốc thời gian
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-lg border border-[#3A3430] bg-[#141210] p-1">
                {(
                  [
                    { id: 'day', label: 'Theo Ngày' },
                    { id: 'week', label: 'Theo Tuần' },
                    { id: 'month', label: 'Theo Tháng' }
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                      activeTab === tab.id
                        ? 'bg-[#9A2E20] text-[#FBF9F5]'
                        : 'text-[#A8A29E] hover:text-[#FBF9F5]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === 'day' && (
                <div className="inline-flex rounded-lg border border-[#3A3430] bg-[#141210] p-1">
                  {([14, 30] as const).map((win) => (
                    <button
                      key={win}
                      type="button"
                      onClick={() => setDayWindow(win)}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-mono cursor-pointer transition-colors ${
                        dayWindow === win
                          ? 'bg-[#292524] text-[#FDE68A]'
                          : 'text-[#A8A29E] hover:text-[#FBF9F5]'
                      }`}
                    >
                      {win}N
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Legend & Inspected Point */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#141210] border border-[#2E2926] px-4 py-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 text-[#E7E0D3]">
                <span className="w-3 h-3 rounded-xs bg-[#F59E0B]" />
                Lượt xem trang
              </span>
              <span className="inline-flex items-center gap-2 text-[#E7E0D3]">
                <span className="w-3 h-3 rounded-xs bg-[#34D399]" />
                Người dùng ước tính
              </span>
            </div>

            {activePoint ? (
              <div className="font-mono text-[#FBF9F5] flex flex-wrap items-center gap-3">
                <span className="text-[#A8A29E]">{activePoint.fullLabel}:</span>
                <span className="text-[#FDE68A]">
                  {activePoint.pageViews.toLocaleString('vi-VN')} lượt xem
                </span>
                <span className="text-[#6EE7B7]">
                  {activePoint.estimatedUsers.toLocaleString('vi-VN')} người dùng
                </span>
              </div>
            ) : (
              <span className="text-[#A8A29E]">Chưa có dữ liệu ghi nhận</span>
            )}
          </div>

          {/* Responsive Dual-Bar SVG Chart */}
          {chartPoints.length === 0 ? (
            <div className="h-56 rounded-lg border border-dashed border-[#3A3430] flex items-center justify-center text-sm text-[#A8A29E]">
              Chưa có dữ liệu truy cập trong khung thời gian này.
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full min-w-[540px] h-auto select-none"
                role="img"
                aria-label="Biểu đồ thống kê lượt xem trang và người dùng ước tính"
              >
                {/* Horizontal grid lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                  const y = padTop + plotH * (1 - ratio);
                  const labelVal = Math.round(maxChartVal * ratio);
                  return (
                    <g key={ratio}>
                      <line
                        x1={padLeft}
                        y1={y}
                        x2={svgWidth - padRight}
                        y2={y}
                        stroke="#2E2926"
                        strokeDasharray={ratio === 0 ? undefined : '4 4'}
                      />
                      <text
                        x={padLeft - 8}
                        y={y + 4}
                        textAnchor="end"
                        fill="#A8A29E"
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {labelVal}
                      </text>
                    </g>
                  );
                })}

                {/* Grouped Bars */}
                {chartPoints.map((pt, idx) => {
                  const cx = padLeft + idx * groupStep + groupStep / 2;
                  const pvH = Math.max(2, (pt.pageViews / maxChartVal) * plotH);
                  const euH = Math.max(2, (pt.estimatedUsers / maxChartVal) * plotH);
                  const pvX = cx - barGap / 2 - barWidth;
                  const euX = cx + barGap / 2;
                  const pvY = padTop + plotH - pvH;
                  const euY = padTop + plotH - euH;
                  const isFocused = hoveredIdx === idx;
                  const showEveryNthLabel =
                    chartPoints.length > 18 ? idx % 2 === 0 || idx === chartPoints.length - 1 : true;

                  return (
                    <g
                      key={pt.key}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onClick={() => setHoveredIdx(idx)}
                    >
                      <rect
                        x={padLeft + idx * groupStep}
                        y={padTop}
                        width={groupStep}
                        height={plotH + padBottom}
                        fill={isFocused ? 'rgba(217, 119, 6, 0.08)' : 'transparent'}
                        rx={4}
                      />
                      <rect
                        x={pvX}
                        y={pt.pageViews > 0 ? pvY : padTop + plotH - 1}
                        width={barWidth}
                        height={pt.pageViews > 0 ? pvH : 1}
                        fill={isFocused ? '#FBBF24' : '#F59E0B'}
                        rx={2}
                      />
                      <rect
                        x={euX}
                        y={pt.estimatedUsers > 0 ? euY : padTop + plotH - 1}
                        width={barWidth}
                        height={pt.estimatedUsers > 0 ? euH : 1}
                        fill={isFocused ? '#6EE7B7' : '#34D399'}
                        rx={2}
                      />
                      {showEveryNthLabel && (
                        <text
                          x={cx}
                          y={svgHeight - 12}
                          textAnchor="middle"
                          fill={isFocused ? '#FDE68A' : '#A8A29E'}
                          fontSize="10.5"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {pt.shortLabel}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          )}

          {/* Detailed Chronological Table */}
          {chartPoints.length > 0 && (
            <div className="overflow-x-auto border-t border-[#2E2926] pt-3">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-[#A8A29E] border-b border-[#2E2926]">
                    <th className="py-2 pr-4 font-medium">Mốc thời gian</th>
                    <th className="py-2 px-4 font-medium text-right">Lượt xem trang</th>
                    <th className="py-2 px-4 font-medium text-right">Người dùng ước tính</th>
                    <th className="py-2 pl-4 font-medium text-right">TB lượt / người</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#24201E]">
                  {[...chartPoints].reverse().map((pt) => {
                    const ratio =
                      pt.estimatedUsers > 0
                        ? (pt.pageViews / pt.estimatedUsers).toFixed(2)
                        : '—';
                    return (
                      <tr key={pt.key} className="hover:bg-[#24201E]/60">
                        <td className="py-2 pr-4 text-[#E7E0D3]">{pt.fullLabel}</td>
                        <td className="py-2 px-4 text-right font-mono text-[#FDE68A] tabular-nums">
                          {pt.pageViews.toLocaleString('vi-VN')}
                        </td>
                        <td className="py-2 px-4 text-right font-mono text-[#6EE7B7] tabular-nums">
                          {pt.estimatedUsers.toLocaleString('vi-VN')}
                        </td>
                        <td className="py-2 pl-4 text-right font-mono text-[#A8A29E] tabular-nums">
                          {ratio}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Optional Google Analytics 4 Configuration */}
        <section className="rounded-xl border border-[#3A3430] bg-[#1C1917] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-base font-semibold text-[#FDE68A]">
                Kết nối song song Google Analytics 4 (Tùy chọn cho GitHub Pages)
              </h2>
              <p className="text-xs text-[#D6CEBE] mt-0.5">
                Hệ thống mặc định đã ghi nhận trực tiếp trên Firestore. Nếu muốn đồng bộ thêm sự
                kiện sang Google Analytics 4, nhập mã đo lường (Measurement ID) dạng{' '}
                <span className="font-mono text-[#FBF9F5]">G-XXXXXXXXXX</span>.
              </p>
            </div>
            {(envGa4Id || savedGa4Id) && (
              <span className="px-2.5 py-1 rounded-md bg-[#1E3A2F] border border-[#4D7C5F]/60 text-[11px] font-mono text-[#86EFAC]">
                GA4: {envGa4Id || savedGa4Id}
              </span>
            )}
          </div>

          {envGa4Id ? (
            <p className="text-xs font-mono text-[#86EFAC]">
              Đang sử dụng biến môi trường VITE_GA_MEASUREMENT_ID={envGa4Id} khi build.
            </p>
          ) : (
            <form onSubmit={handleSaveGa4} className="flex flex-wrap items-center gap-2.5">
              <input
                type="text"
                value={ga4Input}
                onChange={(e) => setGa4Input(e.target.value)}
                placeholder="G-XXXXXXXXXX"
                maxLength={18}
                className="px-3 py-2 rounded-lg border border-[#44403C] bg-[#141210] text-sm font-mono text-[#FBF9F5] placeholder:text-[#78716C] focus:outline-none focus:border-[#D97706] w-56"
              />
              <button
                type="submit"
                disabled={ga4Saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9A2E20] hover:bg-[#B23525] disabled:opacity-60 text-xs font-semibold text-[#FBF9F5] cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                {ga4Saving ? 'Đang lưu...' : 'Lưu mã GA4'}
              </button>
              {ga4StatusMsg && <span className="text-xs text-[#D6CEBE]">{ga4StatusMsg}</span>}
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
