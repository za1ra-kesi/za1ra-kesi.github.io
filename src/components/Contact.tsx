import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { copyText } from '../lib/utils';
import Reveal from './Reveal';
import { AccentTitle, Kicker } from './SectionHead';

export default function Contact() {
  const { t } = useI18n();
  const c = t.contact;
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const handleCopy = async () => {
    const ok = await copyText(c.email);
    if (!ok) return;
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 select-none text-center font-display text-[24vw] font-extrabold leading-[0.72] tracking-tighter text-transparent"
        style={{ WebkitTextStroke: '1px var(--c-line)' }}
        aria-hidden="true"
      >
        ZAIRA
      </div>

      <div className="relative mx-auto max-w-[1240px] px-4 md:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Reveal>
            <Kicker>{c.kicker}</Kicker>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,5.6vw,4.6rem)] font-extrabold leading-[1.03] tracking-[-0.03em]">
              <AccentTitle text={c.title} accent={c.accent} />
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">{c.text}</p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
              <a
                href={`mailto:${c.email}`}
                className="group inline-flex items-center gap-2.5 rounded-full bg-em px-7 py-4 font-display text-sm font-bold text-onem shadow-xl shadow-em/25 transition-transform hover:-translate-y-0.5 md:text-base"
              >
                {c.write}
                <ArrowUpRight className="h-4.5 w-4.5 transition-transform group-hover:rotate-45" />
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2.5 rounded-full border border-line2 bg-panel px-6 py-4 font-mono text-xs font-semibold text-ink backdrop-blur-md transition-colors hover:border-am hover:text-am md:text-sm"
              >
                {copied ? <Check className="h-4 w-4 text-em" /> : <Copy className="h-4 w-4" />}
                {copied ? c.copied : c.email}
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 flex items-center gap-7 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              {c.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-am"
                >
                  {l.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
