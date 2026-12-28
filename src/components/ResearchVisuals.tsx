import { Fragment, useState } from 'react';
import { motion } from 'framer-motion';
import { MoveRight, Sparkles } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import type { Content, Hotspot, ResearchNote } from '../lib/content';
import { cn, EASE } from '../lib/utils';

function PerfVisual({ data }: { data: Content['research']['visuals']['perf'] }) {
  const rows = [
    { label: data.weight, before: '12 MB', after: '2.8 MB', beforePct: 100, afterPct: 24, delta: '−77%' },
    { label: data.fps, before: '24', after: '60', beforePct: 40, afterPct: 100, delta: '+150%' },
  ];

  return (
    <div className="flex h-full flex-col justify-center gap-5 px-5 md:px-7">
      {rows.map((r, i) => (
        <div key={r.label}>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
            <span className="text-muted">{r.label}</span>
            <span className="flex items-center gap-2">
              <span className="text-co line-through decoration-co/60">{r.before}</span>
              <span className="font-bold text-em">{r.after}</span>
              <span className="rounded-md bg-am/15 px-1.5 py-0.5 text-am">{r.delta}</span>
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 overflow-hidden rounded-full bg-line/50">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${r.beforePct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.15, ease: EASE }}
                className="h-full rounded-full bg-co/70"
              />
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-line/50">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${r.afterPct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.3 + i * 0.15, ease: EASE }}
                className="h-full rounded-full bg-linear-to-r from-em to-em/60"
              />
            </div>
          </div>
        </div>
      ))}
      <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-wider text-muted">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-co/70" />
          {data.before}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-em" />
          {data.after}
        </span>
      </div>
    </div>
  );
}

function AiVisual({ data }: { data: Content['research']['visuals']['ai'] }) {
  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-4 px-4">
      <div className="absolute inset-x-8 top-1/2 h-px border-t border-dashed border-line2 opacity-50" />
      <div className="relative z-10 flex items-center gap-1.5 md:gap-2.5">
        {data.steps.map((s, i) => (
          <Fragment key={s}>
            {i > 0 && <MoveRight className="h-4 w-4 shrink-0 text-muted" />}
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.15, duration: 0.5, ease: EASE }}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-bold md:px-3.5 md:text-xs',
                i === data.steps.length - 1
                  ? 'border-transparent bg-em text-onem shadow-lg shadow-em/25'
                  : 'border-line bg-panel text-ink',
              )}
            >
              {i === data.steps.length - 1 && <Sparkles className="h-3.5 w-3.5" />}
              {s}
            </motion.span>
          </Fragment>
        ))}
      </div>
      <p className="relative z-10 max-w-[300px] text-center font-mono text-[10px] uppercase tracking-wider text-muted">{data.note}</p>
    </div>
  );
}

const HOTSPOT_POS: React.CSSProperties[] = [
  { left: '20%', top: '42%' },
  { left: '58%', top: '20%' },
  { left: '84%', top: '12%' },
  { left: '64%', top: '56%' },
];

function CardVisual({ data }: { data: Content['research']['visuals']['card'] }) {
  const [active, setActive] = useState(0);
  const hotspots: Hotspot[] = data.hotspots;
  const current = hotspots[active] ?? hotspots[0];

  return (
    <div className="h-full w-full p-4 md:p-5" onClick={(e) => e.stopPropagation()}>
      <div className="relative flex h-full items-center gap-4 overflow-hidden rounded-2xl bg-linear-to-br from-[#241705] via-[#3a2608] to-[#1c1204] p-4 shadow-inner md:gap-5 md:p-5">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-am/25 blur-2xl" />

        {/* product mock */}
        <div className="relative shrink-0">
          <div className="mx-auto h-3 w-14 rounded-full bg-[#2b1a06]" />
          <div className="mx-auto -mt-1 h-20 w-16 rounded-2xl bg-linear-to-b from-[#ffe7b8] via-[#ffc24b] to-[#ff8e6b] shadow-xl shadow-black/40 md:h-24 md:w-20" />
          <div className="mx-auto mt-1.5 h-1.5 w-16 rounded-full bg-black/40 blur-[2px]" />
        </div>

        {/* text mock */}
        <div className="min-w-0 flex-1 space-y-2">
          <div className="h-3 w-4/5 rounded-full bg-white/85" />
          <div className="h-2 w-3/5 rounded-full bg-white/35" />
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="font-display text-base font-bold text-am md:text-lg">{data.price}</span>
            <span className="rounded-full bg-em px-3 py-1 text-[10px] font-bold text-onem">{data.addToCart}</span>
          </div>
        </div>

        {/* hotspots */}
        {hotspots.map((h, i) => (
          <button
            key={h.n}
            type="button"
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={(e) => {
              e.stopPropagation();
              setActive(i);
            }}
            aria-label={h.label}
            aria-pressed={active === i}
            className={cn(
              'absolute grid h-6 w-6 place-items-center rounded-full font-mono text-[11px] font-bold transition-all duration-200',
              active === i
                ? 'scale-110 bg-am text-onam ring-4 ring-am/30'
                : 'bg-white/85 text-[#241705] hover:scale-110',
            )}
            style={HOTSPOT_POS[i]}
          >
            {h.n}
          </button>
        ))}

        {/* caption */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-xl bg-black/70 px-3 py-2 backdrop-blur-md">
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-am font-mono text-[10px] font-bold text-onam">
            {current.n}
          </span>
          <span className="min-w-0 text-[11px] leading-tight text-white">
            <span className="font-bold">{current.label}.</span> <span className="text-white/75">{current.text}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function GlassVisual({ data }: { data: Content['research']['visuals']['glass'] }) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="absolute -left-6 top-2 h-32 w-32 rounded-full bg-em/50 blur-2xl" />
      <div className="absolute -right-4 bottom-0 h-36 w-36 rounded-full bg-am/50 blur-2xl" />
      <div className="absolute -bottom-8 left-1/3 h-28 w-28 rounded-full bg-co/40 blur-2xl" />

      <div className="absolute left-[12%] top-[18%] h-[60%] w-[46%] -rotate-6 rounded-2xl border border-white/40 bg-white/15 shadow-lg shadow-black/10 backdrop-blur-md" />
      <div className="absolute right-[10%] top-[16%] grid h-[64%] w-[58%] grid-cols-3 grid-rows-2 gap-1.5 rounded-2xl border border-white/45 bg-white/15 p-2 shadow-2xl shadow-black/30 backdrop-blur-xl">
        <div className="col-span-2 row-span-2 rounded-xl bg-linear-to-br from-em/85 to-em/40" />
        <div className="rounded-xl bg-linear-to-br from-am/90 to-am/50" />
        <div className="rounded-xl bg-linear-to-br from-co/85 to-co/40" />
      </div>

      <span className="absolute bottom-3 right-4 rounded-full border border-white/25 bg-black/45 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md">
        {data.caption}
      </span>
    </div>
  );
}

export default function ResearchVisual({ note }: { note: ResearchNote }) {
  const { t } = useI18n();
  const v = t.research.visuals;

  switch (note.visual) {
    case 'perf':
      return <PerfVisual data={v.perf} />;
    case 'ai':
      return <AiVisual data={v.ai} />;
    case 'card':
      return <CardVisual data={v.card} />;
    case 'glass':
      return <GlassVisual data={v.glass} />;
  }
}
