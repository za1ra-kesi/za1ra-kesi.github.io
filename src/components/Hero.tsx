import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { cn, EASE } from '../lib/utils';
import { useInView } from '../lib/useInView';
import ProcessCanvas from './ProcessCanvas';

export default function Hero() {
  const { t, lang } = useI18n();
  const [roleIndex, setRoleIndex] = useState(0);
  const [cueRef, cueInView] = useInView<HTMLSpanElement>('40px');
  const [badgeRef, badgeInView] = useInView<HTMLSpanElement>('40px');

  useEffect(() => {
    const id = window.setInterval(() => setRoleIndex((i) => (i + 1) % t.hero.roles.length), 2600);
    return () => window.clearInterval(id);
  }, [t.hero.roles.length]);

  const role = t.hero.roles[roleIndex % t.hero.roles.length];

  return (
    <section id="top" className="relative pt-28 pb-10 md:pt-36 md:pb-14">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            {/* badges */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span ref={badgeRef} className="inline-flex items-center gap-2 rounded-full border border-line2 bg-em/10 px-3.5 py-1.5 text-xs font-semibold text-em">
                <span className="relative flex h-2 w-2">
                  <span
                    className="absolute inline-flex h-full w-full animate-ping rounded-full bg-em opacity-70"
                    style={{ animationPlayState: badgeInView ? 'running' : 'paused' }}
                  />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-em" />
                </span>
                {t.hero.badge}
              </span>
              <span className="rounded-full border border-line bg-panel px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted backdrop-blur-md">
                {t.hero.badgeNote}
              </span>
            </motion.div>

            {/* headline */}
            <h1 className="mt-6 font-display text-[clamp(2.05rem,5vw,4.1rem)] font-extrabold leading-[1.04] tracking-[-0.03em]">
              {t.hero.title.map((line, li) => (
                <span key={`${lang}-${li}`} className="block">
                  {line.map((seg, si) => (
                    <motion.span
                      key={`${lang}-${li}-${si}`}
                      initial={{ opacity: 0, y: 34 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.75, delay: 0.08 + li * 0.09 + si * 0.06, ease: EASE }}
                      className={cn(
                        'inline-block',
                        seg.accent
                          ? 'grad-text pr-2 font-serif text-[1.1em] font-semibold italic leading-[0.9]'
                          : 'mr-[0.22em]',
                      )}
                    >
                      {seg.text}
                    </motion.span>
                  ))}
                </span>
              ))}
            </h1>

            {/* rotating role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-6 flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.16em] text-muted md:text-[13px]"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-am" />
              <span className="relative block h-5 w-[16.5rem] overflow-hidden">
                <AnimatePresence>
                  <motion.span
                    key={role}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ duration: 0.32, ease: EASE }}
                    className="absolute inset-0 whitespace-nowrap font-bold text-em"
                  >
                    {role}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
            >
              {t.hero.desc}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-em px-6 py-3.5 font-display text-sm font-bold text-onem shadow-xl shadow-em/25 transition-transform hover:-translate-y-0.5 md:px-7 md:py-4 md:text-[15px]"
              >
                {t.hero.ctaPrimary}
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line2 bg-panel px-6 py-3.5 text-sm font-bold text-ink backdrop-blur-md transition-colors hover:border-am hover:text-am md:px-7 md:py-4 md:text-[15px]"
              >
                {t.hero.ctaSecondary}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>

            {/* facts strip */}
            <motion.dl
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.7, ease: EASE }}
              className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4"
            >
              {t.hero.facts.map((f) => (
                <div key={f.k} className="bg-bg/70 px-4 py-3 backdrop-blur-md">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-am">{f.k}</dt>
                  <dd className="mt-1 text-[13px] font-semibold leading-snug text-ink md:text-sm">{f.v}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30, rotate: 1.5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.2, duration: 0.85, ease: EASE }}
            >
              <ProcessCanvas />
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-14 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted md:flex"
        >
          <span ref={cueRef} className="relative h-10 w-px overflow-hidden bg-line2">
            <span
              className="scroll-cue-dot absolute inset-x-0 top-0 h-1/2 bg-em"
              style={{ animationPlayState: cueInView ? 'running' : 'paused' }}
            />
          </span>
          {t.hero.scroll}
        </motion.div>
      </div>
    </section>
  );
}
