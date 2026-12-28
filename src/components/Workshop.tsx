import { motion } from 'framer-motion';
import { Box, Code2, Database, Palette, type LucideIcon } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { cn, EASE } from '../lib/utils';
import { useInView } from '../lib/useInView';
import Reveal from './Reveal';
import SectionHead from './SectionHead';
import RotatingRing from './RotatingRing';

const CARD_ICONS: Record<string, LucideIcon> = {
  uiux: Palette,
  three: Box,
  front: Code2,
  back: Database,
};

function CardHead({ icon: Icon, kicker, num }: { icon: LucideIcon; kicker: string; num: string }) {
  return (
    <div className="mb-5 flex items-start justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl border border-line2 bg-em/10 text-em">
          <Icon className="h-5 w-5" />
        </span>
        <span className="rounded-full border border-line2 bg-am/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-am">
          {kicker}
        </span>
      </div>
      <span
        className="font-display text-3xl font-extrabold leading-none text-transparent"
        style={{ WebkitTextStroke: '1px var(--c-line2)' }}
      >
        {num}
      </span>
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
      {tags.map((tag) => (
        <span key={tag} className="rounded-lg border border-line bg-bg2/50 px-2.5 py-1 font-mono text-[11px] text-ink/85">
          {tag}
        </span>
      ))}
    </div>
  );
}

export default function Workshop() {
  const { t } = useI18n();
  const w = t.workshop;
  const [uiux, three, front, back] = w.cards;
  const [cubeRef, cubeInView] = useInView<HTMLDivElement>('100px');

  return (
    <section id="workshop" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        <SectionHead
          kicker={w.kicker}
          title={w.title}
          intro={w.intro}
          titleAside={<RotatingRing className="h-[max(2.12em,5rem)] w-[max(2.12em,5rem)]" />}
        />

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-5 lg:grid-cols-12">
          {/* A — UI/UX & Digital Art */}
          <Reveal className="h-full md:col-span-6 lg:col-span-5">
            <article className="bento flex h-full flex-col p-6 md:p-7">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl"
                style={{ background: 'color-mix(in srgb, var(--c-em) 22%, transparent)' }}
              />
              <CardHead icon={CARD_ICONS[uiux.id]} kicker={uiux.kicker} num="01" />
              <h3 className="font-display text-xl font-bold tracking-tight md:text-2xl">{uiux.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted md:text-[15px]">{uiux.desc}</p>

              <div className="mt-6 rounded-2xl border border-line bg-bg2/50 p-4 md:p-5">
                <div className="mb-4 flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-am">{w.barsKicker}</span>
                  <span className="text-xs font-semibold text-muted">{w.barsTitle}</span>
                </div>
                <div className="space-y-3.5">
                  {w.bars.map((b, i) => (
                    <div key={b.label}>
                      <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted">
                        <span>{b.label}</span>
                        <span className="text-em">{b.value}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-line/60">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${b.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.1, delay: 0.15 + i * 0.1, ease: EASE }}
                          className="h-full rounded-full bg-linear-to-r from-em to-am"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Tags tags={uiux.tags} />
            </article>
          </Reveal>

          {/* B — 3D */}
          <Reveal delay={0.06} className="h-full md:col-span-3 lg:col-span-4">
            <article className="bento flex h-full flex-col p-6 md:p-7">
              <CardHead icon={CARD_ICONS[three.id]} kicker={three.kicker} num="02" />
              <div
                ref={cubeRef}
                className="scene-3d relative mb-6 grid h-44 place-items-center overflow-hidden rounded-2xl border border-line bg-bg2/50"
                style={{ background: 'radial-gradient(circle at 50% 62%, color-mix(in srgb, var(--c-em) 20%, transparent), transparent 66%)' }}
              >
                <div className="cube" aria-hidden="true" style={{ animationPlayState: cubeInView ? 'running' : 'paused' }}>
                  <div className="cube-face cube-face--front">UI</div>
                  <div className="cube-face cube-face--back">✦</div>
                  <div className="cube-face cube-face--right">3D</div>
                  <div className="cube-face cube-face--left">Aa</div>
                  <div className="cube-face cube-face--top">◆</div>
                  <div className="cube-face cube-face--bottom">&lt;/&gt;</div>
                </div>
                <span className="absolute bottom-2.5 left-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Blender → Web
                </span>
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight md:text-2xl">{three.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted md:text-[15px]">{three.desc}</p>
              <Tags tags={three.tags} />
            </article>
          </Reveal>

          {/* C — Frontend */}
          <Reveal delay={0.12} className="h-full md:col-span-3 lg:col-span-3">
            <article className="bento flex h-full flex-col p-6 md:p-7">
              <CardHead icon={CARD_ICONS[front.id]} kicker={front.kicker} num="03" />
              <div className="mb-6 rounded-2xl border border-line bg-[#04100c] p-4 font-mono text-[12px] leading-relaxed text-[#d7efe4] shadow-inner">
                <div className="mb-3 flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-2 text-[10px] text-white/40">hero.tsx</span>
                </div>
                <pre className="overflow-x-auto">
                  <code>
                    <span className="text-[#ff8e6b]">const</span> <span className="text-[#3ee6a8]">hero</span> = {'{\n'}
                    {'  '}
                    <span className="text-[#9ecbff]">stack</span>: [<span className="text-[#ffc24b]">"React"</span>,{' '}
                    <span className="text-[#ffc24b]">"TS"</span>],{'\n'}
                    {'  '}
                    <span className="text-[#9ecbff]">motion</span>: <span className="text-[#ffc24b]">"smooth"</span>,{'\n'}
                    {'  '}
                    <span className="text-[#9ecbff]">vibe</span>: <span className="text-[#ffc24b]">"✦"</span>,{'\n'}
                    {'};'}
                  </code>
                </pre>
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight md:text-2xl">{front.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted md:text-[15px]">{front.desc}</p>
              <Tags tags={front.tags} />
            </article>
          </Reveal>

          {/* D — Backend */}
          <Reveal className="h-full md:col-span-3 lg:col-span-4">
            <article className="bento flex h-full flex-col p-6 md:p-7">
              <CardHead icon={CARD_ICONS[back.id]} kicker={back.kicker} num="04" />
              <ol className="relative mb-6 space-y-3.5 rounded-2xl border border-line bg-bg2/50 p-5 pl-11">
                <span className="absolute bottom-5 left-[27px] top-5 w-px bg-linear-to-b from-em via-am to-co opacity-70" />
                {w.pipeline.map((step, i) => (
                  <li key={step} className="relative flex items-center gap-3">
                    <span
                      className={cn(
                        'absolute -left-[26px] h-3.5 w-3.5 rounded-full border-2 border-bg2',
                        i === 0 && 'bg-em',
                        i === 1 && 'bg-am',
                        i === 2 && 'bg-co',
                        i === 3 && 'bg-ink',
                      )}
                    />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted">0{i + 1}</span>
                    <span className="text-sm font-semibold">{step}</span>
                  </li>
                ))}
              </ol>
              <h3 className="font-display text-xl font-bold tracking-tight md:text-2xl">{back.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted md:text-[15px]">{back.desc}</p>
              <Tags tags={back.tags} />
            </article>
          </Reveal>

          {/* E — Process */}
          <Reveal delay={0.06} className="h-full md:col-span-3 lg:col-span-5">
            <article className="bento flex h-full flex-col p-6 md:p-7">
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="rounded-full border border-line2 bg-em/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-em">
                  {w.process.kicker}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">04 steps</span>
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight md:text-2xl">{w.process.title}</h3>
              <ol className="mt-5 divide-y divide-line">
                {w.process.steps.map((s) => (
                  <li key={s.n} className="group flex gap-4 rounded-xl px-2 py-3.5 transition-colors first:pt-1 hover:bg-em/5">
                    <span className="mt-0.5 font-display text-sm font-extrabold text-am">{s.n}</span>
                    <div>
                      <div className="font-semibold transition-transform duration-300 group-hover:translate-x-1">{s.t}</div>
                      <div className="mt-0.5 text-sm leading-relaxed text-muted">{s.d}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>

          {/* F — Stack */}
          <Reveal delay={0.12} className="h-full md:col-span-6 lg:col-span-3">
            <article className="bento flex h-full flex-col p-6 md:p-7">
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="rounded-full border border-line2 bg-am/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-am">
                  {w.stack.kicker}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">2026</span>
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight md:text-2xl">{w.stack.title}</h3>
              <div className="mt-5 space-y-5">
                {w.stack.groups.map((g) => (
                  <div key={g.label}>
                    <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{g.label}</div>
                    <div className="flex flex-wrap gap-1.5">
                      {g.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-line bg-bg2/50 px-2.5 py-1 text-xs font-semibold transition-colors hover:border-am hover:text-am"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
