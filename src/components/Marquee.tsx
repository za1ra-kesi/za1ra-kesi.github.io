import { Sparkle } from 'lucide-react';
import { cn } from '../lib/utils';
import { useInView } from '../lib/useInView';

interface MarqueeProps {
  items: string[];
  variant: 'em' | 'am' | 'ghost';
  rotate?: number;
  reverse?: boolean;
}

export default function Marquee({ items, variant, rotate = 0, reverse = false }: MarqueeProps) {
  // Only run the ribbon while a meaningful part of it is on screen.
  const [ref, inView] = useInView<HTMLDivElement>('0px', 0.2);

  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="flex items-center">
          <span
            className={cn(
              'whitespace-nowrap px-4 font-display text-lg font-bold uppercase tracking-tight md:px-6 md:text-2xl',
              variant === 'ghost' && 'text-transparent',
            )}
            style={variant === 'ghost' ? { WebkitTextStroke: '1px var(--c-line2)' } : undefined}
          >
            {item}
          </span>
          <Sparkle
            className={cn(
              'h-4 w-4 shrink-0 md:h-5 md:w-5',
              variant === 'em' && 'text-onem/80',
              variant === 'am' && 'text-onam/80',
              variant === 'ghost' && 'text-em',
            )}
          />
        </span>
      ))}
    </div>
  );

  return (
    <div
      ref={ref}
      className={cn(
        'relative z-10 my-8 overflow-hidden border-y py-3.5 md:my-12 md:py-4',
        variant === 'em' && 'border-transparent bg-em text-onem',
        variant === 'am' && 'border-transparent bg-am text-onam',
        variant === 'ghost' && 'border-line bg-bg2/75 text-ink',
      )}
      style={{ transform: `rotate(${rotate}deg) scale(1.04)` }}
      aria-hidden="true"
    >
      <div className={cn('marquee-track flex w-max', reverse && 'marquee-reverse', !inView && 'is-paused')}>
        {row}
        {row}
      </div>
    </div>
  );
}
