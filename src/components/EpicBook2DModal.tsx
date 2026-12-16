import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
import { useVisualEffects } from '../contexts/VisualEffectsContext';
import { ETHNIC_FOLKLORE_MAP } from '../data/ethnicFolklore';
import { ETHNIC_GROUPS, ETHNIC_GROUP_MAP } from '../data/ethnicGroups';
import type { EthnicGroupId } from '../types/cultural';
import { audioEngine } from '../utils/audioEngine';
import { BrocadeDivider, EthnicPatternPreview } from './BrocadeVisuals';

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

interface EpicSceneIllustrationProps {
  ethnicId: EthnicGroupId;
  isReduced: boolean;
}

const EpicSceneIllustration: React.FC<EpicSceneIllustrationProps> = ({
  ethnicId,
  isReduced
}) => {
  const group = ETHNIC_GROUP_MAP[ethnicId] || ETHNIC_GROUPS[0];
  const floatClass = isReduced ? '' : 'animate-ember-soft';

  return (
    <div className="relative w-full overflow-hidden rounded-lg border border-[#D97706]/35 bg-[#13100E] shadow-inner">
      <svg
        viewBox="0 0 420 260"
        className="w-full h-auto block"
        role="img"
        aria-label={`Tranh minh họa 2D sử thi dân tộc ${group.name}`}
      >
        <defs>
          <radialGradient id={`hearthGlow-${ethnicId}`} cx="50%" cy="76%" r="58%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.48" />
            <stop offset="48%" stopColor="#9A2E20" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#120F0D" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`skyGrad-${ethnicId}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E151B" />
            <stop offset="55%" stopColor="#1B1917" />
            <stop offset="100%" stopColor="#261C15" />
          </linearGradient>
        </defs>

        <rect width="420" height="260" fill={`url(#skyGrad-${ethnicId})`} />
        <rect width="420" height="260" fill={`url(#hearthGlow-${ethnicId})`} />

        {/* Subtle starfield & mountain range backdrop */}
        {[36, 94, 152, 224, 302, 366].map((sx, idx) => (
          <circle
            key={sx}
            cx={sx}
            cy={22 + (idx % 3) * 14}
            r={idx % 2 === 0 ? 1.4 : 1}
            fill="#FDE68A"
            opacity="0.55"
          />
        ))}
        <path
          d="M0 175 L68 122 L134 152 L212 96 L296 148 L368 112 L420 154 L420 260 L0 260 Z"
          fill="#1B221D"
          opacity="0.78"
        />
        <path
          d="M0 198 L95 158 L178 182 L262 146 L345 178 L420 156 L420 260 L0 260 Z"
          fill="#151210"
        />

        {/* Group-specific 2D artwork */}
        {ethnicId === 'xo-dang' && (
          <g>
            {/* Ngọc Linh sacred peak + water aqueduct + Nhà rông + Klong Put */}
            <path d="M90 165 L210 64 L330 165 Z" fill="#1F2D24" stroke="#4D7C5F" strokeWidth="1.2" />
            <path
              d="M210 64 Q194 115 168 148 T120 212"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="3"
              strokeOpacity="0.8"
            />
            {/* Bamboo water troughs */}
            <line x1="120" y1="184" x2="188" y2="168" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
            <line x1="76" y1="204" x2="128" y2="186" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
            {/* Xo Dang Nha Rong silhouette */}
            <polygon points="315,92 364,174 266,174" fill="#2A2019" stroke="#F59E0B" strokeWidth="1.4" />
            <line x1="306" y1="84" x2="315" y2="96" stroke="#FDE68A" strokeWidth="2" />
            <line x1="324" y1="84" x2="315" y2="96" stroke="#FDE68A" strokeWidth="2" />
            <rect x="276" y="174" width="78" height="16" fill="#44382E" />
            {[282, 304, 326, 346].map((px) => (
              <line key={px} x1={px} y1="190" x2={px} y2="215" stroke="#8C735B" strokeWidth="2.5" />
            ))}
          </g>
        )}

        {ethnicId === 'ba-na' && (
          <g>
            {/* 8-point radiant sun + Towering axe-blade Nha Rong + T'rung */}
            <g transform="translate(106, 82)">
              <circle r="24" fill="#B45309" fillOpacity="0.25" stroke="#FDE68A" strokeWidth="1.4" />
              {[0, 45, 90, 135].map((deg) => (
                <line
                  key={deg}
                  x1="-32"
                  y1="0"
                  x2="32"
                  y2="0"
                  stroke="#FDE68A"
                  strokeWidth="1.6"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle r="7" fill="#F59E0B" />
            </g>
            {/* Towering 18m Ba Na Nha Rong */}
            <path d="M235 44 Q195 112 155 178 L315 178 Q275 112 235 44 Z" fill="#2A2018" stroke="#D97706" strokeWidth="1.6" />
            <rect x="166" y="178" width="138" height="16" fill="#46382C" />
            {[176, 206, 235, 264, 294].map((px) => (
              <line key={px} x1={px} y1="194" x2={px} y2="222" stroke="#9C846B" strokeWidth="2.8" />
            ))}
            {/* Đak Bla reverse flowing river glow */}
            <path d="M0 232 Q120 218 225 232 T420 226" fill="none" stroke="#38BDF8" strokeWidth="3.2" strokeOpacity="0.55" />
          </g>
        )}

        {ethnicId === 'gie-trieng' && (
          <g>
            {/* Turtle-shell dome Nha Rong + Dinh Tut pipes + charcoal embers */}
            <path
              d="M110 176 Q210 86 310 176 Z"
              fill="#2B2118"
              stroke="#D97706"
              strokeWidth="1.6"
            />
            <path d="M145 176 Q210 116 275 176" fill="none" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="5 4" />
            <rect x="122" y="176" width="176" height="15" fill="#473A2E" />
            {[134, 172, 210, 248, 286].map((px) => (
              <line key={px} x1={px} y1="191" x2={px} y2="218" stroke="#9C846B" strokeWidth="2.6" />
            ))}
            {/* 6 bamboo Dinh Tut pipes */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect
                key={i}
                x={328 + i * 11}
                y={128 + i * 7}
                width="7"
                height={78 - i * 7}
                rx="2"
                fill="#D97706"
                fillOpacity="0.72"
                stroke="#FDE68A"
                strokeWidth="0.9"
              />
            ))}
          </g>
        )}

        {ethnicId === 'brau' && (
          <g>
            {/* Tri-border marker + Two sacred Chieng Tha gongs with concentric ripples */}
            <polygon points="62,202 84,132 106,202" fill="#2A2522" stroke="#DC2626" strokeWidth="1.4" />
            <circle cx="84" cy="126" r="5" fill="#FDE68A" />
            {/* Left & Right Chieng Tha */}
            {[188, 294].map((cx, idx) => (
              <g key={cx} transform={`translate(${cx}, 144)`}>
                <circle r={idx === 0 ? 44 : 38} fill="none" stroke="#DC2626" strokeWidth="1.2" strokeOpacity="0.45" />
                <circle r={idx === 0 ? 32 : 27} fill="#5C3B1E" stroke="#F59E0B" strokeWidth="2.2" />
                <circle r={idx === 0 ? 11 : 9} fill="#F59E0B" />
              </g>
            ))}
            {/* Converging border rivers */}
            <path d="M0 226 Q135 206 210 224 T420 220" fill="none" stroke="#EF4444" strokeWidth="2" strokeOpacity="0.65" />
          </g>
        )}

        {ethnicId === 'ro-mam' && (
          <g>
            {/* Golden sunrise + Lang Le rice granary & cotton-white banners */}
            <circle cx="210" cy="108" r="46" fill="#F59E0B" fillOpacity="0.24" />
            <circle cx="210" cy="108" r="24" fill="#FDE68A" fillOpacity="0.75" />
            {/* Granary on stilts */}
            <polygon points="210,118 274,158 146,158" fill="#423224" stroke="#E5DEC9" strokeWidth="1.5" />
            <rect x="156" y="158" width="108" height="32" fill="#F7F3EA" stroke="#1C1917" strokeWidth="1.6" />
            <line x1="156" y1="166" x2="264" y2="166" stroke="#B91C1C" strokeWidth="2" />
            <line x1="156" y1="184" x2="264" y2="184" stroke="#1C1917" strokeWidth="2" />
            {[164, 194, 224, 254].map((px) => (
              <line key={px} x1={px} y1="190" x2={px} y2="218" stroke="#A89882" strokeWidth="2.6" />
            ))}
            {/* Rice stalks */}
            {[86, 102, 318, 334].map((rx) => (
              <path
                key={rx}
                d={`M${rx} 226 Q${rx + 6} 190 ${rx + 12} 176`}
                fill="none"
                stroke="#FDE68A"
                strokeWidth="2"
              />
            ))}
          </g>
        )}

        {ethnicId === 'hre' && (
          <g>
            {/* Violak misty mountain road + Hre stilt house + Brooc gourd instrument */}
            <path d="M0 190 Q95 140 165 170 T310 132 L420 160" fill="none" stroke="#D6CEBE" strokeWidth="2" strokeDasharray="6 4" strokeOpacity="0.45" />
            <polygon points="108,164 148,124 252,124 292,164" fill="#3B2522" stroke="#FBF9F5" strokeWidth="1.4" />
            <rect x="118" y="164" width="164" height="22" fill="#991B1B" fillOpacity="0.85" stroke="#FBF9F5" strokeWidth="1.2" />
            {[128, 162, 196, 230, 264].map((px) => (
              <line key={px} x1={px} y1="186" x2={px} y2="216" stroke="#D6CEBE" strokeWidth="2.6" />
            ))}
            {/* Brooc gourd & bamboo neck */}
            <g transform="translate(342, 152) rotate(-24)">
              <circle cx="0" cy="34" r="14" fill="#B45309" stroke="#FDE68A" strokeWidth="1.4" />
              <line x1="0" y1="-34" x2="0" y2="34" stroke="#FBF9F5" strokeWidth="3" />
              <line x1="-2" y1="-28" x2="-2" y2="22" stroke="#F59E0B" strokeWidth="0.9" />
              <line x1="2" y1="-28" x2="2" y2="22" stroke="#F59E0B" strokeWidth="0.9" />
            </g>
          </g>
        )}

        {ethnicId === 'gia-rai' && (
          <g>
            {/* Elongated Matrilineal Longhouse + Se San River + Goong */}
            <polygon points="58,162 84,122 316,122 342,162" fill="#2A2322" stroke="#EA580C" strokeWidth="1.5" />
            <rect x="68" y="162" width="264" height="22" fill="#1E293B" stroke="#FDE68A" strokeWidth="1.2" />
            {[114, 160, 206, 252, 298].map((px) => (
              <line key={px} x1={px} y1="184" x2={px} y2="212" stroke="#EA580C" strokeWidth="2.4" />
            ))}
            {/* Shimmering Se San River */}
            <path d="M0 230 Q110 216 210 232 T420 226" fill="none" stroke="#38BDF8" strokeWidth="3" strokeOpacity="0.6" />
            <path d="M40 242 Q150 232 270 242 T410 238" fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeOpacity="0.55" />
          </g>
        )}

        {/* Campfire hearth & rising glowing embers in foreground */}
        <g transform="translate(210, 232)">
          <ellipse cx="0" cy="6" rx="34" ry="8" fill="#000000" fillOpacity="0.5" />
          <path d="M-14 6 Q0 -26 14 6 Z" fill="#EA580C" fillOpacity="0.88" />
          <path d="M-7 6 Q0 -16 7 6 Z" fill="#FDE68A" fillOpacity="0.95" />
        </g>

        {[178, 198, 214, 230, 246].map((ex, idx) => (
          <circle
            key={ex}
            cx={ex}
            cy={208 - idx * 9}
            r={idx % 2 === 0 ? 2.1 : 1.5}
            fill="#FDE68A"
            className={floatClass}
            style={{ animationDelay: `${idx * 0.45}s` }}
          />
        ))}
      </svg>

      {/* Bottom Ethnic Brocade Trim Strip */}
      <div className="p-2 bg-[#161210] border-t border-[#D97706]/30">
        <EthnicPatternPreview group={group} compact />
      </div>
    </div>
  );
};

export const EpicBook2DModal: React.FC<EpicBook2DModalProps> = ({
  open,
  initialEthnicId = 'xo-dang',
  isMuted,
  onToggleMute,
  onRecordPlayActivity,
  onClose
}) => {
  const { isReduced } = useVisualEffects();

  const initialSpread = useMemo(() => {
    const idx = ETHNIC_GROUPS.findIndex((g) => g.id === initialEthnicId);
    return idx >= 0 ? 2 + idx : 0;
  }, [initialEthnicId]);

  const [spreadIndex, setSpreadIndex] = useState<number>(initialSpread);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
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

  const flipTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (open) {
      const idx = ETHNIC_GROUPS.findIndex((g) => g.id === initialEthnicId);
      setSpreadIndex(idx >= 0 ? 2 + idx : 0);
      setFlipDirection(null);
      setShowMoreStory(false);
    } else {
      audioEngine.stopFolkPreview();
      setIsPlayingAudio(false);
    }
  }, [open, initialEthnicId]);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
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

      const dir = clamped > spreadIndex ? 'next' : 'prev';
      audioEngine.playPageTurnSound();

      if (isReduced) {
        setSpreadIndex(clamped);
        setFlipDirection(null);
        return;
      }

      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
      setFlipDirection(dir);
      setSpreadIndex(clamped);
      flipTimerRef.current = window.setTimeout(() => {
        setFlipDirection(null);
      }, 540);
    },
    [spreadIndex, isReduced]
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

              {/* Animated Page Flip Leaf Overlay */}
              {flipDirection === 'next' && !isReduced && (
                <div
                  aria-hidden="true"
                  className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#2A221B] via-[#3A2E23] to-[#1E1915] border-l border-[#D97706]/45 shadow-2xl z-30 book-leaf-flip-next"
                />
              )}
              {flipDirection === 'prev' && !isReduced && (
                <div
                  aria-hidden="true"
                  className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#2A221B] via-[#3A2E23] to-[#1E1915] border-r border-[#D97706]/45 shadow-2xl z-30 book-leaf-flip-prev"
                />
              )}

              {/* Spread Content */}
              <div key={spreadIndex} className="book-spread-reveal">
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
                      <EpicSceneIllustration ethnicId="xo-dang" isReduced={isReduced} />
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
                    {/* Left Page: 2D Animated Illustration + Audio Trigger */}
                    <div className="p-5 sm:p-7 bg-[#1C1814] border-b lg:border-b-0 lg:border-r border-[#3A3430] flex flex-col justify-between gap-4">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider text-[#F59E0B]">
                        <span>{activeRecord.archiveCode} · Tranh 2D Sử thi</span>
                        <span className="text-[#D6CEBE] truncate">{activeRecord.regionLabel}</span>
                      </div>

                      <EpicSceneIllustration ethnicId={activeGroup.id} isReduced={isReduced} />

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#FDE68A]">
                            Âm hưởng nhạc cụ: {activeGroup.signatureInstrument.name}
                          </p>
                          <p className="text-[11px] text-[#A8A29E] truncate">
                            {activeGroup.patternName}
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
                          <div className="space-y-3 text-xs sm:text-sm text-[#D6CEBE] leading-relaxed animate-scene-enter">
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
