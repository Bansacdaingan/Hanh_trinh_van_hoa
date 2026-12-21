import React, { useState } from 'react';
import { ArrowRight, Flame, RotateCcw, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface GrandFinaleCeremonyProps {
  totalScore: number;
  onReplayAnimation?: () => void;
  onOpenCampfireGame?: () => void;
  onContinue: () => void;
  continueLabel?: string;
}

const SEVEN_ETHNIC_RIBBONS = [
  {
    id: 'xo-dang',
    name: 'Xơ Đăng',
    x: 76,
    base: '#0D2440',
    band: '#2E8B47',
    thread: '#2585D0',
    gold: '#C82828',
    motif: 'Sọc đa sắc · Sóng sin hoa nhỏ'
  },
  {
    id: 'ba-na',
    name: 'Ba Na',
    x: 150,
    base: '#B45309',
    band: '#1E3A2F',
    thread: '#FDE68A',
    gold: '#F59E0B',
    motif: 'Mặt trời 8 cánh'
  },
  {
    id: 'gie-trieng',
    name: 'Giẻ Triêng',
    x: 224,
    base: '#7C4A21',
    band: '#27272A',
    thread: '#E7E0D3',
    gold: '#D97706',
    motif: 'Sọc Đinh Tút'
  },
  {
    id: 'brau',
    name: 'Brâu',
    x: 300,
    base: '#141210',
    band: '#B91C1C',
    thread: '#EF4444',
    gold: '#DC2626',
    motif: 'Đen phối đỏ · Sóng Chiêng Tha'
  },
  {
    id: 'ro-mam',
    name: 'Rơ Măm',
    x: 376,
    base: '#F7F3EA',
    band: '#1C1917',
    thread: '#B91C1C',
    gold: '#1C1917',
    motif: 'Màu trắng bông mộc Làng Le'
  },
  {
    id: 'hre',
    name: 'Hrê',
    x: 450,
    base: '#991B1B',
    band: '#141210',
    thread: '#FBF9F5',
    gold: '#F59E0B',
    motif: 'Mắt chim Làng Teng'
  },
  {
    id: 'gia-rai',
    name: 'Jrai (Gia Rai)',
    x: 524,
    base: '#B44318',
    band: '#1E293B',
    thread: '#FDE68A',
    gold: '#F59E0B',
    motif: 'Bậc thang kỷ hà'
  }
] as const;

const TAKEOFF_Y = 332;
const FORMATION_Y = 92;

export const GrandFinaleCeremony: React.FC<GrandFinaleCeremonyProps> = ({
  totalScore,
  onReplayAnimation,
  onOpenCampfireGame,
  onContinue,
  continueLabel = 'Xem tổng kết hành trình 7 chương'
}) => {
  const [animCycle, setAnimCycle] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const handleReplay = () => {
    setAnimCycle((c) => c + 1);
    onReplayAnimation?.();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-xl border border-[#D97706]/55 bg-[#24201E] overflow-hidden shadow-2xl"
      >
        {/* Top Ceremonial Title Banner */}
        <div className="px-6 py-5 border-b border-[#3A3430] bg-[#1C1917] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#F59E0B]">
              <Flame className="w-4 h-4 text-[#F59E0B]" />
              7/7 Chương · Di sản Tây Quảng Ngãi
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FBF9F5]">
              Người giữ lửa của Đại Ngàn
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="px-4 py-2 rounded-lg border border-[#3A3430] bg-[#24201E] text-right">
              <span className="text-[11px] font-mono text-[#A8A29E] block">Tổng điểm di sản</span>
              <span className="font-mono text-lg font-semibold text-[#F59E0B] tabular-nums">
                {totalScore}đ
              </span>
            </div>
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#44403C] bg-[#24201E] hover:bg-[#2E2926] text-xs font-medium text-[#E7E0D3] cursor-pointer min-h-[42px]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Phát lại hoạt ảnh
            </button>
          </div>
        </div>

        {/* Animated Stage: 7 Birds Taking Off in Straight Formation Pulling 7 Ethnic Brocade Ribbons */}
        <div className="px-4 sm:px-6 pt-5 pb-3">
          <div className="relative rounded-xl border border-[#3A3430] bg-[#141210] overflow-hidden">
            <svg
              key={`finale-${animCycle}`}
              viewBox="0 0 600 410"
              className="w-full h-auto block"
              role="img"
              aria-label="Hoạt ảnh 7 con chim cất cánh bay lên thẳng hàng kéo theo 7 dải thổ cẩm tượng trưng 7 dân tộc Tây Quảng Ngãi"
            >
              <defs>
                <linearGradient id="finale-sky-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0F172A" />
                  <stop offset="42%" stopColor="#2D1E1C" />
                  <stop offset="78%" stopColor="#7C2D12" />
                  <stop offset="100%" stopColor="#B45309" />
                </linearGradient>

                <radialGradient id="finale-hearth-glow" cx="50%" cy="90%" r="55%">
                  <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.82" />
                  <stop offset="40%" stopColor="#EA580C" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#141210" stopOpacity="0" />
                </radialGradient>

                {/* Distinct Woven Brocade SVG Patterns for All 7 Ethnic Groups */}
                {SEVEN_ETHNIC_RIBBONS.map((eth) => (
                  <pattern
                    key={`pat-${eth.id}`}
                    id={`finale-ribbon-pattern-${eth.id}`}
                    width="18"
                    height="24"
                    patternUnits="userSpaceOnUse"
                  >
                    <rect width="18" height="24" fill={eth.base} />
                    {eth.id === 'xo-dang' ? (
                      <>
                        {/* Biên xanh lá & sọc ngang nhiều màu (xanh nước biển, đỏ, xanh lá) */}
                        <rect x="0" y="0" width="2" height="24" fill="#2E8B47" />
                        <rect x="16" y="0" width="2" height="24" fill="#2E8B47" />
                        <rect x="2" y="1" width="14" height="2.2" fill="#C82828" />
                        <rect x="2" y="4" width="14" height="2" fill="#2585D0" />
                        <rect x="2" y="18" width="14" height="2" fill="#2585D0" />
                        <rect x="2" y="21" width="14" height="2.2" fill="#C82828" />
                        {/* Đường cong hình sin & hoa nhỏ tại điểm uốn */}
                        <path
                          d="M 9,0 C 14,4 14,8 9,12 C 4,16 4,20 9,24"
                          fill="none"
                          stroke="#2585D0"
                          strokeWidth="2.2"
                        />
                        <path
                          d="M 9,0 C 14,4 14,8 9,12 C 4,16 4,20 9,24"
                          fill="none"
                          stroke="#C82828"
                          strokeWidth="0.9"
                        />
                        <polygon points="9,9.2 11.4,12 9,14.8 6.6,12" fill="#2E8B47" />
                        <circle cx="9" cy="12" r="1.2" fill="#FBF9F5" />
                      </>
                    ) : eth.id === 'brau' ? (
                      <>
                        {/* Brâu: Nền đen phối đỏ với sóng nước đối xứng */}
                        <rect x="0" y="0" width="2.8" height="24" fill="#B91C1C" />
                        <rect x="15.2" y="0" width="2.8" height="24" fill="#B91C1C" />
                        <rect x="2.8" y="2" width="12.4" height="2.2" fill="#DC2626" />
                        <rect x="2.8" y="19.8" width="12.4" height="2.2" fill="#DC2626" />
                        <polyline
                          points="4,4 14,12 4,20"
                          fill="none"
                          stroke="#EF4444"
                          strokeWidth="2"
                        />
                        <circle cx="9" cy="12" r="1.5" fill="#FBF9F5" />
                      </>
                    ) : eth.id === 'ro-mam' ? (
                      <>
                        {/* Rơ Măm: Bông trắng mộc với chỉ viền đen và đỏ mảnh */}
                        <rect x="0" y="0" width="1.8" height="24" fill="#1C1917" />
                        <rect x="16.2" y="0" width="1.8" height="24" fill="#1C1917" />
                        <rect x="1.8" y="2" width="14.4" height="1.5" fill="#B91C1C" />
                        <rect x="1.8" y="20.5" width="14.4" height="1.5" fill="#B91C1C" />
                        <polygon points="9,7 13,12 9,17 5,12" fill="none" stroke="#1C1917" strokeWidth="1.3" />
                        <circle cx="9" cy="12" r="1.4" fill="#B91C1C" />
                      </>
                    ) : (
                      <>
                        <rect x="0" y="0" width="2.2" height="24" fill={eth.band} />
                        <rect x="15.8" y="0" width="2.2" height="24" fill={eth.band} />
                        <rect x="2.2" y="2" width="13.6" height="2" fill={eth.thread} opacity="0.88" />
                        <polygon points="9,5 14,12 9,19 4,12" fill={eth.band} />
                        <polygon points="9,7.5 11.8,12 9,16.5 6.2,12" fill={eth.gold} />
                        <circle cx="9" cy="12" r="1.3" fill={eth.thread} />
                        <rect x="2.2" y="20" width="13.6" height="2" fill={eth.thread} opacity="0.88" />
                      </>
                    )}
                  </pattern>
                ))}
              </defs>

              {/* Twilight-to-Dawn Mountain Sky */}
              <rect width="600" height="410" fill="url(#finale-sky-grad)" />
              <rect width="600" height="410" fill="url(#finale-hearth-glow)" />

              {/* Subtle Sacred Title Crest in the Upper Sky */}
              <motion.g
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.85 }}
              >
                <text
                  x="300"
                  y="32"
                  textAnchor="middle"
                  fill="#FDE68A"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="serif"
                  letterSpacing="2.4"
                >
                  NGƯỜI GIỮ LỬA CỦA ĐẠI NGÀN
                </text>
                <line
                  x1="150"
                  y1="42"
                  x2="450"
                  y2="42"
                  stroke="#F59E0B"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
              </motion.g>

              {/* Subtle Horizontal Alignment Guide When the 7 Birds Reach Formation */}
              <motion.line
                x1="64"
                y1={FORMATION_Y}
                x2="536"
                y2={FORMATION_Y}
                stroke="#FDE68A"
                strokeWidth="0.9"
                strokeDasharray="4 6"
                initial={prefersReducedMotion ? { opacity: 0.35 } : { opacity: 0 }}
                animate={{ opacity: 0.35 }}
                transition={{ duration: 0.8, delay: 1.5 }}
              />

              {/* Layered Ngọc Linh Mountains */}
              <path
                d="M 0 330 L 72 292 L 154 312 L 245 268 L 328 296 L 420 264 L 512 298 L 600 278 L 600 410 L 0 410 Z"
                fill="#29201B"
                opacity="0.88"
              />
              <path
                d="M 0 356 L 98 326 L 190 342 L 300 318 L 408 340 L 502 322 L 600 344 L 600 410 L 0 410 Z"
                fill="#1C1917"
              />

              {/* Sacred Hearth Flame Glow at Base Ridge */}
              <motion.g
                transform="translate(300, 356)"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.07, 1], opacity: [0.88, 1, 0.88] }
                }
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ellipse cx="0" cy="4" rx="46" ry="12" fill="#F59E0B" opacity="0.28" />
                <path
                  d="M 0 -22 C 9 -10, 12 2, 0 10 C -12 2, -9 -10, 0 -22 Z"
                  fill="#F97316"
                  opacity="0.9"
                />
                <path
                  d="M 0 -13 C 5 -5, 6 2, 0 8 C -6 2, -5 -5, 0 -13 Z"
                  fill="#FEF08A"
                />
              </motion.g>

              {/* 7 Birds Launching Together in One Straight Aligned Row Pulling 7 Ethnic Brocade Ribbons */}
              {SEVEN_ETHNIC_RIBBONS.map((eth, idx) => {
                const startX = 300 + (idx - 3) * 18;
                const targetX = eth.x;
                const ribbonTopY = FORMATION_Y + 12;
                const ribbonHeight = TAKEOFF_Y - ribbonTopY;

                return (
                  <g key={eth.id}>
                    {/* Unfurling Woven Brocade Ribbon Trailing Straight Behind Each Bird */}
                    <motion.g
                      initial={
                        prefersReducedMotion
                          ? { scaleY: 1, opacity: 1 }
                          : { scaleY: 0.04, opacity: 0 }
                      }
                      animate={{ scaleY: 1, opacity: 1 }}
                      transition={{
                        duration: 1.9,
                        delay: 0.15,
                        ease: [0.16, 1, 0.3, 1]
                      }}
                      style={{ transformOrigin: `${targetX}px ${TAKEOFF_Y}px` }}
                    >
                      <motion.g
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : {
                                skewX: [-1.4, 1.4, -1.4]
                              }
                        }
                        transition={{
                          duration: 2.6,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: idx * 0.12
                        }}
                        style={{ transformOrigin: `${targetX}px ${ribbonTopY}px` }}
                      >
                        {/* Ribbon Outer Glow Trim */}
                        <rect
                          x={targetX - 10}
                          y={ribbonTopY}
                          width="20"
                          height={ribbonHeight}
                          rx="2"
                          fill="#000000"
                          opacity="0.35"
                        />
                        {/* Authentic Ethnic Woven Brocade Ribbon */}
                        <rect
                          x={targetX - 9}
                          y={ribbonTopY}
                          width="18"
                          height={ribbonHeight}
                          rx="1.5"
                          fill={`url(#finale-ribbon-pattern-${eth.id})`}
                          stroke={eth.gold}
                          strokeWidth="0.9"
                        />
                        {/* Hanging Tassel Fringe at Bottom of Ribbon */}
                        <line
                          x1={targetX - 6}
                          y1={TAKEOFF_Y}
                          x2={targetX - 7}
                          y2={TAKEOFF_Y + 11}
                          stroke={eth.thread}
                          strokeWidth="1.2"
                        />
                        <line
                          x1={targetX}
                          y1={TAKEOFF_Y}
                          x2={targetX}
                          y2={TAKEOFF_Y + 13}
                          stroke={eth.gold}
                          strokeWidth="1.3"
                        />
                        <line
                          x1={targetX + 6}
                          y1={TAKEOFF_Y}
                          x2={targetX + 7}
                          y2={TAKEOFF_Y + 11}
                          stroke={eth.thread}
                          strokeWidth="1.2"
                        />
                      </motion.g>
                    </motion.g>

                    {/* Highland Bird Taking Off from Base & Aligning Straight Across */}
                    <motion.g
                      initial={
                        prefersReducedMotion
                          ? { x: targetX, y: FORMATION_Y, opacity: 1, scale: 1 }
                          : { x: startX, y: TAKEOFF_Y, opacity: 0, scale: 0.72 }
                      }
                      animate={{
                        x: targetX,
                        y: FORMATION_Y,
                        opacity: 1,
                        scale: 1
                      }}
                      transition={{
                        duration: 1.9,
                        delay: 0.15,
                        ease: [0.16, 1, 0.3, 1]
                      }}
                    >
                      {/* Golden Harness Knot Connecting Bird Tail to Brocade Ribbon */}
                      <circle cx="0" cy="11" r="2.8" fill={eth.gold} stroke="#1C1917" strokeWidth="0.8" />

                      {/* Synchronized Wing Flapping in Formation */}
                      <motion.g
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { y: [0, -3.5, 0] }
                        }
                        transition={{
                          duration: 1.35,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: idx * 0.08
                        }}
                      >
                        <motion.path
                          d="M -20 -3 Q -10 -15 0 -2 Q 10 -15 20 -3 Q 10 -6 0 4 Q -10 -6 -20 -3 Z"
                          fill="#FBF9F5"
                          stroke={eth.gold}
                          strokeWidth="0.8"
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  d: [
                                    'M -20 -3 Q -10 -16 0 -2 Q 10 -16 20 -3 Q 10 -6 0 4 Q -10 -6 -20 -3 Z',
                                    'M -20 5 Q -10 -2 0 -1 Q 10 -2 20 5 Q 10 2 0 5 Q -10 2 -20 5 Z',
                                    'M -20 -3 Q -10 -16 0 -2 Q 10 -16 20 -3 Q 10 -6 0 4 Q -10 -6 -20 -3 Z'
                                  ]
                                }
                          }
                          transition={{
                            duration: 0.52,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: idx * 0.05
                          }}
                        />
                        {/* Tail Crest */}
                        <polygon points="-3,4 3,4 0,11" fill={eth.gold} />
                      </motion.g>
                    </motion.g>

                    {/* Ethnic Community Nameplate Under Each Brocade Ribbon */}
                    <motion.g
                      initial={prefersReducedMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: 1.3 + idx * 0.05 }}
                    >
                      <rect
                        x={targetX - 32}
                        y={TAKEOFF_Y + 17}
                        width="64"
                        height="20"
                        rx="4"
                        fill="#1C1917"
                        stroke={eth.id === 'ro-mam' ? '#F5EFE6' : eth.gold}
                        strokeOpacity="0.72"
                        strokeWidth="1"
                      />
                      <text
                        x={targetX}
                        y={TAKEOFF_Y + 30.5}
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

              {/* Bottom Caption */}
              <text
                x="300"
                y="396"
                textAnchor="middle"
                fill="#E7E0D3"
                fontSize="10.5"
                fontFamily="ui-monospace, monospace"
                letterSpacing="1.3"
              >
                7 CHIM ĐẠI NGÀN BAY THẲNG HÀNG · KÉO 7 DẢI THỔ CẨM 7 DÂN TỘC
              </text>
            </svg>
          </div>
        </div>

        {/* 7 Ethnic Ribbons Legend */}
        <div className="px-4 sm:px-6 pb-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-[11px]">
            {SEVEN_ETHNIC_RIBBONS.map((eth) => (
              <div
                key={eth.id}
                className="px-2.5 py-2 rounded-lg border border-[#3A3430] bg-[#1C1917]"
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-xs shrink-0 border border-white/25"
                    style={{ backgroundColor: eth.base }}
                  />
                  <span className="font-semibold text-[#FBF9F5] truncate">{eth.name}</span>
                </div>
                <p className="text-[10px] text-[#A8A29E] truncate mt-0.5">{eth.motif}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Footer */}
        <div className="px-6 py-4 border-t border-[#3A3430] bg-[#1C1917] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#F59E0B] shrink-0" />
            <p className="text-xs sm:text-sm font-medium text-[#D6CEBE]">
              Chinh phục 7/7 miền di sản · Ngọn lửa đoàn kết 7 dân tộc
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {onOpenCampfireGame && (
              <button
                type="button"
                onClick={onOpenCampfireGame}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#D97706] hover:bg-[#B45309] text-[#1C1917] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
              >
                <Flame className="w-4 h-4" />
                Múa Xoang 2D
              </button>
            )}

            <button
              type="button"
              onClick={onContinue}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#9A2E20] hover:bg-[#B23525] text-[#FBF9F5] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
            >
              {continueLabel}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
