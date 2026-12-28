import { useI18n } from '../lib/i18n';
import { useInView } from '../lib/useInView';
import Reveal from './Reveal';
import Img from './Img';
import { AccentTitle, Kicker } from './SectionHead';

export default function About() {
  const { t } = useI18n();
  const a = t.about;
  const [cardRef, cardInView] = useInView<HTMLDivElement>('60px');

  return (
    <section id="about" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* portrait card */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-[420px]">
              <div className="absolute -inset-5 -z-10 rotate-3 rounded-[3rem] border border-dashed border-line2" />
              <div ref={cardRef} className="group relative -rotate-2 rounded-[2.5rem] border border-line bg-panel p-3 shadow-2xl shadow-black/25 transition-transform duration-500 hover:rotate-0">
                <div className="relative overflow-hidden rounded-[1.9rem]">
                  <Img
                    src="/images/portrait.jpg"
                    alt="Zaira Aliskerova"
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-white/95">
                    <span
                      className="h-2 w-2 animate-pulse rounded-full bg-em"
                      style={{ animationPlayState: cardInView ? 'running' : 'paused' }}
                    />
                    {a.photoBadge}
                  </div>
                  <div className="absolute right-3.5 top-3.5 grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-black/35 font-display text-sm font-extrabold text-white backdrop-blur-md">
                    Z
                  </div>
                </div>
                <div className="flex items-center justify-between px-3 pb-1 pt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  <span>{a.photoCaption}</span>
                  <span className="text-am">✦ 2026</span>
                </div>
              </div>
              <div className="absolute -right-3 -top-4 rotate-6 rounded-full bg-am px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-onam shadow-lg md:-right-6">
                {a.sticker}
              </div>
            </div>
          </Reveal>

          {/* text */}
          <div className="lg:col-span-7">
            <Reveal>
              <Kicker>{a.kicker}</Kicker>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.02em]">
                <AccentTitle text={a.title} accent={a.accent} />
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{a.p1}</p>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{a.p2}</p>
            </Reveal>

            <div className="mt-9 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {a.facts.map((f, i) => (
                <Reveal key={f.label} delay={0.1 + i * 0.05}>
                  <div className="border-t border-line pt-3.5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-am">{f.label}</div>
                    <div className="mt-1.5 text-[15px] font-semibold leading-snug">{f.value}</div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="mt-8 flex items-center gap-4">
                <span className="font-serif text-2xl font-semibold italic text-am">{a.signature}</span>
                <span className="h-px flex-1 bg-line" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">KESI · Moscow</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
