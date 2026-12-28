import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [down, setDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 340, damping: 30, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 340, damping: 30, mass: 0.5 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);
    const onLabel = (e: Event) => {
      const detail = (e as CustomEvent<{ label?: string | null }>).detail;
      setLabel(detail?.label ?? null);
    };
    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('za-cursor', onLabel as EventListener);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('za-cursor', onLabel as EventListener);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[100] -ml-1.5 -mt-1.5" aria-hidden="true">
        <motion.div
          animate={{ scale: down ? 0.55 : label ? 1.9 : 1 }}
          transition={{ duration: 0.2 }}
          className="h-3 w-3 rounded-full bg-em opacity-80"
        />
      </motion.div>
      <motion.div style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[100]" aria-hidden="true">
        <motion.div
          animate={{ opacity: label ? 1 : 0, y: label ? 0 : 6, scale: label ? 1 : 0.9 }}
          transition={{ duration: 0.18 }}
          className="ml-4 mt-4 whitespace-nowrap rounded-full bg-em px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-onem shadow-lg"
        >
          {label ?? ''}
        </motion.div>
      </motion.div>
    </>
  );
}
