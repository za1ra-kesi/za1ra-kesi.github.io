import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { copyText, EASE } from '../lib/utils';
import Modal from './Modal';
import Img from './Img';

interface ProjectModalProps {
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function ProjectModal({ index, onClose, onNavigate }: ProjectModalProps) {
  const { t } = useI18n();
  const labels = t.projects.modal;
  const items = t.projects.items;
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    setCopied(null);
    document.querySelector('[data-modal-scroll]')?.scrollTo({ top: 0 });
  }, [index]);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const project = index !== null ? items[index] : null;

  const handleCopy = async (hex: string) => {
    const ok = await copyText(hex);
    if (!ok) return;
    setCopied(hex);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(null), 1400);
  };

  const go = (dir: number) => {
    if (index === null) return;
    onNavigate((index + dir + items.length) % items.length);
  };

  return (
    <Modal open={project !== null} onClose={onClose} label={project?.title ?? ''}>
      {project && (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {/* cover */}
          <div className="relative h-56 w-full overflow-hidden md:h-80">
            <Img src={project.cover} alt={project.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-bg2 via-bg2/40 to-black/10" />
            <div className="absolute inset-x-0 bottom-0 p-5 md:p-9">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-am px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-onam">
                  {project.category}
                </span>
                <span className="rounded-full border border-white/25 bg-black/35 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md">
                  {project.year}
                </span>
              </div>
              <h3 className="mt-3 max-w-2xl font-display text-2xl font-extrabold leading-tight tracking-tight md:text-4xl">
                {project.title}
              </h3>
            </div>
          </div>

          <div className="space-y-9 p-5 md:p-9">
            <p className="max-w-3xl text-base leading-relaxed text-muted md:text-lg">{project.short}</p>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-line py-5 lg:grid-cols-4">
              {[
                { k: labels.role, v: project.meta.role },
                { k: labels.tools, v: project.meta.tools },
                { k: labels.timeline, v: project.meta.timeline },
                { k: labels.type, v: project.meta.type },
              ].map((m) => (
                <div key={m.k}>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-am">{m.k}</dt>
                  <dd className="mt-1 text-sm font-semibold leading-snug">{m.v}</dd>
                </div>
              ))}
            </dl>

            <section>
              <h4 className="flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-em">
                <span className="h-px w-6 bg-em" />
                {labels.challenge}
              </h4>
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink/90 md:text-base">{project.challenge}</p>
            </section>

            <section>
              <h4 className="flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-em">
                <span className="h-px w-6 bg-em" />
                {labels.process}
              </h4>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {project.process.map((step, i) => (
                  <div key={step.title} className="rounded-2xl border border-line bg-panel p-5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-am">0{i + 1}</span>
                      <h5 className="font-display text-base font-bold">{step.title}</h5>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h4 className="flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-em">
                <span className="h-px w-6 bg-em" />
                {labels.outcome}
              </h4>
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink/90 md:text-base">{project.outcome}</p>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {project.metrics.map((m) => (
                  <div key={m.label} className="rounded-2xl border border-line bg-panel px-3 py-4 md:px-5">
                    <div className="font-display text-xl font-extrabold text-em md:text-3xl">{m.value}</div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted">{m.label}</div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-em">
                  <span className="h-px w-6 bg-em" />
                  {labels.palette}
                </h4>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  {copied ? labels.copied : labels.copyHint}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {project.palette.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => handleCopy(hex)}
                    className="group w-[104px] rounded-2xl border border-line bg-panel p-2 text-left transition-colors hover:border-am"
                  >
                    <span className="flex h-16 w-full items-end justify-end rounded-xl p-1.5" style={{ background: hex }}>
                      {copied === hex ? (
                        <Check className="h-4 w-4 text-white drop-shadow" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-white/0 drop-shadow transition-colors group-hover:text-white/90" />
                      )}
                    </span>
                    <span className="mt-2 block px-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                      {hex}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <div className="flex flex-col gap-5 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-lg border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-sm font-semibold transition-colors hover:border-am hover:text-am"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {labels.prev}
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-em px-4 py-2.5 text-sm font-bold text-onem transition-transform hover:-translate-y-0.5"
                >
                  {labels.next}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </Modal>
  );
}
