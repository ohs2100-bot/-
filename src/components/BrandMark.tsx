interface BrandMarkProps {
  className?: string;
  accentColor?: string;
  strokeColor?: string;
}

/**
 * Custom House + Scales of Justice Architectural Crest SVG
 * Represents Real Estate Dispute Law Center (부동산 + 법의 천칭)
 */
export function BrandMark({
  className = 'w-8 h-8',
  accentColor = 'var(--brand-accent)',
  strokeColor = 'currentColor',
}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Architectural House Roof & Frame */}
      <path
        d="M5 17.5L20 5.5L35 17.5"
        stroke={accentColor}
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M8.5 15.5V33.5H31.5V15.5"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="square"
      />
      {/* Scales of Justice Pillar & Beam inside House */}
      <path
        d="M20 12.5V29.5"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M13 18H27"
        stroke={accentColor}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Left & Right Scale Pans */}
      <path
        d="M13 18L10.8 23.5H15.2L13 18Z"
        stroke={strokeColor}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M27 18L24.8 23.5H29.2L27 18Z"
        stroke={strokeColor}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Base Pedestal */}
      <path
        d="M16.5 29.5H23.5"
        stroke={accentColor}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
