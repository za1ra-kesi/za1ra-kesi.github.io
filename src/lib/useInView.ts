import { useEffect, useRef, useState } from 'react';

/**
 * Tracks whether an element is in (or near) the viewport. Used to pause
 * decorative CSS animations while they are scrolled out of sight so an idle
 * page does not keep the CPU busy.
 */
export function useInView<T extends Element>(rootMargin = '120px', threshold = 0) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin, threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin, threshold]);

  return [ref, inView] as const;
}
