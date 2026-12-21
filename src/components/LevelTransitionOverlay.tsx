import React, { useEffect, useState } from 'react';
import { ArrowRight, Feather, Handshake } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { QuestionTierMeta } from '../types/cultural';

export type TransitionSceneKind = 'birds' | 'hands';

interface LevelTransitionOverlayProps {
  completedTier: QuestionTierMeta;
  nextTier: QuestionTierMeta;
  chapterTitle: string;
  tierCorrectCount: number;
  tierTotalCount: number;
  tierEarnedPoints: number;
  initialScene: TransitionSceneKind;
  onContinue: () => void;
}

const SEVEN_ETHNIC_CORDS = [
  {
    id: 'xo-dang',
    name: 'Xơ Đăng',
    primary: '#0D2440',
    secondary: '#C82828',
    accent: '#2585D0',
    motif: 'Sọc đa sắc · Sóng sin hoa nhỏ'
  },
  {
    id: 'ba-na',
    name: 'Ba Na',
    primary: '#B45309',
    secondary: '#1E3A2F',
    accent: '#F59E0B',
    motif: 'Mặt trời 8 cánh'
  },
  {
    id: 'gie-trieng',
    name: 'Giẻ Triêng',
    primary: '#7C4A21',
    secondary: '#27272A',
    accent: '#E7E0D3',
    motif: 'Sọc Đinh Tút'
  },
  {
    id: 'brau',
    name: 'Brâu',
    primary: '#141210',
    secondary: '#B91C1C',
    accent: '#EF4444',
    motif: 'Đen phối đỏ · Sóng Chiêng Tha'
  },
  {
    id: 'ro-mam',
    name: 'Rơ Măm',
    primary: '#F7F3EA',
    secondary: '#1C1917',
    accent: '#B91C1C',
    motif: 'Trắng bông mộc Làng Le'
  },
  {
    id: 'hre',
    name: 'Hrê',
    primary: '#991B1B',
    secondary: '#1C1917',
    accent: '#FBF9F5',
    motif: 'Mắt chim Làng Teng'
  },
  {
    id: 'gia-rai',
    name: 'Jrai (Gia Rai)',
    primary: '#B44318',
    secondary: '#1F2937',
    accent: '#F59E0B',
    motif: 'Bậc thang kỷ hà'
  }
];

const BIRD_FLOCK = [
  { id: 'b1', startX: 85, startY: 265, endX: 355, endY: 72, scale: 1.15, delay: 0.05 },
  { id: 'b2', startX: 52, startY: 286, endX: 298, endY: 96, scale: 0.96, delay: 0.14 },
  { id: 'b3', startX: 118, startY: 294, endX: 405, endY: 102, scale: 0.94, delay: 0.18 },
  { id: 'b4', startX: 38, startY: 312, endX: 245, endY: 126, scale: 0.85, delay: 0.25 },
  { id: 'b5', startX: 148, startY: 316, endX: 452, endY: 132, scale: 0.82, delay: 0.28 },
  { id: 'b6', startX: 74, startY: 332, endX: 196, endY: 158, scale: 0.74, delay: 0.34 },
  { id: 'b7', startX: 175, startY: 338, endX: 492, endY: 158, scale: 0.72, delay: 0.38 },
  { id: 'b8', startX: 110, startY: 352, endX: 330, endY: 146, scale: 0.78, delay: 0.31 },
  { id: 'b9', startX: 136, startY: 358, endX: 385, endY: 162, scale: 0.68, delay: 0.42 }
];

export const LevelTransitionOverlay: React.FC<LevelTransitionOverlayProps> = ({
  completedTier,
  nextTier,
  chapterTitle,
  tierCorrectCount,
  tierTotalCount,
  tierEarnedPoints,
  initialScene,
  onContinue
}) => {
  const [scene, setScene] = useState<TransitionSceneKind>(initialScene);
  const [animCycle, setAnimCycle] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setScene(initialScene);
  }, [initialScene]);

  const switchScene = (nextScene: TransitionSceneKind) => {
    setScene(nextScene);
    setAnimCycle((c) => c + 1);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-xl border border-[#57534E] bg-[#24201E] overflow-hidden"
      >
        {/* Top Banner Header */}
        <div className="px-6 py-5 border-b border-[#3A3430] bg-[#1C1917] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[#86EFAC] uppercase tracking-wider">
              Vượt qua Cấp bậc {completedTier.order}: {completedTier.name} · {chapterTitle}
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#FBF9F5] mt-1">
              Mở khóa Cấp bậc {nextTier.order}: {nextTier.name}
            </h2>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono tabular-nums shrink-0">
            <div>
              <span className="text-[#A8A29E] block">Kết quả mức vừa qua</span>
              <span className="text-sm font-semibold text-[#FBF9F5]">
                {tierCorrectCount}/{tierTotalCount} câu đúng (
                {tierTotalCount > 0 ? Math.round((tierCorrectCount / tierTotalCount) * 100) : 0}%)
              </span>
            </div>
            <div className="w-px h-7 bg-[#3A3430]" />
            <div>
              <span className="text-[#A8A29E] block">Điểm đạt được</span>
              <span className="text-sm font-semibold text-[#F59E0B]">
                +{tierEarnedPoints}đ
              </span>
            </div>
          </div>
        </div>

        {/* Scene Switcher Bar */}
        <div className="px-6 pt-4 pb-2 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-[#D6CEBE]">
            {scene === 'birds'
              ? 'Đàn chim Pơ-lang tung cánh'
              : '7 đôi tay kết nghĩa · Dây thổ cẩm'}
          </p>

          <div
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#1C1917] border border-[#3A3430]"
            role="tablist"
            aria-label="Chọn hoạt ảnh chuyển cấp"
          >
            <button
              type="button"
              role="tab"
              aria-selected={scene === 'birds'}
              onClick={() => switchScene('birds')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                scene === 'birds'
                  ? 'bg-[#9A2E20] text-[#FBF9F5]'
                  : 'text-[#D6CEBE] hover:text-[#FBF9F5]'
              }`}
            >
              <Feather className="w-3.5 h-3.5" />
              Đàn chim tung cánh
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={scene === 'hands'}
              onClick={() => switchScene('hands')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                scene === 'hands'
                  ? 'bg-[#9A2E20] text-[#FBF9F5]'
                  : 'text-[#D6CEBE] hover:text-[#FBF9F5]'
              }`}
            >
              <Handshake className="w-3.5 h-3.5" />
              7 Đôi tay thổ cẩm
            </button>
          </div>
        </div>

        {/* Animated Stage */}
        <div className="px-6 py-3">
          <div className="relative rounded-xl border border-[#3A3430] bg-[#161412] overflow-hidden">
            {scene === 'birds' ? (
              <svg
                key={`birds-${animCycle}`}
                viewBox="0 0 600 360"
                className="w-full h-auto block"
                role="img"
                aria-label="Hoạt ảnh đàn chim bay lên trời cao đại ngàn khi chuyển cấp độ"
              >
                <defs>
                  <linearGradient id="skyDawnGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1A2632" />
                    <stop offset="48%" stopColor="#3B2D26" />
                    <stop offset="82%" stopColor="#8A4424" />
                    <stop offset="100%" stopColor="#D97706" />
                  </linearGradient>
                  <radialGradient id="sunGlow" cx="50%" cy="68%" r="45%">
                    <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.85" />
                    <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Dawn Sky */}
                <rect width="600" height="360" fill="url(#skyDawnGrad)" />
                <rect width="600" height="360" fill="url(#sunGlow)" />

                {/* Rising Morning Sun & Concentric Brocade Rays */}
                <motion.g
                  initial={prefersReducedMotion ? false : { y: 42, opacity: 0.35 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <circle cx="330" cy="238" r="46" fill="#FDE68A" opacity="0.22" />
                  <circle cx="330" cy="238" r="30" fill="#FBBF24" opacity="0.72" />
                </motion.g>

                {/* Subtle Wind & Sky Ribbons */}
                <motion.path
                  d="M 40 210 Q 190 165 340 120 T 575 68"
                  fill="none"
                  stroke="#FDE68A"
                  strokeWidth="1.2"
                  strokeDasharray="6 8"
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 0.3 }}
                  transition={{ duration: 1.2, delay: 0.3 }}
                />
                <motion.path
                  d="M 20 260 Q 175 210 310 155 T 560 95"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="1"
                  strokeDasharray="4 10"
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 0.24 }}
                  transition={{ duration: 1.2, delay: 0.45 }}
                />

                {/* Layered Ngọc Linh Mountain Ranges */}
                <path
                  d="M 0 285 L 65 248 L 138 262 L 222 214 L 298 242 L 385 196 L 468 234 L 542 208 L 600 245 L 600 360 L 0 360 Z"
                  fill="#292524"
                  opacity="0.82"
                />
                <path
                  d="M 0 315 L 88 278 L 164 294 L 248 258 L 340 288 L 432 252 L 516 280 L 600 264 L 600 360 L 0 360 Z"
                  fill="#1E3A2F"
                />
                <path
                  d="M 0 336 Q 150 318 300 332 T 600 326 L 600 360 L 0 360 Z"
                  fill="#141210"
                />

                {/* Flock of Highland Birds Flying Skyward */}
                {BIRD_FLOCK.map((bird, idx) => (
                  <motion.g
                    key={bird.id}
                    initial={
                      prefersReducedMotion
                        ? { x: bird.endX, y: bird.endY, opacity: 1, scale: bird.scale }
                        : { x: bird.startX, y: bird.startY, opacity: 0, scale: bird.scale * 0.65 }
                    }
                    animate={{
                      x: bird.endX,
                      y: bird.endY,
                      opacity: 1,
                      scale: bird.scale
                    }}
                    transition={{
                      duration: 1.65,
                      delay: bird.delay,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                  >
                    <motion.g
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : {
                              y: [0, -5, 0],
                              rotate: [-3, 3, -3]
                            }
                      }
                      transition={{
                        duration: 1.15 + (idx % 3) * 0.18,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: bird.delay
                      }}
                    >
                      {/* Bird Silhouette & Sweeping Wings */}
                      <motion.path
                        d="M -18 -4 Q -9 -14 0 -2 Q 9 -14 18 -4 Q 9 -7 0 2 Q -9 -7 -18 -4 Z"
                        fill="#FBF9F5"
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : {
                                d: [
                                  'M -18 -4 Q -9 -15 0 -2 Q 9 -15 18 -4 Q 9 -7 0 2 Q -9 -7 -18 -4 Z',
                                  'M -18 5 Q -9 -2 0 -1 Q 9 -2 18 5 Q 9 1 0 3 Q -9 1 -18 5 Z',
                                  'M -18 -4 Q -9 -15 0 -2 Q 9 -15 18 -4 Q 9 -7 0 2 Q -9 -7 -18 -4 Z'
                                ]
                              }
                        }
                        transition={{
                          duration: 0.56 + (idx % 3) * 0.08,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: bird.delay
                        }}
                      />
                      {/* Tail Accent */}
                      <polygon points="-2,2 2,2 0,8" fill="#FDE68A" />
                    </motion.g>
                  </motion.g>
                ))}

                {/* Subtle Horizon Caption */}
                <text
                  x="300"
                  y="344"
                  textAnchor="middle"
                  fill="#E7E0D3"
                  fontSize="11"
                  fontFamily="ui-monospace, monospace"
                  letterSpacing="1.6"
                >
                  ĐÀN CHIM ĐẠI NGÀN VƯỢT ĐỈNH NGỌC LINH · BƯỚC VÀO CẤP BẬC {nextTier.order}
                </text>
              </svg>
            ) : (
              <svg
                key={`hands-${animCycle}`}
                viewBox="0 0 600 380"
                className="w-full h-auto block"
                role="img"
                aria-label="Hoạt ảnh 7 đôi tay chụm vào nhau buộc 7 dây thổ cẩm đại diện 7 dân tộc Tây Quảng Ngãi"
              >
                <defs>
                  <radialGradient id="hearthGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.45" />
                    <stop offset="55%" stopColor="#9A2E20" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#161412" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <rect width="600" height="380" fill="#161412" />
                <circle cx="300" cy="186" r="170" fill="url(#hearthGlow)" />

                {/* Subtle Outer Circle Connecting All 7 Communities */}
                <motion.circle
                  cx="300"
                  cy="186"
                  r="138"
                  fill="none"
                  stroke="#57534E"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 0.65, scale: 1 }}
                  transition={{ duration: 0.9, delay: 0.45 }}
                />

                {/* Central Sun-Star Emblem Where All 7 Pairs Join */}
                <motion.g
                  transform="translate(300, 186)"
                  initial={prefersReducedMotion ? false : { scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <circle cx="0" cy="0" r="28" fill="#24201E" stroke="#F59E0B" strokeWidth="1.5" />
                  <polygon
                    points="0,-20 5,-6 19,-6 8,3 12,17 0,9 -12,17 -8,3 -19,-6 -5,-6"
                    fill="#F59E0B"
                    opacity="0.9"
                  />
                  <circle cx="0" cy="0" r="6" fill="#FBF9F5" />
                </motion.g>

                {/* 7 Pairs of Hands Reaching Inward with 7 Ethnic Brocade Wrist Cords */}
                {SEVEN_ETHNIC_CORDS.map((eth, idx) => {
                  const angleDeg = -90 + (idx * 360) / 7;
                  const angleRad = (angleDeg * Math.PI) / 180;
                  const labelRadius = 158;
                  const labelX = 300 + Math.cos(angleRad) * labelRadius;
                  const labelY = 186 + Math.sin(angleRad) * labelRadius;

                  return (
                    <g key={eth.id}>
                      <g transform={`translate(300, 186) rotate(${angleDeg + 90})`}>
                        <motion.g
                          initial={prefersReducedMotion ? false : { y: 42, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{
                            duration: 0.85,
                            delay: 0.1 + idx * 0.08,
                            ease: [0.16, 1, 0.3, 1]
                          }}
                        >
                          {/* Left & Right Arm Pair ("Đôi tay") Reaching Toward Center (0, 0) */}
                          {/* Left Forearm & Hand */}
                          <path
                            d="M -17 122 L -15 70 Q -15 58 -11 46 L -8 37 Q -6 33 -3 36 L -4 48 Q -3 35 1 36 L 1 50 Q 4 40 6 43 L 4 59 Q -3 68 -4 74 L -4 122 Z"
                            fill="#C99672"
                            stroke="#5C3A21"
                            strokeWidth="1"
                          />
                          {/* Right Forearm & Hand */}
                          <path
                            d="M 17 122 L 15 70 Q 15 58 11 46 L 8 37 Q 6 33 3 36 L 4 48 Q 3 35 -1 36 L -1 50 Q -4 40 -6 43 L -4 59 Q 3 68 4 74 L 4 122 Z"
                            fill="#BA845E"
                            stroke="#5C3A21"
                            strokeWidth="1"
                          />

                          {/* Woven Ethnic Brocade Wrist Cord ("Dây thổ cẩm") Wrapped Around Both Wrists */}
                          <motion.g
                            initial={prefersReducedMotion ? false : { scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.45, delay: 0.55 + idx * 0.06 }}
                          >
                            {/* Main Brocade Band */}
                            <rect
                              x="-18"
                              y="80"
                              width="36"
                              height="12"
                              rx="2"
                              fill={eth.primary}
                              stroke={eth.secondary}
                              strokeWidth="1.2"
                            />
                            {/* Brocade Diamond / Chevron Motif Inside Cord */}
                            <polygon points="-11,86 -7,82 -3,86 -7,90" fill={eth.accent} />
                            <polygon points="-4,86 0,81 4,86 0,91" fill={eth.secondary} />
                            <polygon points="3,86 7,82 11,86 7,90" fill={eth.accent} />
                            <line
                              x1="-17"
                              y1="81.5"
                              x2="17"
                              y2="81.5"
                              stroke={eth.accent}
                              strokeWidth="1"
                            />
                            <line
                              x1="-17"
                              y1="90.5"
                              x2="17"
                              y2="90.5"
                              stroke={eth.accent}
                              strokeWidth="1"
                            />

                            {/* Tied Knot & Braided Hanging Tassels */}
                            <circle
                              cx="0"
                              cy="92"
                              r="2.6"
                              fill={eth.accent}
                              stroke={eth.secondary}
                              strokeWidth="0.9"
                            />
                            <line
                              x1="-2"
                              y1="94"
                              x2="-6"
                              y2="105"
                              stroke={eth.primary}
                              strokeWidth="1.6"
                            />
                            <line
                              x1="2"
                              y1="94"
                              x2="6"
                              y2="105"
                              stroke={eth.accent}
                              strokeWidth="1.6"
                            />
                          </motion.g>
                        </motion.g>
                      </g>

                      {/* Ethnic Name Tag Around the Circle */}
                      <motion.g
                        initial={prefersReducedMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4, delay: 0.75 + idx * 0.06 }}
                      >
                        <rect
                          x={labelX - 39}
                          y={labelY - 10}
                          width="78"
                          height="20"
                          rx="4"
                          fill="#24201E"
                          stroke={eth.id === 'brau' ? '#B91C1C' : eth.primary}
                          strokeWidth="1.2"
                        />
                        <text
                          x={labelX}
                          y={labelY + 3.5}
                          textAnchor="middle"
                          fill="#FBF9F5"
                          fontSize="10"
                          fontWeight="600"
                          fontFamily="sans-serif"
                        >
                          {eth.name}
                        </text>
                      </motion.g>
                    </g>
                  );
                })}

                <text
                  x="300"
                  y="368"
                  textAnchor="middle"
                  fill="#E7E0D3"
                  fontSize="10.5"
                  fontFamily="ui-monospace, monospace"
                  letterSpacing="1.3"
                >
                  7 ĐÔI TAY KẾT NGHĨA · DÂY THỔ CẨM 7 DÂN TỘC TÂY QUẢNG NGÃI
                </text>
              </svg>
            )}
          </div>
        </div>

        {/* 7 Ethnic Cords Legend Strip when viewing hands */}
        {scene === 'hands' && (
          <div className="px-6 pb-2">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-[11px]">
              {SEVEN_ETHNIC_CORDS.map((eth) => (
                <div
                  key={eth.id}
                  className="px-2.5 py-1.5 rounded border border-[#3A3430] bg-[#1C1917]"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-xs shrink-0 border border-white/20"
                      style={{ backgroundColor: eth.primary }}
                    />
                    <span className="font-semibold text-[#FBF9F5] truncate">{eth.name}</span>
                  </div>
                  <p className="text-[10px] text-[#A8A29E] truncate mt-0.5">{eth.motif}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Next Level Summary & Continue CTA */}
        <div className="px-6 py-4 border-t border-[#3A3430] bg-[#1C1917] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs font-mono text-[#F59E0B]">
            Cấp {nextTier.order}: {nextTier.name} (+{nextTier.pointsPerQuestion}đ/câu)
          </p>

          <button
            type="button"
            onClick={onContinue}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-[#FBF9F5] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[44px] shrink-0"
          >
            Tiếp tục · {nextTier.name}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
