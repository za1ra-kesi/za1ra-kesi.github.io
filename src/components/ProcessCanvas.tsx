import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { useInView } from '../lib/useInView';

const W = 600;
const H = 640;

const mono = { fontFamily: 'JetBrains Mono, monospace' } as const;
const disp = { fontFamily: 'Unbounded, sans-serif' } as const;
const serif = { fontFamily: 'Playfair Display, serif' } as const;

const CURSOR_PATH = 'M250 500 L250 534 L261 524 L269 542 L278 538 L270 520 L285 520 Z';
const STAR_PATH = 'M0 -8 Q1 -1 8 0 Q1 1 0 8 Q-1 1 -8 0 Q-1 -1 0 -8 Z';

function WireframeLayer() {
  return (
    <g>
      <rect x="16" y="16" width="568" height="608" rx="34" fill="none" style={{ stroke: 'var(--c-line2)' }} strokeWidth="1.5" />
      <rect x="38" y="88" width="524" height="494" rx="18" fill="url(#pcWfGrid)" />

      {/* top bar */}
      <circle cx="48" cy="50" r="5.5" fill="none" style={{ stroke: 'var(--c-em)' }} strokeWidth="1.4" />
      <circle cx="68" cy="50" r="5.5" fill="none" style={{ stroke: 'var(--c-am)' }} strokeWidth="1.4" />
      <circle cx="88" cy="50" r="5.5" fill="none" style={{ stroke: 'var(--c-co)' }} strokeWidth="1.4" />
      <text x="110" y="54" style={{ ...mono, fill: 'var(--c-muted)', fontSize: 11 }}>
        zaira_hero_v3.fig
      </text>
      <text x="552" y="54" textAnchor="end" style={{ ...mono, fill: 'var(--c-muted)', fontSize: 11 }}>
        2026
      </text>
      <line x1="38" y1="76" x2="562" y2="76" style={{ stroke: 'var(--c-line)' }} />

      {/* outlined headline */}
      <text x="52" y="170" style={{ ...disp, fill: 'none', stroke: 'var(--c-em)', fontWeight: 800, fontSize: 44, letterSpacing: '-0.02em' }} strokeWidth="1.3">
        Zaira
      </text>
      <text x="52" y="218" style={{ ...disp, fill: 'none', stroke: 'var(--c-em)', fontWeight: 800, fontSize: 44, letterSpacing: '-0.02em' }} strokeWidth="1.3">
        Aliskerova
      </text>
      <rect x="52" y="236" width="150" height="8" rx="4" fill="none" strokeDasharray="4 4" style={{ stroke: 'var(--c-line2)' }} />

      {/* sphere blueprint */}
      <circle cx="470" cy="170" r="70" fill="none" strokeDasharray="6 5" style={{ stroke: 'var(--c-em)' }} strokeWidth="1.5" />
      <circle cx="470" cy="170" r="92" fill="none" strokeDasharray="2 7" style={{ stroke: 'var(--c-line2)' }} strokeWidth="1.2" />
      <line x1="470" y1="86" x2="470" y2="254" style={{ stroke: 'var(--c-line2)' }} />
      <line x1="386" y1="170" x2="554" y2="170" style={{ stroke: 'var(--c-line2)' }} />
      <circle cx="470" cy="170" r="3" style={{ fill: 'var(--c-em)' }} />
      <line x1="470" y1="170" x2="519" y2="121" strokeDasharray="3 3" style={{ stroke: 'var(--c-am)' }} />
      <text x="500" y="132" style={{ ...mono, fill: 'var(--c-am)', fontSize: 10 }}>
        r 70
      </text>

      {/* cube blueprint */}
      <g fill="none" strokeDasharray="5 4" style={{ stroke: 'var(--c-em)' }} strokeWidth="1.4">
        <path d="M118 294 L163 320 L163 380 L118 406 L73 380 L73 320 Z" />
        <path d="M73 320 L118 346 L163 320" />
        <path d="M118 346 L118 406" />
      </g>
      <text x="118" y="430" textAnchor="middle" style={{ ...mono, fill: 'var(--c-muted)', fontSize: 10 }}>
        64 × 64
      </text>

      {/* palette blueprint */}
      <text x="300" y="292" style={{ ...mono, fill: 'var(--c-muted)', fontSize: 10, letterSpacing: '0.16em' }}>
        PALETTE · 04
      </text>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={300 + i * 52} y="302" width="44" height="44" rx="12" fill="none" strokeDasharray="4 4" style={{ stroke: 'var(--c-line2)' }} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <text key={i} x={322 + i * 52} y="362" textAnchor="middle" style={{ ...mono, fill: 'var(--c-muted)', fontSize: 9 }}>
          {`0${i + 1}`}
        </text>
      ))}

      {/* type specimen blueprint */}
      <text x="300" y="416" style={{ ...serif, fill: 'none', stroke: 'var(--c-am)', fontStyle: 'italic', fontWeight: 600, fontSize: 36 }}>
        Aa
      </text>
      <rect x="354" y="392" width="120" height="6" rx="3" fill="none" strokeDasharray="4 4" style={{ stroke: 'var(--c-line2)' }} />
      <rect x="354" y="406" width="84" height="6" rx="3" fill="none" strokeDasharray="4 4" style={{ stroke: 'var(--c-line2)' }} />

      {/* CTA blueprint */}
      <rect x="52" y="456" width="196" height="52" rx="26" fill="none" strokeDasharray="6 5" style={{ stroke: 'var(--c-em)' }} strokeWidth="1.5" />
      <text x="150" y="487" textAnchor="middle" style={{ ...mono, fill: 'var(--c-em)', fontSize: 11 }}>
        CTA 196×52
      </text>

      {/* cursor blueprint */}
      <path d={CURSOR_PATH} fill="none" strokeLinejoin="round" style={{ stroke: 'var(--c-am)' }} strokeWidth="1.6" />
      <text x="250" y="560" style={{ ...mono, fill: 'var(--c-am)', fontSize: 10 }}>
        x:250 y:500
      </text>

      {/* layers blueprint */}
      <rect x="344" y="436" width="196" height="118" rx="18" fill="none" strokeDasharray="5 5" style={{ stroke: 'var(--c-line2)' }} />
      {['layer_01', 'layer_02', 'layer_03'].map((l, i) => (
        <g key={l}>
          <rect x="360" y={454 + i * 30} width="16" height="16" rx="5" fill="none" style={{ stroke: 'var(--c-line2)' }} />
          <text x="386" y={466 + i * 30} style={{ ...mono, fill: 'var(--c-muted)', fontSize: 10 }}>
            {l}
          </text>
        </g>
      ))}

      {/* bottom bar */}
      <line x1="38" y1="592" x2="562" y2="592" style={{ stroke: 'var(--c-line)' }} />
      <text x="48" y="612" style={{ ...mono, fill: 'var(--c-muted)', fontSize: 10 }}>
        600 × 640 · 60 fps
      </text>
      <text x="552" y="612" textAnchor="end" style={{ ...mono, fill: 'var(--c-muted)', fontSize: 10 }}>
        Zaira Aliskerova · 2026
      </text>
    </g>
  );
}

function RenderLayer({ cta }: { cta: string }) {
  const swatches: { hex: string; stroke?: string }[] = [
    { hex: '#3EE6A8' },
    { hex: '#FFC24B' },
    { hex: '#FF8E6B' },
    { hex: '#0A2A21', stroke: 'var(--c-line2)' },
  ];
  const layers = [
    { name: 'Hero section', color: 'var(--c-em)' },
    { name: '3D room', color: 'var(--c-am)' },
    { name: 'Type system', color: 'var(--c-co)' },
  ];

  return (
    <g clipPath="url(#pcClip)">
      <rect x="16" y="16" width="568" height="608" rx="34" style={{ fill: 'var(--c-bg2)' }} />
      <rect x="38" y="88" width="524" height="494" rx="18" fill="url(#pcDots)" />
      <circle cx="470" cy="170" r="170" fill="url(#pcGlowEm)" />
      <circle cx="110" cy="390" r="150" fill="url(#pcGlowAm)" />
      <rect x="16" y="16" width="568" height="608" rx="34" fill="none" style={{ stroke: 'var(--c-line2)' }} strokeWidth="1.5" />

      {/* top bar */}
      <circle cx="48" cy="50" r="5.5" style={{ fill: 'var(--c-em)' }} />
      <circle cx="68" cy="50" r="5.5" style={{ fill: 'var(--c-am)' }} />
      <circle cx="88" cy="50" r="5.5" style={{ fill: 'var(--c-co)' }} />
      <text x="110" y="54" style={{ ...mono, fill: 'var(--c-muted)', fontSize: 11 }}>
        zaira_hero_v3.fig
      </text>
      <text x="552" y="54" textAnchor="end" style={{ ...mono, fill: 'var(--c-muted)', fontSize: 11 }}>
        2026
      </text>
      <line x1="38" y1="76" x2="562" y2="76" style={{ stroke: 'var(--c-line)' }} />

      {/* headline */}
      <text x="52" y="170" style={{ ...disp, fill: 'var(--c-ink)', fontWeight: 800, fontSize: 44, letterSpacing: '-0.02em' }}>
        Zaira
      </text>
      <text x="52" y="218" style={{ ...disp, fill: 'var(--c-ink)', fontWeight: 800, fontSize: 44, letterSpacing: '-0.02em' }}>
        Aliskerova
      </text>
      <text x="52" y="244" style={{ ...mono, fill: 'var(--c-em)', fontSize: 11, letterSpacing: '0.18em' }}>
        UI/UX · 3D · CODE
      </text>

      {/* sphere */}
      <circle cx="470" cy="170" r="70" fill="url(#pcSphere)" />
      <ellipse cx="446" cy="146" rx="24" ry="13" fill="#FFFFFF" opacity="0.4" transform="rotate(-32 446 146)" />
      <ellipse cx="470" cy="170" rx="92" ry="26" fill="none" strokeDasharray="2 6" style={{ stroke: 'var(--c-em)' }} strokeOpacity="0.55" strokeWidth="1.5" transform="rotate(-24 470 170)" />
      <circle cx="541" cy="140" r="5" style={{ fill: 'var(--c-am)' }} />

      {/* cube */}
      <ellipse cx="118" cy="422" rx="72" ry="14" fill="url(#pcGlowEm)" />
      <polygon points="118,294 163,320 118,346 73,320" fill="url(#pcCubeTop)" />
      <polygon points="73,320 118,346 118,406 73,380" fill="url(#pcCubeLeft)" />
      <polygon points="163,320 118,346 118,406 163,380" fill="url(#pcCubeRight)" />
      <circle cx="196" cy="298" r="4" style={{ fill: 'var(--c-am)' }} />
      <circle cx="58" cy="424" r="3" style={{ fill: 'var(--c-co)' }} />

      {/* palette */}
      <text x="300" y="292" style={{ ...mono, fill: 'var(--c-muted)', fontSize: 10, letterSpacing: '0.16em' }}>
        PALETTE · 04
      </text>
      {swatches.map((s, i) => (
        <g key={s.hex}>
          <rect x={300 + i * 52} y="302" width="44" height="44" rx="12" fill={s.hex} style={{ stroke: s.stroke ?? 'none' }} strokeWidth="1.5" />
          <text x={322 + i * 52} y="362" textAnchor="middle" style={{ ...mono, fill: 'var(--c-muted)', fontSize: 9 }}>
            {s.hex}
          </text>
        </g>
      ))}

      {/* type specimen */}
      <text x="300" y="416" style={{ ...serif, fill: 'var(--c-ink)', fontStyle: 'italic', fontWeight: 600, fontSize: 36 }}>
        Aa
      </text>
      <text x="354" y="398" style={{ ...mono, fill: 'var(--c-muted)', fontSize: 10 }}>
        Unbounded · Playfair
      </text>
      <text x="354" y="414" style={{ ...mono, fill: 'var(--c-muted)', fontSize: 10 }}>
        Manrope · JetBrains
      </text>

      {/* CTA */}
      <rect x="52" y="456" width="196" height="52" rx="26" style={{ fill: 'var(--c-em)' }} />
      <text x="150" y="487" textAnchor="middle" style={{ ...disp, fill: 'var(--c-on-em)', fontWeight: 600, fontSize: 12 }}>
        {cta} →
      </text>

      {/* layers panel */}
      <rect x="344" y="436" width="196" height="118" rx="18" style={{ fill: 'var(--c-panel2)' }} />
      <rect x="344" y="436" width="196" height="118" rx="18" fill="none" style={{ stroke: 'var(--c-line)' }} />
      {layers.map((row, i) => (
        <g key={row.name}>
          <rect x="360" y={454 + i * 30} width="16" height="16" rx="5" style={{ fill: row.color }} />
          <text x="386" y={466 + i * 30} style={{ fontFamily: 'Manrope, sans-serif', fill: 'var(--c-ink)', fontWeight: 600, fontSize: 11.5 }}>
            {row.name}
          </text>
          <circle cx="524" cy={462 + i * 30} r="3" style={{ fill: 'var(--c-em)' }} opacity="0.85" />
        </g>
      ))}

      {/* cursor */}
      <path d={CURSOR_PATH} strokeLinejoin="round" style={{ fill: 'var(--c-am)', stroke: 'var(--c-bg2)' }} strokeWidth="1.5" />
      <rect x="284" y="512" width="46" height="22" rx="11" style={{ fill: 'var(--c-am)' }} />
      <text x="307" y="527" textAnchor="middle" style={{ fontFamily: 'Manrope, sans-serif', fill: 'var(--c-on-am)', fontWeight: 700, fontSize: 11 }}>
        Zaira
      </text>

      {/* sparkles */}
      <path d={STAR_PATH} transform="translate(384 118)" style={{ fill: 'var(--c-am)' }} />
      <path d={STAR_PATH} transform="translate(64 286) scale(0.7)" style={{ fill: 'var(--c-em)' }} />
      <path d={STAR_PATH} transform="translate(520 404) scale(0.8)" style={{ fill: 'var(--c-co)' }} />

      {/* bottom bar */}
      <line x1="38" y1="592" x2="562" y2="592" style={{ stroke: 'var(--c-line)' }} />
      <text x="48" y="612" style={{ ...mono, fill: 'var(--c-muted)', fontSize: 10 }}>
        600 × 640 · 60 fps
      </text>
      <text x="552" y="612" textAnchor="end" style={{ ...mono, fill: 'var(--c-muted)', fontSize: 10 }}>
        Zaira Aliskerova · 2026
      </text>
    </g>
  );
}

export default function ProcessCanvas() {
  const { t } = useI18n();
  const c = t.hero.canvas;
  const [pos, setPos] = useState(0.56);
  const [dragging, setDragging] = useState(false);
  const [touched, setTouched] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const [wrapRef, inView] = useInView<HTMLDivElement>('60px');

  const updateFromClientX = useCallback((clientX: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const next = (clientX - rect.left) / rect.width;
    setPos(Math.min(0.97, Math.max(0.03, next)));
  }, []);

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    const onHandle = Boolean((e.target as Element).closest('[data-handle]'));
    if (e.pointerType !== 'mouse' && !onHandle) return;
    setTouched(true);
    setDragging(true);
    try {
      svgRef.current?.setPointerCapture(e.pointerId);
    } catch {
      // capture may fail on some devices
    }
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const endDrag = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging) return;
    setDragging(false);
    try {
      svgRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<SVGSVGElement>) => {
    const step = e.shiftKey ? 0.12 : 0.05;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setTouched(true);
      setPos((p) => Math.max(0.03, p - step));
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setTouched(true);
      setPos((p) => Math.min(0.97, p + step));
    }
  };

  const clipX = W * pos;

  return (
    <div ref={wrapRef} className="relative">
      <div className="absolute -right-1 -top-5 z-20 rotate-6 rounded-full bg-am px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-onam shadow-lg md:-right-4">
        {t.about.sticker}
      </div>

      <div className="relative overflow-hidden rounded-[2.25rem] border border-line bg-panel p-3 shadow-2xl shadow-black/25">
        <div className="flex items-center justify-between px-3 pb-2 pt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-em" />
            {c.sketch}
          </span>
          <span className="flex items-center gap-1.5">
            {c.render}
            <span className="h-1.5 w-1.5 rounded-full bg-am" />
          </span>
        </div>

        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          role="slider"
          tabIndex={0}
          aria-label={c.aria}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos * 100)}
          className="block h-auto w-full touch-pan-y select-none rounded-[1.6rem] outline-none focus-visible:ring-2 focus-visible:ring-am"
          style={{ cursor: dragging ? 'ew-resize' : undefined }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={onKeyDown}
        >
          <title>{c.aria}</title>
          <defs>
            <linearGradient id="pcSphere" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D6FFEF" />
              <stop offset="35%" stopColor="#3EE6A8" />
              <stop offset="75%" stopColor="#0E8F68" />
              <stop offset="100%" stopColor="#063D2E" />
            </linearGradient>
            <radialGradient id="pcGlowEm" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--c-em)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="var(--c-em)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="pcGlowAm" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--c-am)" stopOpacity="0.42" />
              <stop offset="100%" stopColor="var(--c-am)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="pcCubeTop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE29A" />
              <stop offset="100%" stopColor="#FFC24B" />
            </linearGradient>
            <linearGradient id="pcCubeLeft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#12805E" />
              <stop offset="100%" stopColor="#0A4A38" />
            </linearGradient>
            <linearGradient id="pcCubeRight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3EE6A8" />
              <stop offset="100%" stopColor="#149C72" />
            </linearGradient>
            <pattern id="pcWfGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" style={{ stroke: 'var(--c-em)' }} strokeOpacity="0.16" strokeWidth="1" />
            </pattern>
            <pattern id="pcDots" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.2" style={{ fill: 'var(--c-line2)' }} />
            </pattern>
            <clipPath id="pcClip">
              <rect x="0" y="0" width={clipX} height={H} />
            </clipPath>
          </defs>

          <WireframeLayer />
          <RenderLayer cta={c.cta} />

          {/* divider + handle */}
          <line x1={clipX} y1="8" x2={clipX} y2={H - 8} style={{ stroke: 'var(--c-am)' }} strokeWidth="2.5" />
          <g data-handle style={{ cursor: 'ew-resize' }}>
            <circle cx={clipX} cy={H / 2} r="36" fill="transparent" />
            {!touched && (
              <circle
                cx={clipX}
                cy={H / 2}
                r="20"
                fill="none"
                className="handle-pulse"
                style={{ stroke: 'var(--c-am)', animationPlayState: inView ? 'running' : 'paused' }}
                strokeWidth="2"
              />
            )}
            <circle cx={clipX} cy={H / 2} r="20" style={{ fill: 'var(--c-am)' }} />
            <path
              d={`M${clipX - 5} ${H / 2 - 5} L${clipX - 10} ${H / 2} L${clipX - 5} ${H / 2 + 5}`}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ stroke: 'var(--c-on-am)' }}
              strokeWidth="2.2"
            />
            <path
              d={`M${clipX + 5} ${H / 2 - 5} L${clipX + 10} ${H / 2} L${clipX + 5} ${H / 2 + 5}`}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ stroke: 'var(--c-on-am)' }}
              strokeWidth="2.2"
            />
          </g>
        </svg>

        <div className="flex items-center justify-center gap-2 px-3 pb-1 pt-3 text-center font-mono text-[11px] text-muted">
          <MoveHorizontal className="h-3.5 w-3.5 shrink-0 text-am" />
          {c.hint}
        </div>
      </div>
    </div>
  );
}
