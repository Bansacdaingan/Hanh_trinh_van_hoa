import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Flame, Lock, Play, RotateCcw, X } from 'lucide-react';
import { BrocadeDivider } from './components/BrocadeVisuals';
import { ErrorBoundary } from './components/ErrorBoundary';
import { VisualEffectsProvider } from './contexts/VisualEffectsContext';

const CulturalGameShell = lazy(() =>
  import('./components/CulturalGameShell').then((m) => ({ default: m.CulturalGameShell }))
);
const CampfireDanceGame = lazy(() =>
  import('./components/CampfireDanceGame').then((m) => ({ default: m.CampfireDanceGame }))
);
const EthnicFolkloreModal = lazy(() =>
  import('./components/EthnicFolkloreModal').then((m) => ({ default: m.EthnicFolkloreModal }))
);
const EpicBook2DModal = lazy(() =>
  import('./components/EpicBook2DModal').then((m) => ({ default: m.EpicBook2DModal }))
);
const InstrumentCraftModal = lazy(() =>
  import('./components/InstrumentCraftModal').then((m) => ({ default: m.InstrumentCraftModal }))
);
const BrocadeWeaveModal = lazy(() =>
  import('./components/BrocadeWeaveModal').then((m) => ({ default: m.BrocadeWeaveModal }))
);
import type { FolkloreFocusTab } from './components/EthnicFolkloreModal';
import { ACHIEVEMENTS, GAME_QUESTIONS, TIERED_QUIZ_QUESTIONS } from './data/gameData';
import { LOCALITIES } from './data/localities';
import type { EthnicGroupId, PlayerProgress } from './types/cultural';
import { audioEngine } from './utils/audioEngine';

const PROGRESS_STORAGE_KEY = 'tqn_player_progress_v1';

const DEFAULT_PROGRESS: PlayerProgress = {
  score: 0,
  unlockedLocalityIds: [LOCALITIES[0].id],
  completedLocalityIds: [],
  chapterBestScores: {},
  answeredCorrectIds: [],
  unlockedAchievementIds: [],
  totalAttempts: 0,
  tieredBestScore: 0,
  tieredCorrectIds: [],
  campfireBestScore: 0
};

const VALID_LOCALITY_SET = new Set(LOCALITIES.map((l) => l.id));
const VALID_QUESTION_ID_SET = new Set(GAME_QUESTIONS.map((q) => q.id));

const LEGACY_LOCALITY_MAP: Record<string, string> = {
  'dak-glei': 'dak-pek',
  'sa-thay-jrai': 'sa-thay-ia-chim-ia-hdrai',
  'ia-toi-ia-hdrai': 'sa-thay-ia-chim-ia-hdrai'
};

function mapLocalityId(id: string): string {
  return LEGACY_LOCALITY_MAP[id] || id;
}

function computeAchievements(completedIds: string[]): string[] {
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
  if (completedIds.length === LOCALITIES.length) {
    earned.push('master-explorer');
  }
  return earned;
}

function normalizeProgress(raw: unknown): PlayerProgress {
  if (!raw || typeof raw !== 'object') return DEFAULT_PROGRESS;
  const parsed = raw as Partial<PlayerProgress>;

  const filteredBest: Record<string, number> = {};
  if (parsed.chapterBestScores && typeof parsed.chapterBestScores === 'object') {
    for (const [rawKey, v] of Object.entries(parsed.chapterBestScores)) {
      const k = mapLocalityId(rawKey);
      if (VALID_LOCALITY_SET.has(k) && typeof v === 'number' && Number.isFinite(v)) {
        filteredBest[k] = Math.max(filteredBest[k] || 0, Math.max(0, v));
      }
    }
  }

  const filteredUnlocked = Array.isArray(parsed.unlockedLocalityIds)
    ? Array.from(
        new Set(
          parsed.unlockedLocalityIds
            .map((id) => mapLocalityId(id))
            .filter((id) => VALID_LOCALITY_SET.has(id))
        )
      )
    : [];
  const filteredCompleted = Array.isArray(parsed.completedLocalityIds)
    ? Array.from(
        new Set(
          parsed.completedLocalityIds
            .map((id) => mapLocalityId(id))
            .filter((id) => VALID_LOCALITY_SET.has(id))
        )
      )
    : [];

  const totalScore = Object.values(filteredBest).reduce((sum, val) => sum + val, 0);

  return {
    score: totalScore,
    unlockedLocalityIds:
      filteredUnlocked.length > 0 ? filteredUnlocked : [LOCALITIES[0].id],
    completedLocalityIds: filteredCompleted,
    chapterBestScores: filteredBest,
    answeredCorrectIds: Array.isArray(parsed.answeredCorrectIds)
      ? Array.from(
          new Set(parsed.answeredCorrectIds.filter((id) => VALID_QUESTION_ID_SET.has(id)))
        )
      : [],
    unlockedAchievementIds: computeAchievements(filteredCompleted),
    totalAttempts:
      typeof parsed.totalAttempts === 'number' && Number.isFinite(parsed.totalAttempts)
        ? Math.max(0, Math.round(parsed.totalAttempts))
        : 0,
    tieredBestScore:
      typeof parsed.tieredBestScore === 'number' && Number.isFinite(parsed.tieredBestScore)
        ? Math.max(0, Math.round(parsed.tieredBestScore))
        : 0,
    tieredCorrectIds: Array.isArray(parsed.tieredCorrectIds)
      ? Array.from(
          new Set(parsed.tieredCorrectIds.filter((id): id is string => typeof id === 'string'))
        )
      : [],
    campfireBestScore:
      typeof parsed.campfireBestScore === 'number' && Number.isFinite(parsed.campfireBestScore)
        ? Math.max(0, Math.round(parsed.campfireBestScore))
        : 0
  };
}

function loadLocalProgress(): PlayerProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return normalizeProgress(JSON.parse(raw));
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function saveLocalProgress(next: PlayerProgress): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}

export default function App() {
  const [jumpTargetId, setJumpTargetId] = useState<string | null>(null);
  const [achievementsOpen, setAchievementsOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [campfireGameOpen, setCampfireGameOpen] = useState(false);
  const [folkloreOpen, setFolkloreOpen] = useState(false);
  const [folkloreTarget, setFolkloreTarget] = useState<{
    ethnicId?: EthnicGroupId;
    focus?: FolkloreFocusTab;
  }>({});
  const [epicBookOpen, setEpicBookOpen] = useState(false);
  const [epicBookEthnic, setEpicBookEthnic] = useState<EthnicGroupId | undefined>(undefined);
  const [instrumentCraftOpen, setInstrumentCraftOpen] = useState(false);
  const [instrumentCraftEthnic, setInstrumentCraftEthnic] = useState<EthnicGroupId | undefined>(
    undefined
  );
  const [brocadeWeaveOpen, setBrocadeWeaveOpen] = useState(false);
  const [brocadeWeaveEthnic, setBrocadeWeaveEthnic] = useState<EthnicGroupId | undefined>(undefined);
  const [isMuted, setIsMuted] = useState(() => audioEngine.isMuted());
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [progress, setProgress] = useState<PlayerProgress>(() => loadLocalProgress());

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    if (!achievementsOpen && !folkloreOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (folkloreOpen) {
          audioEngine.stopFolkPreview();
          setFolkloreOpen(false);
        } else if (achievementsOpen) {
          setConfirmReset(false);
          setAchievementsOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [achievementsOpen, folkloreOpen]);

  const handleToggleMute = useCallback(() => {
    const nextMuted = audioEngine.toggleMute();
    setIsMuted(nextMuted);
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const handleRecordChapterResult = useCallback(
    (localityId: string, earnedPoints: number, correctQuestionIds: string[]) => {
      const nextCompleted = progress.completedLocalityIds.includes(localityId)
        ? progress.completedLocalityIds
        : [...progress.completedLocalityIds, localityId];

      const prevBest = progress.chapterBestScores[localityId] || 0;
      const nextBest = Math.max(prevBest, earnedPoints);
      const nextBestMap = { ...progress.chapterBestScores, [localityId]: nextBest };

      const currentLoc = LOCALITIES.find((l) => l.id === localityId);
      const nextLoc = currentLoc
        ? LOCALITIES.find((l) => l.chapterNumber === currentLoc.chapterNumber + 1)
        : undefined;

      let newlyUnlockedLocalityId: string | null = null;
      const nextUnlocked = [...progress.unlockedLocalityIds];
      if (!nextUnlocked.includes(localityId)) {
        nextUnlocked.push(localityId);
      }
      if (nextLoc && !nextUnlocked.includes(nextLoc.id)) {
        nextUnlocked.push(nextLoc.id);
        newlyUnlockedLocalityId = nextLoc.id;
      }

      const mergedCorrectIds = Array.from(
        new Set([...progress.answeredCorrectIds, ...correctQuestionIds])
      );

      const totalBestScore = Object.values(nextBestMap).reduce((sum, val) => sum + val, 0);
      const allEarnedAchievements = computeAchievements(nextCompleted);
      const newlyUnlockedAchievements = allEarnedAchievements.filter(
        (id) => !progress.unlockedAchievementIds.includes(id)
      );

      const nextProgress: PlayerProgress = {
        ...progress,
        score: totalBestScore,
        unlockedLocalityIds: nextUnlocked,
        completedLocalityIds: nextCompleted,
        chapterBestScores: nextBestMap,
        answeredCorrectIds: mergedCorrectIds,
        unlockedAchievementIds: allEarnedAchievements,
        totalAttempts: progress.totalAttempts + 1
      };

      setProgress(nextProgress);
      saveLocalProgress(nextProgress);

      return {
        newlyUnlockedLocalityId,
        newlyUnlockedAchievements
      };
    },
    [progress]
  );

  const handleRecordTieredResult = useCallback(
    (earnedPoints: number, correctQuestionIds: string[]) => {
      setProgress((prev) => {
        const nextTieredBest = Math.max(prev.tieredBestScore || 0, earnedPoints);
        const mergedTieredCorrect = Array.from(
          new Set([...(prev.tieredCorrectIds || []), ...correctQuestionIds])
        );
        const nextProgress: PlayerProgress = {
          ...prev,
          tieredBestScore: nextTieredBest,
          tieredCorrectIds: mergedTieredCorrect,
          totalAttempts: prev.totalAttempts + 1
        };
        saveLocalProgress(nextProgress);
        return nextProgress;
      });
    },
    []
  );

  const handleRecordDanceScore = useCallback((danceScore: number) => {
    setProgress((prev) => {
      const nextCampfireBest = Math.max(prev.campfireBestScore || 0, danceScore);
      const nextProgress: PlayerProgress = {
        ...prev,
        campfireBestScore: nextCampfireBest,
        totalAttempts: prev.totalAttempts + 1
      };
      saveLocalProgress(nextProgress);
      return nextProgress;
    });
  }, []);

  const handleResetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    setConfirmReset(false);
    saveLocalProgress(DEFAULT_PROGRESS);
  }, []);

  const handleConsumedJumpTarget = useCallback(() => {
    setJumpTargetId(null);
  }, []);

  const hasExternalModalOpen =
    achievementsOpen ||
    campfireGameOpen ||
    folkloreOpen ||
    epicBookOpen ||
    instrumentCraftOpen ||
    brocadeWeaveOpen;
  const allChaptersCompleted = progress.completedLocalityIds.length >= LOCALITIES.length;

  const gameFallback = (
    <div className="min-h-screen bg-[#1C1917] text-[#FBF9F5] flex items-center justify-center px-4">
      <p className="font-serif text-lg font-semibold text-[#FDE68A]">
        Đang tải hành trình Tây Quảng Ngãi...
      </p>
    </div>
  );

  return (
    <VisualEffectsProvider>
      <ErrorBoundary>
        <div className="min-h-screen bg-[#141210] text-[#FBF9F5]">
          <Suspense fallback={gameFallback}>
            <CulturalGameShell
              jumpTargetId={jumpTargetId}
              onConsumedJumpTarget={handleConsumedJumpTarget}
              hasExternalModalOpen={hasExternalModalOpen}
              progress={progress}
              isMuted={isMuted}
              isFullscreen={isFullscreen}
              onToggleMute={handleToggleMute}
              onToggleFullscreen={handleToggleFullscreen}
              onRecordChapterResult={handleRecordChapterResult}
              onRecordTieredResult={handleRecordTieredResult}
              onOpenCampfireGame={() => setCampfireGameOpen(true)}
              onOpenAchievements={() => {
                setConfirmReset(false);
                setAchievementsOpen(true);
              }}
              onOpenFolklore={(ethnicId, focus) => {
                setFolkloreTarget({ ethnicId, focus });
                setFolkloreOpen(true);
              }}
              onOpenEpicBook={(ethnicId) => {
                setEpicBookEthnic(ethnicId);
                setEpicBookOpen(true);
              }}
              onOpenInstrumentCraft={(ethnicId) => {
                setInstrumentCraftEthnic(ethnicId);
                setInstrumentCraftOpen(true);
              }}
              onOpenBrocadeWeave={(ethnicId) => {
                setBrocadeWeaveEthnic(ethnicId);
                setBrocadeWeaveOpen(true);
              }}
            />
          </Suspense>

          {/* Compact Achievements & Progress Modal */}
          {achievementsOpen && (
            <div
              className="fixed inset-0 z-40 bg-black/82 backdrop-blur-xs flex items-center justify-center p-4"
              role="dialog"
              aria-modal="true"
              aria-labelledby="achievements-modal-title"
            >
              <div className="relative rounded-xl border border-[#D97706]/50 bg-[#171310] max-w-4xl w-full max-h-[90vh] overflow-hidden text-[#FBF9F5] shadow-2xl animate-scene-enter flex flex-col">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 18%, rgba(217, 119, 6, 0.16) 0%, rgba(23, 19, 16, 0.96) 62%, #110F0D 100%)'
                  }}
                />

                <div className="relative z-10 overflow-y-auto flex-1">
                  <div className="sticky top-0 z-20 bg-[#171310]/92 backdrop-blur-md border-b border-[#D97706]/30 px-5 py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <h2
                        id="achievements-modal-title"
                        className="font-serif text-lg sm:text-xl font-semibold text-[#FDE68A]"
                      >
                        Thành tích ({progress.unlockedAchievementIds.length}/{ACHIEVEMENTS.length}) ·{' '}
                        <span className="font-mono text-base text-[#FBF9F5] tabular-nums">
                          {(
                            progress.score +
                            (progress.tieredBestScore || 0) +
                            (progress.campfireBestScore || 0)
                          ).toLocaleString('vi-VN')}
                          đ
                        </span>
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmReset(false);
                        setAchievementsOpen(false);
                      }}
                      className="p-2 rounded border border-[#D97706]/35 bg-[#1C1917]/80 hover:bg-[#29231E] text-[#E7E0D3] cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
                      aria-label="Đóng"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <BrocadeDivider accentHex="#D97706" secondaryHex="#FDE68A" />

                  <div className="p-5 space-y-5">
                    {allChaptersCompleted && (
                      <div className="p-4 rounded-xl border border-[#D97706]/50 bg-[#24201E] flex flex-wrap items-center justify-between gap-3">
                        <p className="font-serif text-base font-semibold text-[#FDE68A]">
                          Người giữ lửa của Đại Ngàn · Hoàn tất 7/7 chương
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setAchievementsOpen(false);
                              setJumpTargetId('__finale__');
                            }}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-xs font-medium text-[#FBF9F5] cursor-pointer min-h-[40px]"
                          >
                            <Flame className="w-3.5 h-3.5" />
                            Vinh danh 7 chim
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setAchievementsOpen(false);
                              setCampfireGameOpen(true);
                            }}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1E3A2F] hover:bg-[#264A3C] border border-[#4D7C5F]/60 text-xs font-medium text-[#FDE68A] cursor-pointer min-h-[40px]"
                          >
                            <Flame className="w-3.5 h-3.5 text-[#F59E0B]" />
                            Múa Xoang 2D
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {ACHIEVEMENTS.map((ach) => {
                        const unlocked = progress.unlockedAchievementIds.includes(ach.id);
                        return (
                          <div
                            key={ach.id}
                            className={`p-3.5 rounded-lg border space-y-1 ${
                              unlocked
                                ? 'border-[#4D7C5F] bg-[#242B26]'
                                : 'border-[#3A3430] bg-[#24201E] opacity-75'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-serif font-semibold text-sm text-[#FBF9F5]">
                                {ach.title}
                              </span>
                              {unlocked ? (
                                <CheckCircle2 className="w-4 h-4 text-[#86EFAC] shrink-0" />
                              ) : (
                                <Lock className="w-4 h-4 text-[#A8A29E] shrink-0" />
                              )}
                            </div>
                            <p className="text-[11px] font-mono text-[#F59E0B]">
                              {ach.conditionLabel}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {LOCALITIES.map((loc) => {
                        const done = progress.completedLocalityIds.includes(loc.id);
                        const best = progress.chapterBestScores[loc.id] || 0;
                        return (
                          <button
                            key={loc.id}
                            type="button"
                            onClick={() => {
                              setAchievementsOpen(false);
                              setJumpTargetId(loc.id);
                            }}
                            className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                              done
                                ? 'border-[#4D7C5F]/70 bg-[#242B26] hover:bg-[#2B342E]'
                                : 'border-[#3A3430] bg-[#24201E] hover:bg-[#2E2926]'
                            }`}
                          >
                            <div className="flex items-center justify-between text-[11px] font-mono text-[#F59E0B]">
                              <span>CH 0{loc.chapterNumber}</span>
                              <span className="tabular-nums">{best}đ</span>
                            </div>
                            <p className="text-xs font-semibold text-[#FBF9F5] truncate mt-1">
                              {loc.mapLabel || loc.name}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <div className="pt-3 border-t border-[#3A3430] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setAchievementsOpen(false);
                          setJumpTargetId('__tiered__');
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-xs font-medium text-[#FBF9F5] cursor-pointer min-h-[40px]"
                      >
                        <Play className="w-3.5 h-3.5" />
                        Thi nhanh {TIERED_QUIZ_QUESTIONS.length} câu
                      </button>

                      {!confirmReset ? (
                        <button
                          type="button"
                          onClick={() => setConfirmReset(true)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#44403C] hover:bg-[#292524] text-xs font-medium text-[#D6CEBE] cursor-pointer min-h-[40px]"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Đặt lại điểm
                        </button>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-[#FCA5A5]">Xóa toàn bộ điểm?</span>
                          <button
                            type="button"
                            onClick={handleResetProgress}
                            className="px-3 py-1.5 rounded bg-[#DC2626] hover:bg-[#B91C1C] text-xs font-medium text-white cursor-pointer min-h-[36px]"
                          >
                            Xác nhận
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmReset(false)}
                            className="px-3 py-1.5 rounded border border-[#44403C] hover:bg-[#292524] text-xs text-[#E7E0D3] cursor-pointer min-h-[36px]"
                          >
                            Hủy
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {campfireGameOpen && (
            <Suspense fallback={null}>
              <CampfireDanceGame
                open={campfireGameOpen}
                defaultEthnicId="xo-dang"
                bestScore={progress.campfireBestScore || 0}
                isMuted={isMuted}
                onToggleMute={handleToggleMute}
                onRecordDanceScore={handleRecordDanceScore}
                onClose={() => setCampfireGameOpen(false)}
              />
            </Suspense>
          )}

          {folkloreOpen && (
            <Suspense fallback={null}>
              <EthnicFolkloreModal
                open={folkloreOpen}
                initialEthnicId={folkloreTarget.ethnicId || 'xo-dang'}
                initialFocus={folkloreTarget.focus || 'all'}
                isMuted={isMuted}
                onToggleMute={handleToggleMute}
                onOpenEpicBook={(ethnicId) => {
                  setEpicBookEthnic(ethnicId);
                  setEpicBookOpen(true);
                }}
                onClose={() => setFolkloreOpen(false)}
              />
            </Suspense>
          )}

          {epicBookOpen && (
            <Suspense fallback={null}>
              <EpicBook2DModal
                open={epicBookOpen}
                initialEthnicId={epicBookEthnic || 'xo-dang'}
                isMuted={isMuted}
                onToggleMute={handleToggleMute}
                onClose={() => setEpicBookOpen(false)}
              />
            </Suspense>
          )}

          {instrumentCraftOpen && (
            <Suspense fallback={null}>
              <InstrumentCraftModal
                open={instrumentCraftOpen}
                defaultEthnicId={instrumentCraftEthnic || 'ba-na'}
                isMuted={isMuted}
                onToggleMute={handleToggleMute}
                onClose={() => setInstrumentCraftOpen(false)}
              />
            </Suspense>
          )}

          {brocadeWeaveOpen && (
            <Suspense fallback={null}>
              <BrocadeWeaveModal
                open={brocadeWeaveOpen}
                defaultEthnicId={brocadeWeaveEthnic || 'xo-dang'}
                isMuted={isMuted}
                onToggleMute={handleToggleMute}
                onClose={() => setBrocadeWeaveOpen(false)}
              />
            </Suspense>
          )}
        </div>
      </ErrorBoundary>
    </VisualEffectsProvider>
  );
}
