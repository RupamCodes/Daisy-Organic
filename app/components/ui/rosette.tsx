import type { CSSProperties } from 'react';

interface RosetteProps {
  className?: string;
  style?: CSSProperties;
}

export function Rosette({ className = '', style }: RosetteProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <circle className="orbit" cx="200" cy="200" r="186" />
      <circle className="orbit" cx="200" cy="200" r="142" />
      <circle className="orbit" cx="200" cy="200" r="96" />
      {Array.from({ length: 16 }, (_, index) => {
        const transform = `rotate(${index * 22.5} 200 200)`;
        return (
          <g key={transform}>
            <path
              className="petal-outline"
              d="M200 203C176 160 176 93 200 58C224 93 224 160 200 203Z"
              transform={transform}
            />
            {[0, 4, 8, 12].includes(index) && (
              <path
                className="petal-fill"
                d="M200 203C190 165 190 98 200 58C210 98 210 165 200 203Z"
                transform={transform}
              />
            )}
          </g>
        );
      })}
      <circle className="core" cx="200" cy="200" r="24" />
      <circle cx="200" cy="200" r="4.5" fill="currentColor" />
    </svg>
  );
}
