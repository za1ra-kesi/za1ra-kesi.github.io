import { useId } from 'react';
import { cn } from '../lib/utils';
import { useInView } from '../lib/useInView';

interface RotatingRingProps {
  text?: string;
  className?: string;
}

const R = 44;
const CIRCUMFERENCE = 2 * Math.PI * R;

const SPECTRUM: { offset: string; color: string }[] = [
  { offset: '0%', color: '#F2555A' },
  { offset: '12%', color: '#F76B15' },
  { offset: '25%', color: '#E2A400' },
  { offset: '38%', color: '#30A46C' },
  { offset: '50%', color: '#12A594' },
  { offset: '63%', color: '#4C6EF5' },
  { offset: '76%', color: '#9B5DE5' },
  { offset: '88%', color: '#E93D82' },
  { offset: '100%', color: '#F2555A' },
];

export default function RotatingRing({ text = 'ZAIRA ALISKEROVA · CREATIVE · ', className }: RotatingRingProps) {
  const uid = useId().replace(/:/g, '');
  const pathId = `ring-path-${uid}`;
  const gradId = `ring-grad-${uid}`;
  const spectrumId = `ring-spectrum-${uid}`;
  const [ref, inView] = useInView<HTMLDivElement>('100px');

  return (
    <div ref={ref} className={cn('relative shrink-0', className ?? 'h-24 w-24 md:h-28 md:w-28')} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible">
        <defs>
          <path
            id={pathId}
            d={`M60,60 m-${R},0 a${R},${R} 0 1,1 ${R * 2},0 a${R},${R} 0 1,1 -${R * 2},0`}
            fill="none"
          />
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--c-em)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--c-am)' }} />
          </linearGradient>
          <linearGradient id={spectrumId} gradientUnits="userSpaceOnUse" x1="16" y1="16" x2="104" y2="104">
            {SPECTRUM.map((s) => (
              <stop key={s.offset} offset={s.offset} stopColor={s.color} />
            ))}
          </linearGradient>
        </defs>

        <circle cx="60" cy="60" r="56" fill="none" strokeDasharray="2 6" style={{ stroke: 'var(--c-line2)' }} strokeWidth="1.5" />

        <g className="ring-spin" style={{ animationPlayState: inView ? 'running' : 'paused' }}>
          <text
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '2.2px',
              fill: `url(#${spectrumId})`,
            }}
          >
            <textPath href={`#${pathId}`} startOffset="0" textLength={CIRCUMFERENCE} lengthAdjust="spacing">
              {text}
            </textPath>
          </text>
        </g>

        <circle cx="60" cy="60" r="25" fill={`url(#${gradId})`} />
        <text
          x="60"
          y="60"
          textAnchor="middle"
          dominantBaseline="central"
          style={{ fontFamily: 'Unbounded, sans-serif', fontWeight: 800, fontSize: 22, fill: 'var(--c-on-em)' }}
        >
          Z
        </text>
      </svg>
    </div>
  );
}
