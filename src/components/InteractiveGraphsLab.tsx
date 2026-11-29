import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { GripHorizontal, RotateCcw } from 'lucide-react';
import {
  INTEREST_STARS,
  JOURNEY_GRAPH_POINTS,
  type InterestStar,
} from '../data/portfolioData';
import {
  REALITY_THEMES,
  type RealityMode,
  type RealityPalette,
} from '../types/reality';

/** Interactive 3D Rotating Constellation of Apanshula's 5 core STEM fields */
function RotatingConstellation3D({ theme }: { theme: RealityPalette }) {
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<InterestStar['id']>('ai');
  const [angles, setAngles] = useState({ rx: 0.18, ry: -0.25 });
  const targetRef = useRef({ rx: 0.18, ry: -0.25 });
  const hoveringRef = useRef(false);

  useEffect(() => {
    if (prefersReduced) return;
    let raf = 0;
    let t = 0;
    const tick = () => {
      t += 0.0055;
      if (!hoveringRef.current) {
        targetRef.current = {
          rx: 0.16 + Math.sin(t * 0.7) * 0.1,
          ry: Math.cos(t * 0.5) * 0.34,
        };
      }
      setAngles((prev) => ({
        rx: prev.rx + (targetRef.current.rx - prev.rx) * 0.06,
        ry: prev.ry + (targetRef.current.ry - prev.ry) * 0.06,
      }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [prefersReduced]);

  const project = (x: number, y: number, z: number) => {
    const cy = Math.cos(angles.ry);
    const sy = Math.sin(angles.ry);
    const x1 = x * cy - z * sy;
    const z1 = x * sy + z * cy;
    const cx = Math.cos(angles.rx);
    const sx = Math.sin(angles.rx);
    const y2 = y * cx - z1 * sx;
    const z2 = y * sx + z1 * cx;
    const scale = 540 / (540 - z2);
    return { sx: 240 + x1 * scale, sy: 175 + y2 * scale, scale, depth: z2 };
  };

  const projected = INTEREST_STARS.map((star) => ({
    ...star,
    ...project(star.x, star.y, star.z),
  }));
  const map = Object.fromEntries(projected.map((s) => [s.id, s])) as Record<
    InterestStar['id'],
    (typeof projected)[number]
  >;

  const activeStar =
    INTEREST_STARS.find((s) => s.id === selectedId) ?? INTEREST_STARS[2];

  const edges: Array<[InterestStar['id'], InterestStar['id']]> = [];
  const seen = new Set<string>();
  for (const s of INTEREST_STARS) {
    for (const target of s.links) {
      const k = [s.id, target].sort().join('--');
      if (!seen.has(k)) {
        seen.add(k);
        edges.push([s.id, target]);
      }
    }
  }

  return (
    <div
      onPointerMove={(e) => {
        if (prefersReduced || e.pointerType === 'touch') return;
        hoveringRef.current = true;
        const r = e.currentTarget.getBoundingClientRect();
        targetRef.current = {
          rx: -((e.clientY - r.top) / r.height - 0.5) * 0.6,
          ry: ((e.clientX - r.left) / r.width - 0.5) * 0.85,
        };
      }}
      onPointerLeave={() => {
        hoveringRef.current = false;
      }}
      className={`border flex flex-col justify-between cursor-crosshair ${theme.borderStrong} ${theme.surfaceBg}`}
    >
      <div
        className={`px-4 py-2 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] ${theme.titleBarBg} ${theme.titleBarText}`}
      >
        <span>GRAPH 02 · 3D STEM CONSTELLATION</span>
        <span>{activeStar.code}</span>
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <svg
          viewBox="0 0 480 340"
          role="img"
          aria-label="Interactive 3D constellation connecting Mathematics, Computing, AI, Space, and Environment"
          className="w-full h-auto max-h-[310px] my-1 overflow-visible"
        >
          <circle
            cx="240"
            cy="175"
            r="138"
            fill="none"
            stroke={theme.strokeHex}
            strokeOpacity="0.14"
            strokeDasharray="3 6"
          />
          <ellipse
            cx="240"
            cy="175"
            rx="168"
            ry="58"
            fill="none"
            stroke={theme.accentHex}
            strokeOpacity="0.28"
            transform="rotate(-14 240 175)"
          />

          {edges.map(([aId, bId]) => {
            const a = map[aId];
            const b = map[bId];
            const lit = aId === selectedId || bId === selectedId;
            return (
              <line
                key={`${aId}-${bId}`}
                x1={a.sx}
                y1={a.sy}
                x2={b.sx}
                y2={b.sy}
                stroke={lit ? theme.accentHex : theme.strokeHex}
                strokeOpacity={lit ? 0.85 : 0.18}
                strokeWidth={lit ? 1.4 : 0.8}
              />
            );
          })}

          {[...projected]
            .sort((a, b) => a.depth - b.depth)
            .map((star) => {
              const isSelected = star.id === selectedId;
              return (
                <g
                  key={star.id}
                  transform={`translate(${star.sx}, ${star.sy})`}
                  onClick={() => setSelectedId(star.id)}
                  onMouseEnter={() => setSelectedId(star.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${star.label}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(star.id);
                    }
                  }}
                  className="cursor-pointer"
                >
                  <circle
                    r={(isSelected ? 18 : 11) * star.scale}
                    fill={isSelected ? theme.accentHex : theme.surfaceHex}
                    fillOpacity={isSelected ? 0.15 : 0.95}
                    stroke={isSelected ? theme.accentHex : theme.strokeHex}
                    strokeOpacity={isSelected ? 1 : 0.55}
                    strokeWidth="1.2"
                  />
                  <rect
                    x={-2.5 * star.scale}
                    y={-2.5 * star.scale}
                    width={5 * star.scale}
                    height={5 * star.scale}
                    fill={isSelected ? theme.accentHex : theme.strokeHex}
                  />
                  <text
                    y={25 * star.scale}
                    textAnchor="middle"
                    className="font-mono text-[10.5px] tracking-[0.12em]"
                    fill={isSelected ? theme.accentHex : theme.strokeHex}
                  >
                    {star.label}
                  </text>
                </g>
              );
            })}
        </svg>

        <div className={`pt-3.5 border-t ${theme.border}`}>
          <div className="flex items-center justify-between font-mono text-[11px] mb-1">
            <span className={`font-medium ${theme.textPrimary}`}>
              {activeStar.label}
            </span>
            <span className={theme.textMuted}>
              LINKS: {activeStar.links.length}
            </span>
          </div>
          <p className={`text-[13px] leading-[1.6] ${theme.textSecondary}`}>
            {activeStar.detail}
          </p>
        </div>
      </div>
    </div>
  );
}

/** Interactive STEM Journey Line Graph with snapping crosshair probe */
function JourneyLineGraph({ theme }: { theme: RealityPalette }) {
  const [hoveredIdx, setHoveredIdx] = useState<number>(6);
  const activePt = JOURNEY_GRAPH_POINTS[hoveredIdx] ?? JOURNEY_GRAPH_POINTS[0];

  const coords = JOURNEY_GRAPH_POINTS.map((pt, i) => ({
    ...pt,
    x: 34 + (i / (JOURNEY_GRAPH_POINTS.length - 1)) * 412,
    sy: 215 - (pt.y / 100) * 175,
  }));

  const pathD = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.sy.toFixed(1)}`)
    .join(' ');

  const areaD = `${pathD} L ${coords[coords.length - 1].x} 225 L ${coords[0].x} 225 Z`;

  return (
    <div
      className={`border flex flex-col justify-between ${theme.borderStrong} ${theme.surfaceBg}`}
    >
      <div
        className={`px-4 py-2 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] ${theme.titleBarBg} ${theme.titleBarText}`}
      >
        <span>GRAPH 01 · STEM JOURNEY VECTOR</span>
        <span className="tabular-nums">
          {activePt.year} · {activePt.phase}
        </span>
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <svg
          viewBox="0 0 480 260"
          role="img"
          aria-label="Interactive line graph representing Apanshula's STEM journey from school builds to Japan 2026"
          className="w-full h-auto my-2 cursor-crosshair overflow-visible"
        >
          <defs>
            <linearGradient id={`area-${theme.mode}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={theme.accentHex} stopOpacity="0.2" />
              <stop offset="100%" stopColor={theme.accentHex} stopOpacity="0" />
            </linearGradient>
          </defs>

          {[50, 105, 160, 215].map((y) => (
            <line
              key={y}
              x1="28"
              y1={y}
              x2="454"
              y2={y}
              stroke={theme.strokeHex}
              strokeOpacity="0.1"
              strokeDasharray="2 5"
            />
          ))}

          <path d={areaD} fill={`url(#area-${theme.mode})`} />
          <path
            d={pathD}
            fill="none"
            stroke={theme.accentHex}
            strokeWidth="1.75"
          />

          <line
            x1={coords[hoveredIdx].x}
            y1="26"
            x2={coords[hoveredIdx].x}
            y2="225"
            stroke={theme.accentHex}
            strokeOpacity="0.5"
            strokeDasharray="3 3"
          />

          {coords.map((c, idx) => {
            const isCurrent = idx === hoveredIdx;
            return (
              <g
                key={c.id}
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => setHoveredIdx(idx)}
                role="button"
                tabIndex={0}
                aria-label={`${c.label} (${c.year})`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setHoveredIdx(idx);
                  }
                }}
                className="cursor-pointer"
              >
                <rect x={c.x - 24} y="24" width="48" height="225" fill="transparent" />
                {isCurrent && (
                  <circle
                    cx={c.x}
                    cy={c.sy}
                    r="10"
                    fill="none"
                    stroke={theme.accentHex}
                    strokeOpacity="0.6"
                  />
                )}
                <rect
                  x={c.x - 3}
                  y={c.sy - 3}
                  width="6"
                  height="6"
                  fill={isCurrent ? theme.accentHex : theme.strokeHex}
                />
                <text
                  x={c.x}
                  y="246"
                  textAnchor="middle"
                  className="font-mono text-[8.5px]"
                  fill={isCurrent ? theme.accentHex : theme.strokeMutedHex}
                >
                  {c.phase}
                </text>
              </g>
            );
          })}
        </svg>

        <div className={`pt-3.5 border-t ${theme.border}`}>
          <div className="flex items-center justify-between font-mono text-[11px] mb-1">
            <span className={`font-medium ${theme.textPrimary}`}>
              {activePt.label}
            </span>
            <span className={theme.textMuted}>VISUAL JOURNEY CURVE</span>
          </div>
          <p className={`text-[13px] leading-[1.6] ${theme.textSecondary}`}>
            {activePt.note}
          </p>
        </div>
      </div>
    </div>
  );
}

/** Real draggable floating orbital/code window users can move around the workspace */
function DraggableOrbitalConsole({
  constraintsRef,
  theme,
}: {
  constraintsRef: React.RefObject<HTMLDivElement | null>;
  theme: RealityPalette;
}) {
  const prefersReduced = useReducedMotion();
  const [tab, setTab] = useState<'orbit' | 'code' | 'route'>('orbit');
  const [resetKey, setResetKey] = useState(0);
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    let raf = 0;
    const loop = () => {
      setAngle((a) => (a + 0.025) % (Math.PI * 2));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [prefersReduced]);

  const satX = 120 + Math.cos(angle) * 86;
  const satY = 58 + Math.sin(angle) * 30;

  return (
    <motion.div
      key={resetKey}
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.08}
      dragMomentum={false}
      whileDrag={{ scale: 1.015 }}
      className={`relative z-20 w-full max-w-[390px] border shadow-lg select-none ${theme.borderStrong} ${theme.surfaceBg}`}
    >
      {/* Tactile Drag Bar */}
      <div
        className={`px-3.5 py-2 flex items-center justify-between gap-2 cursor-grab active:cursor-grabbing ${theme.titleBarBg} ${theme.titleBarText}`}
      >
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em]">
          <GripHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>DRAG WINDOW · SAT-CONSOLE</span>
        </div>
        <button
          type="button"
          onClick={() => setResetKey((k) => k + 1)}
          aria-label="Reset floating console position"
          className="inline-flex items-center gap-1 font-mono text-[9.5px] opacity-80 hover:opacity-100 transition-opacity cursor-pointer px-1"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          <span>RESET</span>
        </button>
      </div>

      {/* Mode Switch Tabs */}
      <div
        className={`grid grid-cols-3 border-b font-mono text-[10px] tracking-[0.12em] ${theme.border}`}
      >
        {(['orbit', 'code', 'route'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`py-2 uppercase transition-colors cursor-pointer ${
              tab === t
                ? `${theme.accentTextClass} font-semibold border-b-2 ${theme.accentBorderClass}`
                : `${theme.textMuted} hover:opacity-100`
            }`}
          >
            {t === 'route' ? 'IN → JP' : t}
          </button>
        ))}
      </div>

      {/* Interactive Panel Content */}
      <div className="p-4 min-h-[146px] flex flex-col justify-between">
        {tab === 'orbit' && (
          <div>
            <svg viewBox="0 0 240 116" className="w-full h-24" aria-hidden="true">
              <circle
                cx="120"
                cy="58"
                r="20"
                fill="none"
                stroke={theme.strokeHex}
                strokeOpacity="0.28"
              />
              <ellipse
                cx="120"
                cy="58"
                rx="86"
                ry="30"
                fill="none"
                stroke={theme.accentHex}
                strokeOpacity="0.6"
                strokeDasharray="3 4"
              />
              <line
                x1="120"
                y1="58"
                x2={satX}
                y2={satY}
                stroke={theme.strokeHex}
                strokeOpacity="0.3"
              />
              <rect
                x={satX - 3}
                y={satY - 3}
                width="6"
                height="6"
                fill={theme.accentHex}
              />
            </svg>
            <div
              className={`flex items-center justify-between font-mono text-[10px] tabular-nums ${theme.textMuted}`}
            >
              <span>
                PHASE {((angle / (Math.PI * 2)) * 360).toFixed(0).padStart(3, '0')}°
              </span>
              <span className={theme.accentTextClass}>
                ISRO YUVIKA · ORBITAL MODEL
              </span>
            </div>
          </div>
        )}

        {tab === 'code' && (
          <pre
            className={`font-mono text-[11px] leading-[1.7] overflow-x-auto ${theme.textPrimary}`}
          >
            <code>
              <span className={theme.accentTextClass}>const</span> curiosity ={' '}
              <span className="font-semibold">Infinity</span>;{'\n'}
              <span className={theme.accentTextClass}>while</span> (learning) {'{'}{'\n'}
              {'  '}explore();{'\n'}
              {'  '}build("sensors + ai");{'\n'}
              {'  '}system.observe(earth);{'\n'}
              {'}'}
            </code>
          </pre>
        )}

        {tab === 'route' && (
          <div className="space-y-3">
            <svg viewBox="0 0 240 68" className="w-full h-16" aria-hidden="true">
              <path
                d="M 18 50 Q 120 2 222 24"
                fill="none"
                stroke={theme.accentHex}
                strokeWidth="1.4"
                strokeDasharray="3 3"
              />
              <rect x="15" y="47" width="6" height="6" fill={theme.strokeHex} />
              <rect x="219" y="21" width="6" height="6" fill={theme.accentHex} />
            </svg>
            <div
              className={`flex items-center justify-between font-mono text-[10px] ${theme.textPrimary}`}
            >
              <span>INDIA · 28.61°N</span>
              <span className={theme.accentTextClass}>HOKKAIDO · 42.17°N</span>
            </div>
            <p className={`font-mono text-[9.5px] ${theme.textMuted}`}>
              ASIA KAKEHASHI 2026 · AERIAL & UNDERWATER DRONES
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function InteractiveGraphsLab({ reality }: { reality: RealityMode }) {
  const theme = REALITY_THEMES[reality];
  const dragBoundsRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="graphs"
      className={`relative py-20 sm:py-28 border-b transition-colors duration-300 overflow-hidden ${theme.surfaceMutedBg} ${theme.gridClass} ${theme.textPrimary} ${theme.border}`}
    >
      <div
        ref={dragBoundsRef}
        className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-7"
      >
        {/* Header */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b ${theme.border}`}
        >
          <div className="lg:col-span-7">
            <p
              className={`font-mono text-[10.5px] tracking-[0.16em] mb-3 ${theme.accentTextClass}`}
            >
              02 / INTERACTIVE TELEMETRY & GRAPH SYSTEM
            </p>
            <h2
              className={`uppercase leading-[0.88] text-[clamp(2.4rem,6vw,5.2rem)] ${theme.displayFontClass}`}
            >
              SPACE + CODE SYSTEMS
              <span className={theme.accentTextClass}>.</span>
            </h2>
          </div>

          <div
            className={`lg:col-span-5 flex flex-col items-start lg:items-end justify-end gap-1.5 font-mono text-[10.5px] tracking-[0.12em] ${theme.textMuted}`}
          >
            <code className={theme.accentTextClass}>data → insight</code>
            <p className="lg:text-right">
              HOVER GRAPHS, ROTATE CONSTELLATION, OR DRAG THE CONSOLE WINDOW
            </p>
          </div>
        </div>

        {/* Two Core Interactive Graph Objects */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <JourneyLineGraph theme={theme} />
          <RotatingConstellation3D theme={theme} />
        </div>

        {/* Interactive Draggable Floating Window Playground */}
        <div
          className={`mt-8 border p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 ${theme.border} ${theme.surfaceBg}`}
        >
          <div className="max-w-md space-y-3">
            <p
              className={`font-mono text-[10px] tracking-[0.16em] ${theme.accentTextClass}`}
            >
              FLOATING INTERFACE MODULE
            </p>
            <h3
              className={`text-2xl sm:text-3xl uppercase leading-tight ${theme.displayFontClass} ${theme.textPrimary}`}
            >
              Grab & move the telemetry console.
            </h3>
            <p className={`text-[14px] leading-[1.7] ${theme.textSecondary}`}>
              Switch between the live orbital inclination loop, code notes, and
              the India → Hokkaido 2026 trajectory — or drag the window anywhere
              across this workspace.
            </p>
            <p className={`pt-1 font-mono text-[10px] tracking-[0.12em] ${theme.textMuted}`}>
              still figuring out what comes next · system.observe();
            </p>
          </div>

          <DraggableOrbitalConsole
            constraintsRef={dragBoundsRef}
            theme={theme}
          />
        </div>
      </div>
    </section>
  );
}
