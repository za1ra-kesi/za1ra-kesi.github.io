import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MousePointer2 } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { setCursorLabel } from '../lib/utils';
import Reveal from './Reveal';
import SectionHead from './SectionHead';
import ProjectModal from './ProjectModal';
import Img from './Img';

const PREVIEW_W = 380;
const PREVIEW_H = 290;

export default function Projects() {
  const { t } = useI18n();
  const p = t.projects;
  const [active, setActive] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [canHover, setCanHover] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 280, damping: 30, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 280, damping: 30, mass: 0.6 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const closeModal = useCallback(() => setActive(null), []);

  const handleMove = (e: React.MouseEvent) => {
    const flip = e.clientX + 32 + PREVIEW_W > window.innerWidth - 16;
    mx.set(flip ? e.clientX - PREVIEW_W - 32 : e.clientX + 32);
    my.set(Math.min(window.innerHeight - PREVIEW_H - 16, Math.max(16, e.clientY - 170)));
  };

  const openProject = (i: number) => {
    setHovered(null);
    setCursorLabel(null);
    setActive(i);
  };

  const featured = p.items
    .map((pr, i) => ({ pr, i }))
    .filter(({ pr }) => pr.id === 'cards' || pr.id === 'mood');

  return (
    <section id="projects" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        <SectionHead
          kicker={p.kicker}
          title={p.title}
          intro={p.intro}
          right={
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 font-mono text-[11px] text-muted backdrop-blur-md">
              <MousePointer2 className="h-3.5 w-3.5 shrink-0 text-am" />
              <span className="hidden md:inline">{p.hint}</span>
              <span className="md:hidden">{p.hintTouch}</span>
            </span>
          }
        />

        {/* featured cards: E-Commerce & Mood journal */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5">
          {featured.map(({ pr, i }, k) => (
            <Reveal key={pr.id} delay={k * 0.08} className="h-full">
              <article
                role="button"
                tabIndex={0}
                onClick={() => openProject(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProject(i);
                  }
                }}
                onMouseEnter={() => setCursorLabel(p.open)}
                onMouseLeave={() => setCursorLabel(null)}
                aria-label={`${p.open}: ${pr.title}`}
                className="bento group flex h-full cursor-pointer flex-col focus-visible:ring-2 focus-visible:ring-am focus-visible:outline-none"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Img
                    src={pr.cover}
                    alt={pr.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/10" />
                  <span className="absolute left-4 top-4 rounded-full bg-am px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-onam shadow-lg">
                    {pr.category}
                  </span>
                  <span className="absolute right-4 top-4 rounded-full border border-white/25 bg-black/40 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md">
                    {pr.year}
                  </span>
                  <span className="absolute bottom-4 left-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/90">
                    {pr.num} / 04
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <h3 className="font-display text-xl font-bold tracking-tight transition-colors group-hover:text-em md:text-2xl">
                    {pr.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted md:text-[15px]">{pr.short}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {pr.tags.map((tag) => (
                        <span key={tag} className="rounded-md border border-line px-2 py-0.5 font-mono text-[10px] text-muted">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-em transition-transform duration-300 group-hover:translate-x-1">
                      {p.open}
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <ul className="mt-10 border-t border-line">
            {p.items.map((pr, i) => (
              <li key={pr.id} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => openProject(i)}
                  onMouseEnter={() => {
                    setHovered(i);
                    setCursorLabel(p.open);
                  }}
                  onMouseLeave={() => {
                    setHovered(null);
                    setCursorLabel(null);
                  }}
                  onMouseMove={canHover ? handleMove : undefined}
                  aria-label={`${p.open}: ${pr.title}`}
                  className="group relative grid w-full grid-cols-12 items-center gap-3 px-1 py-6 text-left md:gap-4 md:px-4 md:py-8"
                >
                  <span className="absolute inset-0 -z-10 rounded-2xl bg-em/[0.07] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <span className="col-span-2 font-mono text-xs font-bold text-am md:col-span-1 md:text-sm">{pr.num}</span>

                  <span className="col-span-10 md:col-span-5">
                    <span className="block font-display text-lg font-bold leading-tight tracking-tight transition-transform duration-300 group-hover:translate-x-1.5 md:text-[1.7rem]">
                      {pr.title}
                    </span>
                    <span className="mt-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted md:hidden">
                      {pr.category} · {pr.year}
                    </span>
                  </span>

                  <span className="col-span-2 hidden font-mono text-[11px] uppercase tracking-wider text-muted md:block">
                    {pr.category}
                  </span>
                  <span className="col-span-1 hidden font-mono text-xs text-muted md:block">{pr.year}</span>

                  <span className="col-span-2 hidden flex-wrap gap-1.5 lg:flex">
                    {pr.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="rounded-md border border-line px-2 py-0.5 font-mono text-[10px] text-muted">
                        {tag}
                      </span>
                    ))}
                  </span>

                  <span className="col-span-12 mt-2 flex items-center justify-between md:hidden">
                    <Img src={pr.cover} alt="" loading="lazy" className="h-16 w-24 rounded-xl object-cover" />
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>

                  <span className="col-span-1 hidden justify-self-end md:grid">
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-line transition-all duration-300 group-hover:border-em group-hover:bg-em group-hover:text-onem">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* cursor-following preview (desktop) */}
      {canHover && (
        <motion.div style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block" aria-hidden="true">
          <AnimatePresence>
            {hovered !== null && active === null && (
              <motion.div
                key={p.items[hovered].id}
                initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
                className="relative overflow-hidden rounded-[1.75rem] border border-line2 bg-bg2 shadow-2xl shadow-black/45"
                style={{ width: PREVIEW_W, height: PREVIEW_H }}
              >
                <Img src={p.items[hovered].cover} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent" />
                <span className="absolute right-3 top-3 rounded-full bg-am px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-onam shadow-lg">
                  {p.open} ↗
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-em">{p.items[hovered].category}</div>
                  <div className="mt-1 font-display text-lg font-bold leading-tight text-white">{p.items[hovered].title}</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      <ProjectModal index={active} onClose={closeModal} onNavigate={setActive} />
    </section>
  );
}
