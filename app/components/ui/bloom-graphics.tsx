'use client';

import { useId, type CSSProperties } from 'react';

interface GraphicProps {
  className?: string;
  style?: CSSProperties;
}

const OUTER_PETAL_COUNT = 12;
const INNER_PETAL_COUNT = 8;

/**
 * Original Daisy Organic botanical symbol with individually targetable petals
 * (`data-daisy-petal`) and drawn halo ring (`data-daisy-halo`) for coordinated GSAP choreography.
 */
export function AnimatedDaisyEmblem({
  className = '',
  style,
  variant = 'bloom',
  showHalo = true,
}: GraphicProps & {
  variant?: 'bloom' | 'pink' | 'lilac' | 'sage' | 'butter';
  showHalo?: boolean;
}) {
  const petalOuterFill =
    variant === 'lilac'
      ? '#EFE6FA'
      : variant === 'sage'
        ? '#E3EED6'
        : variant === 'butter'
          ? '#FCF3D1'
          : variant === 'pink'
            ? '#FAE0EA'
            : '#FAF8F4';

  const petalInnerFill =
    variant === 'sage'
      ? '#D5E5C3'
      : variant === 'butter'
        ? '#F8E9AC'
        : variant === 'lilac'
          ? '#E8D9F4'
          : '#F5C9DA';

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      {showHalo && (
        <circle
          cx="90"
          cy="90"
          r="80"
          stroke="#59376B"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeDasharray="3 5"
          pathLength={1}
          data-daisy-halo
        />
      )}

      {/* Outer sculptural petal ring */}
      <g>
        {Array.from({ length: OUTER_PETAL_COUNT }, (_, idx) => {
          const angle = idx * (360 / OUTER_PETAL_COUNT);
          return (
            <g key={`outer-${idx}`} transform={`rotate(${angle} 90 90)`}>
              <path
                data-daisy-petal
                data-petal-ring="outer"
                d="M90 86 C80 62 79 34 90 16 C101 34 100 62 90 86 Z"
                fill={petalOuterFill}
                stroke="#59376B"
                strokeWidth="1.25"
                strokeLinejoin="round"
                style={{ transformOrigin: '90px 88px' }}
              />
            </g>
          );
        })}
      </g>

      {/* Inner offset pastel petal crown */}
      <g>
        {Array.from({ length: INNER_PETAL_COUNT }, (_, idx) => {
          const angle = idx * (360 / INNER_PETAL_COUNT) + 22.5;
          return (
            <g key={`inner-${idx}`} transform={`rotate(${angle} 90 90)`}>
              <path
                data-daisy-petal
                data-petal-ring="inner"
                d="M90 88 C83 70 84 52 90 40 C96 52 97 70 90 88 Z"
                fill={petalInnerFill}
                fillOpacity="0.9"
                stroke="#59376B"
                strokeOpacity="0.72"
                strokeWidth="1.05"
                strokeLinejoin="round"
                style={{ transformOrigin: '90px 88px' }}
              />
            </g>
          );
        })}
      </g>

      {/* Warm butter-yellow botanical disc */}
      <g data-daisy-core style={{ transformOrigin: '90px 90px' }}>
        <circle cx="90" cy="90" r="20" fill="#F8E9AC" stroke="#59376B" strokeWidth="1.45" />
        <circle cx="90" cy="90" r="14.5" stroke="#A83978" strokeOpacity="0.24" strokeWidth="0.9" strokeDasharray="1.8 2.6" />
        <circle cx="84.5" cy="85.5" r="1.75" fill="#59376B" fillOpacity="0.52" />
        <circle cx="95.5" cy="86.5" r="1.5" fill="#59376B" fillOpacity="0.52" />
        <circle cx="90.5" cy="95.5" r="1.65" fill="#59376B" fillOpacity="0.52" />
        <circle cx="84" cy="93.5" r="1.15" fill="#A83978" fillOpacity="0.45" />
        <circle cx="96" cy="93.5" r="1.15" fill="#A83978" fillOpacity="0.45" />
      </g>
    </svg>
  );
}

/**
 * Sculptural organic pastel color forms framing product stages and transitions.
 */
export function OrganicColorForms({
  className = '',
  style,
  palette = 'lilac-pink',
}: GraphicProps & { palette?: 'lilac-pink' | 'sage-butter' | 'warm-porcelain' }) {
  const primaryFill =
    palette === 'sage-butter' ? '#D5E5C3' : palette === 'warm-porcelain' ? '#F3ECE2' : '#E8D9F4';
  const secondaryFill =
    palette === 'sage-butter' ? '#F8E9AC' : palette === 'warm-porcelain' ? '#F5C9DA' : '#F5C9DA';

  return (
    <svg
      viewBox="0 0 640 520"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <path
        data-organic-form="back"
        d="M116 446 C48 386 24 272 68 176 C114 78 228 24 352 44 C474 64 584 148 594 274 C604 398 512 486 382 492 C264 498 182 504 116 446 Z"
        fill={primaryFill}
        fillOpacity="0.58"
      />
      <path
        data-organic-form="mid"
        d="M174 416 C126 364 118 282 158 214 C198 146 286 112 372 130 C456 148 522 214 514 298 C506 382 436 444 338 452 C258 458 214 458 174 416 Z"
        fill={secondaryFill}
        fillOpacity="0.42"
      />
      <path
        data-organic-form="ribbon"
        d="M72 340 C138 258 232 232 326 246 C420 260 494 218 564 152"
        stroke="#59376B"
        strokeOpacity="0.14"
        strokeWidth="1.25"
        strokeLinecap="round"
        pathLength={1}
        data-draw-path
      />
    </svg>
  );
}

/**
 * Editorial botanical line-art illustration whose paths draw cleanly into view on scroll.
 */
export function BotanicalLineIllustration({ className = '', style }: GraphicProps) {
  return (
    <svg
      viewBox="0 0 240 280"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      {/* Sweeping main botanical stem */}
      <path
        data-draw-path
        pathLength={1}
        d="M122 266 C114 212 108 164 122 108 C128 84 124 64 116 48"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Secondary bud branch */}
      <path
        data-draw-path
        pathLength={1}
        d="M117 148 C144 134 166 112 176 88"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Left leaf blade */}
      <path
        data-draw-path
        pathLength={1}
        d="M115 196 C82 184 56 164 46 134 C76 140 100 162 115 186"
        fill="#D5E5C3"
        fillOpacity="0.45"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left leaf vein */}
      <path
        data-draw-path
        pathLength={1}
        d="M113 189 C92 174 74 160 58 144"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      {/* Right leaf blade */}
      <path
        data-draw-path
        pathLength={1}
        d="M118 148 C148 152 176 142 194 120 C168 112 140 122 118 140"
        fill="#E8D9F4"
        fillOpacity="0.48"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Small blossom bud at branch tip */}
      <path
        data-draw-path
        pathLength={1}
        d="M176 88 C172 78 175 68 184 64 C188 74 185 84 176 88 Z"
        fill="#F8E9AC"
        fillOpacity="0.72"
        stroke="currentColor"
        strokeWidth="1.05"
      />
      {/* Upper daisy flower head */}
      <g transform="translate(115 44)" data-botanical-blossom>
        {Array.from({ length: 10 }, (_, idx) => (
          <path
            key={idx}
            d="M0 0 C-4 -10 -4 -20 0 -26 C4 -20 4 -10 0 0 Z"
            fill="#F5C9DA"
            fillOpacity="0.65"
            stroke="currentColor"
            strokeWidth="1"
            transform={`rotate(${idx * 36})`}
          />
        ))}
        <circle cx="0" cy="0" r="7.5" fill="#F8E9AC" stroke="currentColor" strokeWidth="1.15" />
      </g>
    </svg>
  );
}

/**
 * Curved circular typography campaign seal with unique SVG path ID per instance.
 */
export function CurvedBloomSeal({
  text = 'CARE, IN FULL BLOOM · DAISY ORGANIC · ',
  className = '',
  style,
}: GraphicProps & { text?: string }) {
  const uid = useId().replace(/:/g, '');
  const pathId = `bloom-seal-${uid}`;

  return (
    <div
      className={`relative grid place-items-center rounded-full border border-[#59376B]/14 bg-[#FAF8F4]/92 p-1.5 shadow-[0_12px_32px_rgba(89,55,107,0.14)] backdrop-blur-md select-none ${className}`}
      style={style}
      aria-hidden="true"
    >
      <svg viewBox="0 0 160 160" className="bloom-spin h-full w-full overflow-visible">
        <defs>
          <path
            id={pathId}
            d="M 80, 80 m -57, 0 a 57,57 0 1,1 114,0 a 57,57 0 1,1 -114,0"
          />
        </defs>
        <text
          fill="#59376B"
          fontSize="9.8"
          fontWeight="700"
          letterSpacing="2.6"
          className="font-ui uppercase"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <AnimatedDaisyEmblem
        variant="pink"
        showHalo={false}
        className="pointer-events-none absolute h-[44%] w-[44%]"
      />
    </div>
  );
}

/**
 * Soft organic scalloped divider transitioning gently between sections.
 */
export function OrganicSectionWave({
  fill = '#FAF8F4',
  className = '',
  flip = false,
}: {
  fill?: string;
  className?: string;
  flip?: boolean;
}) {
  return (
    <div
      className={`pointer-events-none w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className="block h-8 w-full sm:h-11"
      >
        <path
          d="M0,44 C260,8 480,52 760,26 C1030,2 1250,48 1440,18 L1440,56 L0,56 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
