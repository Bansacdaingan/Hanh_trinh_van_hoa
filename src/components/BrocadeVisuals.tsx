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
              Mái vòm khum hình mai rùa chống gió lạnh núi cao vùng Pô Kô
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
