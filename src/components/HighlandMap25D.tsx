import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Lock,
  Mountain,
  Sparkles
} from 'lucide-react';
import { useVisualEffects } from '../contexts/VisualEffectsContext';
import { ETHNIC_GROUP_MAP } from '../data/ethnicGroups';
import { LOCALITIES, LOCALITY_MAP } from '../data/localities';
import { BrocadeDivider } from './BrocadeVisuals';

interface HighlandMap25DProps {
  unlockedLocalityIds: string[];
  completedLocalityIds: string[];
  chapterBestScores: Record<string, number>;
  answeredCorrectIds: string[];
  chapterQuestionIdsMap: Record<string, string[]>;
  inProgressLocalityIds?: string[];
  onSelectChapter: (localityId: string) => void;
}

export const HighlandMap25D: React.FC<HighlandMap25DProps> = ({
  unlockedLocalityIds,
  completedLocalityIds,
  chapterBestScores,
  answeredCorrectIds,
  chapterQuestionIdsMap,
  inProgressLocalityIds = [],
  onSelectChapter
}) => {
  const { isReduced } = useVisualEffects();

  const defaultLocalityId = useMemo(() => {
    const nextUnlocked = LOCALITIES.find(
      (l) => unlockedLocalityIds.includes(l.id) && !completedLocalityIds.includes(l.id)
    );
    return nextUnlocked?.id || LOCALITIES[0].id;
  }, [unlockedLocalityIds, completedLocalityIds]);

  const [focusedId, setFocusedId] = useState<string>(defaultLocalityId);
  const [showMoreInfo, setShowMoreInfo] = useState(false);

  const activeLoc = LOCALITY_MAP[focusedId] || LOCALITIES[0];
  const isCompleted = completedLocalityIds.includes(activeLoc.id);
  const isUnlocked = unlockedLocalityIds.includes(activeLoc.id);
  const isInProgress = inProgressLocalityIds.includes(activeLoc.id);
  const bestScore = chapterBestScores[activeLoc.id] || 0;
  const activeQIds = chapterQuestionIdsMap[activeLoc.id] || [];
  const activeCorrectCount = activeQIds.filter((id) => answeredCorrectIds.includes(id)).length;
  const primaryEth = ETHNIC_GROUP_MAP[activeLoc.primaryEthnicGroup];

  const handleFocusLocality = (locId: string) => {
    if (focusedId !== locId) {
      setFocusedId(locId);
      setShowMoreInfo(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      {/* Left 7 Columns: 2.5D Perspective Topographic Map */}
      <div className="lg:col-span-7 rounded-xl glass-card-dark p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#D97706]/20 relative z-10">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F59E0B]">
            <Compass className="w-4 h-4 shrink-0" />
            <span>Bản đồ Địa hình 2.5D</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#D6CEBE]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4ADE80]" aria-hidden="true" />
              Xong
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
              Đang mở
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#78716C]" aria-hidden="true" />
              Xem trước
            </span>
          </div>
        </div>

        {/* Perspective 2.5D Topographic Relief Container */}
        <div className="relative my-2 flex items-center justify-center">
          <div
            className="w-full max-w-[540px] mx-auto transition-transform duration-300"
            style={
              isReduced
                ? undefined
                : {
                    transform: 'perspective(1100px) rotateX(10deg)',
                    transformStyle: 'preserve-3d'
                  }
            }
          >
            <svg
              viewBox="0 0 480 470"
              className="w-full h-auto block drop-shadow-[0_24px_26px_rgba(0,0,0,0.75)]"
              role="img"
              aria-label="Bản đồ tương tác 7 miền di sản văn hóa Tây Quảng Ngãi"
            >
              <defs>
                <radialGradient id="map25d-glow" cx="52%" cy="46%" r="55%">
                  <stop offset="0%" stopColor="#1E3A2F" stopOpacity="0.65" />
                  <stop offset="70%" stopColor="#121A17" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#0C0F0E" stopOpacity="1" />
                </radialGradient>

                <linearGradient id="map25d-river" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#0E7490" stopOpacity="0.88" />
                </linearGradient>

                <filter id="map25d-extrude" x="-12%" y="-12%" width="124%" height="128%">
                  <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#000000" floodOpacity="0.65" />
                </filter>

                <filter id="map25d-active-glow" x="-18%" y="-18%" width="136%" height="140%">
                  <feDropShadow dx="0" dy="9" stdDeviation="6" floodColor="#F59E0B" floodOpacity="0.45" />
                </filter>
              </defs>

              <rect
                x="12"
                y="16"
                width="456"
                height="444"
                rx="22"
                fill="#0A0C0B"
                stroke="#D97706"
                strokeOpacity="0.22"
                strokeWidth="1.5"
              />
              <rect
                x="12"
                y="10"
                width="456"
                height="440"
                rx="22"
                fill="url(#map25d-glow)"
                stroke="#D97706"
                strokeOpacity="0.4"
                strokeWidth="1.2"
              />

              <g fill="none" stroke="#86EFAC" strokeOpacity="0.09" strokeWidth="1">
                <ellipse cx="265" cy="145" rx="150" ry="96" />
                <ellipse cx="265" cy="145" rx="112" ry="70" />
                <ellipse cx="265" cy="145" rx="72" ry="44" />
                <ellipse cx="160" cy="316" rx="124" ry="88" />
                <ellipse cx="160" cy="316" rx="78" ry="54" />
              </g>

              <g stroke="#D6CEBE" strokeOpacity="0.06" strokeWidth="0.8" strokeDasharray="3 5">
                <line x1="126" y1="18" x2="126" y2="442" />
                <line x1="240" y1="18" x2="240" y2="442" />
                <line x1="354" y1="18" x2="354" y2="442" />
                <line x1="20" y1="126" x2="460" y2="126" />
                <line x1="20" y1="238" x2="460" y2="238" />
                <line x1="20" y1="350" x2="460" y2="350" />
              </g>

              {LOCALITIES.map((loc) => {
                const isSelected = loc.id === activeLoc.id;
                const done = completedLocalityIds.includes(loc.id);
                const unlocked = unlockedLocalityIds.includes(loc.id);

                return (
                  <g
                    key={loc.id}
                    transform={isSelected ? 'translate(0, -5)' : 'translate(0, 0)'}
                    filter={isSelected ? 'url(#map25d-active-glow)' : 'url(#map25d-extrude)'}
                    className="cursor-pointer transition-transform duration-200"
                    onMouseEnter={() => handleFocusLocality(loc.id)}
                    onFocus={() => handleFocusLocality(loc.id)}
                    onClick={() => {
                      if (focusedId === loc.id) {
                        onSelectChapter(loc.id);
                      } else {
                        handleFocusLocality(loc.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Chương ${loc.chapterNumber}: ${loc.mapLabel}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectChapter(loc.id);
                      }
                    }}
                  >
                    <path
                      d={loc.svgPath}
                      transform="translate(0, 5)"
                      fill="#0B0A09"
                      fillOpacity="0.85"
                    />
                    <path
                      d={loc.svgPath}
                      fill={loc.mapColor}
                      fillOpacity={isSelected ? 0.96 : done ? 0.85 : unlocked ? 0.72 : 0.48}
                      stroke={
                        isSelected
                          ? '#FDE68A'
                          : done
                            ? '#86EFAC'
                            : unlocked
                              ? loc.highlightColor
                              : '#57534E'
                      }
                      strokeWidth={isSelected ? 2.6 : 1.3}
                      strokeLinejoin="round"
                    />
                  </g>
                );
              })}

              <g fill="none" strokeLinecap="round" pointerEvents="none">
                <path
                  d="M 190 54 C 176 112, 168 164, 178 216 C 184 256, 166 298, 134 348"
                  stroke="url(#map25d-river)"
                  strokeWidth="2.8"
                />
                <path
                  d="M 388 228 C 325 242, 268 258, 186 270"
                  stroke="url(#map25d-river)"
                  strokeWidth="2.6"
                />
                <path
                  d="M 180 272 C 138 308, 112 356, 72 414"
                  stroke="url(#map25d-river)"
                  strokeWidth="3.2"
                />
              </g>

              <g pointerEvents="none">
                <g transform="translate(195, 42)">
                  <polygon points="0,-13 11,6 -11,6" fill="#292524" stroke="#FDE68A" strokeWidth="1.2" />
                  <polygon points="0,-13 5,-4 -5,-4" fill="#FDE68A" />
                  <rect
                    x="-46"
                    y="8"
                    width="92"
                    height="14"
                    rx="3.5"
                    fill="#12100E"
                    fillOpacity="0.88"
                    stroke="#FDE68A"
                    strokeOpacity="0.45"
                    strokeWidth="0.7"
                  />
                  <text
                    x="0"
                    y="17.5"
                    textAnchor="middle"
                    fill="#FDE68A"
                    fontSize="8"
                    fontWeight="700"
                    fontFamily="ui-monospace, monospace"
                  >
                    NGỌC LINH 2.598m
                  </text>
                </g>
                <text
                  x="98"
                  y="74"
                  textAnchor="middle"
                  fill="#D6CEBE"
                  fontSize="8.5"
                  fontWeight="600"
                  fontFamily="ui-monospace, monospace"
                >
                  ▲ ĐÈO LÒ XO
                </text>
              </g>

              {LOCALITIES.map((loc) => {
                const isSelected = loc.id === activeLoc.id;
                const done = completedLocalityIds.includes(loc.id);
                const unlocked = unlockedLocalityIds.includes(loc.id);
                const yShift = isSelected ? -5 : 0;

                const pinFill = done ? '#166534' : unlocked ? '#9A2E20' : '#292524';
                const pinStroke = isSelected ? '#FDE68A' : done ? '#86EFAC' : '#D97706';
                const ethnicName = ETHNIC_GROUP_MAP[loc.primaryEthnicGroup]?.name || '';
                const localityName = loc.mapLabel || loc.name;
                const maxLen = Math.max(ethnicName.length * 1.3, localityName.length);
                const tagWidth = Math.max(92, Math.round(maxLen * 5.2 + 18));

                return (
                  <g
                    key={`pin-${loc.id}`}
                    transform={`translate(${loc.labelX}, ${loc.labelY + yShift})`}
                    className="cursor-pointer"
                    onClick={() => {
                      if (focusedId === loc.id) {
                        onSelectChapter(loc.id);
                      } else {
                        handleFocusLocality(loc.id);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle r="21" fill={loc.highlightColor} fillOpacity="0.26" />
                    )}
                    <circle
                      r={isSelected ? 14 : 12}
                      fill={pinFill}
                      stroke={pinStroke}
                      strokeWidth={isSelected ? 2.4 : 1.4}
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill="#FBF9F5"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="ui-monospace, monospace"
                    >
                      0{loc.chapterNumber}
                    </text>

                    {/* Ethnic Name on Top (Larger, Bold Gold) & Locality Name Below */}
                    <rect
                      x={-tagWidth / 2}
                      y="16"
                      width={tagWidth}
                      height="31"
                      rx="6"
                      fill="#12100E"
                      fillOpacity="0.96"
                      stroke={isSelected ? '#F59E0B' : '#3A3430'}
                      strokeWidth={isSelected ? 1.6 : 1}
                    />
                    {/* Ethnic Group Name (Top, Larger, Gold) */}
                    <text
                      x="0"
                      y="27.5"
                      textAnchor="middle"
                      fill="#FDE68A"
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="sans-serif"
                    >
                      {ethnicName}
                    </text>
                    {/* Locality Name (Bottom, Smaller, Cream-White) */}
                    <text
                      x="0"
                      y="40"
                      textAnchor="middle"
                      fill="#E7E0D3"
                      fontSize="7.8"
                      fontWeight="600"
                      fontFamily="sans-serif"
                    >
                      {localityName}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* Right 5 Columns: Visual-First Selected Chapter Card */}
      <div className="lg:col-span-5 rounded-xl glass-card-dark p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] font-semibold">
              CHƯƠNG 0{activeLoc.chapterNumber}/0{LOCALITIES.length}
            </span>
            {isInProgress ? (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#FDE68A]">
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                Đang chơi dở
              </span>
            ) : isCompleted ? (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#86EFAC]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Hoàn thành
              </span>
            ) : isUnlocked ? (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#FDE68A]">
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                Sẵn sàng
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs text-[#A8A29E]">
                <Lock className="w-3.5 h-3.5" />
                Xem trước
              </span>
            )}
          </div>

          <div className="relative min-h-[190px] sm:min-h-[210px] rounded-lg overflow-hidden border border-[#D97706]/30 bg-[#12100E] flex items-end">
            <img
              src={activeLoc.image}
              alt={activeLoc.imageCaption}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-90"
            />
            <div className="relative z-10 w-full bg-gradient-to-t from-[#141210] via-[#141210]/55 to-transparent p-3.5 pt-12">
              <p className="text-[11px] text-[#FDE68A] font-mono">{activeLoc.subRegionLabel}</p>
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#FBF9F5] leading-snug">
                {activeLoc.name}
              </h3>
            </div>
          </div>

          <BrocadeDivider
            accentHex={primaryEth?.accentHex || activeLoc.highlightColor}
            secondaryHex="#FDE68A"
          />

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-2.5 rounded-lg glass-card-sub">
              <span className="text-[11px] text-[#A8A29E] block">Dân tộc</span>
              <span className="font-medium text-[#FBF9F5] mt-0.5 block truncate">
                {activeLoc.ethnicGroups.map((id) => ETHNIC_GROUP_MAP[id]?.name).join(' · ')}
              </span>
            </div>
            <div className="p-2.5 rounded-lg glass-card-sub">
              <span className="text-[11px] text-[#A8A29E] block">Điểm cao nhất</span>
              <span className="font-mono font-semibold text-[#FDE68A] mt-0.5 block tabular-nums">
                {activeCorrectCount}/{activeQIds.length || 20} · {bestScore}đ
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 text-xs text-[#D6CEBE] px-3 py-2.5 rounded-lg glass-card-sub">
            <div className="flex items-center gap-2 min-w-0">
              <Mountain className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <span className="font-medium text-[#FBF9F5] truncate">
                {activeLoc.recognizedSpecialty.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowMoreInfo((prev) => !prev)}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#FDE68A] hover:underline shrink-0 cursor-pointer"
            >
              {showMoreInfo ? 'Thu gọn' : 'Tìm hiểu thêm'}
              {showMoreInfo ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {showMoreInfo && (
            <div className="p-3 rounded-lg border border-[#3A3430] bg-[#161311] space-y-1.5 text-xs text-[#D6CEBE] leading-relaxed animate-scene-enter">
              <p>{activeLoc.shortDescription}</p>
              <p className="text-[11px] text-[#A8A29E]">
                {activeLoc.recognizedSpecialty.certificationNote}
              </p>
            </div>
          )}
        </div>

        <div className="space-y-3 pt-2 border-t border-[#D97706]/20">
          <div className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-4 gap-1.5">
            {LOCALITIES.map((loc) => {
              const selected = loc.id === activeLoc.id;
              const done = completedLocalityIds.includes(loc.id);
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => handleFocusLocality(loc.id)}
                  className={`px-2 py-1.5 rounded text-xs font-mono transition-colors cursor-pointer whitespace-nowrap min-h-[34px] border ${
                    selected
                      ? 'border-[#F59E0B] bg-[#2D2216] text-[#FDE68A] font-semibold'
                      : done
                        ? 'border-[#4D7C5F]/60 bg-[#1B2B22] text-[#86EFAC]'
                        : 'border-[#3A3430] bg-[#161311] text-[#D6CEBE] hover:bg-[#241F1B]'
                  }`}
                >
                  CH 0{loc.chapterNumber}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onSelectChapter(activeLoc.id)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-[#FBF9F5] text-sm font-semibold cursor-pointer min-h-[46px] border border-[#F59E0B]/40 btn-glow-primary"
          >
            {isInProgress
              ? `Tiếp tục Chương 0${activeLoc.chapterNumber}: ${activeLoc.mapLabel}`
              : `Vào Chương 0${activeLoc.chapterNumber}: ${activeLoc.mapLabel}`}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
