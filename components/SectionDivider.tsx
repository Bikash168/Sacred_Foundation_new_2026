import React from 'react';

export type DividerVariant =
  | 'wave'
  | 'slant-down'
  | 'slant-up'
  | 'curve-concave'
  | 'curve-convex'
  | 'peaks'
  | 'step-gold';

interface SectionDividerProps {
  variant?: DividerVariant;
  fillColor: string;
  accentGold?: boolean;
  className?: string;
}

const DIVIDER_SHAPES: Record<
  DividerVariant,
  { fillPath: string; strokePath: string }
> = {
  wave: {
    fillPath:
      'M0,36 C240,86 480,4 720,46 C960,88 1200,14 1440,52 L1440,96 L0,96 Z',
    strokePath:
      'M0,36 C240,86 480,4 720,46 C960,88 1200,14 1440,52',
  },
  'slant-down': {
    fillPath: 'M0,20 L1440,78 L1440,96 L0,96 Z',
    strokePath: 'M0,20 L1440,78',
  },
  'slant-up': {
    fillPath: 'M0,78 L1440,18 L1440,96 L0,96 Z',
    strokePath: 'M0,78 L1440,18',
  },
  'curve-concave': {
    fillPath: 'M0,12 Q720,96 1440,12 L1440,96 L0,96 Z',
    strokePath: 'M0,12 Q720,96 1440,12',
  },
  'curve-convex': {
    fillPath: 'M0,84 Q720,0 1440,84 L1440,96 L0,96 Z',
    strokePath: 'M0,84 Q720,0 1440,84',
  },
  peaks: {
    fillPath:
      'M0,64 L96,26 L192,72 L312,20 L432,68 L544,28 L664,74 L784,22 L900,66 L1024,28 L1144,70 L1264,22 L1356,58 L1440,36 L1440,96 L0,96 Z',
    strokePath:
      'M0,64 L96,26 L192,72 L312,20 L432,68 L544,28 L664,74 L784,22 L900,66 L1024,28 L1144,70 L1264,22 L1356,58 L1440,36',
  },
  'step-gold': {
    fillPath: 'M0,48 L960,48 L1060,20 L1440,20 L1440,96 L0,96 Z',
    strokePath: 'M0,48 L960,48 L1060,20 L1440,20',
  },
};

/**
 * Architectural SVG transition divider anchored to the bottom of a section.
 * Transparent above the curve so upstream gradients/textures show uninterrupted,
 * filling seamlessly below into `fillColor` (matching the next section's background).
 */
export default function SectionDivider({
  variant = 'wave',
  fillColor,
  accentGold = false,
  className = '',
}: SectionDividerProps) {
  const shape = DIVIDER_SHAPES[variant];

  return (
    <div
      className={`absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-20 -mb-px ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className="block w-full h-7 sm:h-11 lg:h-14"
      >
        <path d={shape.fillPath} fill={fillColor} />
        {accentGold && (
          <path
            d={shape.strokePath}
            fill="none"
            stroke="#D6AD60"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
    </div>
  );
}
