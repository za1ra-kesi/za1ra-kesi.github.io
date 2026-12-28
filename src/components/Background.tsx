import { useEffect, useRef } from 'react';

const PARALLAX_MS = 600;

export default function Background() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Parallax is a pointer-only nicety: skip it on touch devices and when the
    // user prefers reduced motion so nothing animates unnecessarily.
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let fromX = 0;
    let fromY = 0;
    let start = 0;

    // Time-based tween: always finishes within PARALLAX_MS regardless of frame
    // rate, then the loop stops and the promoted layers are released.
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / PARALLAX_MS);
      const e = 1 - Math.pow(1 - p, 3);
      cx = fromX + (tx - fromX) * e;
      cy = fromY + (ty - fromY) * e;
      el.style.setProperty('--px', cx.toFixed(3));
      el.style.setProperty('--py', cy.toFixed(3));
      if (p >= 1) {
        el.classList.remove('is-parallax');
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      fromX = cx;
      fromY = cy;
      start = performance.now();
      if (!raf) {
        el.classList.add('is-parallax');
        raf = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-bg transition-colors duration-500" />
      <div className="orb orb-a" />
      <div className="orb orb-b" />
      <div className="orb orb-c" />
      <div className="grid-overlay absolute inset-0" />
      <div className="noise absolute inset-0" />
    </div>
  );
}
