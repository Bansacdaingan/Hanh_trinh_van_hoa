import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Captions,
  ChevronDown,
  ChevronUp,
  History,
  Music,
  Play,
  ScrollText,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useVisualEffects } from '../contexts/VisualEffectsContext';
import { ETHNIC_BROCADE_PHOTO_MAP } from '../data/ethnicBrocadePhotos';
import { ETHNIC_FOLKLORE_MAP } from '../data/ethnicFolklore';
import { ETHNIC_GROUPS, ETHNIC_GROUP_MAP } from '../data/ethnicGroups';
import { INSTRUMENT_AUDIO_PROFILE_MAP } from '../data/instrumentAudioProfiles';
import type { EthnicGroupId } from '../types/cultural';
import { audioEngine, type SubtitleCue } from '../utils/audioEngine';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrocadeDivider } from './BrocadeVisuals';
import { CinematicBackdropStage } from './CinematicBackdropStage';

export type FolkloreFocusTab = 'all' | 'instruments' | 'songs' | 'history-epic';

interface EthnicFolkloreModalProps {
  open: boolean;
  initialEthnicId?: EthnicGroupId;
  initialFocus?: FolkloreFocusTab;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenEpicBook?: (ethnicId: EthnicGroupId) => void;
  onClose: () => void;
}

function buildSongSubtitleCues(
  melodyNotes: Array<{ gap: number }>,
  lineCount: number
): SubtitleCue[] {
  if (lineCount <= 0 || melodyNotes.length === 0) return [];
  const totalSec = melodyNotes.reduce((sum, n) => sum + n.gap, 0);
  const totalMs = Math.max(1200, Math.round(totalSec * 1000));
  return Array.from({ length: lineCount }, (_, index) => ({
    index,
    startMs: Math.round((index / lineCount) * totalMs)
  }));
}

export const EthnicFolkloreModal: React.FC<EthnicFolkloreModalProps> = ({
  open,
  initialEthnicId = 'xo-dang',
  initialFocus = 'all',
  isMuted,
  onToggleMute,
  onOpenEpicBook,
  onClose
}) => {
  const framerReducedMotion = useReducedMotion();
  const { isReduced } = useVisualEffects();
  const prefersReducedMotion = Boolean(framerReducedMotion || isReduced);
  const [selectedEthnicId, setSelectedEthnicId] = useState<EthnicGroupId>(initialEthnicId);
  const [focusTab, setFocusTab] = useState<FolkloreFocusTab>(initialFocus);
  const [showEthnicSubtitles, setShowEthnicSubtitles] = useState(true);

  const [playingSongId, setPlayingSongId] = useState<string | null>(null);
  const [activeSongLine, setActiveSongLine] = useState<number>(0);
  const [songProgressPct, setSongProgressPct] = useState<number>(0);

  const [playingInstrument, setPlayingInstrument] = useState(false);
  const [activeInstrumentPhase, setActiveInstrumentPhase] = useState<number>(0);
  const [instrumentProgressPct, setInstrumentProgressPct] = useState<number>(0);
  const [expandedDetails, setExpandedDetails] = useState<Record<string, boolean>>({});

  const toggleDetail = (key: string) => {
    setExpandedDetails((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  useEffect(() => {
    if (open) {
      setSelectedEthnicId(initialEthnicId);
      setFocusTab(initialFocus);
    } else {
      audioEngine.stopFolkPreview();
      setPlayingSongId(null);
      setPlayingInstrument(false);
      setSongProgressPct(0);
      setInstrumentProgressPct(0);
    }
  }, [open, initialEthnicId, initialFocus]);

  useEffect(() => {
    return () => {
      audioEngine.stopFolkPreview();
    };
  }, []);

  const group = ETHNIC_GROUP_MAP[selectedEthnicId] || ETHNIC_GROUPS[0];
  const brocadePhoto = ETHNIC_BROCADE_PHOTO_MAP[group.id];
  const record = ETHNIC_FOLKLORE_MAP[group.id];
  const instrumentProfile = INSTRUMENT_AUDIO_PROFILE_MAP[group.id];

  const stopAllAudio = useMemo(
    () => () => {
      audioEngine.stopFolkPreview();
      setPlayingSongId(null);
      setActiveSongLine(0);
      setSongProgressPct(0);
      setPlayingInstrument(false);
      setActiveInstrumentPhase(0);
      setInstrumentProgressPct(0);
    },
    []
  );

  if (!open) return null;

  const handleSelectEthnic = (id: EthnicGroupId) => {
    stopAllAudio();
    setExpandedDetails({});
    setSelectedEthnicId(id);
  };

  const handleTogglePlayInstrument = () => {
    if (playingInstrument) {
      stopAllAudio();
      return;
    }

    stopAllAudio();
    if (isMuted) {
      onToggleMute();
    }

    setPlayingInstrument(true);
    setActiveInstrumentPhase(0);
    setInstrumentProgressPct(4);

    audioEngine.playInstrumentShowcase(group.id, {
      onSubtitleStep: (idx) => setActiveInstrumentPhase(idx),
      onProgress: (pct) => setInstrumentProgressPct(pct),
      onComplete: () => {
        setPlayingInstrument(false);
        setActiveInstrumentPhase(0);
        setInstrumentProgressPct(0);
      }
    });
  };

  const handleTogglePlaySong = (songId: string) => {
    if (playingSongId === songId) {
      stopAllAudio();
      return;
    }

    const song = record.folkSongs.find((s) => s.id === songId);
    if (!song) return;

    stopAllAudio();
    if (isMuted) {
      onToggleMute();
    }

    const cues = buildSongSubtitleCues(song.melodyNotes, song.lyricExcerpt.length);
    setPlayingSongId(songId);
    setActiveSongLine(0);
    setSongProgressPct(4);

    audioEngine.playFolkMelody(
      song.melodyNotes,
      song.waveType,
      () => {
        setPlayingSongId((curr) => (curr === songId ? null : curr));
        setActiveSongLine(0);
        setSongProgressPct(0);
      },
      {
        ethnicId: group.id,
        subtitleCues: cues,
        onSubtitleStep: (idx) => setActiveSongLine(idx),
        onProgress: (pct) => setSongProgressPct(pct)
      }
    );
  };

  const handleClose = () => {
    stopAllAudio();
    onClose();
  };

  const showInstruments = focusTab === 'all' || focusTab === 'instruments';
  const showSongs = focusTab === 'all' || focusTab === 'songs';
  const showHistoryEpic = focusTab === 'all' || focusTab === 'history-epic';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#120F0D] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="folklore-archive-title"
    >
      <CinematicBackdropStage
        scene="village-hearth"
        ethnicAccentHex={group.accentHex}
        fixed
      />

      {/* Top Sticky Museum Navigation Bar */}
      <div className="sticky top-0 z-20 bg-[#161210]/90 backdrop-blur-md border-b border-[#D97706]/30 px-4 sm:px-6 min-h-[56px] py-2 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <ScrollText className="w-4 h-4 text-[#F59E0B] shrink-0" />
          <span
            id="folklore-archive-title"
            className="font-serif text-sm sm:text-base font-semibold text-[#FDE68A] truncate"
          >
            Âm Thanh Nhạc Cụ · Dân Ca Phụ Đề Tiếng Dân Tộc &amp; Sử Thi 7 Dân Tộc
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowEthnicSubtitles((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-medium cursor-pointer whitespace-nowrap min-h-[38px] ${
              showEthnicSubtitles
                ? 'border-[#F59E0B]/70 bg-[#292016] text-[#FDE68A]'
                : 'border-[#44403C] bg-[#1C1917] text-[#D6CEBE] hover:bg-[#292524]'
            }`}
            aria-pressed={showEthnicSubtitles}
          >
            <Captions className="w-4 h-4 text-[#F59E0B]" />
            <span>{showEthnicSubtitles ? 'Phụ đề dân tộc: Bật' : 'Phụ đề dân tộc: Tắt'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (!isMuted) {
                stopAllAudio();
              }
              onToggleMute();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#44403C] hover:bg-[#292524] text-xs font-medium text-[#E7E0D3] cursor-pointer whitespace-nowrap min-h-[38px]"
            aria-label={isMuted ? 'Bật âm thanh nghe dân ca' : 'Tắt âm thanh'}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-[#FCA5A5]" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#F59E0B]" />
            )}
            <span className="hidden sm:inline">{isMuted ? 'Đang tắt âm' : 'Âm thanh bật'}</span>
          </button>

          <button
            type="button"
            onClick={handleClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#44403C] hover:bg-[#292524] text-xs font-medium text-[#FBF9F5] cursor-pointer whitespace-nowrap min-h-[38px]"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Quay lại (Esc)</span>
            <span className="sm:hidden">Đóng</span>
          </button>
        </div>
      </div>

      {/* Ethnic Selector Rail + Section Filter */}
      <div className="relative z-10 border-b border-[#D97706]/25 bg-[#151210]/85 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-xs uppercase tracking-[0.14em] text-[#A8A29E] font-mono">
              Chọn 1 trong 7 cộng đồng dân tộc Tây Quảng Ngãi
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'Toàn bộ hồ sơ' },
                  { id: 'instruments', label: 'Âm thanh Nhạc cụ' },
                  { id: 'songs', label: 'Dân ca & Phụ đề' },
                  { id: 'history-epic', label: 'Lịch sử & Sử thi' }
                ] as const
              ).map((tab) => {
                const active = focusTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFocusTab(tab.id)}
                    className={`px-3 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[38px] ${
                      active
                        ? 'bg-[#9A2E20] text-[#FBF9F5]'
                        : 'border border-[#3A3430] bg-[#24201E] text-[#D6CEBE] hover:bg-[#2E2926]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {ETHNIC_GROUPS.map((eth) => {
              const selected = eth.id === group.id;
              return (
                <button
                  key={eth.id}
                  type="button"
                  onClick={() => handleSelectEthnic(eth.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[42px] ${
                    selected
                      ? 'border-[#F59E0B] bg-[#292016] text-[#FDE68A]'
                      : 'border-[#3A3430] bg-[#221F1D] text-[#E7E0D3] hover:bg-[#2B2623]'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-sm shrink-0 border border-white/30"
                    style={{ backgroundColor: eth.accentHex }}
                    aria-hidden="true"
                  />
                  <span className="font-serif text-sm">{eth.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Curatorial Reading Canvas */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 py-7 sm:py-10 space-y-8 text-[#FBF9F5] animate-scene-enter">
        {/* Visual Hero Banner for Active Ethnic Group */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono uppercase tracking-[0.14em] text-[#F59E0B]">
            <span>{group.name}</span>
            <span className="text-[#57534E]" aria-hidden="true">·</span>
            <span className="text-[#D6CEBE]">{record.regionLabel}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-3">
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FBF9F5] leading-tight [text-wrap:balance]">
                {group.name} · {group.signatureInstrument.name}
              </h1>
              <p className="text-xs sm:text-sm text-[#D6CEBE] font-mono">
                {group.autonym} · {group.languageFamily}
              </p>

              {brocadePhoto && (
                <div className="pt-1">
                  <div
                    className={`w-full h-44 sm:h-48 overflow-hidden rounded-lg border border-[#D97706]/40 ${
                      brocadePhoto.bgClass || 'bg-[#141210]'
                    }`}
                  >
                    <img
                      src={resolveAssetUrl(brocadePhoto.src)}
                      alt={brocadePhoto.alt}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
              )}

              <p className="text-sm sm:text-base text-[#E7E0D3] leading-relaxed">
                {group.shortSummary}
              </p>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-2 border-t border-[#3A3430]/70">
                <span className="text-xs font-serif italic text-[#D6CEBE]">
                  {group.architectureLabel}
                </span>
                <button
                  type="button"
                  onClick={() => toggleDetail('hero')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#F59E0B] hover:underline cursor-pointer shrink-0"
                >
                  {expandedDetails.hero ? 'Thu gọn' : 'Tìm hiểu thêm'}
                  {expandedDetails.hero ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {expandedDetails.hero && (
                <div className="p-3.5 rounded-lg border border-[#3A3430] bg-[#1C1917] space-y-1.5 text-xs sm:text-sm text-[#E7E0D3] leading-relaxed animate-scene-enter">
                  <p className="font-semibold text-[#FDE68A]">{group.patternName}</p>
                  <p className="text-xs text-[#A8A29E]">{group.patternMeaning}</p>
                </div>
              )}
            </div>

            <figure className="lg:col-span-5 space-y-1.5">
              <div className="overflow-hidden rounded-xl border border-[#3A3430] bg-[#141210]">
                <img
                  src={resolveAssetUrl(group.heroImage)}
                  alt={record.heroCaption}
                  referrerPolicy="no-referrer"
                  className="w-full h-56 sm:h-64 object-cover"
                />
              </div>
              <figcaption className="text-[11px] font-serif italic text-[#A8A29E]">
                {record.heroCaption}
              </figcaption>
            </figure>
          </div>
        </header>

        <BrocadeDivider accentHex={group.accentHex} secondaryHex="#E7E0D3" />

        {/* Acoustic Instrument Showcase & Synchronized Ethnic Subtitles */}
        {showInstruments && (
          <section
            aria-labelledby="instrument-showcase-heading"
            className="rounded-xl glass-card-dark p-5 sm:p-7 space-y-5"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-[#3A3430] pb-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F59E0B]">
                  <Volume2 className="w-4 h-4" />
                  <span>Âm thanh mô phỏng vật lý nhạc cụ bản địa · {instrumentProfile.ethnicTerm}</span>
                </div>
                <h2
                  id="instrument-showcase-heading"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-[#FBF9F5]"
                >
                  {instrumentProfile.instrumentName} ({group.name})
                </h2>
                <p className="text-xs text-[#D6CEBE] max-w-2xl leading-relaxed">
                  {instrumentProfile.acousticTimbre}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleTogglePlayInstrument}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[44px] ${
                    playingInstrument
                      ? 'bg-[#F59E0B] text-[#1C1917] hover:bg-[#FBBF24]'
                      : 'bg-[#9A2E20] text-[#FBF9F5] hover:bg-[#B23525]'
                  }`}
                >
                  {playingInstrument ? (
                    <>
                      <Square className="w-4 h-4 fill-current" />
                      Dừng âm thanh nhạc cụ
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      Nghe nhạc cụ &amp; phụ đề dân tộc
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Organological Profile Grid */}
            <dl className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="rounded-lg border border-[#3A3430] bg-[#1C1917] p-4 space-y-1">
                <dt className="font-mono uppercase tracking-wider text-[#F59E0B]">Phân loại âm học</dt>
                <dd className="text-[#E7E0D3] leading-relaxed">{instrumentProfile.organologyCategory}</dd>
              </div>
              <div className="rounded-lg border border-[#3A3430] bg-[#1C1917] p-4 space-y-1">
                <dt className="font-mono uppercase tracking-wider text-[#F59E0B]">Chất liệu chế tác</dt>
                <dd className="text-[#E7E0D3] leading-relaxed">{instrumentProfile.materials}</dd>
              </div>
              <div className="rounded-lg border border-[#3A3430] bg-[#1C1917] p-4 space-y-1">
                <dt className="font-mono uppercase tracking-wider text-[#F59E0B]">Kỹ thuật tạo âm</dt>
                <dd className="text-[#E7E0D3] leading-relaxed">{instrumentProfile.playingTechnique}</dd>
              </div>
            </dl>

            {/* Synchronized 3-Phase Instrument Subtitle Stage */}
            {showEthnicSubtitles && (
              <div className="rounded-xl border border-[#3A3430] bg-[#171412] p-4 sm:p-5 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#F59E0B]">
                    <Captions className="w-4 h-4" />
                    <span>{instrumentProfile.ethnicLanguageLabel}</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#A8A29E] tabular-nums">
                    {playingInstrument
                      ? `Đang phát đoạn 0${activeInstrumentPhase + 1}/0${instrumentProfile.showcaseSubtitles.length}`
                      : 'Nhấn nghe để xem phụ đề chạy khớp từng hồi âm'}
                  </span>
                </div>

                {playingInstrument && (
                  <div className="w-full h-1.5 rounded-full bg-[#292524] overflow-hidden">
                    <div
                      className={`h-full bg-[#F59E0B] ${
                        prefersReducedMotion ? '' : 'transition-all duration-150'
                      }`}
                      style={{ width: `${instrumentProgressPct}%` }}
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {instrumentProfile.showcaseSubtitles.map((phase) => {
                    const isCurrent = playingInstrument && activeInstrumentPhase === phase.index;
                    return (
                      <div
                        key={phase.index}
                        className={`rounded-lg border p-3.5 space-y-1.5 transition-colors ${
                          isCurrent
                            ? 'border-[#F59E0B] bg-[#292016]'
                            : 'border-[#3A3430] bg-[#1E1B18]'
                        }`}
                      >
                        <p className="text-[11px] font-mono uppercase tracking-wider text-[#F59E0B]">
                          {phase.phaseLabel}
                        </p>
                        <p
                          className={`font-serif italic text-sm leading-relaxed ${
                            isCurrent ? 'text-[#FDE68A] font-semibold' : 'text-[#FDE68A]/90'
                          }`}
                        >
                          {phase.ethnicLine}
                        </p>
                        <p className="text-xs text-[#FBF9F5] leading-relaxed">
                          {phase.vietnameseLine}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Two-Column Content Grid (Folk Songs & History/Epics) */}
        {(showSongs || showHistoryEpic) && (
          <div
            className={`grid grid-cols-1 gap-8 items-start ${
              showSongs && showHistoryEpic ? 'lg:grid-cols-12' : ''
            }`}
          >
            {/* Folk Songs & Interactive Acoustic + Bilingual Subtitles */}
            {showSongs && (
              <section
                aria-labelledby="folklore-songs-heading"
                className={`${
                  showSongs && showHistoryEpic
                    ? 'lg:col-span-5 lg:sticky lg:top-20'
                    : 'max-w-3xl mx-auto w-full'
                } space-y-5`}
              >
                <div className="border-b border-[#3A3430] pb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F59E0B]">
                    <Music className="w-4 h-4" />
                    Dân ca {group.name} ({record.folkSongs.length} bài)
                  </div>
                </div>

                <div className="space-y-4">
                  {record.folkSongs.map((song, idx) => {
                    const isPlaying = playingSongId === song.id;
                    const showSongMeta = Boolean(expandedDetails[`song-${song.id}`]);
                    return (
                      <article
                        key={song.id}
                        className={`rounded-xl border p-4 sm:p-5 space-y-3.5 transition-colors glass-card-dark ${
                          isPlaying
                            ? 'border-[#F59E0B]/75'
                            : 'border-[#D97706]/25'
                        }`}
                      >
                        <div>
                          <span className="text-[11px] font-mono uppercase tracking-wider text-[#F59E0B]">
                            0{idx + 1} · {song.genre}
                          </span>
                          <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#FBF9F5]">
                            {song.title}
                          </h3>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleTogglePlaySong(song.id)}
                              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
                                isPlaying
                                  ? 'bg-[#F59E0B] text-[#1C1917] hover:bg-[#FBBF24]'
                                  : 'bg-[#9A2E20] text-[#FBF9F5] hover:bg-[#B23525]'
                              }`}
                            >
                              {isPlaying ? (
                                <>
                                  <Square className="w-3.5 h-3.5 fill-current" />
                                  Dừng
                                </>
                              ) : (
                                <>
                                  <Play className="w-3.5 h-3.5 fill-current" />
                                  Nghe dân ca
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                stopAllAudio();
                                if (isMuted) onToggleMute();
                                audioEngine.playInstrumentMotif(group.id);
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#44403C] bg-[#1C1917] hover:bg-[#2E2926] text-xs font-medium text-[#E7E0D3] cursor-pointer whitespace-nowrap min-h-[40px]"
                            >
                              <Volume2 className="w-3.5 h-3.5 text-[#F59E0B]" />
                              {group.signatureInstrument.name}
                            </button>
                          </div>

                          {isPlaying && (
                            <span className="text-[11px] font-mono text-[#F59E0B] tabular-nums">
                              {activeSongLine + 1}/{song.lyricExcerpt.length}
                            </span>
                          )}
                        </div>

                        {isPlaying && (
                          <div className="w-full h-1.5 rounded-full bg-[#1C1917] overflow-hidden">
                            <div
                              className={`h-full bg-[#F59E0B] ${
                                prefersReducedMotion ? '' : 'transition-all duration-150'
                              }`}
                              style={{ width: `${songProgressPct}%` }}
                            />
                          </div>
                        )}

                        <div className="border-y border-[#3A3430] py-3 space-y-2">
                          {song.lyricExcerpt.map((vnLine, lIdx) => {
                            const ethnicLine = song.ethnicLyricLines[lIdx] || '';
                            const isActiveLine = isPlaying && activeSongLine === lIdx;
                            return (
                              <div
                                key={lIdx}
                                className={`rounded-lg px-3 py-1.5 transition-colors ${
                                  isActiveLine
                                    ? 'bg-[#312416] border border-[#F59E0B]/70'
                                    : 'bg-[#1C1917]/65 border border-transparent'
                                }`}
                              >
                                {showEthnicSubtitles && ethnicLine && (
                                  <p
                                    className={`font-serif italic text-sm leading-snug ${
                                      isActiveLine ? 'text-[#FDE68A] font-semibold' : 'text-[#FDE68A]/90'
                                    }`}
                                  >
                                    “{ethnicLine}”
                                  </p>
                                )}
                                <p className="text-xs sm:text-sm text-[#E7E0D3] mt-0.5">
                                  {vnLine}
                                </p>
                              </div>
                            );
                          })}
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] text-[#A8A29E] truncate">
                            {song.occasion}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleDetail(`song-${song.id}`)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#F59E0B] hover:underline shrink-0 cursor-pointer"
                          >
                            {showSongMeta ? 'Thu gọn' : 'Tìm hiểu thêm'}
                            {showSongMeta ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>

                        {showSongMeta && (
                          <div className="text-xs text-[#D6CEBE] space-y-1 pt-2 border-t border-[#3A3430] animate-scene-enter">
                            <p>{song.culturalMeaning}</p>
                            <p className="text-[11px] text-[#A8A29E]">{song.sourceCitation}</p>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            {/* History, Anecdotes & Epic Storytelling (Concise Summary + Expandable) */}
            {showHistoryEpic && (
              <div
                className={`${
                  showSongs && showHistoryEpic ? 'lg:col-span-7' : 'max-w-3xl mx-auto w-full'
                } space-y-6`}
              >
                {/* Section 1: Settlement History */}
                <section
                  aria-labelledby="folklore-history-heading"
                  className="rounded-xl glass-card-dark p-5 space-y-4"
                >
                  <div className="flex items-start justify-between gap-3 border-b border-[#3A3430] pb-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F59E0B]">
                        <History className="w-4 h-4" />
                        Lịch sử &amp; Địa bàn
                      </div>
                      <h2 id="folklore-history-heading" className="font-serif text-xl sm:text-2xl font-semibold text-[#FBF9F5] mt-1">
                        {record.originAndHistory.title}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleDetail('history')}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#F59E0B] hover:underline shrink-0 cursor-pointer"
                    >
                      {expandedDetails.history ? 'Thu gọn' : 'Tìm hiểu thêm'}
                      {expandedDetails.history ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  <p className="text-sm text-[#FDE68A] leading-relaxed">
                    {record.originAndHistory.summary}
                  </p>

                  <div className="divide-y divide-[#3A3430] border-y border-[#3A3430]">
                    {record.originAndHistory.milestones.map((item, mIdx) => (
                      <div key={mIdx} className="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3">
                        <span className="sm:col-span-4 text-xs font-mono text-[#F59E0B]">
                          0{mIdx + 1} · {item.period}
                        </span>
                        <span className="sm:col-span-8 text-xs sm:text-sm text-[#D6CEBE]">
                          {item.event}
                        </span>
                      </div>
                    ))}
                  </div>

                  {expandedDetails.history && (
                    <div className="space-y-2.5 text-sm text-[#E7E0D3] leading-relaxed animate-scene-enter">
                      {record.originAndHistory.paragraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                      <p className="text-[11px] text-[#A8A29E]">
                        {record.originAndHistory.sourceCitation}
                      </p>
                    </div>
                  )}
                </section>

                {/* Section 2: Cultural Anecdotes */}
                <section aria-labelledby="folklore-anecdotes-heading" className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F59E0B]">
                    <Sparkles className="w-4 h-4" />
                    Giai thoại {group.name}
                  </div>

                  <div className="space-y-3">
                    {record.anecdotes.map((anec) => {
                      const isExpanded = Boolean(expandedDetails[`anec-${anec.id}`]);
                      return (
                        <article
                          key={anec.id}
                          className="rounded-xl border border-[#3A3430] bg-[#24201E] p-4 sm:p-5 space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-[11px] font-mono text-[#F59E0B]">{anec.setting}</p>
                              <h3 className="font-serif text-lg font-semibold text-[#FBF9F5]">
                                {anec.title}
                              </h3>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleDetail(`anec-${anec.id}`)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#F59E0B] hover:underline shrink-0 cursor-pointer"
                            >
                              {isExpanded ? 'Thu gọn' : 'Tìm hiểu thêm'}
                              {isExpanded ? (
                                <ChevronUp className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>

                          <p className="text-xs sm:text-sm text-[#FDE68A]">
                            {anec.culturalLesson}
                          </p>

                          {isExpanded && (
                            <div className="space-y-2 pt-2 border-t border-[#3A3430] text-xs sm:text-sm text-[#E7E0D3] leading-relaxed animate-scene-enter">
                              {anec.narrative.map((para, pIdx) => (
                                <p key={pIdx}>{para}</p>
                              ))}
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </section>

                {/* Section 3: Oral Epic Tradition */}
                <section
                  aria-labelledby="folklore-epic-heading"
                  className="rounded-xl glass-card-dark p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F59E0B]">
                        <BookOpen className="w-4 h-4" />
                        Sử thi · {record.epic.localGenreName}
                      </div>
                      <h2 id="folklore-epic-heading" className="font-serif text-xl sm:text-2xl font-semibold text-[#FBF9F5]">
                        {record.epic.title}
                      </h2>
                    </div>

                    {onOpenEpicBook && (
                      <button
                        type="button"
                        onClick={() => {
                          stopAllAudio();
                          onClose();
                          onOpenEpicBook(group.id);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-xs font-medium text-[#FBF9F5] cursor-pointer whitespace-nowrap min-h-[40px]"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Mở Sách 2D
                      </button>
                    )}
                  </div>

                  <blockquote className="border-y border-[#3A3430] py-3">
                    <p className="font-serif italic text-base sm:text-lg text-[#FDE68A] leading-relaxed">
                      {record.epic.keyQuote}
                    </p>
                  </blockquote>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-[#D6CEBE]">{record.epic.heroOrTheme}</span>
                    <button
                      type="button"
                      onClick={() => toggleDetail('epic')}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#F59E0B] hover:underline shrink-0 cursor-pointer"
                    >
                      {expandedDetails.epic ? 'Thu gọn' : 'Tìm hiểu thêm'}
                      {expandedDetails.epic ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {expandedDetails.epic && (
                    <div className="space-y-2.5 pt-2 border-t border-[#3A3430] text-xs sm:text-sm text-[#E7E0D3] leading-relaxed animate-scene-enter">
                      {record.epic.synopsis.map((para, sIdx) => (
                        <p key={sIdx}>{para}</p>
                      ))}
                      <p className="text-[11px] text-[#A8A29E]">{record.epic.sourceCitation}</p>
                    </div>
                  )}
                </section>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
