import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Shuffle } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { cn, copyText, EASE, isLightColor } from '../lib/utils';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

export default function Playground() {
  const { t, lang } = useI18n();
  const pg = t.playground;
  const [moodId, setMoodId] = useState('focus');
  const [seed, setSeed] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const mood = pg.moods.find((m) => m.id === moodId) ?? pg.moods[0];
  const moodNumber = pg.moods.findIndex((m) => m.id === mood.id) + 1;
  const darkText = isLightColor(mood.colors[0]) && isLightColor(mood.colors[1]);
  const textColor = darkText ? '#1A1206' : '#F6FFFB';
  const chipBg = darkText ? 'rgba(255,255,255,0.36)' : 'rgba(0,0,0,0.28)';
  const chipBorder = darkText ? '1px solid rgba(0,0,0,0.12)' : '1px solid rgba(255,255,255,0.22)';
  const angle = mood.angle + seed * 17;
  const gradient = `linear-gradient(${angle}deg, ${mood.colors[0]} 0%, ${mood.colors[1]} 36%, ${mood.colors[2]} 68%, ${mood.colors[3]} 100%)`;

  const weekTiles = useMemo(() => {
    const c = mood.colors;
    return Array.from({ length: 7 }, (_, i) => {
      const a = mood.angle + (((i * 37 + seed * 53) % 90) - 30);
      const shift = (i + seed) % 4;
      return `linear-gradient(${a}deg, ${c[shift]}, ${c[(shift + 1) % 4]} 55%, ${c[(shift + 2) % 4]})`;
    });
  }, [mood, seed]);

  const shuffle = () => {
    const others = pg.moods.filter((m) => m.id !== moodId);
    const next = others[Math.floor(Math.random() * others.length)];
    setMoodId(next.id);
    setSeed((s) => s + 1);
  };

  const handleCopy = async (hex: string) => {
    const ok = await copyText(hex);
    if (!ok) return;
    setCopied(hex);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(null), 1500);
  };

  return (
    <section id="playground" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        <SectionHead kicker={pg.kicker} title={pg.title} accent={pg.accent} intro={pg.intro} />

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* gradient canvas */}
          <Reveal className="lg:col-span-7">
            <div className="relative min-h-[440px] overflow-hidden rounded-[2.5rem] border border-line shadow-2xl shadow-black/25 md:min-h-[500px]">
              <AnimatePresence>
                <motion.div
                  key={`${mood.id}-${lang}`}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="absolute inset-0"
                  style={{ background: gradient }}
                >
                  <div className="blob blob-1" style={{ background: mood.colors[3] }} />
                  <div className="blob blob-2" style={{ background: mood.colors[2] }} />
                  <div
                    className="absolute inset-0"
                    style={{ background: 'radial-gradient(circle at 50% 120%, rgba(0,0,0,0.35), transparent 62%)' }}
                  />
                </motion.div>
              </AnimatePresence>

              <AnimatePresence>
                {copied && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute left-1/2 top-5 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-bg px-4 py-2 text-sm font-semibold text-ink shadow-xl"
                  >
                    {pg.copied} · {copied}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative z-10 flex min-h-[440px] flex-col justify-between p-6 md:min-h-[500px] md:p-9" style={{ color: textColor }}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className="rounded-full px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] backdrop-blur-md"
                    style={{ background: chipBg, border: chipBorder }}
                  >
                    {pg.palette} · {String(moodNumber).padStart(2, '0')}/06
                  </span>
                  <button
                    type="button"
                    onClick={shuffle}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold backdrop-blur-md transition-transform hover:-translate-y-0.5 active:scale-95"
                    style={{ background: chipBg, border: chipBorder }}
                  >
                    <Shuffle className="h-4 w-4" />
                    {pg.shuffle}
                  </button>
                </div>

                <div className="py-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${mood.id}-${lang}`}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      style={{ textShadow: darkText ? 'none' : '0 2px 28px rgba(0,0,0,0.4)' }}
                    >
                      <div className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight md:text-6xl">{mood.name}</div>
                      <p className="mt-3 max-w-sm text-base opacity-85 md:text-lg">{mood.caption}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex flex-wrap gap-2">
                  {mood.colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => handleCopy(c)}
                      aria-label={`${pg.copied}: ${c}`}
                      className="group flex items-center gap-2 rounded-2xl px-2.5 py-2 backdrop-blur-md transition-transform hover:-translate-y-0.5"
                      style={{ background: chipBg, border: chipBorder }}
                    >
                      <span
                        className="h-7 w-7 rounded-lg"
                        style={{ background: c, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.28)' }}
                      />
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider">{c}</span>
                      {copied === c ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 opacity-50 transition-opacity group-hover:opacity-100" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* controls */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="bento flex h-full flex-col p-6 md:p-8">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-am">{pg.pick}</div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {pg.moods.map((m) => {
                  const selected = m.id === moodId;
                  const mGrad = `linear-gradient(135deg, ${m.colors[0]}, ${m.colors[1]} 45%, ${m.colors[2]})`;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setMoodId(m.id);
                        setSeed((s) => s + 1);
                      }}
                      aria-pressed={selected}
                      className={cn(
                        'flex items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition-all',
                        selected
                          ? 'border-em bg-em/10 shadow-lg shadow-em/10'
                          : 'border-line bg-bg2/40 hover:border-line2 hover:bg-bg2/70',
                      )}
                    >
                      <span className="h-8 w-8 shrink-0 rounded-full border border-white/20 shadow-inner" style={{ background: mGrad }} />
                      <span className="min-w-0">
                        <span className={cn('block text-sm font-bold leading-tight', selected && 'text-em')}>{m.name}</span>
                        <span className="mt-0.5 line-clamp-2 block text-[11px] leading-tight text-muted">{m.caption}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 border-t border-line pt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-am">{pg.week}</span>
                  <span className="text-[11px] text-muted">{pg.weekNote}</span>
                </div>
                <div className="mt-4 flex gap-1.5 md:gap-2">
                  {weekTiles.map((tile, i) => (
                    <div key={`${mood.id}-${seed}-${i}`} className="flex-1">
                      <motion.div
                        initial={{ opacity: 0, y: 14, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: i * 0.045, duration: 0.45, ease: EASE }}
                        className="aspect-[3/4] rounded-xl border border-line shadow-md"
                        style={{ background: tile }}
                      />
                      <div className="mt-1.5 text-center font-mono text-[9px] uppercase tracking-wider text-muted">{pg.days[i]}</div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={shuffle}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full border border-line2 bg-bg2/50 px-5 py-3 text-sm font-bold transition-colors hover:border-am hover:text-am"
              >
                <Shuffle className="h-4 w-4" />
                {pg.shuffle}
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
