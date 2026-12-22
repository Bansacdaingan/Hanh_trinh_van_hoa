import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';
import { WebSocketServer, WebSocket } from 'ws';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const SESSION_COOKIE_NAME = 'tqn_session';
const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

const VALID_ETHNIC_IDS = new Set([
  'xo-dang',
  'ba-na',
  'gie-trieng',
  'brau',
  'ro-mam',
  'hre',
  'gia-rai'
]);

const VALID_LOCALITY_IDS = [
  'dak-pek',
  'bo-y-ngoc-hoi',
  'tu-mo-rong-dak-to',
  'mang-den-kon-plong',
  'kon-tum-dak-bla',
  'sa-thay-lang-le',
  'sa-thay-ia-chim-ia-hdrai'
];

const LEGACY_LOCALITY_MAP: Record<string, string> = {
  'dak-glei': 'dak-pek',
  'sa-thay-jrai': 'sa-thay-ia-chim-ia-hdrai',
  'ia-toi-ia-hdrai': 'sa-thay-ia-chim-ia-hdrai'
};

function mapLocalityId(id: string): string {
  return LEGACY_LOCALITY_MAP[id] || id;
}

const VALID_LOCALITY_SET = new Set(VALID_LOCALITY_IDS);
const BAN_COOKIE_NAME = 'tqn_ban';
const BAN_DURATION_MS = 3 * 24 * 60 * 60 * 1000; // 3 days ban for profane/sensitive names
const REGISTERED_STREAK_GRACE_MS = 5 * 24 * 60 * 60 * 1000; // 5 days without playing -> extinguish village flames
const DEVICE_ID_REGEX = /^[a-zA-Z0-9_-]{8,64}$/;

function getVietnamDateKey(ts: number = Date.now()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date(ts));
}

interface ProgressPayload {
  score: number;
  unlockedLocalityIds: string[];
  completedLocalityIds: string[];
  chapterBestScores: Record<string, number>;
  answeredCorrectIds: string[];
  unlockedAchievementIds: string[];
  totalAttempts: number;
  tieredBestScore: number;
  tieredCorrectIds: string[];
  campfireBestScore: number;
}

interface LeaderboardRecord {
  id: string;
  rank: number;
  displayName: string;
  ethnicId: string;
  customTitle: string;
  score: number;
  completedChapters: number;
  villageStreak: number;
  isGuest: boolean;
  updatedAt: number;
}

interface TopAnnouncementRecord {
  leader: LeaderboardRecord;
  previousLeaderName: string | null;
  announcedAt: number;
  message: string;
}

interface SessionTokenClaims {
  sub: string;
  isGuest: boolean;
  iat: number;
  exp: number;
}

interface AuthenticatedRequest extends Request {
  authUser?: {
    id: string;
    isGuest: boolean;
    authMethod: 'bearer' | 'cookie';
  };
}

interface AccountDbRow {
  id: string;
  username: string;
  password_hash?: string;
  display_name: string;
  ethnic_id: string;
  custom_title: string;
  score: number;
  completed_chapters: number;
  village_streak: number;
  last_streak_date: string | null;
  last_play_at: number;
  progress_json: string;
}

interface LeaderboardDbRow {
  id: string;
  display_name: string;
  ethnic_id: string;
  custom_title: string;
  score: number;
  completed_chapters: number;
  village_streak: number;
  updated_at: number;
}

// Persistent SQLite Database Setup with WAL & busy_timeout for concurrency safety
const dataDir = path.resolve(__dirname, 'data');
fs.mkdirSync(dataDir, { recursive: true });
const db = new Database(path.join(dataDir, 'heritage.db'));
db.pragma('journal_mode = WAL');
db.pragma('synchronous = NORMAL');
db.pragma('busy_timeout = 5000');

db.exec(`
  CREATE TABLE IF NOT EXISTS accounts (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    display_name TEXT NOT NULL,
    ethnic_id TEXT NOT NULL,
    custom_title TEXT NOT NULL,
    score INTEGER NOT NULL DEFAULT 0,
    completed_chapters INTEGER NOT NULL DEFAULT 0,
    village_streak INTEGER NOT NULL DEFAULT 0,
    last_streak_date TEXT,
    last_play_at INTEGER NOT NULL DEFAULT 0,
    progress_json TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_accounts_rank ON accounts(score DESC, completed_chapters DESC, updated_at ASC);

  CREATE TABLE IF NOT EXISTS bans (
    ban_key TEXT PRIMARY KEY,
    ban_id TEXT NOT NULL,
    offending_name TEXT NOT NULL,
    reason TEXT NOT NULL,
    banned_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_bans_expires ON bans(expires_at);
`);

// Safe column migration for existing SQLite databases
const existingCols = new Set(
  (db.prepare(`PRAGMA table_info(accounts)`).all() as Array<{ name: string }>).map((c) => c.name)
);
if (!existingCols.has('village_streak')) {
  db.exec(`ALTER TABLE accounts ADD COLUMN village_streak INTEGER NOT NULL DEFAULT 0`);
}
if (!existingCols.has('last_streak_date')) {
  db.exec(`ALTER TABLE accounts ADD COLUMN last_streak_date TEXT`);
}
if (!existingCols.has('last_play_at')) {
  db.exec(`ALTER TABLE accounts ADD COLUMN last_play_at INTEGER NOT NULL DEFAULT 0`);
}

interface BanDbRow {
  ban_key: string;
  ban_id: string;
  offending_name: string;
  reason: string;
  banned_at: number;
  expires_at: number;
}

// Pre-prepared SQLite Statements for low-latency lookups & writes
const stmtGetAccountById = db.prepare(
  `SELECT id, username, display_name, ethnic_id, custom_title, score, completed_chapters, village_streak, last_streak_date, last_play_at, progress_json
   FROM accounts WHERE id = ?`
);
const stmtInsertAccount = db.prepare(
  `INSERT INTO accounts (id, username, password_hash, display_name, ethnic_id, custom_title, score, completed_chapters, village_streak, last_streak_date, last_play_at, progress_json, created_at, updated_at)
   VALUES (?, ?, ?, ?, ?, ?, 0, 0, 0, NULL, ?, ?, ?, ?)`
);
const stmtDeleteAccountById = db.prepare(`DELETE FROM accounts WHERE id = ?`);
const stmtUpdateProfile = db.prepare(
  `UPDATE accounts SET display_name = ?, ethnic_id = ?, custom_title = ?, updated_at = ? WHERE id = ?`
);
const stmtUpdateProgress = db.prepare(
  `UPDATE accounts SET score = ?, completed_chapters = ?, progress_json = ?, updated_at = ? WHERE id = ?`
);
const stmtUpdateStreak = db.prepare(
  `UPDATE accounts SET village_streak = ?, last_streak_date = ?, last_play_at = ?, updated_at = ? WHERE id = ?`
);
const stmtExtinguishAccountStreakById = db.prepare(
  `UPDATE accounts SET village_streak = 0, last_streak_date = NULL WHERE id = ?`
);
const stmtExtinguishExpiredRegisteredStreaks = db.prepare(
  `UPDATE accounts SET village_streak = 0, last_streak_date = NULL
   WHERE village_streak > 0 AND last_play_at > 0 AND (? - last_play_at) >= ?`
);
const stmtGetLeaderboard = db.prepare(
  `SELECT id, display_name, ethnic_id, custom_title, score, completed_chapters, village_streak, updated_at
   FROM accounts
   ORDER BY score DESC, completed_chapters DESC, updated_at ASC
   LIMIT ?`
);

const stmtGetBanByKey = db.prepare(
  `SELECT ban_key, ban_id, offending_name, reason, banned_at, expires_at
   FROM bans WHERE ban_key = ? AND expires_at > ?`
);
const stmtUpsertBan = db.prepare(
  `INSERT INTO bans (ban_key, ban_id, offending_name, reason, banned_at, expires_at)
   VALUES (?, ?, ?, ?, ?, ?)
   ON CONFLICT(ban_key) DO UPDATE SET
     ban_id = excluded.ban_id,
     offending_name = excluded.offending_name,
     reason = excluded.reason,
     banned_at = excluded.banned_at,
     expires_at = excluded.expires_at`
);
const stmtDeleteExpiredBans = db.prepare(`DELETE FROM bans WHERE expires_at <= ?`);

let latestTopAnnouncement: TopAnnouncementRecord | null = null;
let currentReigningLeaderId: string | null = null;
let currentReigningLeaderName: string | null = null;
let currentReigningScore = 0;

function createDefaultProgress(): ProgressPayload {
  return {
    score: 0,
    unlockedLocalityIds: [VALID_LOCALITY_IDS[0]],
    completedLocalityIds: [],
    chapterBestScores: {},
    answeredCorrectIds: [],
    unlockedAchievementIds: [],
    totalAttempts: 0,
    tieredBestScore: 0,
    tieredCorrectIds: [],
    campfireBestScore: 0
  };
}

function sanitizeText(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u001F\u007F<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function normalizeEthnicIdStrict(input: unknown): string | null {
  if (typeof input === 'string' && VALID_ETHNIC_IDS.has(input)) {
    return input;
  }
  return null;
}

function stripVietnameseDiacritics(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D');
}

function normalizeLeetspeak(input: string): string {
  return input
    .replace(/0/g, 'o')
    .replace(/1/g, 'i')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/5/g, 's')
    .replace(/7/g, 't')
    .replace(/@/g, 'a')
    .replace(/\$/g, 's');
}

const ACCENTED_PROFANE_PHRASES = [
  'địt mẹ',
  'địt cụ',
  'địt bố',
  'địt cha',
  'địt con',
  'đụ mẹ',
  'đụ má',
  'đéo mẹ',
  'con đĩ',
  'thằng đĩ',
  'làm đĩ',
  'chó đẻ',
  'óc chó',
  'đầu buồi',
  'bú cu',
  'bú lồn',
  'mẹ mày',
  'má mày',
  'cha mày',
  'bố mày',
  'đồ chó',
  'con chó',
  'súc vật',
  'khốn nạn',
  'mất dạy',
  'vô học',
  'hiếp dâm',
  'ấu dâm',
  'khiêu dâm',
  'tục tĩu',
  'phản động',
  'khủng bố',
  'ma túy',
  'cần sa',
  'lừa đảo',
  'thằng ngu',
  'con ngu',
  'đần độn',
  'vú to',
  'vú bự'
];

const ACCENTED_PROFANE_TOKENS = new Set([
  'địt',
  'đụ',
  'đéo',
  'lồn',
  'cặc',
  'buồi',
  'dái',
  'đĩ',
  'phò',
  'cứt',
  'ỉa',
  'đái',
  'chịch',
  'nứng',
  'dâm',
  'điếm',
  'ngu',
  'ngáo'
]);

const ASCII_PROFANE_TOKENS = new Set([
  'dm',
  'dmm',
  'dkm',
  'dcm',
  'dcmm',
  'vkl',
  'vcl',
  'vl',
  'clm',
  'cc',
  'ccmnr',
  'djt',
  'dit',
  'ditme',
  'ditconme',
  'dume',
  'duma',
  'duuma',
  'cak',
  'cac',
  'loz',
  'buoi',
  'fuck',
  'fucking',
  'fucker',
  'bitch',
  'pussy',
  'penis',
  'vagina',
  'porn',
  'hentai',
  'xxx',
  'nigga',
  'nigger',
  'whore',
  'slut',
  'dick',
  'cock',
  'cunt',
  'asshole',
  'motherfucker',
  'shit',
  'bastard',
  'hitler',
  'nazi',
  'isis'
]);

const COLLAPSED_PROFANE_SUBSTRINGS = [
  'ditme',
  'ditconme',
  'ditcu',
  'ditbo',
  'dume',
  'duma',
  'duuma',
  'daubuoi',
  'occho',
  'chode',
  'khonnan',
  'sucvat',
  'matday',
  'hiepdam',
  'audam',
  'khieudam',
  'phandong',
  'khungbo',
  'condi',
  'fuck',
  'bitch',
  'pussy',
  'penis',
  'vagina',
  'hentai',
  'nigga',
  'nigger',
  'whore',
  'asshole',
  'motherfucker',
  'hitler'
];

const OBFUSCATED_LETTER_CLUSTERS = new Set([
  'dm',
  'dmm',
  'dkm',
  'dcm',
  'vcl',
  'vkl',
  'cac',
  'cak',
  'lon',
  'loz',
  'dit',
  'buoi'
]);

function detectSensitiveOrProfaneText(raw: string): boolean {
  if (!raw || typeof raw !== 'string') return false;
  const nfcLower = raw.normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim();
  if (!nfcLower) return false;

  // 1. Accented phrases & unambiguous Vietnamese profanity tokens
  for (const phrase of ACCENTED_PROFANE_PHRASES) {
    if (nfcLower.includes(phrase)) return true;
  }

  const rawTokens = nfcLower.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  for (const tok of rawTokens) {
    if (ACCENTED_PROFANE_TOKENS.has(tok)) return true;
    // Catch unaccented "lon" / "lôn" / "l0n" while preserving valid Vietnamese words like "lớn", "lộn", "lơn"
    const asciiTok = normalizeLeetspeak(stripVietnameseDiacritics(tok));
    if (asciiTok === 'lon' && (tok === 'lon' || tok === 'lôn' || tok === 'l0n' || tok === 'lồn')) {
      return true;
    }
    if (ASCII_PROFANE_TOKENS.has(asciiTok)) {
      return true;
    }
  }

  // 2. Punctuation-obfuscated forms like d.m, v.c.l, l.0.n, c.a.c
  const spaceSegments = nfcLower.split(/\s+/).filter(Boolean);
  for (const seg of spaceSegments) {
    const segAscii = normalizeLeetspeak(stripVietnameseDiacritics(seg)).replace(/[^a-z0-9]/g, '');
    if (segAscii === 'lon') {
      const hasObfuscation = /[^a-z]/i.test(stripVietnameseDiacritics(seg));
      if (hasObfuscation || seg === 'lon' || seg === 'lồn' || seg === 'lôn') return true;
      continue;
    }
    if (OBFUSCATED_LETTER_CLUSTERS.has(segAscii) || ASCII_PROFANE_TOKENS.has(segAscii)) {
      return true;
    }
  }

  const separatedCompact = normalizeLeetspeak(stripVietnameseDiacritics(nfcLower))
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
  const compactWords = separatedCompact.split(' ').filter(Boolean);
  // Join adjacent single-character tokens (e.g. "d m", "v c l", "l o n", "d m v c l")
  let i = 0;
  while (i < compactWords.length) {
    if (compactWords[i].length === 1) {
      let joined = '';
      while (i < compactWords.length && compactWords[i].length === 1) {
        joined += compactWords[i];
        i += 1;
      }
      if (OBFUSCATED_LETTER_CLUSTERS.has(joined)) return true;
      for (const cluster of OBFUSCATED_LETTER_CLUSTERS) {
        if (cluster.length >= 3 && joined.includes(cluster)) return true;
      }
    } else {
      i += 1;
    }
  }

  // 3. Collapsed alphanumeric stream for embedded severe vulgarity
  const collapsed = separatedCompact.replace(/\s+/g, '');
  for (const stem of COLLAPSED_PROFANE_SUBSTRINGS) {
    if (collapsed.includes(stem)) return true;
  }

  return false;
}

function computeAchievementsServer(completedIds: string[]): string[] {
  const earned: string[] = [];
  if (completedIds.length >= 1) earned.push('first-step');
  if (completedIds.includes('dak-pek') && completedIds.includes('bo-y-ngoc-hoi')) {
    earned.push('gong-keeper');
  }
  if (
    completedIds.includes('tu-mo-rong-dak-to') &&
    completedIds.includes('kon-tum-dak-bla')
  ) {
    earned.push('highland-architect');
  }
  if (completedIds.includes('mang-den-kon-plong')) {
    earned.push('lang-teng-weaver');
  }
  if (completedIds.includes('bo-y-ngoc-hoi') && completedIds.includes('sa-thay-lang-le')) {
    earned.push('rare-heritage-friend');
  }
  if (completedIds.length === VALID_LOCALITY_IDS.length) {
    earned.push('master-explorer');
  }
  return earned;
}

function sanitizeProgress(raw: unknown): { progress: ProgressPayload; rankingScore: number } {
  const input = (raw && typeof raw === 'object' ? raw : {}) as Partial<ProgressPayload>;

  const chapterBestScores: Record<string, number> = {};
  if (input.chapterBestScores && typeof input.chapterBestScores === 'object') {
    for (const [rawLocId, val] of Object.entries(input.chapterBestScores)) {
      const locId = mapLocalityId(rawLocId);
      if (VALID_LOCALITY_SET.has(locId) && typeof val === 'number' && Number.isFinite(val)) {
        chapterBestScores[locId] = Math.max(
          chapterBestScores[locId] || 0,
          Math.max(0, Math.min(5000, Math.round(val)))
        );
      }
    }
  }

  const completedLocalityIds = Array.isArray(input.completedLocalityIds)
    ? Array.from(
        new Set(
          input.completedLocalityIds
            .filter((id): id is string => typeof id === 'string')
            .map(mapLocalityId)
            .filter((id) => VALID_LOCALITY_SET.has(id))
        )
      )
    : [];

  const unlockedLocalityIds = Array.isArray(input.unlockedLocalityIds)
    ? Array.from(
        new Set(
          input.unlockedLocalityIds
            .filter((id): id is string => typeof id === 'string')
            .map(mapLocalityId)
            .filter((id) => VALID_LOCALITY_SET.has(id))
        )
      )
    : [VALID_LOCALITY_IDS[0]];
  if (!unlockedLocalityIds.includes(VALID_LOCALITY_IDS[0])) {
    unlockedLocalityIds.unshift(VALID_LOCALITY_IDS[0]);
  }

  const answeredCorrectIds = Array.isArray(input.answeredCorrectIds)
    ? Array.from(
        new Set(
          input.answeredCorrectIds
            .filter((id): id is string => typeof id === 'string')
            .slice(0, 200)
        )
      )
    : [];

  const tieredCorrectIds = Array.isArray(input.tieredCorrectIds)
    ? Array.from(
        new Set(
          input.tieredCorrectIds
            .filter((id): id is string => typeof id === 'string')
            .slice(0, 50)
        )
      )
    : [];

  const tieredBestScore =
    typeof input.tieredBestScore === 'number' && Number.isFinite(input.tieredBestScore)
      ? Math.max(0, Math.min(5000, Math.round(input.tieredBestScore)))
      : 0;

  const campfireBestScore =
    typeof input.campfireBestScore === 'number' && Number.isFinite(input.campfireBestScore)
      ? Math.max(0, Math.min(25000, Math.round(input.campfireBestScore)))
      : 0;

  const totalAttempts =
    typeof input.totalAttempts === 'number' && Number.isFinite(input.totalAttempts)
      ? Math.max(0, Math.min(100000, Math.round(input.totalAttempts)))
      : 0;

  const chapterSum = Object.values(chapterBestScores).reduce((sum, v) => sum + v, 0);
  const rankingScore = chapterSum + tieredBestScore + campfireBestScore;

  return {
    progress: {
      score: chapterSum,
      unlockedLocalityIds,
      completedLocalityIds,
      chapterBestScores,
      answeredCorrectIds,
      unlockedAchievementIds: computeAchievementsServer(completedLocalityIds),
      totalAttempts,
      tieredBestScore,
      tieredCorrectIds,
      campfireBestScore
    },
    rankingScore
  };
}

interface BanTokenClaims {
  banId: string;
  exp: number;
}

function signBanToken(banId: string, expiresAt: number): string {
  const payload: BanTokenClaims = { banId, exp: expiresAt };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(`ban:${encoded}`).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyBanToken(token: string): BanTokenClaims | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(`ban:${encoded}`)
    .digest('base64url');

  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as BanTokenClaims;
    if (!parsed.banId || typeof parsed.exp !== 'number' || parsed.exp <= Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function signSessionToken(userId: string, isGuest: boolean, ttlMs: number): string {
  const now = Date.now();
  const payload: SessionTokenClaims = {
    sub: userId,
    isGuest,
    iat: now,
    exp: now + ttlMs
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySessionToken(token: string): SessionTokenClaims | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as SessionTokenClaims;
    if (!parsed.sub || typeof parsed.exp !== 'number' || parsed.exp < Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const map: Record<string, string> = {};
  if (!cookieHeader) return map;
  const pairs = cookieHeader.split(';');
  for (const pair of pairs) {
    const idx = pair.indexOf('=');
    if (idx > 0) {
      const key = pair.slice(0, idx).trim();
      const val = pair.slice(idx + 1).trim();
      try {
        map[key] = decodeURIComponent(val);
      } catch {
        map[key] = val;
      }
    }
  }
  return map;
}

function isHttpsRequest(req: Request): boolean {
  return (
    req.secure ||
    req.headers['x-forwarded-proto'] === 'https' ||
    (process.env.APP_URL || '').startsWith('https://')
  );
}

function setSessionCookie(req: Request, res: Response, token: string): void {
  if (isHttpsRequest(req)) {
    res.setHeader(
      'Set-Cookie',
      `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; Path=/; Max-Age=604800; SameSite=None; Secure; Partitioned`
    );
  } else {
    res.setHeader(
      'Set-Cookie',
      `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; Path=/; Max-Age=604800; SameSite=Lax`
    );
  }
}

function clearSessionCookie(req: Request, res: Response): void {
  if (isHttpsRequest(req)) {
    res.setHeader(
      'Set-Cookie',
      `${SESSION_COOKIE_NAME}=; HttpOnly; Path=/; Max-Age=0; SameSite=None; Secure; Partitioned`
    );
  } else {
    res.setHeader(
      'Set-Cookie',
      `${SESSION_COOKIE_NAME}=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax`
    );
  }
}

function extractAuth(req: Request): { claims: SessionTokenClaims; method: 'bearer' | 'cookie' } | null {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    const claims = verifySessionToken(token);
    if (claims) return { claims, method: 'bearer' };
  }
  const cookies = parseCookies(req.headers.cookie);
  const cookieToken = cookies[SESSION_COOKIE_NAME];
  if (cookieToken) {
    const claims = verifySessionToken(cookieToken);
    if (claims) return { claims, method: 'cookie' };
  }
  return null;
}

function setBanCookie(req: Request, res: Response, token: string): void {
  const maxAgeSec = Math.floor(BAN_DURATION_MS / 1000);
  if (isHttpsRequest(req)) {
    res.setHeader(
      'Set-Cookie',
      [
        `${SESSION_COOKIE_NAME}=; HttpOnly; Path=/; Max-Age=0; SameSite=None; Secure; Partitioned`,
        `${BAN_COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; Path=/; Max-Age=${maxAgeSec}; SameSite=None; Secure; Partitioned`
      ]
    );
  } else {
    res.setHeader(
      'Set-Cookie',
      [
        `${SESSION_COOKIE_NAME}=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax`,
        `${BAN_COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; Path=/; Max-Age=${maxAgeSec}; SameSite=Lax`
      ]
    );
  }
}

function clearBanCookie(req: Request, res: Response): void {
  if (isHttpsRequest(req)) {
    res.append(
      'Set-Cookie',
      `${BAN_COOKIE_NAME}=; HttpOnly; Path=/; Max-Age=0; SameSite=None; Secure; Partitioned`
    );
  } else {
    res.append('Set-Cookie', `${BAN_COOKIE_NAME}=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax`);
  }
}

function getClientIp(req: Request): string {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) {
    return xff.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || '';
}

function isLoopbackIp(ip: string): boolean {
  return (
    !ip ||
    ip === '127.0.0.1' ||
    ip === '::1' ||
    ip === '::ffff:127.0.0.1' ||
    ip.startsWith('127.')
  );
}

function extractDeviceId(req: Request): string | null {
  const rawHeader = req.headers['x-device-id'];
  const rawBody = req.body && typeof req.body === 'object' ? (req.body as { deviceId?: unknown }).deviceId : undefined;
  const candidate = typeof rawHeader === 'string' ? rawHeader.trim() : typeof rawBody === 'string' ? rawBody.trim() : '';
  if (candidate && DEVICE_ID_REGEX.test(candidate)) {
    return candidate;
  }
  return null;
}

function formatBanDurationRemaining(remainingMs: number): string {
  const totalMinutes = Math.max(1, Math.ceil(remainingMs / 60000));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const mins = totalMinutes % 60;
  if (days > 0) {
    return `${days} ngày ${hours} giờ`;
  }
  if (hours > 0) {
    return `${hours} giờ ${mins} phút`;
  }
  return `${mins} phút`;
}

function getActiveBan(req: Request): {
  banId: string;
  bannedAt: number;
  bannedUntil: number;
  remainingMs: number;
  reason: string;
} | null {
  const now = Date.now();
  stmtDeleteExpiredBans.run(now);

  const cookies = parseCookies(req.headers.cookie);
  const banCookieRaw = cookies[BAN_COOKIE_NAME];
  if (banCookieRaw) {
    const claims = verifyBanToken(banCookieRaw);
    if (claims) {
      const row = stmtGetBanByKey.get(`cookie:${claims.banId}`, now) as BanDbRow | undefined;
      if (row) {
        return {
          banId: row.ban_id,
          bannedAt: row.banned_at,
          bannedUntil: row.expires_at,
          remainingMs: Math.max(0, row.expires_at - now),
          reason: row.reason
        };
      }
    }
  }

  const deviceId = extractDeviceId(req);
  if (deviceId) {
    const row = stmtGetBanByKey.get(`device:${deviceId}`, now) as BanDbRow | undefined;
    if (row) {
      return {
        banId: row.ban_id,
        bannedAt: row.banned_at,
        bannedUntil: row.expires_at,
        remainingMs: Math.max(0, row.expires_at - now),
        reason: row.reason
      };
    }
  }

  const clientIp = getClientIp(req);
  if (!isLoopbackIp(clientIp)) {
    const ipHash = crypto
      .createHmac('sha256', SESSION_SECRET)
      .update(`ip:${clientIp}`)
      .digest('hex')
      .slice(0, 32);
    const row = stmtGetBanByKey.get(`ip:${ipHash}`, now) as BanDbRow | undefined;
    if (row) {
      return {
        banId: row.ban_id,
        bannedAt: row.banned_at,
        bannedUntil: row.expires_at,
        remainingMs: Math.max(0, row.expires_at - now),
        reason: row.reason
      };
    }
  }

  return null;
}

function issueThreeDayBan(
  req: Request,
  res: Response,
  offendingName: string,
  reason: string
): {
  banned: true;
  bannedAt: number;
  bannedUntil: number;
  remainingMs: number;
  error: string;
} {
  const now = Date.now();
  const expiresAt = now + BAN_DURATION_MS;
  const banId = `ban_${crypto.randomUUID()}`;
  const cleanOffending = sanitizeText(offendingName, 40) || '(tên vi phạm)';

  stmtUpsertBan.run(`cookie:${banId}`, banId, cleanOffending, reason, now, expiresAt);

  const deviceId = extractDeviceId(req);
  if (deviceId) {
    stmtUpsertBan.run(`device:${deviceId}`, banId, cleanOffending, reason, now, expiresAt);
  }

  const clientIp = getClientIp(req);
  if (!isLoopbackIp(clientIp)) {
    const ipHash = crypto
      .createHmac('sha256', SESSION_SECRET)
      .update(`ip:${clientIp}`)
      .digest('hex')
      .slice(0, 32);
    stmtUpsertBan.run(`ip:${ipHash}`, banId, cleanOffending, reason, now, expiresAt);
  }

  const banToken = signBanToken(banId, expiresAt);
  setBanCookie(req, res, banToken);

  return {
    banned: true,
    bannedAt: now,
    bannedUntil: expiresAt,
    remainingMs: BAN_DURATION_MS,
    error: `${reason} Thời hạn cấm còn lại: ${formatBanDurationRemaining(BAN_DURATION_MS)}.`
  };
}

function verifyMutationOrigin(req: Request): boolean {
  const origin = req.headers.origin;
  if (!origin) return true;
  const hostHeader = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().split(',')[0].trim();
  if (!hostHeader) return true;
  try {
    const originHost = new URL(origin).host;
    return originHost === hostHeader;
  } catch {
    return false;
  }
}

function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const activeBan = getActiveBan(req);
  if (activeBan) {
    const extracted = extractAuth(req);
    if (extracted && !extracted.claims.isGuest) {
      stmtDeleteAccountById.run(extracted.claims.sub);
    }
    clearSessionCookie(req, res);
    res.status(403).json({
      banned: true,
      bannedAt: activeBan.bannedAt,
      bannedUntil: activeBan.bannedUntil,
      remainingMs: activeBan.remainingMs,
      error: `${activeBan.reason} Thời gian cấm còn lại: ${formatBanDurationRemaining(activeBan.remainingMs)}.`
    });
    return;
  }

  const extracted = extractAuth(req);
  if (!extracted || extracted.claims.isGuest) {
    res.status(401).json({ error: 'Phiên chơi đã kết thúc. Vui lòng nhập tên và chọn dân tộc.' });
    return;
  }

  if (extracted.method === 'cookie' && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    if (!verifyMutationOrigin(req) && req.headers['x-requested-with'] !== 'XMLHttpRequest') {
      res.status(403).json({ error: 'Nguồn yêu cầu không hợp lệ.' });
      return;
    }
  }

  req.authUser = {
    id: extracted.claims.sub,
    isGuest: false,
    authMethod: extracted.method
  };
  next();
}

interface ServerUserPayload {
  id: string;
  username: string | null;
  displayName: string;
  ethnicId: string;
  customTitle: string;
  isGuest: boolean;
  score: number;
  completedChapters: number;
  villageStreak: number;
  lastStreakDate: string | null;
  lastPlayAt: number;
  litToday: boolean;
  streakExtinguished?: boolean;
}

function getAccountRecord(userId: string, now: number = Date.now()): {
  user: ServerUserPayload;
  progress: ReturnType<typeof createDefaultProgress>;
} | null {
  const row = stmtGetAccountById.get(userId) as AccountDbRow | undefined;
  if (!row) return null;

  let villageStreak = row.village_streak || 0;
  let lastStreakDate = row.last_streak_date || null;
  let streakExtinguished = false;
  if (villageStreak > 0 && row.last_play_at > 0 && now - row.last_play_at >= REGISTERED_STREAK_GRACE_MS) {
    stmtExtinguishAccountStreakById.run(row.id);
    villageStreak = 0;
    lastStreakDate = null;
    streakExtinguished = true;
  }

  let progress = createDefaultProgress();
  try {
    progress = sanitizeProgress(JSON.parse(row.progress_json)).progress;
  } catch {
    progress = createDefaultProgress();
  }
  const todayKey = getVietnamDateKey(now);
  return {
    user: {
      id: row.id,
      username: row.username,
      displayName: row.display_name,
      ethnicId: row.ethnic_id,
      customTitle: row.custom_title,
      isGuest: false,
      score: row.score,
      completedChapters: row.completed_chapters,
      villageStreak,
      lastStreakDate,
      lastPlayAt: row.last_play_at || now,
      litToday: lastStreakDate === todayKey,
      streakExtinguished
    },
    progress
  };
}

function enforceRegisteredStreakExpiry(now: number = Date.now()): number {
  const result = stmtExtinguishExpiredRegisteredStreaks.run(now, REGISTERED_STREAK_GRACE_MS);
  return result.changes;
}

function recordPlayStreak(
  userId: string,
  now: number = Date.now()
): {
  litNewFlame: boolean;
  user: ServerUserPayload;
} | null {
  const todayKey = getVietnamDateKey(now);
  const acc = getAccountRecord(userId, now);
  if (!acc) return null;

  let nextStreak = acc.user.villageStreak;
  let nextDate = acc.user.lastStreakDate;
  let litNewFlame = false;
  if (nextDate !== todayKey) {
    nextStreak += 1;
    nextDate = todayKey;
    litNewFlame = true;
  }
  stmtUpdateStreak.run(nextStreak, nextDate, now, now, userId);

  return {
    litNewFlame,
    user: {
      ...acc.user,
      villageStreak: nextStreak,
      lastStreakDate: nextDate,
      lastPlayAt: now,
      litToday: true,
      streakExtinguished: false
    }
  };
}

function getLeaderboard(limit = 50): LeaderboardRecord[] {
  const now = Date.now();
  enforceRegisteredStreakExpiry(now);

  const dbRows = stmtGetLeaderboard.all(limit) as LeaderboardDbRow[];
  return dbRows.map((r, idx) => ({
    id: r.id,
    rank: idx + 1,
    displayName: r.display_name,
    ethnicId: r.ethnic_id,
    customTitle: r.custom_title,
    score: r.score,
    completedChapters: r.completed_chapters,
    villageStreak: r.village_streak || 0,
    isGuest: false,
    updatedAt: r.updated_at
  }));
}

function initializeLeaderSnapshot(): void {
  const board = getLeaderboard(1);
  if (board.length > 0 && board[0].score > 0) {
    currentReigningLeaderId = board[0].id;
    currentReigningLeaderName = board[0].displayName;
    currentReigningScore = board[0].score;
    latestTopAnnouncement = {
      leader: board[0],
      previousLeaderName: null,
      announcedAt: board[0].updatedAt,
      message: `${board[0].displayName} đang giữ ngôi đầu toàn máy chủ với ${board[0].score.toLocaleString('vi-VN')} điểm!`
    };
  }
}

initializeLeaderSnapshot();

// Express & WebSocket Server Setup
const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '100kb' }));

const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

function broadcastWs(eventType: string, payload: unknown): void {
  const serialized = JSON.stringify({ type: eventType, payload });
  for (const client of wss.clients) {
    if (client.readyState === WebSocket.OPEN) {
      try {
        client.send(serialized);
      } catch {
        // Ignore individual broken client socket
      }
    }
  }
}

function evaluateAndBroadcastLeaderboard(): void {
  const entries = getLeaderboard(50);
  const nextLeader = entries[0] || null;

  broadcastWs('leaderboard:updated', {
    entries,
    leader: nextLeader,
    topAnnouncement: latestTopAnnouncement
  });

  if (nextLeader && nextLeader.score > 0) {
    const tookCrown =
      currentReigningLeaderId !== nextLeader.id ||
      nextLeader.score > currentReigningScore;

    if (tookCrown) {
      const prevName =
        currentReigningLeaderId && currentReigningLeaderId !== nextLeader.id
          ? currentReigningLeaderName
          : null;
      currentReigningLeaderId = nextLeader.id;
      currentReigningLeaderName = nextLeader.displayName;
      currentReigningScore = nextLeader.score;
      latestTopAnnouncement = {
        leader: nextLeader,
        previousLeaderName: prevName,
        announcedAt: Date.now(),
        message: `${nextLeader.displayName} (${nextLeader.customTitle}) vừa vươn lên Hạng Nhất toàn máy chủ với ${nextLeader.score.toLocaleString('vi-VN')} điểm!`
      };
      broadcastWs('top1:announced', latestTopAnnouncement);
    }
  } else if (!nextLeader || nextLeader.score === 0) {
    currentReigningLeaderId = null;
    currentReigningLeaderName = null;
    currentReigningScore = 0;
    latestTopAnnouncement = null;
  }
}

wss.on('error', (err) => {
  console.error('WebSocket server error:', err);
});

server.on('error', (err) => {
  console.error('HTTP server error:', err);
});

wss.on('connection', (ws) => {
  ws.on('error', () => {
    // Prevent abrupt client disconnect (e.g. ECONNRESET) from crashing Node
  });

  try {
    ws.send(
      JSON.stringify({
        type: 'init',
        payload: {
          entries: getLeaderboard(50),
          topAnnouncement: latestTopAnnouncement
        }
      })
    );
  } catch {
    // Ignore early socket close
  }

  ws.on('message', (raw) => {
    try {
      const msg = JSON.parse(raw.toString()) as { type?: string };
      if (msg.type === 'ping') {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: 'pong' }));
        }
      }
    } catch {
      // Ignore malformed client WS messages
    }
  });
});

// Sweep expired 3-day bans and expired 5-day village flames every 30s
const maintenanceInterval = setInterval(() => {
  try {
    const now = Date.now();
    stmtDeleteExpiredBans.run(now);
    const extinguishedCount = enforceRegisteredStreakExpiry(now);
    if (extinguishedCount > 0) {
      evaluateAndBroadcastLeaderboard();
    }
  } catch (err) {
    console.error('Maintenance sweep error:', err);
  }
}, 30_000);

function handleShutdown(): void {
  clearInterval(maintenanceInterval);
  try {
    wss.close();
  } catch {
    // Ignore close error
  }
  try {
    server.close();
  } catch {
    // Ignore close error
  }
  try {
    db.close();
  } catch {
    // Ignore close error
  }
  process.exit(0);
}

process.on('SIGINT', handleShutdown);
process.on('SIGTERM', handleShutdown);

// --- Entry, Profile Moderation & Progress API Routes ---

app.get('/api/auth/me', (req, res, next) => {
  try {
    const activeBan = getActiveBan(req);
    if (activeBan) {
      const extracted = extractAuth(req);
      if (extracted && !extracted.claims.isGuest) {
        stmtDeleteAccountById.run(extracted.claims.sub);
      }
      clearSessionCookie(req, res);
      res.status(403).json({
        banned: true,
        bannedAt: activeBan.bannedAt,
        bannedUntil: activeBan.bannedUntil,
        remainingMs: activeBan.remainingMs,
        error: `${activeBan.reason} Thời gian cấm còn lại: ${formatBanDurationRemaining(activeBan.remainingMs)}.`
      });
      return;
    }

    const cookies = parseCookies(req.headers.cookie);
    if (cookies[BAN_COOKIE_NAME]) {
      clearBanCookie(req, res);
    }

    const extracted = extractAuth(req);
    if (!extracted || extracted.claims.isGuest) {
      if (cookies[SESSION_COOKIE_NAME]) {
        clearSessionCookie(req, res);
      }
      res.status(401).json({ error: 'Vui lòng đặt tên và chọn dân tộc để bắt đầu.' });
      return;
    }

    const acc = getAccountRecord(extracted.claims.sub);
    if (!acc) {
      clearSessionCookie(req, res);
      res.status(401).json({ error: 'Hồ sơ không tồn tại hoặc đã bị xóa.' });
      return;
    }

    // Double-check existing stored profile against profanity rules
    if (
      detectSensitiveOrProfaneText(acc.user.displayName) ||
      detectSensitiveOrProfaneText(acc.user.customTitle)
    ) {
      stmtDeleteAccountById.run(acc.user.id);
      if (currentReigningLeaderId === acc.user.id) {
        currentReigningLeaderId = null;
        currentReigningLeaderName = null;
        currentReigningScore = 0;
      }
      evaluateAndBroadcastLeaderboard();
      const banPayload = issueThreeDayBan(
        req,
        res,
        acc.user.displayName,
        'Tên hoặc danh hiệu vi phạm quy định sử dụng từ ngữ nhạy cảm, tục tĩu. Tài khoản đã bị xóa và bị cấm vào chơi 3 ngày.'
      );
      res.status(403).json(banPayload);
      return;
    }

    const freshToken = signSessionToken(acc.user.id, false, 1000 * 60 * 60 * 24 * 7);
    res.json({
      token: freshToken,
      ...acc
    });
  } catch (err) {
    next(err);
  }
});

app.post('/api/entry', (req, res, next) => {
  try {
    const activeBan = getActiveBan(req);
    if (activeBan) {
      clearSessionCookie(req, res);
      res.status(403).json({
        banned: true,
        bannedAt: activeBan.bannedAt,
        bannedUntil: activeBan.bannedUntil,
        remainingMs: activeBan.remainingMs,
        error: `${activeBan.reason} Thời gian cấm còn lại: ${formatBanDurationRemaining(activeBan.remainingMs)}.`
      });
      return;
    }

    const displayName = sanitizeText(req.body?.displayName, 32);
    const ethnicId = normalizeEthnicIdStrict(req.body?.ethnicId);
    const customTitle = sanitizeText(req.body?.customTitle, 40) || 'Con Dân Đại Ngàn';

    if (!displayName || displayName.length < 2) {
      res.status(400).json({ error: 'Vui lòng nhập tên hiển thị tối thiểu 2 ký tự.' });
      return;
    }
    if (!ethnicId) {
      res.status(400).json({ error: 'Vui lòng chọn 1 trong 7 dân tộc Tây Quảng Ngãi.' });
      return;
    }

    if (detectSensitiveOrProfaneText(displayName) || detectSensitiveOrProfaneText(customTitle)) {
      const existingAuth = extractAuth(req);
      if (existingAuth && !existingAuth.claims.isGuest) {
        stmtDeleteAccountById.run(existingAuth.claims.sub);
        if (currentReigningLeaderId === existingAuth.claims.sub) {
          currentReigningLeaderId = null;
          currentReigningLeaderName = null;
          currentReigningScore = 0;
        }
      }
      evaluateAndBroadcastLeaderboard();
      const banPayload = issueThreeDayBan(
        req,
        res,
        displayName || customTitle,
        'Tên hoặc danh hiệu chứa từ ngữ nhạy cảm, tục tĩu. Tài khoản bị xóa ngay lập tức và cấm vào chơi 3 ngày.'
      );
      res.status(403).json(banPayload);
      return;
    }

    const now = Date.now();
    const id = `usr_${crypto.randomUUID()}`;
    const internalUsername = `p_${crypto.randomUUID().replace(/-/g, '').slice(0, 20)}`;
    const defaultProgress = createDefaultProgress();

    stmtInsertAccount.run(
      id,
      internalUsername,
      '!entry-only!',
      displayName,
      ethnicId,
      customTitle,
      now,
      JSON.stringify(defaultProgress),
      now,
      now
    );

    const token = signSessionToken(id, false, 1000 * 60 * 60 * 24 * 7);
    setSessionCookie(req, res, token);
    evaluateAndBroadcastLeaderboard();

    res.status(201).json({
      token,
      user: {
        id,
        username: null,
        displayName,
        ethnicId,
        customTitle,
        isGuest: false,
        score: 0,
        completedChapters: 0,
        villageStreak: 0,
        lastStreakDate: null,
        lastPlayAt: now,
        litToday: false
      },
      progress: defaultProgress
    });
  } catch (err) {
    next(err);
  }
});

app.post('/api/auth/logout', (req: AuthenticatedRequest, res, next) => {
  try {
    clearSessionCookie(req, res);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

app.patch('/api/profile', requireAuth, (req: AuthenticatedRequest, res, next) => {
  try {
    const authUser = req.authUser!;
    const displayName = sanitizeText(req.body?.displayName, 32);
    const ethnicId = req.body?.ethnicId ? normalizeEthnicIdStrict(req.body.ethnicId) : undefined;
    const customTitle = sanitizeText(req.body?.customTitle, 40);

    const acc = getAccountRecord(authUser.id);
    if (!acc) {
      res.status(404).json({ error: 'Không tìm thấy tài khoản.' });
      return;
    }

    if (
      (displayName && detectSensitiveOrProfaneText(displayName)) ||
      (customTitle && detectSensitiveOrProfaneText(customTitle))
    ) {
      stmtDeleteAccountById.run(authUser.id);
      if (currentReigningLeaderId === authUser.id) {
        currentReigningLeaderId = null;
        currentReigningLeaderName = null;
        currentReigningScore = 0;
      }
      evaluateAndBroadcastLeaderboard();
      const banPayload = issueThreeDayBan(
        req,
        res,
        displayName || customTitle || acc.user.displayName,
        'Bạn đã đổi sang tên hoặc danh hiệu chứa từ ngữ nhạy cảm, tục tĩu. Tài khoản bị xóa ngay lập tức và cấm vào chơi 3 ngày.'
      );
      res.status(403).json(banPayload);
      return;
    }

    if (req.body?.ethnicId && !ethnicId) {
      res.status(400).json({ error: 'Dân tộc lựa chọn không hợp lệ.' });
      return;
    }

    const nextName = displayName && displayName.length >= 2 ? displayName : acc.user.displayName;
    const nextEthnic = ethnicId || acc.user.ethnicId;
    const nextTitle = customTitle && customTitle.length >= 2 ? customTitle : acc.user.customTitle;

    stmtUpdateProfile.run(nextName, nextEthnic, nextTitle, Date.now(), authUser.id);

    evaluateAndBroadcastLeaderboard();
    res.json({
      user: {
        ...acc.user,
        displayName: nextName,
        ethnicId: nextEthnic,
        customTitle: nextTitle
      }
    });
  } catch (err) {
    next(err);
  }
});

app.post('/api/streak/play', requireAuth, (req: AuthenticatedRequest, res, next) => {
  try {
    const authUser = req.authUser!;
    const now = Date.now();
    const result = recordPlayStreak(authUser.id, now);
    if (!result) {
      res.status(401).json({
        error: 'Không tìm thấy tài khoản.'
      });
      return;
    }
    evaluateAndBroadcastLeaderboard();
    res.json({
      user: result.user,
      litNewFlame: result.litNewFlame
    });
  } catch (err) {
    next(err);
  }
});

app.post('/api/progress', requireAuth, (req: AuthenticatedRequest, res, next) => {
  try {
    const authUser = req.authUser!;
    const { progress, rankingScore } = sanitizeProgress(req.body?.progress);
    const completedChapters = progress.completedLocalityIds.length;
    const shouldIgnite = req.body?.igniteStreak !== false;
    const now = Date.now();

    const acc = getAccountRecord(authUser.id, now);
    if (!acc) {
      res.status(404).json({ error: 'Không tìm thấy tài khoản.' });
      return;
    }

    stmtUpdateProgress.run(rankingScore, completedChapters, JSON.stringify(progress), now, authUser.id);

    let updatedUser = {
      ...acc.user,
      score: rankingScore,
      completedChapters
    };
    let litNewFlame = false;
    if (shouldIgnite) {
      const streakRes = recordPlayStreak(authUser.id, now);
      if (streakRes) {
        litNewFlame = streakRes.litNewFlame;
        updatedUser = {
          ...streakRes.user,
          score: rankingScore,
          completedChapters
        };
      }
    }

    evaluateAndBroadcastLeaderboard();
    res.json({
      score: rankingScore,
      completedChapters,
      progress,
      user: updatedUser,
      litNewFlame
    });
  } catch (err) {
    next(err);
  }
});

app.get('/api/leaderboard', (_req, res, next) => {
  try {
    const entries = getLeaderboard(50);
    res.json({
      entries,
      topAnnouncement: latestTopAnnouncement
    });
  } catch (err) {
    next(err);
  }
});

// Global API JSON error handler so API endpoints never leak HTML 500 pages
app.use('/api', (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const status =
    err && typeof err === 'object' && 'status' in err && typeof err.status === 'number'
      ? err.status
      : 500;
  res.status(status).json({
    error: status === 400 ? 'Dữ liệu gửi lên không hợp lệ.' : 'Máy chủ gặp lỗi tạm thời. Vui lòng thử lại.'
  });
});

async function startServer(): Promise<void> {
  app.get('/tong_hop_lenh_va_phan_hoi.docx', (_req, res, next) => {
    const candidates = [
      path.resolve(__dirname, 'public', 'tong_hop_lenh_va_phan_hoi.docx'),
      path.resolve(__dirname, 'dist', 'tong_hop_lenh_va_phan_hoi.docx'),
    ];
    const filePath = candidates.find((candidate) => fs.existsSync(candidate));
    if (!filePath) {
      next();
      return;
    }
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    );
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="tong_hop_lenh_va_phan_hoi.docx"'
    );
    res.sendFile(filePath);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false
      },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api') || req.path.startsWith('/ws')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
