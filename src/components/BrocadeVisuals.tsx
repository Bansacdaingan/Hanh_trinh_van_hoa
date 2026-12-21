import React from 'react';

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

