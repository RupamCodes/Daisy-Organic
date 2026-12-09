import type { CSSProperties } from 'react';

interface OrnamentProps {
  className?: string;
  style?: CSSProperties;
}

/**
 * Refined botanical stem engraving for editorial chapter dividers and footer flourishes.
 */
export function BotanicalStem({ className = '', style }: OrnamentProps) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 240 340"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M122 326C116 268 108 214 118 148C125 104 134 70 120 36"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M116 238C82 222 58 202 44 176C72 178 96 198 116 226"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <path
        d="M115 178C148 164 176 144 192 118C162 120 136 140 116 168"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <path
        d="M120 122C94 106 78 86 72 64C94 74 110 92 119 114"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <g transform="translate(120 34)">
        {Array.from({ length: 12 }, (_, idx) => (
          <path
            key={idx}
            d="M0 0C-6 -14 -5 -28 0 -34C5 -28 6 -14 0 0Z"
            stroke="currentColor"
            strokeWidth="0.9"
            fill="currentColor"
            fillOpacity="0.08"
            transform={`rotate(${idx * 30})`}
          />
        ))}
        <circle cx="0" cy="0" r="6" stroke="currentColor" strokeWidth="1" fill="none" />
        <circle cx="0" cy="0" r="2.2" fill="currentColor" />
      </g>
    </svg>
  );
}

/**
 * Hairline botanical horizontal section divider with subtle petal crown center.
 */
export function BotanicalDivider({ className = '', style }: OrnamentProps) {
  return (
    <div
      className={`botanical-divider ${className}`.trim()}
      style={style}
      aria-hidden="true"
    >
      <span className="botanical-divider__line" />
      <svg viewBox="0 0 64 24" width="44" height="16" fill="none" className="botanical-divider__mark">
        <path d="M4 12H24M40 12H60" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.45" />
        <path
          d="M32 3C34.5 7 37 9.5 41 12C37 14.5 34.5 17 32 21C29.5 17 27 14.5 23 12C27 9.5 29.5 7 32 3Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <circle cx="32" cy="12" r="1.8" fill="currentColor" />
      </svg>
      <span className="botanical-divider__line" />
    </div>
  );
}
