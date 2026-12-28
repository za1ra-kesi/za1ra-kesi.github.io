import type { ReactNode } from 'react';
import Reveal from './Reveal';
import { cn, splitAccent } from '../lib/utils';

export function Kicker({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-em', className)}>
      <span className="h-px w-8 bg-em" />
      {children}
    </span>
  );
}

export function AccentTitle({ text, accent, className }: { text: string; accent?: string; className?: string }) {
  if (!accent) return <span className={className}>{text}</span>;
  const [before, mid, after] = splitAccent(text, accent);
  return (
    <span className={className}>
      {before}
      {mid && <span className="grad-text pr-1 font-serif text-[1.08em] font-semibold italic leading-[0.9]">{mid}</span>}
      {after}
    </span>
  );
}

interface SectionHeadProps {
  kicker: string;
  title: string;
  accent?: string;
  intro?: string;
  right?: ReactNode;
  titleAside?: ReactNode;
}

/** Splits a title into two balanced lines at the space closest to the middle. */
function splitTwoLines(text: string): string[] {
  const words = text.trim().split(/\s+/);
  if (words.length < 2) return [text];
  let best = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ').length;
    const b = words.slice(i).join(' ').length;
    const diff = Math.abs(a - b);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = i;
    }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')];
}

export default function SectionHead({ kicker, title, accent, intro, right, titleAside }: SectionHeadProps) {
  const titleLines = accent ? [title] : splitTwoLines(title);

  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <Reveal>
          <Kicker>{kicker}</Kicker>
        </Reveal>
        {titleAside ? (
          <Reveal delay={0.05}>
            <div className="mt-4 flex flex-wrap items-center gap-x-[0.55em] gap-y-4 text-[clamp(1.9rem,4vw,3.3rem)]">
              <h2 className="w-fit font-display font-bold leading-[1.06] tracking-[-0.025em]">
                {titleLines.map((line) => (
                  <span key={line} className="block">
                    <AccentTitle text={line} accent={accent} />
                  </span>
                ))}
              </h2>
              {titleAside}
            </div>
          </Reveal>
        ) : (
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,3.3rem)] font-bold leading-[1.06] tracking-[-0.025em]">
              <AccentTitle text={title} accent={accent} />
            </h2>
          </Reveal>
        )}
        {intro && (
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">{intro}</p>
          </Reveal>
        )}
      </div>
      {right && (
        <Reveal delay={0.12} className="shrink-0">
          {right}
        </Reveal>
      )}
    </div>
  );
}
