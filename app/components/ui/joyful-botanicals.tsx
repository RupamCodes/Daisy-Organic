'use client';

import type { CSSProperties } from 'react';

interface MotifProps {
  className?: string;
  style?: CSSProperties;
}

/**
 * Cheerful geometric & organic Daisy emblem rendered in crisp vector curves.
 * Uses the V4 signature palette: Petal Pink, Butter Yellow, Soft Lilac, Deep Orchid.
 */
export function DaisyFlowerMark({
  className = '',
  style,
  variant = 'pink',
}: MotifProps & { variant?: 'pink' | 'lilac' | 'yellow' | 'sage' }) {
  const petalFill =
    variant === 'lilac'
      ? '#E8D9F4'
      : variant === 'yellow'
        ? '#FAF8F4'
        : variant === 'sage'
          ? '#D5E5C3'
          : '#F5C9DA';

  const coreFill = variant === 'yellow' ? '#E8D9F4' : '#F8E9AC';

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      {Array.from({ length: 10 }, (_, idx) => (
        <ellipse
          key={idx}
          cx="60"
          cy="26"
          rx="12.5"
          ry="24"
          fill={petalFill}
          stroke="#59376B"
          strokeWidth="1.35"
          transform={`rotate(${idx * 36} 60 60)`}
        />
      ))}
      <circle cx="60" cy="60" r="18" fill={coreFill} stroke="#59376B" strokeWidth="1.5" />
      <circle cx="54" cy="56" r="2" fill="#59376B" opacity="0.5" />
      <circle cx="65" cy="57" r="1.6" fill="#59376B" opacity="0.5" />
      <circle cx="60" cy="65" r="1.8" fill="#59376B" opacity="0.5" />
    </svg>
  );
}

/**
 * Scattered translucent pastel petals for subtle hero & campaign depth.
 */
export function FloatingPetalCluster({ className = '', style }: MotifProps) {
  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M52 44C66 28 89 29 97 47C84 65 62 66 52 44Z"
        fill="#F5C9DA"
        fillOpacity="0.82"
        stroke="#59376B"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      <path
        d="M198 30C219 20 239 34 236 56C215 62 197 49 198 30Z"
        fill="#E8D9F4"
        fillOpacity="0.85"
        stroke="#59376B"
        strokeOpacity="0.24"
        strokeWidth="1"
      />
      <path
        d="M132 146C151 132 176 142 178 164C157 175 135 166 132 146Z"
        fill="#F8E9AC"
        fillOpacity="0.85"
        stroke="#59376B"
        strokeOpacity="0.22"
        strokeWidth="1"
      />
      <path
        d="M28 158C45 144 68 148 74 166C55 178 34 173 28 158Z"
        fill="#D5E5C3"
        fillOpacity="0.85"
        stroke="#59376B"
        strokeOpacity="0.24"
        strokeWidth="1"
      />
    </svg>
  );
}

/**
 * Minimal botanical line-art branch for clean editorial accents & dividers.
 */
export function BotanicalLineSpray({ className = '', style }: MotifProps) {
  return (
    <svg
      viewBox="0 0 180 200"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M90 188C88 142 94 102 90 52"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M90 144C62 132 45 112 38 88C64 94 81 112 90 134"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="#D5E5C3"
        fillOpacity="0.45"
      />
      <path
        d="M91 112C118 100 136 80 142 56C116 64 98 82 91 102"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="#E8D9F4"
        fillOpacity="0.45"
      />
      <g transform="translate(90 46)">
        {Array.from({ length: 8 }, (_, idx) => (
          <ellipse
            key={idx}
            cx="0"
            cy="-16"
            rx="6"
            ry="13"
            fill="#F5C9DA"
            fillOpacity="0.7"
            stroke="currentColor"
            strokeWidth="1.1"
            transform={`rotate(${idx * 45})`}
          />
        ))}
        <circle cx="0" cy="0" r="8" fill="#F8E9AC" stroke="currentColor" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

/**
 * Curved circular typography seal inspired by contemporary beauty flagships.
 * Gentle ambient rotation stops automatically under prefers-reduced-motion.
 */
export function CurvedBloomBadge({
  text = 'EVERYDAY CARE · IN FULL BLOOM · DAISY CONCEPT · ',
  className = '',
  idSuffix = 'hero',
}: {
  text?: string;
  className?: string;
  idSuffix?: string;
}) {
  const pathId = `daisy-curve-${idSuffix}`;

  return (
    <div
      className={`relative grid place-items-center rounded-full bg-[#FAF8F4]/92 p-1.5 shadow-[0_10px_28px_rgba(89,55,107,0.16)] backdrop-blur-sm select-none ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 160 160" className="bloom-spin h-full w-full overflow-visible">
        <defs>
          <path
            id={pathId}
            d="M 80, 80 m -58, 0 a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0"
          />
        </defs>
        <text
          fill="#59376B"
          fontSize="10.2"
          fontWeight="700"
          letterSpacing="2.4"
          className="font-ui uppercase"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <DaisyFlowerMark variant="pink" className="absolute h-[42%] w-[42%]" />
    </div>
  );
}

/**
 * Decorative pastel stage artwork tailored cleanly per product ID.
 * Clearly illustrative — never mimics unverified labels or physical tubes/bottles.
 */
export function ProductArtMotif({ productId }: { productId: string }) {
  if (productId === 'P001') {
    return (
      <svg viewBox="0 0 360 450" fill="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="290" cy="84" r="68" fill="#F5C9DA" fillOpacity="0.6" />
        <circle cx="74" cy="368" r="82" fill="#E8D9F4" fillOpacity="0.55" />
        <circle cx="288" cy="356" r="34" stroke="#A83978" strokeOpacity="0.26" strokeWidth="1.5" />
        <circle cx="288" cy="356" r="18" stroke="#A83978" strokeOpacity="0.22" strokeWidth="1.5" />
      </svg>
    );
  }

  if (productId === 'P002') {
    return (
      <svg viewBox="0 0 360 450" fill="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M-20 110C48 62 124 72 162 128C106 164 26 168 -20 110Z" fill="#E8D9F4" fillOpacity="0.72" />
        <path d="M380 324C308 278 232 292 198 348C258 386 334 382 380 324Z" fill="#F5C9DA" fillOpacity="0.65" />
        <path d="M245 78C268 58 294 74 282 102C258 106 238 92 245 78Z" stroke="#59376B" strokeOpacity="0.22" strokeWidth="1.4" />
      </svg>
    );
  }

  if (productId === 'P003') {
    return (
      <svg viewBox="0 0 360 450" fill="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M-10 92Q90 42 180 92T370 92" stroke="#2E7784" strokeOpacity="0.22" strokeWidth="18" strokeLinecap="round" />
        <path d="M-10 368Q90 322 180 368T370 368" stroke="#D5E5C3" strokeOpacity="0.55" strokeWidth="22" strokeLinecap="round" />
        <circle cx="72" cy="356" r="24" fill="#FFFFFF" fillOpacity="0.45" />
      </svg>
    );
  }

  if (productId === 'P004') {
    return (
      <svg viewBox="0 0 360 450" fill="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <rect x="22" y="28" width="112" height="112" rx="56" fill="#F8E9AC" fillOpacity="0.65" />
        <circle cx="292" cy="364" r="56" fill="#E8D9F4" fillOpacity="0.6" />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={255 + i * 18} cy={78 + (i % 2) * 14} r="4.5" fill="#59376B" fillOpacity="0.22" />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 450" fill="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      <circle cx="76" cy="84" r="68" fill="#D5E5C3" fillOpacity="0.72" />
      <circle cx="294" cy="366" r="76" fill="#E8D9F4" fillOpacity="0.55" />
      <path d="M40 360C106 314 198 318 272 372" stroke="#435B3A" strokeOpacity="0.22" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
