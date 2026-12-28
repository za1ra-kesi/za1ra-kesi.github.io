import { useCallback, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { cn, setCursorLabel } from '../lib/utils';
import Reveal from './Reveal';
import SectionHead from './SectionHead';
import ResearchVisual from './ResearchVisuals';
import NoteModal from './NoteModal';

const SPANS = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7'];

export default function Research() {
  const { t } = useI18n();
  const r = t.research;
  const [active, setActive] = useState<number | null>(null);
  const closeModal = useCallback(() => setActive(null), []);

  const openNote = (i: number) => {
    setCursorLabel(null);
    setActive(i);
  };

  return (
    <section id="research" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        <SectionHead kicker={r.kicker} title={r.title} intro={r.intro} />

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {r.items.map((note, i) => (
            <Reveal key={note.id} delay={(i % 2) * 0.08} className={cn('h-full', SPANS[i % SPANS.length])}>
              <article
                role="button"
                tabIndex={0}
                onClick={() => openNote(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openNote(i);
                  }
                }}
                onMouseEnter={() => setCursorLabel(r.read)}
                onMouseLeave={() => setCursorLabel(null)}
                className="bento group flex h-full cursor-pointer flex-col gap-5 p-5 focus-visible:ring-2 focus-visible:ring-am focus-visible:outline-none md:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-line2 bg-am/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-am">
                    {note.code} · {note.kicker}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted">{note.readTime}</span>
                </div>

                <div className="relative h-56 overflow-hidden rounded-2xl border border-line bg-bg2/70 md:h-60">
                  <ResearchVisual note={note} />
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold leading-snug tracking-tight md:text-2xl">{note.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted md:text-[15px]">{note.short}</p>
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {note.tags.map((tag) => (
                      <span key={tag} className="rounded-md border border-line px-2 py-0.5 font-mono text-[10px] text-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-em transition-transform duration-300 group-hover:translate-x-1">
                    {r.read}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <NoteModal index={active} onClose={closeModal} />
    </section>
  );
}
