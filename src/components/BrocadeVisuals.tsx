import React from 'react';
import type { EthnicGroupProfile } from '../types/cultural';

interface BrocadeDividerProps {
  accentHex?: string;
  secondaryHex?: string;
  className?: string;
}

export const BrocadeDivider: React.FC<BrocadeDividerProps> = ({
  accentHex = '#9A2E20',
  secondaryHex = '#1C1917',
  className = ''
}) => {
  const patternId = React.useId();
  return (
    <div className={`w-full overflow-hidden py-1 ${className}`} aria-hidden="true">
      <svg className="w-full h-4" preserveAspectRatio="none">
        <defs>
          <pattern id={patternId} width="32" height="16" patternUnits="userSpaceOnUse">
            <rect width="32" height="16" fill="transparent" />
            <line x1="0" y1="2" x2="32" y2="2" stroke={secondaryHex} strokeWidth="1" strokeOpacity="0.25" />
            <line x1="0" y1="14" x2="32" y2="14" stroke={secondaryHex} strokeWidth="1" strokeOpacity="0.25" />
            <polygon points="16,3 22,8 16,13 10,8" fill="none" stroke={accentHex} strokeWidth="1.25" />
            <polygon points="16,6 18,8 16,10 14,8" fill={accentHex} />
            <polyline points="0,8 6,8 8,5 8,11 6,8" fill="none" stroke={secondaryHex} strokeWidth="1" strokeOpacity="0.55" />
            <polyline points="32,8 26,8 24,5 24,11 26,8" fill="none" stroke={secondaryHex} strokeWidth="1" strokeOpacity="0.55" />
          </pattern>
        </defs>
        <rect width="100%" height="16" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
};

interface EthnicPatternPreviewProps {
  group: EthnicGroupProfile;
  compact?: boolean;
}

export const EthnicPatternPreview: React.FC<EthnicPatternPreviewProps> = ({
  group,
  compact = false
}) => {
  const height = compact ? 112 : 148;
  const accent = group.accentHex;
  const dark = '#1C1917';
  const cream = '#F7F4EE';
  const ochre = '#D97706';

  return (
    <div className="w-full overflow-hidden rounded-lg border border-[#DDD5C7] bg-[#1C1917]">
      <svg
        viewBox={`0 0 400 ${height}`}
        className="w-full h-auto block"
        role="img"
        aria-label={`Hoa văn thổ cẩm ${group.name}: ${group.patternName}`}
      >
        <rect
          width="400"
          height={height}
          fill={
            group.patternMotif === 'minimal-stripe'
              ? '#F7F3EA'
              : group.patternMotif === 'diamond-zig'
                ? '#0D2440'
                : group.patternMotif === 'river-wave'
                  ? '#141210'
                  : dark
          }
        />

        {group.patternMotif === 'diamond-zig' && (
          <g>
            {/* Xơ Đăng: Xanh đậm (#0D2440), Đỏ (#C82828), Xanh lá (#2E8B47), Xanh nước biển (#2585D0)
                Sọc ngang nhiều màu, đường cong hình sin, hoa nhỏ tại điểm uốn */}
            {/* Sọc ngang nhiều màu phía trên */}
            <rect x="0" y="6" width="400" height="4.5" fill="#C82828" />
            <rect x="0" y="12.5" width="400" height="3.5" fill="#2E8B47" />
            <rect x="0" y="18" width="400" height="4" fill="#2585D0" />
            <rect x="0" y="24" width="400" height="1.5" fill="#7DD3FC" fillOpacity="0.65" />

            {/* Sọc ngang nhiều màu phía dưới */}
            <rect x="0" y={height - 10.5} width="400" height="4.5" fill="#C82828" />
            <rect x="0" y={height - 16} width="400" height="3.5" fill="#2E8B47" />
            <rect x="0" y={height - 22} width="400" height="4" fill="#2585D0" />
            <rect x="0" y={height - 25.5} width="400" height="1.5" fill="#7DD3FC" fillOpacity="0.65" />

            {/* Dải nền xanh đậm giữa và đường chỉ ngang mảnh */}
            <line
              x1="0"
              y1={height / 2}
              x2="400"
              y2={height / 2}
              stroke="#1E4B7A"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Đường cong hình sin đa sắc chạy suốt dải thổ cẩm */}
            {[0, 80, 160, 240, 320].map((x) => {
              const midY = height / 2;
              const amp = compact ? 15 : 22;
              return (
                <g key={`sin-${x}`}>
                  {/* Đường sin phụ nét xanh lá song song nhẹ */}
                  <path
                    d={`M ${x},${midY} C ${x + 14},${midY + amp * 0.72} ${x + 26},${midY + amp * 0.72} ${x + 40},${midY} C ${x + 54},${midY - amp * 0.72} ${x + 66},${midY - amp * 0.72} ${x + 80},${midY}`}
                    fill="none"
                    stroke="#2E8B47"
                    strokeWidth="2.2"
                    strokeOpacity="0.85"
                  />
                  {/* Đường cong hình sin chính màu xanh nước biển + lõi đỏ */}
                  <path
                    d={`M ${x},${midY} C ${x + 14},${midY - amp} ${x + 26},${midY - amp} ${x + 40},${midY} C ${x + 54},${midY + amp} ${x + 66},${midY + amp} ${x + 80},${midY}`}
                    fill="none"
                    stroke="#2585D0"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                  />
                  <path
                    d={`M ${x},${midY} C ${x + 14},${midY - amp} ${x + 26},${midY - amp} ${x + 40},${midY} C ${x + 54},${midY + amp} ${x + 66},${midY + amp} ${x + 80},${midY}`}
                    fill="none"
                    stroke="#C82828"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  {/* Điểm nhấn chấm xanh lá / đỏ ở đỉnh & đáy sóng */}
                  <circle cx={x + 20} cy={midY - amp * 0.75} r="2" fill="#7DD3FC" />
                  <circle cx={x + 60} cy={midY + amp * 0.75} r="2" fill="#7DD3FC" />
                </g>
              );
            })}

            {/* Hoa nhỏ 4 cánh dệt ngay tại các điểm uốn (x = 40, 80, ..., 360) */}
            {[40, 80, 120, 160, 200, 240, 280, 320, 360].map((ix, idx) => (
              <g key={`floret-${ix}`} transform={`translate(${ix}, ${height / 2})`}>
                {/* Cánh hoa nhỏ trên/dưới/trái/phải tại điểm uốn */}
                <polygon
                  points="0,-7 2.4,-2.6 0,-1.2 -2.4,-2.6"
                  fill={idx % 2 === 0 ? '#C82828' : '#2E8B47'}
                />
                <polygon
                  points="0,7 2.4,2.6 0,1.2 -2.4,2.6"
                  fill={idx % 2 === 0 ? '#C82828' : '#2E8B47'}
                />
                <polygon
                  points="-7,0 -2.6,-2.4 -1.2,0 -2.6,2.4"
                  fill={idx % 2 === 0 ? '#2E8B47' : '#C82828'}
                />
                <polygon
                  points="7,0 2.6,-2.4 1.2,0 2.6,2.4"
                  fill={idx % 2 === 0 ? '#2E8B47' : '#C82828'}
                />
                {/* Nhụy hoa xanh nước biển sáng & điểm tâm */}
                <circle r="2.6" fill="#38BDF8" />
                <circle r="1.1" fill="#FBF9F5" />
              </g>
            ))}
          </g>
        )}

        {group.patternMotif === 'sunburst-star' && (
          <g>
            {/* Ba Na: Eight-pointed stars / sun motifs + fern fronds */}
            <rect x="0" y="10" width="400" height="6" fill={accent} />
            <rect x="0" y={height - 16} width="400" height="6" fill={accent} />
            {[40, 120, 200, 280, 360].map((cx) => (
              <g key={cx} transform={`translate(${cx}, ${height / 2})`}>
                <circle r="24" fill="none" stroke={cream} strokeWidth="1.5" strokeDasharray="4 3" />
                {[0, 45, 90, 135].map((deg) => (
                  <g key={deg} transform={`rotate(${deg})`}>
                    <line x1="-22" y1="0" x2="22" y2="0" stroke={ochre} strokeWidth="2" />
                    <polygon points="0,-24 4,-16 -4,-16" fill={cream} />
                    <polygon points="0,24 4,16 -4,16" fill={cream} />
                  </g>
                ))}
                <circle r="7" fill={accent} stroke={cream} strokeWidth="1.5" />
              </g>
            ))}
          </g>
        )}

        {group.patternMotif === 'turtle-chevron' && (
          <g>
            {/* Giẻ Triêng: Horizontal multi-band stripes & turtle shell chevrons */}
            <rect x="0" y="14" width="400" height="6" fill={cream} />
            <rect x="0" y="24" width="400" height="5" fill={accent} />
            <rect x="0" y={height - 20} width="400" height="6" fill={cream} />
            <rect x="0" y={height - 29} width="400" height="5" fill={accent} />
            {[0, 40, 80, 120, 160, 200, 240, 280, 320, 360].map((x) => (
              <g key={x} transform={`translate(${x}, ${height / 2})`}>
                <polygon points="20,-20 36,0 20,20 4,0" fill="none" stroke={ochre} strokeWidth="2" />
                <polygon points="20,-10 28,0 20,10 12,0" fill={cream} />
                <line x1="0" y1="0" x2="40" y2="0" stroke={accent} strokeWidth="1.5" />
              </g>
            ))}
          </g>
        )}

        {group.patternMotif === 'river-wave' && (
          <g>
            {/* Brâu: Nền đen phối đỏ cùng đường viền sóng nước đối xứng */}
            <rect x="0" y="7" width="400" height="7" fill="#B91C1C" />
            <rect x="0" y="16" width="400" height="2" fill="#EF4444" fillOpacity="0.8" />
            <rect x="0" y={height - 14} width="400" height="7" fill="#B91C1C" />
            <rect x="0" y={height - 18} width="400" height="2" fill="#EF4444" fillOpacity="0.8" />
            <rect x="0" y={height / 2 - 22} width="400" height="44" fill="#7F1D1D" fillOpacity="0.45" />
            <line x1="0" y1={height / 2 - 22} x2="400" y2={height / 2 - 22} stroke="#DC2626" strokeWidth="1.5" />
            <line x1="0" y1={height / 2 + 22} x2="400" y2={height / 2 + 22} stroke="#DC2626" strokeWidth="1.5" />
            {[0, 40, 80, 120, 160, 200, 240, 280, 320, 360].map((x) => (
              <g key={x} transform={`translate(${x}, ${height / 2})`}>
                <polyline
                  points="0,14 10,-14 20,14 30,-14 40,14"
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <polyline
                  points="0,14 10,-14 20,14 30,-14 40,14"
                  fill="none"
                  stroke={cream}
                  strokeWidth="1"
                  strokeOpacity="0.7"
                  strokeLinejoin="round"
                />
                <circle cx="20" cy="0" r="3" fill="#141210" stroke="#EF4444" strokeWidth="1.2" />
              </g>
            ))}
          </g>
        )}

        {group.patternMotif === 'minimal-stripe' && (
          <g>
            {/* Rơ Măm: Thổ cẩm màu trắng bông mộc Làng Le, chỉ cài viền đen – đỏ mảnh */}
            {[12, 24, 36, 48, 60, 72, 84, 96, 108, 120, 132].map((wy) => (
              <line
                key={`weave-${wy}`}
                x1="0"
                y1={wy}
                x2="400"
                y2={wy}
                stroke="#E5DEC9"
                strokeWidth="0.8"
                strokeOpacity="0.6"
              />
            ))}
            <rect x="0" y="12" width="400" height="7" fill={dark} />
            <rect x="0" y="22" width="400" height="3.5" fill="#B91C1C" />
            <rect x="0" y={height - 19} width="400" height="7" fill={dark} />
            <rect x="0" y={height - 25.5} width="400" height="3.5" fill="#B91C1C" />
            {[20, 60, 100, 140, 180, 220, 260, 300, 340, 380].map((x) => (
              <g key={x} transform={`translate(${x}, ${height / 2})`}>
                <polygon points="0,-9 9,0 0,9 -9,0" fill="#FFFFFF" stroke={dark} strokeWidth="1.8" />
                <circle r="2.3" fill="#B91C1C" />
              </g>
            ))}
          </g>
        )}

        {group.patternMotif === 'lang-teng-eye' && (
          <g>
            {/* Hrê Làng Teng: Classic black-red-white bands with bird-eye diamond motifs */}
            <rect x="0" y="12" width="400" height="8" fill="#991B1B" />
            <rect x="0" y="23" width="400" height="3" fill={cream} />
            <rect x="0" y={height - 20} width="400" height="8" fill="#991B1B" />
            <rect x="0" y={height - 26} width="400" height="3" fill={cream} />
            {[0, 40, 80, 120, 160, 200, 240, 280, 320, 360].map((x) => (
              <g key={x} transform={`translate(${x}, ${height / 2})`}>
                <polygon points="20,-18 35,0 20,18 5,0" fill="none" stroke={cream} strokeWidth="2" />
                <polygon points="20,-9 27,0 20,9 13,0" fill="#991B1B" />
                <circle cx="20" cy="0" r="2.5" fill={cream} />
                <line x1="0" y1="-24" x2="40" y2="-24" stroke="#991B1B" strokeWidth="2" strokeDasharray="6 4" />
                <line x1="0" y1="24" x2="40" y2="24" stroke="#991B1B" strokeWidth="2" strokeDasharray="6 4" />
              </g>
            ))}
          </g>
        )}

        {group.patternMotif === 'terraced-step' && (
          <g>
            {/* Gia Rai: Geometric terraced steps & symmetric triangles */}
            <rect x="0" y="10" width="400" height="5" fill={accent} />
            <rect x="0" y={height - 15} width="400" height="5" fill={accent} />
            {[0, 50, 100, 150, 200, 250, 300, 350].map((x) => (
              <g key={x} transform={`translate(${x}, ${height / 2})`}>
                <polyline
                  points="0,20 12,20 12,8 25,8 25,-8 38,-8 38,-20 50,-20"
                  fill="none"
                  stroke={ochre}
                  strokeWidth="2.5"
                />
                <polygon points="10,-22 18,-12 2,-12" fill={cream} />
                <polygon points="40,22 48,12 32,12" fill={accent} />
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
};

interface ArchitectureDiagramProps {
  architectureType: EthnicGroupProfile['architectureType'];
  accentHex?: string;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  architectureType,
  accentHex = '#9A2E20'
}) => {
  return (
    <div className="w-full overflow-hidden rounded-lg border border-[#DDD5C7] bg-[#FBF9F5] p-3">
      <svg viewBox="0 0 360 155" className="w-full h-auto block" role="img" aria-label="Sơ đồ mặt cắt kiến trúc nhà truyền thống">
        {/* Ground baseline */}
        <line x1="16" y1="138" x2="344" y2="138" stroke="#78716C" strokeWidth="1.5" />

        {architectureType === 'nha-rong-ba-na' && (
          <g>
            {/* Towering axe-blade steep roof */}
            <polygon points="180,14 252,96 108,96" fill={accentHex} fillOpacity="0.14" stroke="#1C1917" strokeWidth="2" />
            <path d="M 180 14 Q 145 55 102 98" fill="none" stroke="#1C1917" strokeWidth="2.2" />
            <path d="M 180 14 Q 215 55 258 98" fill="none" stroke="#1C1917" strokeWidth="2.2" />
            <line x1="175" y1="10" x2="185" y2="10" stroke={accentHex} strokeWidth="2.5" />
            {/* Stilt floor & posts */}
            <rect x="116" y="96" width="128" height="18" fill="#D6CEBE" stroke="#1C1917" strokeWidth="1.5" />
            {[124, 152, 180, 208, 236].map((x) => (
              <line key={x} x1={x} y1="114" x2={x} y2="138" stroke="#1C1917" strokeWidth="3" />
            ))}
            {/* Ladder */}
            <line x1="86" y1="138" x2="112" y2="106" stroke={accentHex} strokeWidth="2.2" />
            <text x="180" y="151" textAnchor="middle" fontSize="10" fill="#57534E">
              Mái vút cao hình lưỡi rìu (14–18m) · Sàn cột gỗ mộng mây
            </text>
          </g>
        )}

        {architectureType === 'nha-rong-gie-trieng' && (
          <g>
            {/* Curved turtle-shell dome roof */}
            <path
              d="M 88 96 Q 180 26 272 96 Z"
              fill={accentHex}
              fillOpacity="0.16"
              stroke="#1C1917"
              strokeWidth="2.2"
            />
            <path d="M 122 96 Q 180 48 238 96" fill="none" stroke={accentHex} strokeWidth="1.2" strokeDasharray="4 3" />
            <rect x="102" y="96" width="156" height="18" fill="#D6CEBE" stroke="#1C1917" strokeWidth="1.5" />
            {[112, 145, 180, 215, 248].map((x) => (
              <line key={x} x1={x} y1="114" x2={x} y2="138" stroke="#1C1917" strokeWidth="3" />
            ))}
            <line x1="78" y1="138" x2="102" y2="106" stroke={accentHex} strokeWidth="2.2" />
            <text x="180" y="151" textAnchor="middle" fontSize="10" fill="#57534E">
              Mái vòm khum hình mai rùa chống gió núi cao Đăk Glei
            </text>
          </g>
        )}

        {(architectureType === 'nha-rong-xo-dang' ||
          architectureType === 'nha-rong-brau' ||
          architectureType === 'nha-rong-ro-mam') && (
          <g>
            {/* Steep classic Highland Nha Rong with decorative ridge horns */}
            <polygon points="180,26 248,96 112,96" fill={accentHex} fillOpacity="0.15" stroke="#1C1917" strokeWidth="2" />
            <line x1="170" y1="20" x2="180" y2="30" stroke={accentHex} strokeWidth="2.2" />
            <line x1="190" y1="20" x2="180" y2="30" stroke={accentHex} strokeWidth="2.2" />
            <rect x="118" y="96" width="124" height="18" fill="#D6CEBE" stroke="#1C1917" strokeWidth="1.5" />
            {[126, 154, 180, 206, 234].map((x) => (
              <line key={x} x1={x} y1="114" x2={x} y2="138" stroke="#1C1917" strokeWidth="2.8" />
            ))}
            <line x1="92" y1="138" x2="116" y2="106" stroke={accentHex} strokeWidth="2" />
            {architectureType === 'nha-rong-ro-mam' && (
              <line x1="268" y1="138" x2="244" y2="106" stroke={accentHex} strokeWidth="2" />
            )}
            <text x="180" y="151" textAnchor="middle" fontSize="10" fill="#57534E">
              {architectureType === 'nha-rong-xo-dang'
                ? 'Nhà rông Xơ Đăng · Nóc trang trí sừng & bếp lửa thiêng'
                : architectureType === 'nha-rong-brau'
                  ? 'Nhà rông Brâu (Đăk Mế) · Tỷ lệ cân đối & nơi cất Chiêng Tha'
                  : 'Nhà rông & nhà sàn Làng Le · Hệ hai cầu thang truyền thống'}
            </text>
          </g>
        )}

        {architectureType === 'nha-san-hre' && (
          <g>
            {/* Hrê wide valley stilt house with extended verandah */}
            <polygon points="75,92 120,48 240,48 285,92" fill={accentHex} fillOpacity="0.15" stroke="#1C1917" strokeWidth="2" />
            <line x1="120" y1="48" x2="240" y2="48" stroke={accentHex} strokeWidth="2.5" />
            <rect x="86" y="92" width="188" height="22" fill="#D6CEBE" stroke="#1C1917" strokeWidth="1.5" />
            {/* Side verandah / porch */}
            <rect x="64" y="98" width="22" height="16" fill="#EBE5D9" stroke="#1C1917" strokeWidth="1.2" />
            {[92, 130, 168, 206, 244, 268].map((x) => (
              <line key={x} x1={x} y1="114" x2={x} y2="138" stroke="#1C1917" strokeWidth="2.8" />
            ))}
            <line x1="46" y1="138" x2="64" y2="108" stroke={accentHex} strokeWidth="2" />
            <text x="180" y="151" textAnchor="middle" fontSize="10" fill="#57534E">
              Nhà sàn Hrê 3–5 gian · Mái lá cọ & hiên giã gạo, dệt vải
            </text>
          </g>
        )}

        {architectureType === 'nha-dai-gia-rai' && (
          <g>
            {/* Gia Rai elongated matrilineal longhouse */}
            <polygon points="38,94 64,56 296,56 322,94" fill={accentHex} fillOpacity="0.15" stroke="#1C1917" strokeWidth="2" />
            <rect x="48" y="94" width="264" height="20" fill="#D6CEBE" stroke="#1C1917" strokeWidth="1.5" />
            {/* Partition marks indicating extended family bays */}
            {[104, 158, 212, 266].map((x) => (
              <line key={x} x1={x} y1="94" x2={x} y2="114" stroke="#78716C" strokeWidth="1" strokeDasharray="2 2" />
            ))}
            {[56, 100, 144, 188, 232, 276, 304].map((x) => (
              <line key={x} x1={x} y1="114" x2={x} y2="138" stroke="#1C1917" strokeWidth="2.6" />
            ))}
            <line x1="24" y1="138" x2="48" y2="104" stroke={accentHex} strokeWidth="2" />
            <line x1="336" y1="138" x2="312" y2="104" stroke={accentHex} strokeWidth="2" />
            <text x="180" y="151" textAnchor="middle" fontSize="10" fill="#57534E">
              Nhà dài mẫu hệ Gia Rai · Nối thêm gian khi con gái lập gia đình
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
