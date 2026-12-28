import { motion } from 'framer-motion';
import { useI18n } from '../lib/i18n';
import { EASE } from '../lib/utils';
import Modal from './Modal';

interface NoteModalProps {
  index: number | null;
  onClose: () => void;
}

export default function NoteModal({ index, onClose }: NoteModalProps) {
  const { t } = useI18n();
  const items = t.research.items;
  const note = index !== null ? items[index] : null;

  return (
    <Modal open={note !== null} onClose={onClose} label={note?.title ?? ''} maxWidth="max-w-[800px]">
      {note && (
        <motion.article
          key={note.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="p-6 md:p-10"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-line2 bg-am/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-am">
              {note.code} · {note.kicker}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{note.readTime}</span>
          </div>

          <h3 className="mt-4 pr-10 font-display text-2xl font-extrabold leading-tight tracking-tight md:text-4xl">{note.title}</h3>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {note.tags.map((tag) => (
              <span key={tag} className="rounded-lg border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 space-y-6">
            {note.body.map((b) => (
              <section key={b.h}>
                <h4 className="font-display text-lg font-bold tracking-tight">
                  <span className="mr-2 text-em">✦</span>
                  {b.h}
                </h4>
                <p className="mt-2 text-[15px] leading-relaxed text-muted md:text-base">{b.p}</p>
              </section>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-line bg-panel p-5 md:p-6">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-am">{t.research.modal.takeaways}</div>
            <ul className="mt-3 space-y-2.5">
              {note.takeaways.map((x) => (
                <li key={x} className="flex gap-3 text-sm leading-relaxed md:text-[15px]">
                  <span className="mt-0.5 shrink-0 text-em">✦</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-am hover:text-am"
            >
              {t.research.modal.close}
            </button>
          </div>
        </motion.article>
      )}
    </Modal>
  );
}
