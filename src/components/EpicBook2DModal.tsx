import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Flame,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { ETHNIC_BROCADE_PHOTO_MAP } from '../data/ethnicBrocadePhotos';
import { ETHNIC_FOLKLORE_MAP } from '../data/ethnicFolklore';
import { ETHNIC_GROUPS } from '../data/ethnicGroups';
import type { EthnicGroupId } from '../types/cultural';
import { resolveAssetUrl } from '../utils/assetUrl';
import { audioEngine } from '../utils/audioEngine';
import { BrocadeDivider } from './BrocadeVisuals';

interface EpicBook2DModalProps {
  open: boolean;
  initialEthnicId?: EthnicGroupId;
  isMuted: boolean;
  onToggleMute: () => void;
  onRecordPlayActivity?: () => void;
  onClose: () => void;
}

const READ_EPICS_STORAGE_KEY = 'tqn_read_epics_v1';

// Spread index mapping:
// 0 = Cover & Introduction
// 1 = Table of Contents (7 Ethnic Epics)
// 2..8 = 7 Ethnic Groups (ETHNIC_GROUPS[0..6])
// 9 = Epilogue & Preservation Pledge
const TOTAL_SPREADS = 2 + ETHNIC_GROUPS.length + 1;

// Cover image shows non-brocade highland heritage panorama (villages, Nhà Rông, terraced fields)
const EPIC_BOOK_COVER_IMAGE = '/src/assets/images/hero_tay_quang_ngai_1796053462937.jpg';

export const EpicBook2DModal: React.FC<EpicBook2DModalProps> = ({
  open,
  initialEthnicId = 'xo-dang',
  isMuted,
  onToggleMute,
  onRecordPlayActivity,
  onClose
}) => {
  const initialSpread = useMemo(() => {
    const idx = ETHNIC_GROUPS.findIndex((g) => g.id === initialEthnicId);
    return idx >= 0 ? 2 + idx : 0;
  }, [initialEthnicId]);

  const [spreadIndex, setSpreadIndex] = useState<number>(initialSpread);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [showMoreStory, setShowMoreStory] = useState(false);
  const [readEthnicIds, setReadEthnicIds] = useState<EthnicGroupId[]>(() => {
    try {
      const raw = localStorage.getItem(READ_EPICS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed as EthnicGroupId[];
      }
    } catch {
      // Ignore storage error
    }
    return [];
  });

  useEffect(() => {
    if (open) {
      const idx = ETHNIC_GROUPS.findIndex((g) => g.id === initialEthnicId);
      setSpreadIndex(idx >= 0 ? 2 + idx : 0);
      setShowMoreStory(false);
    } else {
      audioEngine.stopFolkPreview();
      setIsPlayingAudio(false);
    }
  }, [open, initialEthnicId]);

  useEffect(() => {
    return () => {
      audioEngine.stopFolkPreview();
    };
  }, []);

  // Mark epic chapter as read when viewing pages 2..8
  useEffect(() => {
    if (!open) return;
    if (spreadIndex >= 2 && spreadIndex < 2 + ETHNIC_GROUPS.length) {
      const eth = ETHNIC_GROUPS[spreadIndex - 2];
      if (eth) {
        setReadEthnicIds((prev) => {
          if (prev.includes(eth.id)) return prev;
          const next = [...prev, eth.id];
          try {
            localStorage.setItem(READ_EPICS_STORAGE_KEY, JSON.stringify(next));
          } catch {
            // Ignore storage errors
          }
          return next;
        });
        onRecordPlayActivity?.();
      }
    }
  }, [open, spreadIndex, onRecordPlayActivity]);

  const turnToSpread = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_SPREADS - 1, target));
      if (clamped === spreadIndex) return;

      audioEngine.stopFolkPreview();
      setIsPlayingAudio(false);
      setShowMoreStory(false);

      audioEngine.playPageTurnSound();
      setSpreadIndex(clamped);
    },
    [spreadIndex]
  );

  // Keyboard navigation inside 2D book
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        audioEngine.stopFolkPreview();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        turnToSpread(spreadIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        turnToSpread(spreadIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, spreadIndex, turnToSpread, onClose]);

  if (!open) return null;

  const isCover = spreadIndex === 0;
  const isToc = spreadIndex === 1;
  const isEpilogue = spreadIndex === TOTAL_SPREADS - 1;
  const activeGroup =
    spreadIndex >= 2 && spreadIndex < 2 + ETHNIC_GROUPS.length
      ? ETHNIC_GROUPS[spreadIndex - 2]
      : null;
  const activeRecord = activeGroup ? ETHNIC_FOLKLORE_MAP[activeGroup.id] : null;
  const activeBrocadePhoto = activeGroup ? ETHNIC_BROCADE_PHOTO_MAP[activeGroup.id] : undefined;

  const handleTogglePlayEpicAudio = () => {
    if (!activeGroup) return;
    if (isPlayingAudio) {
      audioEngine.stopFolkPreview();
      setIsPlayingAudio(false);
      return;
    }
    if (isMuted) {
      onToggleMute();
    }
    setIsPlayingAudio(true);
    audioEngine.playInstrumentShowcase(activeGroup.id, {
      onComplete: () => setIsPlayingAudio(false)
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex flex-col overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="epic-book-2d-title"
    >
      {/* Book Modal Top Control Bar */}
      <div className="sticky top-0 z-30 bg-[#14110F]/95 border-b border-[#D97706]/35 px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <BookOpen className="w-4 h-4 text-[#F59E0B] shrink-0" />
          <h2
            id="epic-book-2d-title"
            className="font-serif text-sm sm:text-base font-semibold text-[#FDE68A] truncate"
          >
            Sách 2D Sử Thi &amp; Truyền Thuyết 7 Dân Tộc Tây Quảng Ngãi
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden md:inline font-mono text-xs text-[#D6CEBE] tabular-nums">
            Đã đọc {readEthnicIds.length}/{ETHNIC_GROUPS.length} sử thi
          </span>

          <button
            type="button"
            onClick={() => turnToSpread(1)}
            className="px-2.5 py-1.5 rounded border border-[#44403C] bg-[#1C1917] hover:bg-[#292524] text-xs font-medium text-[#E7E0D3] cursor-pointer whitespace-nowrap min-h-[36px]"
          >
            Mục lục
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="p-2 rounded border border-[#44403C] bg-[#1C1917] hover:bg-[#292524] text-[#E7E0D3] cursor-pointer min-w-[36px] min-h-[36px] flex items-center justify-center"
            aria-label={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.stopFolkPreview();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#D97706]/45 bg-[#241E1A] hover:bg-[#322923] text-xs font-medium text-[#FBF9F5] cursor-pointer whitespace-nowrap min-h-[36px]"
          >
            <X className="w-4 h-4" />
            Đóng sách (Esc)
          </button>
        </div>
      </div>

      {/* Ethnic Ribbon Bookmarks Bar */}
      <div className="bg-[#191512] border-b border-[#3A3430] px-4 sm:px-6 py-2">
        <div className="max-w-5xl mx-auto flex items-center gap-1.5 overflow-x-auto">
          <button
            type="button"
            onClick={() => turnToSpread(0)}
            className={`px-2.5 py-1.5 rounded text-xs font-medium whitespace-nowrap cursor-pointer min-h-[34px] border transition-colors ${
              spreadIndex === 0
                ? 'border-[#F59E0B] bg-[#312416] text-[#FDE68A]'
                : 'border-[#3A3430] bg-[#1C1917] text-[#D6CEBE] hover:text-[#FBF9F5]'
            }`}
          >
            Bìa sách
          </button>
          <button
            type="button"
            onClick={() => turnToSpread(1)}
            className={`px-2.5 py-1.5 rounded text-xs font-medium whitespace-nowrap cursor-pointer min-h-[34px] border transition-colors ${
              spreadIndex === 1
                ? 'border-[#F59E0B] bg-[#312416] text-[#FDE68A]'
                : 'border-[#3A3430] bg-[#1C1917] text-[#D6CEBE] hover:text-[#FBF9F5]'
            }`}
          >
            Mục lục
          </button>
          {ETHNIC_GROUPS.map((eth, idx) => {
            const targetIdx = 2 + idx;
            const active = spreadIndex === targetIdx;
            const isRead = readEthnicIds.includes(eth.id);
            return (
              <button
                key={eth.id}
                type="button"
                onClick={() => turnToSpread(targetIdx)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-medium whitespace-nowrap cursor-pointer min-h-[34px] border transition-colors ${
                  active
                    ? 'border-[#F59E0B] bg-[#312416] text-[#FDE68A]'
                    : 'border-[#3A3430] bg-[#1C1917] text-[#D6CEBE] hover:text-[#FBF9F5]'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-xs shrink-0 border border-white/30"
                  style={{ backgroundColor: eth.accentHex }}
                  aria-hidden="true"
                />
                <span>{eth.name}</span>
                {isRead && <CheckCircle2 className="w-3 h-3 text-[#86EFAC] shrink-0" />}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => turnToSpread(TOTAL_SPREADS - 1)}
            className={`px-2.5 py-1.5 rounded text-xs font-medium whitespace-nowrap cursor-pointer min-h-[34px] border transition-colors ${
              isEpilogue
                ? 'border-[#F59E0B] bg-[#312416] text-[#FDE68A]'
                : 'border-[#3A3430] bg-[#1C1917] text-[#D6CEBE] hover:text-[#FBF9F5]'
            }`}
          >
            Lời kết
          </button>
        </div>
      </div>

      {/* Main 2D Animated Open Book Stage */}
      <div className="flex-1 flex flex-col items-center justify-center px-3 sm:px-6 py-5 sm:py-8">
        <div className="relative w-full max-w-5xl">
          {/* Outer Hardcover Leather / Dark Timber Binding */}
          <div className="relative rounded-2xl border-2 border-[#D97706]/55 bg-gradient-to-br from-[#2B1F16] via-[#1C1510] to-[#261B13] p-2.5 sm:p-4 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.92)]">
            {/* Inner Page Spread */}
            <div className="relative rounded-xl overflow-hidden border border-[#D97706]/30 bg-[#1B1714]">
              {/* Center Book Spine Shadow (Desktop 2-page spread) */}
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 bg-gradient-to-r from-transparent via-black/65 to-transparent z-20"
              />

              {/* Spread Content */}
              <div key={spreadIndex}>
                {/* SPREAD 0: COVER */}
                {isCover && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[450px]">
                    <div className="p-6 sm:p-9 flex flex-col justify-between bg-gradient-to-br from-[#241B15] to-[#171310] border-b lg:border-b-0 lg:border-r border-[#3A3430]">
                      <div className="space-y-3">
                        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#F59E0B]">
                          Sách 2D Tương Tác · 7 Dân Tộc
                        </p>
                        <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FBF9F5] leading-tight">
                          Sử Thi &amp; Truyền Thuyết Đại Ngàn
                        </h3>
                      </div>

                      <div className="pt-6 space-y-4">
                        <BrocadeDivider accentHex="#D97706" secondaryHex="#FDE68A" />
                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => turnToSpread(1)}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-sm font-medium text-[#FBF9F5] cursor-pointer min-h-[42px] btn-glow-primary"
                          >
                            Mục lục 7 Sử thi
                            <ChevronRight className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => turnToSpread(2)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#D97706]/55 bg-[#292016] hover:bg-[#36291C] text-sm font-medium text-[#FDE68A] cursor-pointer min-h-[42px]"
                          >
                            Đọc ngay
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 sm:p-9 flex flex-col justify-between bg-[#171310] gap-4">
                      <figure className="space-y-2">
                        <div className="w-full h-64 sm:h-72 overflow-hidden rounded-lg border border-[#D97706]/35 bg-[#141210]">
                          <img
                            src={resolveAssetUrl(EPIC_BOOK_COVER_IMAGE)}
                            alt="Không gian buôn làng, nhà rông và núi rừng Tây Quảng Ngãi"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-center"
                          />
                        </div>
                        <figcaption className="text-xs font-serif italic text-[#D6CEBE]">
                          Không gian buôn làng đại ngàn — nơi các sử thi được hát kể bên bếp lửa nhà rông.
                        </figcaption>
                      </figure>
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#A8A29E]">
                        <span>Phím ← / → lật trang</span>
                        <span>01 / {TOTAL_SPREADS}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* SPREAD 1: TABLE OF CONTENTS */}
                {isToc && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[450px]">
                    <div className="p-6 sm:p-8 bg-[#1F1A16] border-b lg:border-b-0 lg:border-r border-[#3A3430] flex flex-col justify-between space-y-5">
                      <div className="space-y-1.5">
                        <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
                          Mục lục
                        </p>
                        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FBF9F5]">
                          7 Sử Thi Đại Ngàn
                        </h3>
                      </div>

                      <div className="space-y-2">
                        {ETHNIC_GROUPS.slice(0, 4).map((eth, idx) => {
                          const rec = ETHNIC_FOLKLORE_MAP[eth.id];
                          const isRead = readEthnicIds.includes(eth.id);
                          return (
                            <button
                              key={eth.id}
                              type="button"
                              onClick={() => turnToSpread(2 + idx)}
                              className="w-full text-left p-3.5 rounded-lg border border-[#3A3430] bg-[#171310] hover:border-[#F59E0B]/70 hover:bg-[#241D17] transition-colors cursor-pointer flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 text-[11px] font-mono text-[#F59E0B]">
                                  <span>0{idx + 1} · {eth.name}</span>
                                  <span className="text-[#57534E]">·</span>
                                  <span className="truncate text-[#D6CEBE]">{rec.epic.localGenreName}</span>
                                </div>
                                <p className="font-serif text-sm sm:text-base font-semibold text-[#FBF9F5] truncate mt-0.5">
                                  {rec.epic.title}
                                </p>
                              </div>
                              {isRead ? (
                                <CheckCircle2 className="w-4 h-4 text-[#86EFAC] shrink-0" />
                              ) : (
                                <ChevronRight className="w-4 h-4 text-[#D6CEBE] shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="p-6 sm:p-8 bg-[#181411] flex flex-col justify-between space-y-5">
                      <div className="space-y-2">
                        {ETHNIC_GROUPS.slice(4).map((eth, idx) => {
                          const realIdx = 4 + idx;
                          const rec = ETHNIC_FOLKLORE_MAP[eth.id];
                          const isRead = readEthnicIds.includes(eth.id);
                          return (
                            <button
                              key={eth.id}
                              type="button"
                              onClick={() => turnToSpread(2 + realIdx)}
                              className="w-full text-left p-3.5 rounded-lg border border-[#3A3430] bg-[#1F1A17] hover:border-[#F59E0B]/70 hover:bg-[#29221C] transition-colors cursor-pointer flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 text-[11px] font-mono text-[#F59E0B]">
                                  <span>0{realIdx + 1} · {eth.name}</span>
                                  <span className="text-[#57534E]">·</span>
                                  <span className="truncate text-[#D6CEBE]">{rec.epic.localGenreName}</span>
                                </div>
                                <p className="font-serif text-sm sm:text-base font-semibold text-[#FBF9F5] truncate mt-0.5">
                                  {rec.epic.title}
                                </p>
                              </div>
                              {isRead ? (
                                <CheckCircle2 className="w-4 h-4 text-[#86EFAC] shrink-0" />
                              ) : (
                                <ChevronRight className="w-4 h-4 text-[#D6CEBE] shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <div className="p-4 rounded-lg border border-[#D97706]/30 bg-[#14110F] flex items-center justify-between gap-3">
                        <div className="text-xs text-[#D6CEBE]">
                          <strong className="text-[#FDE68A]">Tiến độ đọc sử thi:</strong>{' '}
                          {readEthnicIds.length}/{ETHNIC_GROUPS.length} cộng đồng
                        </div>
                        <button
                          type="button"
                          onClick={() => turnToSpread(2)}
                          className="px-3.5 py-2 rounded bg-[#9A2E20] hover:bg-[#B23525] text-xs font-medium text-[#FBF9F5] cursor-pointer whitespace-nowrap min-h-[36px]"
                        >
                          Mở sử thi đầu tiên
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* SPREADS 2..8: 7 ETHNIC EPICS */}
                {activeGroup && activeRecord && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[470px]">
                    {/* Left Page: Heritage Scene + Audio Trigger */}
                    <div className="p-5 sm:p-7 bg-[#1C1814] border-b lg:border-b-0 lg:border-r border-[#3A3430] flex flex-col justify-between gap-4">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider text-[#F59E0B]">
                        <span>{activeRecord.archiveCode} · Không gian sử thi</span>
                        <span className="text-[#D6CEBE] truncate">{activeRecord.regionLabel}</span>
                      </div>

                      <figure className="space-y-2">
                        <div
                          className={`w-full h-60 sm:h-72 overflow-hidden rounded-lg border border-[#D97706]/35 ${
                            activeBrocadePhoto?.bgClass || 'bg-[#141210]'
                          } ${activeBrocadePhoto?.epicFit === 'contain' ? 'p-2' : ''}`}
                        >
                          <img
                            src={resolveAssetUrl(
                              activeBrocadePhoto ? activeBrocadePhoto.src : activeGroup.heroImage
                            )}
                            alt={
                              activeBrocadePhoto
                                ? activeBrocadePhoto.alt
                                : activeGroup.heroImageCaption
                            }
                            referrerPolicy="no-referrer"
                            className={`w-full h-full ${
                              activeBrocadePhoto?.epicFit === 'contain'
                                ? 'object-contain object-center'
                                : 'object-cover object-center'
                            }`}
                          />
                        </div>
                        <figcaption className="text-[11px] font-serif italic text-[#A8A29E] leading-relaxed">
                          {activeBrocadePhoto
                            ? activeBrocadePhoto.caption
                            : activeRecord.heroCaption}
                        </figcaption>
                      </figure>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#FDE68A]">
                            Âm hưởng nhạc cụ: {activeGroup.signatureInstrument.name}
                          </p>
                          <p className="text-[11px] text-[#A8A29E] truncate">
                            {activeRecord.epic.localGenreName}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleTogglePlayEpicAudio}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap min-h-[38px] ${
                            isPlayingAudio
                              ? 'bg-[#B45309] text-[#FBF9F5]'
                              : 'bg-[#9A2E20] hover:bg-[#B23525] text-[#FBF9F5]'
                          }`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          {isPlayingAudio ? 'Đang ngân âm...' : 'Nghe âm hưởng sử thi'}
                        </button>
                      </div>
                    </div>

                    {/* Right Page: Concise Epic Highlights + Tìm hiểu thêm */}
                    <div className="p-5 sm:p-7 bg-[#171310] flex flex-col justify-between gap-4">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#F59E0B]">
                          <span>
                            {activeGroup.name} · {activeRecord.epic.localGenreName}
                          </span>
                          <span className="text-[#A8A29E] tabular-nums">
                            {spreadIndex + 1}/{TOTAL_SPREADS}
                          </span>
                        </div>

                        <div className="space-y-1">
                          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FBF9F5] leading-snug">
                            {activeRecord.epic.title}
                          </h3>
                          <p className="text-xs text-[#D6CEBE]">
                            <strong className="text-[#FDE68A]">Chủ đề:</strong>{' '}
                            {activeRecord.epic.heroOrTheme}
                          </p>
                        </div>

                        <blockquote className="border-y border-[#3A3430] py-3">
                          <p className="font-serif italic text-base sm:text-lg text-[#FDE68A] leading-relaxed">
                            {activeRecord.epic.keyQuote}
                          </p>
                        </blockquote>

                        <p className="text-sm text-[#E7E0D3] leading-relaxed">
                          {activeRecord.epic.synopsis[0]}
                        </p>

                        <button
                          type="button"
                          onClick={() => setShowMoreStory((prev) => !prev)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F59E0B] hover:underline cursor-pointer"
                        >
                          {showMoreStory ? 'Thu gọn chi tiết' : 'Tìm hiểu thêm'}
                          {showMoreStory ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>

                        {showMoreStory && (
                          <div className="space-y-3 text-xs sm:text-sm text-[#D6CEBE] leading-relaxed">
                            {activeRecord.epic.synopsis.slice(1).map((p, idx) => (
                              <p key={idx}>{p}</p>
                            ))}
                            <p className="text-xs text-[#A8A29E]">
                              Không gian diễn xướng: {activeRecord.epic.performanceContext}
                            </p>
                            {activeRecord.anecdotes[0] && (
                              <div className="p-3 rounded-lg border border-[#3A3430] bg-[#1F1A17] space-y-1">
                                <p className="text-[11px] font-mono uppercase tracking-wider text-[#F59E0B]">
                                  {activeRecord.anecdotes[0].title}
                                </p>
                                <p className="text-xs text-[#D6CEBE]">
                                  {activeRecord.anecdotes[0].narrative[0]}
                                </p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="pt-3 border-t border-[#3A3430] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#A8A29E]">
                        <span>{activeRecord.epic.sourceCitation}</span>
                        <span className="inline-flex items-center gap-1 text-[#86EFAC]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Đã đọc
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* SPREAD 9: EPILOGUE */}
                {isEpilogue && (
                  <div className="p-7 sm:p-12 text-center bg-gradient-to-b from-[#1E1814] to-[#151210] min-h-[430px] flex flex-col items-center justify-center space-y-5">
                    <Flame className="w-9 h-9 text-[#F59E0B]" />
                    <div className="max-w-xl space-y-2">
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#F59E0B]">
                        Giữ Lửa Ký Ức Đại Ngàn
                      </p>
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FBF9F5]">
                        Đã mở {readEthnicIds.length}/{ETHNIC_GROUPS.length} Sử thi 7 Dân tộc
                      </h3>
                    </div>
                    <BrocadeDivider accentHex="#D97706" secondaryHex="#FDE68A" className="max-w-xl" />
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => turnToSpread(1)}
                        className="px-4 py-2.5 rounded-md border border-[#D97706]/55 bg-[#292016] hover:bg-[#35291B] text-xs font-medium text-[#FDE68A] cursor-pointer min-h-[40px]"
                      >
                        Mục lục
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          audioEngine.stopFolkPreview();
                          onClose();
                        }}
                        className="px-5 py-2.5 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-xs font-medium text-[#FBF9F5] cursor-pointer min-h-[40px]"
                      >
                        Về Bản đồ
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Page Turn Bar */}
          <div className="mt-4 flex items-center justify-between gap-4 px-1">
            <button
              type="button"
              onClick={() => turnToSpread(spreadIndex - 1)}
              disabled={spreadIndex === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#D97706]/45 bg-[#1C1917] hover:bg-[#292524] disabled:opacity-40 disabled:cursor-not-allowed text-xs sm:text-sm font-medium text-[#FDE68A] cursor-pointer min-h-[42px]"
            >
              <ChevronLeft className="w-4 h-4" />
              Trang trước
            </button>

            <div className="flex items-center gap-1.5">
              {Array.from({ length: TOTAL_SPREADS }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => turnToSpread(idx)}
                  aria-label={`Chuyển đến trang ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === spreadIndex
                      ? 'w-6 bg-[#F59E0B]'
                      : 'w-2 bg-[#44403C] hover:bg-[#78716C]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => turnToSpread(spreadIndex + 1)}
              disabled={spreadIndex >= TOTAL_SPREADS - 1}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#9A2E20] hover:bg-[#B23525] disabled:opacity-40 disabled:cursor-not-allowed text-xs sm:text-sm font-medium text-[#FBF9F5] cursor-pointer min-h-[42px]"
            >
              Lật trang sau
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
