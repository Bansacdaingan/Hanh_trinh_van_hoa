import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Captions,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  EyeOff,
  Flame,
  Hammer,
  LayoutGrid,
  Lock,
  Map as MapIcon,
  Maximize2,
  Minimize2,
  Music,
  Palette,
  Play,
  RotateCcw,
  ScrollText,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle
} from 'lucide-react';
import { useVisualEffects } from '../contexts/VisualEffectsContext';
import { ETHNIC_GROUPS, ETHNIC_GROUP_MAP } from '../data/ethnicGroups';
import {
  ACHIEVEMENTS,
  GAME_QUESTIONS,
  QUESTION_TIERS,
  QUESTION_TIER_MAP,
  TIERED_QUIZ_QUESTIONS,
  shuffleQuestionOptions
} from '../data/gameData';
import { INSTRUMENT_AUDIO_PROFILE_MAP } from '../data/instrumentAudioProfiles';
import { LOCALITIES, LOCALITY_MAP } from '../data/localities';
import type {
  EthnicGroupId,
  GameQuestion,
  PlayerProgress,
  QuestionDifficultyTier,
  QuestionTierMeta
} from '../types/cultural';
import { audioEngine } from '../utils/audioEngine';
import { resolveAssetUrl } from '../utils/assetUrl';
import {
  ArchitectureDiagram,
  BrocadeDivider
} from './BrocadeVisuals';
import { type BackdropSceneId, CinematicBackdropStage } from './CinematicBackdropStage';
import type { FolkloreFocusTab } from './EthnicFolkloreModal';
import { HighlandMap25D } from './HighlandMap25D';
import type { TransitionSceneKind } from './LevelTransitionOverlay';

const GrandFinaleCeremony = lazy(() =>
  import('./GrandFinaleCeremony').then((m) => ({ default: m.GrandFinaleCeremony }))
);
const LevelTransitionOverlay = lazy(() =>
  import('./LevelTransitionOverlay').then((m) => ({ default: m.LevelTransitionOverlay }))
);

const CHAPTER_QUESTION_IDS_MAP: Record<string, string[]> = LOCALITIES.reduce(
  (acc, loc) => {
    acc[loc.id] = GAME_QUESTIONS.filter((q) => q.localityId === loc.id).map((q) => q.id);
    return acc;
  },
  {} as Record<string, string[]>
);

type GameScreenState =
  | 'TITLE_MENU'
  | 'STUDY_BRIEF'
  | 'PLAYING'
  | 'LEVEL_TRANSITION'
  | 'CHAPTER_COMPLETE'
  | 'GRAND_FINALE'
  | 'TIERED_COMPLETE';

type QuizMode = 'CHAPTER' | 'TIERED';
type TierScope = 'ALL' | QuestionDifficultyTier;

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

interface TransitionPayload {
  completedTier: QuestionTierMeta;
  nextTier: QuestionTierMeta;
  tierCorrectCount: number;
  tierTotalCount: number;
  tierEarnedPoints: number;
  initialScene: TransitionSceneKind;
  nextQuestionIndex: number;
}

interface SavedChapterSession {
  questions: GameQuestion[];
  questionIndex: number;
  selectedOption: number | null;
  chapterPoints: number;
  chapterCorrectIds: string[];
  correctStreak?: number;
}

interface CulturalGameShellProps {
  jumpTargetId: string | null;
  onConsumedJumpTarget: () => void;
  hasExternalModalOpen: boolean;
  progress: PlayerProgress;
  isMuted: boolean;
  isFullscreen: boolean;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
  onRecordChapterResult: (
    localityId: string,
    earnedPoints: number,
    correctQuestionIds: string[]
  ) => {
    newlyUnlockedLocalityId: string | null;
    newlyUnlockedAchievements: string[];
  };
  onRecordTieredResult: (earnedPoints: number, correctQuestionIds: string[]) => void;
  onOpenCampfireGame: () => void;
  onOpenAchievements: () => void;
  onOpenFolklore?: (ethnicId?: EthnicGroupId, focus?: FolkloreFocusTab) => void;
  onOpenEpicBook?: (ethnicId?: EthnicGroupId) => void;
  onOpenInstrumentCraft?: (ethnicId?: EthnicGroupId) => void;
  onOpenBrocadeWeave?: (ethnicId?: EthnicGroupId) => void;
}

export const CulturalGameShell: React.FC<CulturalGameShellProps> = ({
  jumpTargetId,
  onConsumedJumpTarget,
  hasExternalModalOpen,
  progress,
  isMuted,
  isFullscreen,
  onToggleMute,
  onToggleFullscreen,
  onRecordChapterResult,
  onRecordTieredResult,
  onOpenCampfireGame,
  onOpenAchievements,
  onOpenFolklore,
  onOpenEpicBook,
  onOpenInstrumentCraft,
  onOpenBrocadeWeave
}) => {
  const { isReduced, toggleReducedEffects } = useVisualEffects();
  const [screen, setScreen] = useState<GameScreenState>('TITLE_MENU');
  const [chapterViewMode, setChapterViewMode] = useState<'map' | 'grid'>('map');
  const [quizMode, setQuizMode] = useState<QuizMode>('CHAPTER');
  const [tierScope, setTierScope] = useState<TierScope>('ALL');
  const [activeLocalityId, setActiveLocalityId] = useState<string>(LOCALITIES[0].id);
  const [sessionQuestions, setSessionQuestions] = useState<GameQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [chapterPoints, setChapterPoints] = useState(0);
  const [chapterCorrectIds, setChapterCorrectIds] = useState<string[]>([]);
  const [correctStreak, setCorrectStreak] = useState(0);
  const [transitionPayload, setTransitionPayload] = useState<TransitionPayload | null>(null);
  const [showQuizAudioSubtitle, setShowQuizAudioSubtitle] = useState(false);
  const [showStudyDetails, setShowStudyDetails] = useState(false);
  const [savedChapterSessions, setSavedChapterSessions] = useState<
    Record<string, SavedChapterSession>
  >({});
  const [chapterSummaryMeta, setChapterSummaryMeta] = useState<{
    newlyUnlockedLocalityId: string | null;
    newlyUnlockedAchievements: string[];
  }>({ newlyUnlockedLocalityId: null, newlyUnlockedAchievements: [] });

  useEffect(() => {
    setShowQuizAudioSubtitle(false);
  }, [questionIndex, screen]);

  // Preserve current chapter progress if returning to map
  const persistCurrentChapterSnapshot = useCallback(() => {
    if (quizMode === 'CHAPTER' && screen === 'PLAYING' && sessionQuestions.length > 0) {
      setSavedChapterSessions((prev) => ({
        ...prev,
        [activeLocalityId]: {
          questions: sessionQuestions,
          questionIndex,
          selectedOption,
          chapterPoints,
          chapterCorrectIds,
          correctStreak
        }
      }));
    }
  }, [
    quizMode,
    screen,
    sessionQuestions,
    activeLocalityId,
    questionIndex,
    selectedOption,
    chapterPoints,
    chapterCorrectIds,
    correctStreak
  ]);

  const returnToMap = useCallback(() => {
    persistCurrentChapterSnapshot();
    setTransitionPayload(null);
    setScreen('TITLE_MENU');
  }, [persistCurrentChapterSnapshot]);

  // Browser / mobile Back button returns cleanly to Discovery Map
  useEffect(() => {
    if (screen === 'TITLE_MENU') return;
    if (window.history.state?.tqnScreen !== 'CHAPTER') {
      window.history.pushState({ tqnScreen: 'CHAPTER' }, '');
    }
    const onPopState = () => {
      persistCurrentChapterSnapshot();
      setTransitionPayload(null);
      setScreen('TITLE_MENU');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [screen, persistCurrentChapterSnapshot]);

  const buildShuffledChapterQuestions = useCallback((locId: string) => {
    const tierOrder: Record<QuestionDifficultyTier, number> = {
      'hieu-biet': 1,
      'con-dan': 2,
      'bac-thay': 3
    };
    const raw = GAME_QUESTIONS.filter((q) => q.localityId === locId).sort(
      (a, b) =>
        (tierOrder[a.difficultyTier || 'hieu-biet'] ?? 99) -
        (tierOrder[b.difficultyTier || 'hieu-biet'] ?? 99)
    );
    return raw.map((q) => shuffleQuestionOptions(q));
  }, []);

  const buildShuffledTieredQuestions = useCallback((scope: TierScope) => {
    const raw =
      scope === 'ALL'
        ? TIERED_QUIZ_QUESTIONS
        : TIERED_QUIZ_QUESTIONS.filter((q) => q.difficultyTier === scope);
    return raw.map((q) => shuffleQuestionOptions(q));
  }, []);

  // Sync external jump targets (from Achievements quick-launch buttons)
  useEffect(() => {
    if (!jumpTargetId) return;
    if (jumpTargetId === '__finale__') {
      setQuizMode('CHAPTER');
      setSessionQuestions([]);
      setScreen('GRAND_FINALE');
    } else if (jumpTargetId === '__tiered__') {
      const nextTiered = buildShuffledTieredQuestions('ALL');
      if (nextTiered.length > 0) {
        setQuizMode('TIERED');
        setTierScope('ALL');
        setSessionQuestions(nextTiered);
        setQuestionIndex(0);
        setSelectedOption(null);
        setChapterPoints(0);
        setChapterCorrectIds([]);
        setCorrectStreak(0);
        setScreen('PLAYING');
      }
    } else if (LOCALITY_MAP[jumpTargetId]) {
      const saved = savedChapterSessions[jumpTargetId];
      setQuizMode('CHAPTER');
      setActiveLocalityId(jumpTargetId);
      setShowStudyDetails(false);
      if (saved && saved.questions.length > 0) {
        setSessionQuestions(saved.questions);
        setQuestionIndex(saved.questionIndex);
        setSelectedOption(saved.selectedOption);
        setChapterPoints(saved.chapterPoints);
        setChapterCorrectIds(saved.chapterCorrectIds);
        setCorrectStreak(saved.correctStreak || 0);
        setScreen('PLAYING');
      } else {
        setSessionQuestions(buildShuffledChapterQuestions(jumpTargetId));
        setQuestionIndex(0);
        setSelectedOption(null);
        setChapterPoints(0);
        setChapterCorrectIds([]);
        setCorrectStreak(0);
        setScreen('STUDY_BRIEF');
      }
    }
    setTransitionPayload(null);
    onConsumedJumpTarget();
  }, [
    jumpTargetId,
    onConsumedJumpTarget,
    buildShuffledChapterQuestions,
    buildShuffledTieredQuestions,
    savedChapterSessions
  ]);

  const activeLocality = LOCALITY_MAP[activeLocalityId] || LOCALITIES[0];
  const activeQuestions = sessionQuestions;
  const currentQuestion = activeQuestions[questionIndex];

  const startChapterStudy = useCallback(
    (locId: string) => {
      const saved = savedChapterSessions[locId];
      setQuizMode('CHAPTER');
      setActiveLocalityId(locId);
      setShowStudyDetails(false);
      setTransitionPayload(null);

      if (saved && saved.questions.length > 0) {
        setSessionQuestions(saved.questions);
        setQuestionIndex(saved.questionIndex);
        setSelectedOption(saved.selectedOption);
        setChapterPoints(saved.chapterPoints);
        setChapterCorrectIds(saved.chapterCorrectIds);
        setCorrectStreak(saved.correctStreak || 0);
        setScreen('PLAYING');
      } else {
        setSessionQuestions(buildShuffledChapterQuestions(locId));
        setQuestionIndex(0);
        setSelectedOption(null);
        setChapterPoints(0);
        setChapterCorrectIds([]);
        setCorrectStreak(0);
        setScreen('STUDY_BRIEF');
      }
    },
    [buildShuffledChapterQuestions, savedChapterSessions]
  );

  const startTieredQuiz = useCallback(
    (scope: TierScope) => {
      const nextQuestions = buildShuffledTieredQuestions(scope);
      if (nextQuestions.length === 0) return;
      setQuizMode('TIERED');
      setTierScope(scope);
      setSessionQuestions(nextQuestions);
      setQuestionIndex(0);
      setSelectedOption(null);
      setChapterPoints(0);
      setChapterCorrectIds([]);
      setCorrectStreak(0);
      setTransitionPayload(null);
      setScreen('PLAYING');
    },
    [buildShuffledTieredQuestions]
  );

  const beginQuestions = useCallback(() => {
    const nextQuestions = buildShuffledChapterQuestions(activeLocality.id);
    if (nextQuestions.length === 0) return;
    setSavedChapterSessions((prev) => {
      const next = { ...prev };
      delete next[activeLocality.id];
      return next;
    });
    setQuizMode('CHAPTER');
    setSessionQuestions(nextQuestions);
    setQuestionIndex(0);
    setSelectedOption(null);
    setChapterPoints(0);
    setChapterCorrectIds([]);
    setCorrectStreak(0);
    setTransitionPayload(null);
    setScreen('PLAYING');
  }, [activeLocality.id, buildShuffledChapterQuestions]);

  const handleSelectAnswer = useCallback(
    (optIdx: number) => {
      if (selectedOption !== null || !currentQuestion) return;
      setSelectedOption(optIdx);

      const isCorrect = optIdx === currentQuestion.correctIndex;
      if (isCorrect) {
        audioEngine.playCorrectChime();
        setChapterPoints((p) => p + currentQuestion.points);
        setChapterCorrectIds((prev) => [...prev, currentQuestion.id]);
        setCorrectStreak((s) => s + 1);
      } else {
        audioEngine.playIncorrectChime();
        setCorrectStreak(0);
      }
    },
    [selectedOption, currentQuestion]
  );

  const handleContinueFromTransition = useCallback(() => {
    if (!transitionPayload) return;
    setQuestionIndex(transitionPayload.nextQuestionIndex);
    setSelectedOption(null);
    setTransitionPayload(null);
    setScreen('PLAYING');
  }, [transitionPayload]);

  const handleNextQuestion = useCallback(() => {
    if (selectedOption === null) return;

    if (questionIndex + 1 < activeQuestions.length) {
      const nextIdx = questionIndex + 1;
      const currQ = activeQuestions[questionIndex];
      const nextQ = activeQuestions[nextIdx];

      if (
        currQ?.difficultyTier &&
        nextQ?.difficultyTier &&
        currQ.difficultyTier !== nextQ.difficultyTier
      ) {
        const completedTier = QUESTION_TIER_MAP[currQ.difficultyTier];
        const nextTier = QUESTION_TIER_MAP[nextQ.difficultyTier];
        const tierQuestions = activeQuestions.filter(
          (q) => q.difficultyTier === completedTier.id
        );
        const tierCorrectQs = tierQuestions.filter((q) =>
          chapterCorrectIds.includes(q.id)
        );
        const tierEarnedPoints = tierCorrectQs.reduce((sum, q) => sum + q.points, 0);

        audioEngine.playLevelUpChime();
        setTransitionPayload({
          completedTier,
          nextTier,
          tierCorrectCount: tierCorrectQs.length,
          tierTotalCount: tierQuestions.length,
          tierEarnedPoints,
          initialScene: completedTier.order === 1 ? 'birds' : 'hands',
          nextQuestionIndex: nextIdx
        });
        setScreen('LEVEL_TRANSITION');
        return;
      }

      setQuestionIndex(nextIdx);
      setSelectedOption(null);
    } else if (quizMode === 'TIERED') {
      onRecordTieredResult(chapterPoints, chapterCorrectIds);
      audioEngine.playUnlockFanfare();
      setScreen('TIERED_COMPLETE');
    } else {
      setSavedChapterSessions((prev) => {
        const next = { ...prev };
        delete next[activeLocality.id];
        return next;
      });
      const resultMeta = onRecordChapterResult(
        activeLocality.id,
        chapterPoints,
        chapterCorrectIds
      );
      setChapterSummaryMeta(resultMeta);
      audioEngine.playUnlockFanfare();
      if (resultMeta.newlyUnlockedAchievements.includes('master-explorer')) {
        setScreen('GRAND_FINALE');
      } else {
        setScreen('CHAPTER_COMPLETE');
      }
    }
  }, [
    selectedOption,
    questionIndex,
    activeQuestions,
    quizMode,
    onRecordTieredResult,
    onRecordChapterResult,
    activeLocality.id,
    chapterPoints,
    chapterCorrectIds
  ]);

  useEffect(() => {
    if (hasExternalModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      if (e.key === 'Escape' && screen !== 'TITLE_MENU') {
        e.preventDefault();
        returnToMap();
        return;
      }

      const isInteractiveElement =
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.getAttribute('role') === 'button' ||
          target.isContentEditable);

      if (screen === 'TITLE_MENU' && !isInteractiveElement && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        const nextLoc =
          LOCALITIES.find(
            (l) =>
              progress.unlockedLocalityIds.includes(l.id) &&
              !progress.completedLocalityIds.includes(l.id)
          ) || LOCALITIES[0];
        startChapterStudy(nextLoc.id);
        return;
      }

      if (screen === 'STUDY_BRIEF' && !isInteractiveElement && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        beginQuestions();
        return;
      }

      if (screen === 'LEVEL_TRANSITION' && !isInteractiveElement && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handleContinueFromTransition();
        return;
      }

      if (screen === 'PLAYING' && currentQuestion) {
        const upperKey = e.key.toUpperCase();
        const letterIdx = OPTION_LETTERS.indexOf(upperKey as (typeof OPTION_LETTERS)[number]);
        const numIdx = ['1', '2', '3', '4'].indexOf(e.key);
        const pickedIdx = letterIdx >= 0 ? letterIdx : numIdx;

        if (selectedOption === null && pickedIdx >= 0 && pickedIdx < currentQuestion.options.length) {
          e.preventDefault();
          handleSelectAnswer(pickedIdx);
        } else if (selectedOption !== null && !isInteractiveElement && e.key === 'Enter') {
          e.preventDefault();
          handleNextQuestion();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    hasExternalModalOpen,
    screen,
    progress.unlockedLocalityIds,
    progress.completedLocalityIds,
    currentQuestion,
    selectedOption,
    returnToMap,
    startChapterStudy,
    beginQuestions,
    handleContinueFromTransition,
    handleSelectAnswer,
    handleNextQuestion
  ]);

  const totalScore =
    progress.score + (progress.tieredBestScore || 0) + (progress.campfireBestScore || 0);

  const nextChapter =
    LOCALITIES.find((l) => l.chapterNumber === activeLocality.chapterNumber + 1) || null;

  const showThreeTierStrip =
    activeQuestions.some((q) => q.difficultyTier === 'hieu-biet') &&
    activeQuestions.some((q) => q.difficultyTier === 'con-dan') &&
    activeQuestions.some((q) => q.difficultyTier === 'bac-thay');

  const activeBackdropScene: BackdropSceneId =
    screen === 'TITLE_MENU'
      ? 'dawn-panorama'
      : screen === 'GRAND_FINALE'
        ? 'brocade-gold'
        : 'deep-forest';

  const activeAccentHex =
    screen === 'TITLE_MENU' ? '#D97706' : activeLocality.highlightColor;

  const nextTargetLocality =
    LOCALITIES.find(
      (l) =>
        progress.unlockedLocalityIds.includes(l.id) &&
        !progress.completedLocalityIds.includes(l.id)
    ) || LOCALITIES[0];

  const inProgressIds = Object.keys(savedChapterSessions);

  return (
    <div
      className="relative min-h-screen bg-[#141210] text-[#FBF9F5] flex flex-col overflow-x-hidden"
      aria-label="Hành trình khám phá văn hóa Tây Quảng Ngãi"
    >
      <CinematicBackdropStage
        scene={activeBackdropScene}
        ethnicAccentHex={activeAccentHex}
        fixed
        paused={hasExternalModalOpen}
      />

      {/* Top Clean Navigation HUD */}
      <header className="sticky top-0 z-30 shrink-0 min-h-[58px] px-3 sm:px-6 py-2 border-b border-[#D97706]/25 bg-[#151210]/92 backdrop-blur-md flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-[190px] flex-1">
          {screen !== 'TITLE_MENU' ? (
            <button
              type="button"
              onClick={returnToMap}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#D97706]/55 bg-[#1C1917] hover:bg-[#29231E] text-xs font-semibold text-[#FDE68A] cursor-pointer whitespace-nowrap min-h-[38px] shrink-0 transition-all hover:-translate-x-0.5"
            >
              <ChevronLeft className="w-4 h-4" />
              BẢN ĐỒ KHÁM PHÁ
            </button>
          ) : (
            <div className="flex items-center gap-2.5 min-w-0">
              <svg width="24" height="24" viewBox="0 0 28 28" aria-hidden="true" className="shrink-0">
                <polygon points="14,2 26,14 14,26 2,14" fill="none" stroke="#D97706" strokeWidth="1.8" />
                <polygon points="14,7 21,14 14,21 7,14" fill="#9A2E20" />
                <circle cx="14" cy="14" r="2.2" fill="#FBF9F5" />
              </svg>
              <p className="font-serif text-sm sm:text-base font-semibold text-[#FBF9F5] truncate">
                Tây Quảng Ngãi · Di sản 7 Dân tộc
              </p>
            </div>
          )}

          {screen !== 'TITLE_MENU' && (
            <span className="text-xs text-[#D6CEBE] truncate hidden md:inline">
              {quizMode === 'TIERED'
                ? tierScope === 'ALL'
                  ? `Thi nhanh ${TIERED_QUIZ_QUESTIONS.length} câu`
                  : `Cấp bậc: ${QUESTION_TIER_MAP[tierScope].name}`
                : `Chương ${activeLocality.chapterNumber}/${LOCALITIES.length} · ${activeLocality.mapLabel}`}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2 shrink-0">
          <div className="hidden lg:flex items-center gap-2 text-xs font-mono tabular-nums text-[#FDE68A] pr-1">
            <span>{totalScore.toLocaleString('vi-VN')}đ</span>
            <span className="text-[#57534E]">·</span>
            <span className="text-[#E7E0D3]">
              {progress.completedLocalityIds.length}/{LOCALITIES.length}
            </span>
          </div>

          {onOpenFolklore && (
            <button
              type="button"
              onClick={() => onOpenFolklore('xo-dang', 'all')}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded border border-[#44403C] bg-[#24201E] hover:bg-[#2E2926] text-xs font-medium text-[#FDE68A] cursor-pointer whitespace-nowrap min-h-[38px]"
            >
              <Music className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span className="hidden sm:inline">Nhạc cụ &amp; Dân ca</span>
              <span className="sm:hidden">Dân ca</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenAchievements}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded border border-[#44403C] hover:bg-[#292524] text-xs font-medium text-[#E7E0D3] cursor-pointer whitespace-nowrap min-h-[38px]"
          >
            <Award className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span className="hidden sm:inline">
              Thành tích ({progress.unlockedAchievementIds.length}/{ACHIEVEMENTS.length})
            </span>
          </button>

          <button
            type="button"
            onClick={toggleReducedEffects}
            aria-pressed={isReduced}
            className={`p-2 rounded border text-xs cursor-pointer min-w-[38px] min-h-[38px] flex items-center justify-center ${
              isReduced
                ? 'border-[#57534E] bg-[#1E1B18] text-[#A8A29E]'
                : 'border-[#D97706]/45 bg-[#241E17] text-[#F59E0B]'
            }`}
            aria-label={isReduced ? 'Bật hiệu ứng' : 'Giảm hiệu ứng'}
            title={isReduced ? 'Bật hiệu ứng 2.5D' : 'Giảm hiệu ứng'}
          >
            {isReduced ? <EyeOff className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="p-2 rounded border border-[#44403C] hover:bg-[#292524] text-[#E7E0D3] cursor-pointer min-w-[38px] min-h-[38px] flex items-center justify-center"
            aria-label={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            className="hidden md:flex p-2 rounded border border-[#44403C] hover:bg-[#292524] text-[#E7E0D3] cursor-pointer min-w-[38px] min-h-[38px] items-center justify-center"
            aria-label={isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </header>

      {/* Main Game Viewport */}
      <main className="relative z-10 flex-1">
        <div key={screen} className="animate-scene-enter">
          {/* SCREEN 1: TITLE MENU (VISUAL-FIRST HUB) */}
          {screen === 'TITLE_MENU' && (
            <div className="min-h-full relative flex flex-col justify-between">
              {/* Compact Atmospheric Hero Banner */}
              <div className="relative overflow-hidden border-b border-[#D97706]/25 min-h-[210px] sm:min-h-[245px]">
                <img
                  src={resolveAssetUrl('/src/assets/images/harvest_festival_ritual_1796053465129.jpg')}
                  alt="Không gian lễ hội văn hóa Tây Quảng Ngãi"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-45"
                />
                <div className="relative z-10 bg-gradient-to-r from-[#141210]/92 via-[#181411]/75 to-[#141210]/40 flex items-center min-h-[210px] sm:min-h-[245px]">
                  <div className="max-w-[1160px] mx-auto w-full px-5 sm:px-8 py-6 sm:py-8">
                    <div className="max-w-2xl space-y-3.5">
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F59E0B]">
                        {LOCALITIES.length} Miền Di Sản · {ETHNIC_GROUPS.length} Dân Tộc Bản Địa ·{' '}
                        {GAME_QUESTIONS.length} Câu Hỏi
                      </p>

                      <h1 className="font-serif text-2xl sm:text-4xl font-semibold text-[#FBF9F5] leading-tight [text-wrap:balance]">
                        Hành Trình Về Miền Di Sản Tây Quảng Ngãi
                      </h1>
                      <p className="text-sm sm:text-base text-[#E7E0D3]/90 leading-relaxed">
                        Theo bước chân qua bảy buôn làng đại ngàn, lắng nghe tiếng cồng chiêng và chạm vào từng dải thổ cẩm truyền đời.
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => startChapterStudy(nextTargetLocality.id)}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-[#FBF9F5] text-sm font-semibold cursor-pointer min-h-[44px] border border-[#F59E0B]/40 btn-glow-primary"
                        >
                          <Play className="w-4 h-4" />
                          {progress.completedLocalityIds.length > 0
                            ? `Tiếp tục: Chương 0${nextTargetLocality.chapterNumber}`
                            : 'Bắt đầu Chương 1'}
                        </button>

                        {progress.completedLocalityIds.length >= LOCALITIES.length && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                audioEngine.playUnlockFanfare();
                                setScreen('GRAND_FINALE');
                              }}
                              className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-[#D97706]/60 bg-[#292524]/90 hover:bg-[#332E2B] text-[#FDE68A] text-sm font-medium cursor-pointer min-h-[44px]"
                            >
                              <Flame className="w-4 h-4 text-[#F59E0B]" />
                              Vinh danh 7 chim
                            </button>

                            <button
                              type="button"
                              onClick={onOpenCampfireGame}
                              className="inline-flex items-center gap-2 px-4 py-3 rounded-md bg-[#1E3A2F]/90 hover:bg-[#264A3C] border border-[#4D7C5F]/60 text-[#FDE68A] text-sm font-medium cursor-pointer min-h-[44px]"
                            >
                              <Flame className="w-4 h-4 text-[#F59E0B]" />
                              Múa Xoang 2D
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 8 Chapters Selector: Interactive 2.5D Highland Map or Grid */}
              <div className="max-w-[1160px] mx-auto w-full px-5 sm:px-8 pt-6 pb-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-[#F59E0B] uppercase tracking-wider">
                      Bản đồ Khám phá · 7 Chương
                    </p>
                    <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#FBF9F5]">
                      Chọn miền di sản ({progress.completedLocalityIds.length}/{LOCALITIES.length})
                    </h2>
                  </div>

                  <div className="inline-flex rounded-lg border border-[#D97706]/35 bg-[#151210]/90 p-1">
                    <button
                      type="button"
                      onClick={() => setChapterViewMode('map')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap min-h-[34px] transition-colors ${
                        chapterViewMode === 'map'
                          ? 'bg-[#9A2E20] text-[#FBF9F5]'
                          : 'text-[#D6CEBE] hover:text-[#FBF9F5]'
                      }`}
                    >
                      <MapIcon className="w-3.5 h-3.5" />
                      Bản đồ 2.5D
                    </button>
                    <button
                      type="button"
                      onClick={() => setChapterViewMode('grid')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap min-h-[34px] transition-colors ${
                        chapterViewMode === 'grid'
                          ? 'bg-[#9A2E20] text-[#FBF9F5]'
                          : 'text-[#D6CEBE] hover:text-[#FBF9F5]'
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      7 thẻ
                    </button>
                  </div>
                </div>

                {chapterViewMode === 'map' ? (
                  <HighlandMap25D
                    unlockedLocalityIds={progress.unlockedLocalityIds}
                    completedLocalityIds={progress.completedLocalityIds}
                    chapterBestScores={progress.chapterBestScores}
                    answeredCorrectIds={progress.answeredCorrectIds}
                    chapterQuestionIdsMap={CHAPTER_QUESTION_IDS_MAP}
                    inProgressLocalityIds={inProgressIds}
                    onSelectChapter={startChapterStudy}
                  />
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {LOCALITIES.map((loc) => {
                      const isUnlocked = progress.unlockedLocalityIds.includes(loc.id);
                      const isCompleted = progress.completedLocalityIds.includes(loc.id);
                      const isPaused = inProgressIds.includes(loc.id);
                      const bestScore = progress.chapterBestScores[loc.id] || 0;
                      const locQIds = CHAPTER_QUESTION_IDS_MAP[loc.id] || [];
                      const locCorrectCount = locQIds.filter((id) =>
                        progress.answeredCorrectIds.includes(id)
                      ).length;

                      return (
                        <button
                          key={loc.id}
                          type="button"
                          onClick={() => startChapterStudy(loc.id)}
                          className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-3 min-h-[144px] glass-card-dark btn-glow-amber ${
                            isCompleted
                              ? 'border-[#4D7C5F]/80'
                              : isUnlocked
                                ? 'border-[#D97706]/45'
                                : 'border-[#3A3430]/90 opacity-90'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                              <span className="font-mono text-[#F59E0B] tabular-nums">
                                CHƯƠNG 0{loc.chapterNumber}
                              </span>
                              {locQIds.length === 0 ? (
                                <span className="text-[#A8A29E]">Chưa có câu hỏi</span>
                              ) : isPaused ? (
                                <span className="text-[#FDE68A]">Đang chơi dở</span>
                              ) : isCompleted ? (
                                <span className="inline-flex items-center gap-1 text-[#86EFAC]">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  Xong
                                </span>
                              ) : isUnlocked ? (
                                <span className="text-[#E7E0D3]">{locQIds.length} câu</span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-[#A8A29E]">
                                  <Lock className="w-3.5 h-3.5" />
                                  Xem trước
                                </span>
                              )}
                            </div>

                            <h3 className="font-serif text-base font-semibold text-[#FBF9F5] leading-snug">
                              {loc.mapLabel || loc.name}
                            </h3>
                            <p className="text-xs text-[#A8A29E] mt-1 truncate">
                              {loc.ethnicGroups.map((id) => ETHNIC_GROUP_MAP[id]?.name).join(' · ')}
                            </p>
                          </div>

                          <div className="flex items-center justify-between text-xs pt-2 border-t border-[#D97706]/20 text-[#D6CEBE]">
                            <span className="font-mono tabular-nums">
                              {locQIds.length === 0
                                ? 'Chưa có câu hỏi'
                                : `${locCorrectCount}/${locQIds.length} · ${bestScore}đ`}
                            </span>
                            <span className="inline-flex items-center gap-1 font-medium text-[#FDE68A]">
                              {locQIds.length === 0 ? 'Đọc tư liệu' : isPaused ? 'Tiếp tục' : 'Vào'}{' '}
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Interactive 2D Studios: Concise Visual Cards */}
              {(onOpenEpicBook || onOpenInstrumentCraft || onOpenBrocadeWeave) && (
                <div className="max-w-[1160px] mx-auto w-full px-5 sm:px-8 pt-2 pb-5 space-y-3">
                  <BrocadeDivider accentHex="#D97706" secondaryHex="#FDE68A" />
                  <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#FBF9F5]">
                    Trải nghiệm Tương tác 2D
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    {onOpenEpicBook && (
                      <button
                        type="button"
                        onClick={() => onOpenEpicBook('xo-dang')}
                        className="text-left rounded-xl glass-card-dark p-4 flex items-center justify-between gap-4 border border-[#D97706]/40 hover:border-[#F59E0B] cursor-pointer transition-all btn-glow-amber"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2 text-xs font-mono text-[#F59E0B]">
                            <BookOpen className="w-4 h-4" />
                            <span>Sách 2D Lật Trang</span>
                          </div>
                          <h3 className="font-serif text-base font-semibold text-[#FBF9F5]">
                            Sử Thi 7 Dân Tộc
                          </h3>
                          <p className="text-xs text-[#A8A29E] truncate">
                            Tranh 2D · Truyền thuyết · Âm hưởng
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#FDE68A] shrink-0" />
                      </button>
                    )}

                    {onOpenInstrumentCraft && (
                      <button
                        type="button"
                        onClick={() => onOpenInstrumentCraft('ba-na')}
                        className="text-left rounded-xl glass-card-dark p-4 flex items-center justify-between gap-4 border border-[#D97706]/40 hover:border-[#F59E0B] cursor-pointer transition-all btn-glow-amber"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2 text-xs font-mono text-[#F59E0B]">
                            <Hammer className="w-4 h-4" />
                            <span>Xưởng 2D &amp; Âm Thanh</span>
                          </div>
                          <h3 className="font-serif text-base font-semibold text-[#FBF9F5]">
                            Chế Tác Nhạc Cụ
                          </h3>
                          <p className="text-xs text-[#A8A29E] truncate">
                            T’rưng · Klong Put · Broóc · Goong
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#FDE68A] shrink-0" />
                      </button>
                    )}

                    {onOpenBrocadeWeave && (
                      <button
                        type="button"
                        onClick={() => onOpenBrocadeWeave('xo-dang')}
                        className="text-left rounded-xl glass-card-dark p-4 flex items-center justify-between gap-4 border border-[#D97706]/40 hover:border-[#F59E0B] cursor-pointer transition-all btn-glow-amber"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2 text-xs font-mono text-[#F59E0B]">
                            <Palette className="w-4 h-4" />
                            <span>Khung Cửi Lưng 2D</span>
                          </div>
                          <h3 className="font-serif text-base font-semibold text-[#FBF9F5]">
                            Dệt Thổ Cẩm 7 Dân Tộc
                          </h3>
                          <p className="text-xs text-[#A8A29E] truncate">
                            Sóng sin · Mắt chim · Đen-đỏ · Trắng
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#FDE68A] shrink-0" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Compact 7 Ethnic Archive Strip */}
              {onOpenFolklore && (
                <div className="max-w-[1160px] mx-auto w-full px-5 sm:px-8 pb-4">
                  <div className="rounded-xl glass-card-dark p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-mono text-xs text-[#F59E0B] uppercase tracking-wider">
                          Kho Tư Liệu Nghe Nhìn
                        </p>
                        <h2 className="font-serif text-lg font-semibold text-[#FBF9F5]">
                          7 Dân Tộc · Nhạc Cụ &amp; Dân Ca Song Ngữ
                        </h2>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenFolklore('xo-dang', 'instruments')}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-[#FBF9F5] text-xs font-medium cursor-pointer min-h-[38px]"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          Nhạc cụ
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenFolklore('xo-dang', 'songs')}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#D97706]/55 bg-[#292016] hover:bg-[#35291B] text-[#FDE68A] text-xs font-medium cursor-pointer min-h-[38px]"
                        >
                          <Music className="w-3.5 h-3.5 text-[#F59E0B]" />
                          Dân ca
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenFolklore('xo-dang', 'history-epic')}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#44403C] bg-[#1C1917] hover:bg-[#2B2623] text-[#E7E0D3] text-xs font-medium cursor-pointer min-h-[38px]"
                        >
                          <ScrollText className="w-3.5 h-3.5 text-[#F59E0B]" />
                          Lịch sử
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#3A3430]">
                      {ETHNIC_GROUPS.map((eth) => (
                        <button
                          key={eth.id}
                          type="button"
                          onClick={() => onOpenFolklore(eth.id, 'all')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#3A3430] bg-[#1C1917] hover:bg-[#2B2623] text-xs font-medium text-[#E7E0D3] cursor-pointer whitespace-nowrap min-h-[36px]"
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-sm shrink-0 border border-white/30"
                            style={{ backgroundColor: eth.accentHex }}
                            aria-hidden="true"
                          />
                          {eth.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Compact Cross-Region 15-Question Quick Sampler */}
              <div className="max-w-[1160px] mx-auto w-full px-5 sm:px-8 pb-8">
                <div className="rounded-xl glass-card-dark p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-serif text-base sm:text-lg font-semibold text-[#FBF9F5]">
                      Thi nhanh {TIERED_QUIZ_QUESTIONS.length} câu liên vùng
                    </h2>
                    <span className="text-xs font-mono text-[#F59E0B] tabular-nums">
                      Kỷ lục: {progress.tieredBestScore || 0}đ
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {QUESTION_TIERS.map((tier) => {
                      const tierCount = TIERED_QUIZ_QUESTIONS.filter(
                        (q) => q.difficultyTier === tier.id
                      ).length;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          disabled={tierCount === 0}
                          onClick={() => startTieredQuiz(tier.id)}
                          className={`px-3 py-1.5 rounded-md border border-[#44403C] bg-[#1C1917] text-xs font-medium text-[#E7E0D3] min-h-[38px] ${
                            tierCount === 0
                              ? 'opacity-45 cursor-not-allowed'
                              : 'hover:bg-[#292524] cursor-pointer'
                          }`}
                        >
                          {tier.name} ({tierCount})
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      disabled={TIERED_QUIZ_QUESTIONS.length === 0}
                      onClick={() => startTieredQuiz('ALL')}
                      className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-[#9A2E20] text-[#FBF9F5] text-xs font-medium min-h-[38px] ${
                        TIERED_QUIZ_QUESTIONS.length === 0
                          ? 'opacity-45 cursor-not-allowed'
                          : 'hover:bg-[#B23525] cursor-pointer'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5" />
                      Thi {TIERED_QUIZ_QUESTIONS.length} câu
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 2: STUDY BRIEF (VISUAL-FIRST + OPTIONAL DETAILS) */}
          {screen === 'STUDY_BRIEF' && (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5">
              <div className="rounded-xl glass-card-dark overflow-hidden">
                <div className="relative min-h-[240px] sm:min-h-[290px] bg-[#141210] flex items-end">
                  <img
                    src={resolveAssetUrl(activeLocality.image)}
                    alt={activeLocality.imageCaption}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-85"
                  />
                  <div className="relative z-10 w-full bg-gradient-to-t from-[#181412] via-[#181412]/50 to-transparent p-6 pt-16">
                    <p className="font-mono text-xs text-[#F59E0B] mb-1">
                      CHƯƠNG 0{activeLocality.chapterNumber} ·{' '}
                      {(CHAPTER_QUESTION_IDS_MAP[activeLocality.id]?.length ?? 0) > 0
                        ? `${CHAPTER_QUESTION_IDS_MAP[activeLocality.id].length} CÂU`
                        : 'CHƯA CÓ CÂU HỎI'}
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FBF9F5]">
                      {activeLocality.name}
                    </h2>
                  </div>
                </div>

                <div className="p-5 sm:p-7 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-lg border border-[#3A3430] bg-[#1C1917]">
                      <span className="text-[11px] text-[#A8A29E] block">Cộng đồng</span>
                      <span className="font-semibold text-[#FBF9F5] mt-0.5 block">
                        {activeLocality.ethnicGroups
                          .map((id) => ETHNIC_GROUP_MAP[id]?.name)
                          .join(' · ')}
                      </span>
                    </div>
                    <div className="p-3 rounded-lg border border-[#3A3430] bg-[#1C1917]">
                      <span className="text-[11px] text-[#A8A29E] block">Địa bàn</span>
                      <span className="font-semibold text-[#FBF9F5] mt-0.5 block">
                        {activeLocality.subRegionLabel}
                      </span>
                    </div>
                    <div className="p-3 rounded-lg border border-[#3A3430] bg-[#1C1917]">
                      <span className="text-[11px] text-[#A8A29E] block">Đặc sản</span>
                      <span className="font-semibold text-[#FDE68A] mt-0.5 block">
                        {activeLocality.recognizedSpecialty.name}
                      </span>
                    </div>
                  </div>

                  {/* Key Takeaways */}
                  <div className="p-4 rounded-lg border border-[#3A3430] bg-[#1C1917] space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-serif text-base sm:text-lg font-semibold text-[#FDE68A]">
                        {activeLocality.culturalStoryTitle}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setShowStudyDetails((prev) => !prev)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#F59E0B] hover:underline cursor-pointer"
                      >
                        {showStudyDetails ? 'Thu gọn' : 'Tìm hiểu thêm'}
                        {showStudyDetails ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#D6CEBE]">
                      {activeLocality.culturalHighlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-mono text-xs text-[#D97706] mt-0.5">
                            0{idx + 1}.
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {showStudyDetails && (
                      <div className="pt-3 border-t border-[#3A3430] space-y-2 text-xs sm:text-sm text-[#E7E0D3] leading-relaxed animate-scene-enter">
                        <p>{activeLocality.culturalStory}</p>
                        <p className="text-[11px] text-[#A8A29E]">
                          Nguồn: {activeLocality.sourceNote}
                        </p>
                      </div>
                    )}
                  </div>

                  <BrocadeDivider
                    accentHex={activeLocality.highlightColor}
                    secondaryHex="#F7F4EE"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    {onOpenFolklore ? (
                      <button
                        type="button"
                        onClick={() => onOpenFolklore(activeLocality.primaryEthnicGroup, 'all')}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#D97706]/55 bg-[#292016] hover:bg-[#35291B] text-[#FDE68A] text-xs sm:text-sm font-medium transition-colors cursor-pointer min-h-[44px]"
                      >
                        <Music className="w-4 h-4 text-[#F59E0B]" />
                        Nhạc cụ &amp; Sử thi{' '}
                        {ETHNIC_GROUP_MAP[activeLocality.primaryEthnicGroup]?.name}
                      </button>
                    ) : (
                      <span />
                    )}

                    <button
                      type="button"
                      disabled={(CHAPTER_QUESTION_IDS_MAP[activeLocality.id]?.length ?? 0) === 0}
                      onClick={beginQuestions}
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-md text-sm font-semibold transition-colors min-h-[44px] ${
                        (CHAPTER_QUESTION_IDS_MAP[activeLocality.id]?.length ?? 0) === 0
                          ? 'bg-[#292524] border border-[#44403C] text-[#A8A29E] cursor-not-allowed'
                          : 'bg-[#9A2E20] hover:bg-[#B23525] text-[#FBF9F5] cursor-pointer'
                      }`}
                    >
                      <Play className="w-4 h-4" />
                      {(CHAPTER_QUESTION_IDS_MAP[activeLocality.id]?.length ?? 0) === 0
                        ? 'Chưa có câu hỏi'
                        : `Vào hành trình ${CHAPTER_QUESTION_IDS_MAP[activeLocality.id].length} câu`}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 3: PLAYING QUESTIONS (QUESTIONS & MECHANICS 100% PRESERVED) */}
          {screen === 'PLAYING' && currentQuestion && (
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
              {showThreeTierStrip && (
                <div className="grid grid-cols-3 gap-2">
                  {QUESTION_TIERS.map((tier) => {
                    const isCurrentTier = currentQuestion.difficultyTier === tier.id;
                    const firstIdx = activeQuestions.findIndex(
                      (q) => q.difficultyTier === tier.id
                    );
                    let lastIdx = -1;
                    for (let idx = activeQuestions.length - 1; idx >= 0; idx--) {
                      if (activeQuestions[idx].difficultyTier === tier.id) {
                        lastIdx = idx;
                        break;
                      }
                    }
                    const isPastTier = lastIdx >= 0 && questionIndex > lastIdx;
                    return (
                      <div
                        key={tier.id}
                        className={`px-3 py-2 rounded-lg border text-xs transition-colors ${
                          isCurrentTier
                            ? 'border-[#F59E0B] bg-[#292524] text-[#FBF9F5]'
                            : isPastTier
                              ? 'border-[#4D7C5F]/60 bg-[#1E3A2F]/40 text-[#86EFAC]'
                              : 'border-[#3A3430] bg-[#221F1D] text-[#A8A29E]'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[11px]">
                          <span>Cấp {tier.order}</span>
                          <span>
                            {firstIdx >= 0 && lastIdx >= firstIdx
                              ? `Câu ${firstIdx + 1}–${lastIdx + 1}`
                              : `${tier.questionCount} câu`}
                          </span>
                        </div>
                        <div className="font-serif font-semibold text-sm mt-0.5">{tier.name}</div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#D6CEBE] font-mono tabular-nums">
                  <span>
                    Câu {questionIndex + 1}/{activeQuestions.length} · {currentQuestion.typeLabel}
                  </span>
                  <div className="flex items-center gap-2.5">
                    {correctStreak >= 2 && (
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[11px] font-semibold animate-scene-enter ${
                          correctStreak >= Math.max(3, Math.ceil(activeQuestions.length * 0.4))
                            ? 'border-[#F59E0B]/70 bg-[#9A2E20]/45 text-[#FDE68A]'
                            : 'border-[#4D7C5F]/70 bg-[#1E3A2F]/50 text-[#86EFAC]'
                        }`}
                      >
                        <Flame className="w-3 h-3 text-[#F59E0B]" />
                        Chuỗi {correctStreak}
                      </span>
                    )}
                    <span>
                      Điểm: {chapterPoints}/
                      {activeQuestions.reduce((sum, q) => sum + q.points, 0)}
                    </span>
                  </div>
                </div>
                <div className="relative w-full h-2.5 rounded-full bg-[#151210]/90 border border-[#D97706]/25 overflow-hidden">
                  <div
                    className="relative h-full bg-gradient-to-r from-[#9A2E20] via-[#C2410C] to-[#F59E0B] transition-all duration-300 overflow-hidden"
                    style={{
                      width: `${((questionIndex + (selectedOption !== null ? 1 : 0)) / Math.max(1, activeQuestions.length)) * 100}%`
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-progress-sheen"
                    />
                  </div>
                  {showThreeTierStrip &&
                    activeQuestions.length > 0 &&
                    activeQuestions.map((q, idx) => {
                      if (
                        idx === 0 ||
                        q.difficultyTier === activeQuestions[idx - 1]?.difficultyTier
                      ) {
                        return null;
                      }
                      const pct = (idx / activeQuestions.length) * 100;
                      return (
                        <div
                          key={`tier-mark-${idx}`}
                          aria-hidden="true"
                          className="absolute top-0 bottom-0 w-0.5 bg-[#FDE68A]/70 z-10"
                          style={{ left: `${pct}%` }}
                        />
                      );
                    })}
                </div>
              </div>

              {/* Question Card */}
              <div className="rounded-xl glass-card-dark p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#A8A29E]">
                    {currentQuestion.difficultyTier && (
                      <>
                        <span
                          className="font-semibold"
                          style={{
                            color:
                              currentQuestion.difficultyTier === 'hieu-biet'
                                ? '#86EFAC'
                                : currentQuestion.difficultyTier === 'con-dan'
                                  ? '#F59E0B'
                                  : '#FCA5A5'
                          }}
                        >
                          Cấp bậc: {QUESTION_TIER_MAP[currentQuestion.difficultyTier].name}
                        </span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span className="text-[#E7E0D3] font-semibold">{currentQuestion.typeLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentQuestion.provenance}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">+{currentQuestion.points} điểm</span>
                  </div>

                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#FBF9F5] leading-snug">
                    {currentQuestion.prompt}
                  </h2>

                  {currentQuestion.nativeTerms &&
                    currentQuestion.nativeTerms.some((t) => t.showWithPrompt) && (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-xs leading-relaxed">
                        {currentQuestion.nativeTerms
                          .filter((t) => t.showWithPrompt)
                          .map((item) => (
                            <span
                              key={`${item.language}-${item.term}`}
                              className="inline-flex flex-wrap items-baseline gap-1 text-[#D6CEBE]"
                            >
                              <span className="italic font-medium text-[#FDE68A]">
                                {item.term}
                              </span>
                              <span className="text-[11px] text-[#A8A29E]">
                                ({item.language}: {item.meaning})
                              </span>
                            </span>
                          ))}
                      </div>
                    )}
                </div>

                {currentQuestion.visualAid && currentQuestion.visualAid.kind !== 'pattern' && (
                  <div className="p-4 rounded-lg border border-[#3A3430] bg-[#F7F4EE] text-[#1C1917] space-y-2.5">
                    {currentQuestion.visualAid.kind === 'architecture' && (
                      <ArchitectureDiagram
                        architectureType={
                          ETHNIC_GROUP_MAP[currentQuestion.visualAid.ethnicId].architectureType
                        }
                        accentHex={ETHNIC_GROUP_MAP[currentQuestion.visualAid.ethnicId].accentHex}
                      />
                    )}
                    {currentQuestion.visualAid.kind === 'instrument' && (
                      <div className="space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <p className="text-xs text-[#44403C]">
                            Nghe âm thanh nhạc cụ để gợi nhớ vùng văn hóa này.
                          </p>
                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                audioEngine.playInstrumentMotif(
                                  currentQuestion.visualAid!.ethnicId
                                );
                                setShowQuizAudioSubtitle(true);
                              }}
                              disabled={isMuted}
                              className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium min-h-[40px] ${
                                isMuted
                                  ? 'bg-[#DDD5C7] text-[#57534E] cursor-not-allowed'
                                  : 'bg-[#1C1917] hover:bg-[#292524] text-[#FBF9F5] cursor-pointer'
                              }`}
                            >
                              <Volume2 className="w-4 h-4" />
                              {isMuted ? 'Đang tắt âm' : 'Nghe âm sắc'}
                            </button>

                            <button
                              type="button"
                              onClick={() => setShowQuizAudioSubtitle((prev) => !prev)}
                              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#D6CEBE] bg-[#FBF9F5] hover:bg-[#EFEAE0] text-xs font-medium text-[#1C1917] cursor-pointer min-h-[40px]"
                            >
                              <Captions className="w-3.5 h-3.5 text-[#9A2E20]" />
                              {showQuizAudioSubtitle ? 'Ẩn phụ đề' : 'Phụ đề'}
                            </button>
                          </div>
                        </div>

                        {showQuizAudioSubtitle &&
                          INSTRUMENT_AUDIO_PROFILE_MAP[currentQuestion.visualAid.ethnicId] && (
                            <div className="rounded-md border border-[#DDD5C7] bg-[#FBF9F5] p-3 space-y-1">
                              <p className="text-[11px] font-mono uppercase tracking-wider text-[#9A2E20]">
                                {
                                  INSTRUMENT_AUDIO_PROFILE_MAP[currentQuestion.visualAid.ethnicId]
                                    .ethnicLanguageLabel
                                }
                              </p>
                              <p className="font-serif italic text-sm text-[#1C1917]">
                                {
                                  INSTRUMENT_AUDIO_PROFILE_MAP[currentQuestion.visualAid.ethnicId]
                                    .quizClueSafeSubtitle.ethnicPhonetic
                                }
                              </p>
                              <p className="text-xs text-[#44403C]">
                                {
                                  INSTRUMENT_AUDIO_PROFILE_MAP[currentQuestion.visualAid.ethnicId]
                                    .quizClueSafeSubtitle.vietnameseAcousticDesc
                                }
                              </p>
                            </div>
                          )}
                      </div>
                    )}
                    <p className="text-xs text-[#57534E] italic">
                      {currentQuestion.visualAid.caption}
                    </p>
                  </div>
                )}

                <div className="space-y-3">
                  {currentQuestion.options.map((optText, idx) => {
                    const letter = OPTION_LETTERS[idx] || String(idx + 1);
                    const isPicked = selectedOption === idx;
                    const isCorrectOpt = idx === currentQuestion.correctIndex;
                    const hasAnswered = selectedOption !== null;

                    let styleClass =
                      'border-[#D97706]/28 bg-[#141210]/82 hover:bg-[#231D19] hover:border-[#F59E0B]/60 text-[#FBF9F5] btn-glow-amber';
                    if (hasAnswered) {
                      if (isCorrectOpt) {
                        styleClass = 'border-[#4D7C5F] bg-[#1E3A2F]/90 text-[#FBF9F5]';
                      } else if (isPicked && !isCorrectOpt) {
                        styleClass = 'border-[#DC2626] bg-[#5C1D1A]/90 text-[#FBF9F5]';
                      } else {
                        styleClass = 'border-[#3A3430]/70 bg-[#141210]/55 text-[#A8A29E]';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={hasAnswered}
                        onClick={() => handleSelectAnswer(idx)}
                        className={`w-full text-left px-4 py-3.5 rounded-lg border transition-all duration-150 flex items-start gap-3 min-h-[52px] ${
                          hasAnswered ? 'cursor-default' : 'cursor-pointer'
                        } ${styleClass}`}
                      >
                        <span className="font-mono text-xs font-bold w-6 h-6 rounded bg-black/35 text-[#F59E0B] shrink-0 mt-0.5 flex items-center justify-center border border-white/10">
                          {letter}
                        </span>
                        <span className="text-sm sm:text-[15px] leading-relaxed flex-1">
                          {optText}
                        </span>
                        {hasAnswered && isCorrectOpt && (
                          <CheckCircle2 className="w-5 h-5 text-[#86EFAC] shrink-0 mt-0.5" />
                        )}
                        {hasAnswered && isPicked && !isCorrectOpt && (
                          <XCircle className="w-5 h-5 text-[#FCA5A5] shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="p-5 rounded-lg border border-[#44403C] bg-[#1C1917] space-y-3">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      {selectedOption === currentQuestion.correctIndex ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-[#86EFAC]" />
                          <span className="text-[#86EFAC]">
                            Chính xác · +{currentQuestion.points} điểm
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-[#FCA5A5]" />
                          <span className="text-[#FCA5A5]">
                            Chưa chính xác · Đáp án đúng là phương án{' '}
                            {OPTION_LETTERS[currentQuestion.correctIndex]}
                          </span>
                        </>
                      )}
                    </div>

                    <p className="text-sm text-[#E7E0D3] leading-relaxed">
                      {currentQuestion.explanation}
                    </p>

                    {currentQuestion.nativeTerms &&
                      currentQuestion.nativeTerms.some((t) => !t.showWithPrompt) && (
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs leading-relaxed">
                          <span className="text-[11px] text-[#A8A29E]">Thuật ngữ bản địa:</span>
                          {currentQuestion.nativeTerms
                            .filter((t) => !t.showWithPrompt)
                            .map((item) => (
                              <span
                                key={`${item.language}-${item.term}`}
                                className="inline-flex flex-wrap items-baseline gap-1 text-[#D6CEBE]"
                              >
                                <span className="italic font-medium text-[#FDE68A]">
                                  {item.term}
                                </span>
                                <span className="text-[11px] text-[#A8A29E]">
                                  ({item.language}: {item.meaning})
                                </span>
                              </span>
                            ))}
                        </div>
                      )}

                    <p className="text-xs text-[#A8A29E]">
                      Nguồn kiểm chứng: {currentQuestion.sourceCitation}
                    </p>

                    <div className="pt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-[#FBF9F5] text-sm font-medium cursor-pointer min-h-[44px] border border-[#F59E0B]/35 btn-glow-primary"
                      >
                        {questionIndex + 1 < activeQuestions.length
                          ? currentQuestion.difficultyTier &&
                            activeQuestions[questionIndex + 1]?.difficultyTier &&
                            activeQuestions[questionIndex + 1].difficultyTier !==
                              currentQuestion.difficultyTier
                            ? `Sang Cấp bậc ${
                                QUESTION_TIER_MAP[
                                  activeQuestions[questionIndex + 1].difficultyTier!
                                ].name
                              }`
                            : 'Câu tiếp theo'
                          : quizMode === 'TIERED'
                            ? 'Xem kết quả'
                            : 'Hoàn thành chương'}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {quizMode === 'CHAPTER' && (
                  <BrocadeDivider
                    accentHex={activeLocality.highlightColor}
                    secondaryHex="#FDE68A"
                  />
                )}
              </div>
            </div>
          )}

          {/* SCREEN 3B: LEVEL TRANSITION */}
          {screen === 'LEVEL_TRANSITION' && transitionPayload && (
            <Suspense
              fallback={
                <div className="py-16 text-center text-sm text-[#D6CEBE]">
                  Đang chuyển cấp bậc...
                </div>
              }
            >
              <LevelTransitionOverlay
                completedTier={transitionPayload.completedTier}
                nextTier={transitionPayload.nextTier}
                chapterTitle={
                  quizMode === 'TIERED'
                    ? 'Thi nhanh Tây Quảng Ngãi'
                    : `Chương 0${activeLocality.chapterNumber}: ${activeLocality.mapLabel}`
                }
                tierCorrectCount={transitionPayload.tierCorrectCount}
                tierTotalCount={transitionPayload.tierTotalCount}
                tierEarnedPoints={transitionPayload.tierEarnedPoints}
                initialScene={transitionPayload.initialScene}
                onContinue={handleContinueFromTransition}
              />
            </Suspense>
          )}

          {/* SCREEN 3C: GRAND FINALE */}
          {screen === 'GRAND_FINALE' && (
            <Suspense
              fallback={
                <div className="py-16 text-center text-sm text-[#D6CEBE]">
                  Đang tải Vinh danh...
                </div>
              }
            >
              <GrandFinaleCeremony
                totalScore={totalScore}
                onReplayAnimation={() => audioEngine.playUnlockFanfare()}
                onOpenCampfireGame={onOpenCampfireGame}
                onContinue={() => {
                  if (activeQuestions.length > 0) {
                    setScreen('CHAPTER_COMPLETE');
                  } else {
                    setScreen('TITLE_MENU');
                  }
                }}
                continueLabel={
                  activeQuestions.length > 0 ? 'Xem tổng kết chương' : 'Về Bản đồ'
                }
              />
            </Suspense>
          )}

          {/* SCREEN 4: CHAPTER COMPLETE */}
          {screen === 'CHAPTER_COMPLETE' && (
            <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-5">
              <div className="rounded-xl glass-card-dark border-[#4D7C5F]/75 p-6 space-y-5">
                <div className="space-y-1.5">
                  <p className="font-mono text-xs text-[#86EFAC] uppercase tracking-wider">
                    Hoàn thành Chương 0{activeLocality.chapterNumber}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FBF9F5]">
                    {activeLocality.name}
                  </h2>
                  <p className="text-sm font-semibold text-[#F59E0B]">
                    {chapterCorrectIds.length >= Math.ceil(activeQuestions.length * 0.8)
                      ? 'Danh hiệu: Bậc thầy văn hóa'
                      : chapterCorrectIds.length >= Math.ceil(activeQuestions.length * 0.5)
                        ? 'Danh hiệu: Người con am hiểu'
                        : 'Danh hiệu: Người bạn đại ngàn'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-[#1C1917] border border-[#3A3430]">
                  <div>
                    <span className="text-xs text-[#A8A29E] block">Điểm lượt này</span>
                    <span className="font-mono text-2xl font-semibold text-[#F59E0B] tabular-nums">
                      +{chapterPoints}
                      <span className="text-xs text-[#A8A29E] font-normal">
                        /{activeQuestions.reduce((sum, q) => sum + q.points, 0)}
                      </span>
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-[#A8A29E] block">Trả lời đúng</span>
                    <span className="font-mono text-2xl font-semibold text-[#FBF9F5] tabular-nums">
                      {chapterCorrectIds.length}/{activeQuestions.length}{' '}
                      <span className="text-xs text-[#86EFAC] font-normal">
                        (
                        {activeQuestions.length > 0
                          ? Math.round((chapterCorrectIds.length / activeQuestions.length) * 100)
                          : 0}
                        %)
                      </span>
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {QUESTION_TIERS.map((tier) => {
                    const tierQs = activeQuestions.filter(
                      (q) => q.difficultyTier === tier.id
                    );
                    const correctInRun = tierQs.filter((q) =>
                      chapterCorrectIds.includes(q.id)
                    ).length;

                    return (
                      <div
                        key={tier.id}
                        className="p-3 rounded-lg border border-[#3A3430] bg-[#1C1917]"
                      >
                        <p className="font-serif text-sm font-semibold text-[#FBF9F5]">
                          {tier.name}
                        </p>
                        <p className="font-mono text-xs text-[#F59E0B] mt-1 tabular-nums">
                          {correctInRun}/{tierQs.length} câu
                        </p>
                      </div>
                    );
                  })}
                </div>

                {progress.completedLocalityIds.length >= LOCALITIES.length && (
                  <div className="p-4 rounded-lg border border-[#D97706]/40 bg-[#1C1917] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#F59E0B]">
                      Người giữ lửa của Đại Ngàn · 7/7 chương
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          audioEngine.playUnlockFanfare();
                          setScreen('GRAND_FINALE');
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#9A2E20] hover:bg-[#B23525] text-[#FBF9F5] text-xs font-medium cursor-pointer"
                      >
                        <Flame className="w-3.5 h-3.5" />
                        Vinh danh 7 chim
                      </button>
                      <button
                        type="button"
                        onClick={onOpenCampfireGame}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#1E3A2F] hover:bg-[#264A3C] text-[#FDE68A] text-xs font-medium cursor-pointer"
                      >
                        <Flame className="w-3.5 h-3.5 text-[#F59E0B]" />
                        Múa Xoang 2D
                      </button>
                    </div>
                  </div>
                )}

                {chapterSummaryMeta.newlyUnlockedLocalityId && (
                  <div className="p-3.5 rounded-lg border border-[#4D7C5F] bg-[#1E3A2F]/50 text-xs sm:text-sm text-[#E7E0D3]">
                    Mở khóa:{' '}
                    <strong className="text-white">
                      {LOCALITY_MAP[chapterSummaryMeta.newlyUnlockedLocalityId]?.name}
                    </strong>
                  </div>
                )}

                {chapterSummaryMeta.newlyUnlockedAchievements.length > 0 && (
                  <div className="p-3.5 rounded-lg border border-[#D97706]/50 bg-[#292524] flex flex-wrap items-center gap-3">
                    <Award className="w-5 h-5 text-[#F59E0B] shrink-0" />
                    <div className="text-xs text-[#FDE68A]">
                      {chapterSummaryMeta.newlyUnlockedAchievements
                        .map((id) => ACHIEVEMENTS.find((a) => a.id === id)?.title)
                        .filter(Boolean)
                        .join(' · ')}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {nextChapter && (
                    <button
                      type="button"
                      onClick={() => startChapterStudy(nextChapter.id)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-[#FBF9F5] text-sm font-medium cursor-pointer min-h-[44px]"
                    >
                      Chương {nextChapter.chapterNumber}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={beginQuestions}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-[#57534E] hover:bg-[#292524] text-[#FBF9F5] text-sm font-medium cursor-pointer min-h-[44px]"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Làm lại
                  </button>

                  <button
                    type="button"
                    onClick={() => setScreen('TITLE_MENU')}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-[#57534E] hover:bg-[#292524] text-[#D6CEBE] text-sm font-medium cursor-pointer min-h-[44px]"
                  >
                    Bản đồ
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 5: TIERED COMPLETE */}
          {screen === 'TIERED_COMPLETE' && (
            <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-5">
              <div className="rounded-xl glass-card-dark border-[#4D7C5F]/75 p-6 space-y-5">
                <div className="space-y-1.5">
                  <p className="font-mono text-xs text-[#86EFAC] uppercase tracking-wider">
                    {tierScope === 'ALL'
                      ? `Hoàn thành ${activeQuestions.length} câu liên vùng`
                      : `Cấp bậc ${QUESTION_TIER_MAP[tierScope].name}`}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FBF9F5]">
                    {tierScope === 'ALL'
                      ? chapterCorrectIds.length >= Math.ceil(activeQuestions.length * 0.8)
                        ? 'Bậc thầy Di sản'
                        : chapterCorrectIds.length >= Math.ceil(activeQuestions.length * 0.5)
                          ? 'Con dân Am hiểu'
                          : 'Hiểu biết Văn hóa'
                      : QUESTION_TIER_MAP[tierScope].name}
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-[#1C1917] border border-[#3A3430]">
                  <div>
                    <span className="text-xs text-[#A8A29E] block">Điểm đạt được</span>
                    <span className="font-mono text-2xl font-semibold text-[#F59E0B] tabular-nums">
                      +{chapterPoints}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-[#A8A29E] block">Trả lời đúng</span>
                    <span className="font-mono text-2xl font-semibold text-[#FBF9F5] tabular-nums">
                      {chapterCorrectIds.length}/{activeQuestions.length}
                    </span>
                  </div>
                </div>

                <div
                  className={`grid gap-2.5 ${
                    tierScope === 'ALL' ? 'grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {(tierScope === 'ALL'
                    ? QUESTION_TIERS
                    : QUESTION_TIERS.filter((tier) => tier.id === tierScope)
                  ).map((tier) => {
                    const tierQs = activeQuestions.filter(
                      (q) => q.difficultyTier === tier.id
                    );
                    const correctInRun = tierQs.filter((q) =>
                      chapterCorrectIds.includes(q.id)
                    ).length;

                    return (
                      <div
                        key={tier.id}
                        className="p-3 rounded-lg border border-[#3A3430] bg-[#1C1917]"
                      >
                        <p className="font-serif text-sm font-semibold text-[#FBF9F5]">
                          {tier.name}
                        </p>
                        <p className="font-mono text-xs text-[#F59E0B] mt-1 tabular-nums">
                          {correctInRun}/{tierQs.length} câu
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => startTieredQuiz(tierScope)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-[#FBF9F5] text-sm font-medium cursor-pointer min-h-[44px]"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Làm lại
                  </button>

                  {tierScope !== 'ALL' && (
                    <button
                      type="button"
                      onClick={() => startTieredQuiz('ALL')}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-[#57534E] hover:bg-[#292524] text-[#FBF9F5] text-sm font-medium cursor-pointer min-h-[44px]"
                    >
                      Thi {TIERED_QUIZ_QUESTIONS.length} câu
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setScreen('TITLE_MENU')}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-[#57534E] hover:bg-[#292524] text-[#D6CEBE] text-sm font-medium cursor-pointer min-h-[44px]"
                  >
                    Bản đồ
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
