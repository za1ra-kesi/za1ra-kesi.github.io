import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { useTheme } from '../lib/theme';
import { cn, EASE } from '../lib/utils';
import type { Lang } from '../lib/content';

const SECTIONS = [
  { id: 'workshop', key: 'workshop', num: '01' },
  { id: 'projects', key: 'projects', num: '02' },
  { id: 'research', key: 'research', num: '03' },
  { id: 'playground', key: 'playground', num: '04' },
] as const;

function LangToggle({ id, lang, setLang }: { id: string; lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="relative flex items-center rounded-full border border-line bg-bg2/60 p-0.5 font-mono text-[11px] font-bold">
      {(['ru', 'en'] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          aria-label={l === 'ru' ? 'Русский' : 'English'}
          className={cn(
            'relative rounded-full px-2.5 py-1 uppercase transition-colors',
            lang === l ? 'text-onem' : 'text-muted hover:text-ink',
          )}
        >
          {lang === l && (
            <motion.span
              layoutId={`lang-pill-${id}`}
              className="absolute inset-0 rounded-full bg-em"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            />
          )}
          <span className="relative z-10">{l}</span>
        </button>
      ))}
    </div>
  );
}

export default function Header() {
  const { t, lang, setLang } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ids = [...SECTIONS.map((s) => s.id), 'contact'];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const navLabel: Record<(typeof SECTIONS)[number]['key'], string> = {
    workshop: t.nav.workshop,
    projects: t.nav.projects,
    research: t.nav.research,
    playground: t.nav.playground,
  };

  return (
    <>
      <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-5 md:px-6">
        <div
          className={cn(
            'mx-auto flex max-w-[1240px] items-center justify-between gap-3 rounded-2xl border border-line bg-panel px-3 py-2 backdrop-blur-xl transition-shadow duration-300 md:px-4',
            scrolled && 'shadow-2xl shadow-black/25',
          )}
        >
          <a href="#top" className="group flex items-center gap-2.5" aria-label="Zaira Aliskerova">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-em to-am font-display text-base font-extrabold text-onem shadow-lg shadow-em/20 transition-transform group-hover:rotate-[-6deg]">
              Z
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block font-display text-[13px] font-bold tracking-tight">Zaira Aliskerova</span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-muted">UI/UX · 3D · Code</span>
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={cn(
                  'relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors',
                  active === s.id ? 'text-ink' : 'text-muted hover:text-ink',
                )}
              >
                <span className="mr-1.5 font-mono text-[10px] text-am">{s.num}</span>
                {navLabel[s.key]}
                {active === s.id && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-em"
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LangToggle id="desktop" lang={lang} setLang={setLang} />
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="grid h-8 w-8 place-items-center rounded-full border border-line bg-bg2/60 text-ink transition-colors hover:border-am hover:text-am"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-bold text-bg transition-colors hover:bg-em hover:text-onem xl:inline-flex"
            >
              {t.nav.write}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.nav.menu}
              className="grid h-9 w-9 place-items-center rounded-full border border-line bg-bg2/60 text-ink transition-colors hover:border-am hover:text-am lg:hidden"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[95] flex flex-col bg-bg/95 backdrop-blur-2xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
          >
            <div className="flex items-center justify-between px-5 pt-5">
              <span className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-em to-am font-display text-base font-extrabold text-onem">
                  Z
                </span>
                <span className="font-display text-sm font-bold">Zaira Aliskerova</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.nav.close}
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-bg2/60 text-ink transition-colors hover:border-am hover:text-am"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-1 px-6" aria-label="Mobile">
              {SECTIONS.map((s, i) => (
                <motion.a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + i * 0.06, duration: 0.4, ease: EASE }}
                  className="group flex items-baseline gap-4 border-b border-line py-4"
                >
                  <span className="font-mono text-xs text-am">{s.num}</span>
                  <span className="font-display text-[1.7rem] font-bold leading-none tracking-tight transition-colors group-hover:text-em">
                    {navLabel[s.key]}
                  </span>
                  <ArrowUpRight className="ml-auto h-5 w-5 text-muted transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-em" />
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center justify-between gap-3 px-6 pb-8 pt-6">
              <LangToggle id="mobile" lang={lang} setLang={setLang} />
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-bg2/60 px-4 py-2 text-sm font-semibold text-ink"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4 text-am" /> : <Moon className="h-4 w-4 text-am" />}
                {theme === 'dark' ? 'Light' : 'Dark'}
              </button>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-full bg-em px-4 py-2 text-sm font-bold text-onem"
              >
                {t.nav.write}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
