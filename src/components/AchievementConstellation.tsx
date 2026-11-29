import React, { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  ACHIEVEMENT_NODES,
  DOMAIN_AXES,
  type AchievementNode,
} from '../data/portfolioData';
import {
  REALITY_THEMES,
  type RealityMode,
  type RealityPalette,
} from '../types/reality';

function NodeGlyph({ icon }: { icon: AchievementNode['icon'] }) {
  switch (icon) {
    case 'circuit':
      return (
        <svg viewBox="0 0 18 18" fill="none" className="w-4 h-4" aria-hidden="true">
          <rect x="6" y="6" width="6" height="6" stroke="currentColor" strokeWidth="1.2" />
          <path d="M9 1v5M9 12v5M1 9h5M12 9h5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox="0 0 18 18" fill="none" className="w-4 h-4" aria-hidden="true">
          <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.1" />
          <path d="M4.5 13.5L13.5 4.5M9 4.5v9" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );
    case 'satellite':
      return (
        <svg viewBox="0 0 18 18" fill="none" className="w-4 h-4" aria-hidden="true">
          <circle cx="9" cy="9" r="2.2" fill="currentColor" />
          <ellipse
            cx="9"
            cy="9"
            rx="7.5"
            ry="3"
            transform="rotate(-32 9 9)"
            stroke="currentColor"
            strokeWidth="1.15"
          />
        </svg>
      );
    case 'flask':
      return (
        <svg viewBox="0 0 18 18" fill="none" className="w-4 h-4" aria-hidden="true">
          <path d="M6.5 2.5h5M7.5 2.5v4.2L3.5 14a1 1 0 00.9 1.5h9.2a1 1 0 00.9-1.5l-4-7.3V2.5" stroke="currentColor" strokeWidth="1.15" />
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 18 18" fill="none" className="w-4 h-4" aria-hidden="true">
          <polygon points="9,2.2 15.8,14.5 2.2,14.5" stroke="currentColor" strokeWidth="1.15" />
          <circle cx="9" cy="10.4" r="1.4" fill="currentColor" />
        </svg>
      );
    case 'vector':
      return (
        <svg viewBox="0 0 18 18" fill="none" className="w-4 h-4" aria-hidden="true">
          <path d="M2.5 14.5L14.5 3.5M14.5 3.5H9.5M14.5 3.5V8.5" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="3.5" cy="13.5" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'globe':
      return (
        <svg viewBox="0 0 18 18" fill="none" className="w-4 h-4" aria-hidden="true">
          <circle cx="9" cy="9" r="6.8" stroke="currentColor" strokeWidth="1.1" />
          <ellipse cx="9" cy="9" rx="3.2" ry="6.8" stroke="currentColor" strokeWidth="1" />
          <line x1="2.2" y1="9" x2="15.8" y2="9" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
  }
}

function ReactiveDomainRadar({
  node,
  theme,
}: {
  node: AchievementNode;
  theme: RealityPalette;
}) {
  const cx = 110;
  const cy = 104;
  const maxR = 68;

  const axisPoints = DOMAIN_AXES.map((label, i) => {
    const angle = -Math.PI / 2 + (i / DOMAIN_AXES.length) * Math.PI * 2;
    return {
      label,
      angle,
      outerX: cx + Math.cos(angle) * maxR,
      outerY: cy + Math.sin(angle) * maxR,
      labelX: cx + Math.cos(angle) * (maxR + 18),
      labelY: cy + Math.sin(angle) * (maxR + 16),
    };
  });

  const dataCoords = node.domainProfile.map((val, i) => {
    const a = axisPoints[i].angle;
    return `${(cx + Math.cos(a) * maxR * val).toFixed(1)},${(
      cy +
      Math.sin(a) * maxR * val
    ).toFixed(1)}`;
  });

  const wavePath = Array.from({ length: 32 }, (_, i) => {
    const x = 8 + (i / 31) * 204;
    const freq = 0.22 + node.domainProfile[2] * 0.25;
    const amp = 6 + node.domainProfile[0] * 10;
    const y = 26 + Math.sin(i * freq + node.orbitX) * amp;
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 220 208"
        role="img"
        aria-label={`Visual domain signature for ${node.title}`}
        className="w-full max-w-[230px] mx-auto h-auto overflow-visible"
      >
        {[0.35, 0.68, 1].map((scale) => {
          const pts = axisPoints
            .map(
              (a) =>
                `${(cx + Math.cos(a.angle) * maxR * scale).toFixed(1)},${(
                  cy +
                  Math.sin(a.angle) * maxR * scale
                ).toFixed(1)}`
            )
            .join(' ');
          return (
            <polygon
              key={scale}
              points={pts}
              fill="none"
              stroke={theme.strokeHex}
              strokeOpacity="0.16"
              strokeWidth="0.9"
            />
          );
        })}

        {axisPoints.map((a) => (
          <g key={a.label}>
            <line
              x1={cx}
              y1={cy}
              x2={a.outerX}
              y2={a.outerY}
              stroke={theme.strokeHex}
              strokeOpacity="0.14"
              strokeWidth="0.8"
            />
            <text
              x={a.labelX}
              y={a.labelY}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={theme.strokeMutedHex}
              className="font-mono text-[8.5px] tracking-[0.1em]"
            >
              {a.label}
            </text>
          </g>
        ))}

        <motion.polygon
          animate={{ points: dataCoords.join(' ') }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          fill={theme.accentHex}
          fillOpacity="0.14"
          stroke={theme.accentHex}
          strokeWidth="1.5"
        />

        {node.domainProfile.map((val, i) => {
          const a = axisPoints[i].angle;
          const x = cx + Math.cos(a) * maxR * val;
          const y = cy + Math.sin(a) * maxR * val;
          return (
            <motion.circle
              key={DOMAIN_AXES[i]}
              animate={{ cx: x, cy: y }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              r="2.6"
              fill={theme.accentHex}
            />
          );
        })}
      </svg>

      <div className={`pt-3 border-t ${theme.border}`}>
        <div
          className={`flex items-center justify-between font-mono text-[9.5px] tracking-[0.12em] mb-1 ${theme.textMuted}`}
        >
          <span>SIGNAL TRACE · {node.code}</span>
          <span className={theme.accentTextClass}>{node.codeHint}</span>
        </div>
        <svg viewBox="0 0 220 52" className="w-full h-11" aria-hidden="true">
          <line
            x1="8"
            y1="26"
            x2="212"
            y2="26"
            stroke={theme.strokeHex}
            strokeOpacity="0.12"
            strokeDasharray="2 4"
          />
          <motion.path
            animate={{ d: wavePath }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            fill="none"
            stroke={theme.accentHex}
            strokeWidth="1.25"
          />
        </svg>
      </div>
    </div>
  );
}

export function AchievementConstellation({
  reality,
}: {
  reality: RealityMode;
}) {
  const theme = REALITY_THEMES[reality];
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>('isro-yuvika');

  const activeNode =
    ACHIEVEMENT_NODES.find((n) => n.id === activeId) ?? ACHIEVEMENT_NODES[0];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 65%'],
  });
  const smoothPath = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  const svgPoints = ACHIEVEMENT_NODES.map((node, idx) => ({
    x: node.orbitX,
    y: 6 + (idx / (ACHIEVEMENT_NODES.length - 1)) * 88,
  }));

  const orbitalPathD = svgPoints.reduce((acc, pt, i, arr) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = arr[i - 1];
    const midY = (prev.y + pt.y) / 2;
    return `${acc} C ${prev.x} ${midY}, ${pt.x} ${midY}, ${pt.x} ${pt.y}`;
  }, '');

  return (
    <section
      id="constellation"
      ref={containerRef}
      className={`relative py-20 sm:py-28 border-b transition-colors duration-300 ${theme.pageBg} ${theme.gridClass} ${theme.textPrimary} ${theme.border}`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-7">
        {/* Section Header */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b ${theme.border}`}
        >
          <div className="lg:col-span-8">
            <p
              className={`font-mono text-[10.5px] tracking-[0.16em] mb-3 ${theme.accentTextClass}`}
            >
              01 / ORBITAL ACHIEVEMENT CONSTELLATION
            </p>
            <h2
              className={`uppercase leading-[0.88] text-[clamp(2.4rem,6vw,5.2rem)] ${theme.displayFontClass}`}
            >
              TRAJECTORY NODES<span className={theme.accentTextClass}>.</span>
            </h2>
          </div>
          <div
            className={`lg:col-span-4 font-mono text-[10.5px] tracking-[0.12em] lg:text-right space-y-1 ${theme.textMuted}`}
          >
            <p className={theme.textPrimary}>curious enough to ask why</p>
            <p>HOVER OR SELECT ANY NODE TO INSPECT</p>
          </div>
        </div>

        {/* Main Split: Scroll-Drawing Orbital Constellation + Sticky Reactive Inspector */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 Columns: Continuous Curved Orbital Constellation */}
          <div className="lg:col-span-7 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute inset-0"
            >
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="w-full h-full overflow-visible"
              >
                <path
                  d={orbitalPathD}
                  fill="none"
                  stroke={theme.strokeHex}
                  strokeOpacity="0.16"
                  strokeDasharray="1.2 1.8"
                  strokeWidth="0.9"
                  vectorEffect="non-scaling-stroke"
                />
                <motion.path
                  d={orbitalPathD}
                  fill="none"
                  stroke={theme.accentHex}
                  strokeWidth="1.6"
                  vectorEffect="non-scaling-stroke"
                  style={
                    prefersReduced ? undefined : { pathLength: smoothPath }
                  }
                />
              </svg>
            </div>

            <div className="relative space-y-8 sm:space-y-12 py-2">
              {ACHIEVEMENT_NODES.map((node, idx) => {
                const isSelected = activeId === node.id;
                const alignRight = node.orbitX > 50;
                return (
                  <motion.div
                    key={node.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className={`relative flex ${
                      alignRight ? 'sm:justify-end' : 'sm:justify-start'
                    }`}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveId(node.id)}
                      onFocus={() => setActiveId(node.id)}
                      onClick={() => setActiveId(node.id)}
                      className={`group relative w-full sm:w-[78%] text-left p-5 sm:p-6 border transition-all duration-200 cursor-pointer ${
                        theme.surfaceBg
                      } ${
                        isSelected
                          ? theme.borderStrong
                          : `${theme.border} ${theme.hoverBgClass}`
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.14em] mb-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`inline-flex items-center justify-center w-7 h-7 border transition-colors ${
                              isSelected
                                ? `${theme.titleBarBg} ${theme.titleBarText} ${theme.borderStrong}`
                                : `${theme.border} ${theme.textSecondary}`
                            }`}
                          >
                            <NodeGlyph icon={node.icon} />
                          </span>
                          <span
                            className={
                              isSelected
                                ? `${theme.accentTextClass} font-medium`
                                : theme.textMuted
                            }
                          >
                            {node.code}
                          </span>
                          <span aria-hidden="true" className="opacity-30">
                            /
                          </span>
                          <span className={`${theme.textMuted} tabular-nums`}>
                            {node.year}
                          </span>
                        </div>
                        <span
                          className={`text-[9.5px] hidden sm:inline ${theme.textMuted}`}
                        >
                          {node.coordLabel}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3
                          className={`text-2xl sm:text-[27px] uppercase leading-tight ${theme.displayFontClass} ${theme.textPrimary}`}
                        >
                          {node.title}
                        </h3>
                        <span
                          className={`font-mono text-[10px] tracking-[0.12em] ${theme.textMuted}`}
                        >
                          {node.category}
                        </span>
                      </div>

                      <p
                        className={`mt-2.5 text-[13.5px] leading-[1.68] ${theme.textSecondary}`}
                      >
                        {node.description}
                      </p>

                      <div
                        className={`mt-3.5 pt-3 border-t flex items-center justify-between font-mono text-[10px] ${theme.border}`}
                      >
                        <code
                          className={
                            isSelected ? theme.accentTextClass : theme.textMuted
                          }
                        >
                          {node.codeHint}
                        </code>
                        <span className={`${theme.textMuted} tabular-nums`}>
                          0{idx + 1} / 0{ACHIEVEMENT_NODES.length}
                        </span>
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right 5 Columns: Sticky Retro-Technical Node Inspector Window */}
          <div className="lg:col-span-5 lg:sticky lg:top-20">
            <div className={`border ${theme.borderStrong} ${theme.surfaceBg}`}>
              <div
                className={`px-4 py-2 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] ${theme.titleBarBg} ${theme.titleBarText}`}
              >
                <span>NODE INSPECTOR · {activeNode.code}</span>
                <span className="tabular-nums">{activeNode.year}</span>
              </div>

              <div className="p-6">
                <h3
                  className={`text-2xl uppercase ${theme.displayFontClass} ${theme.textPrimary}`}
                >
                  {activeNode.title}
                </h3>
                <p
                  className={`mt-1 font-mono text-[10px] tracking-[0.14em] ${theme.accentTextClass}`}
                >
                  {activeNode.category}
                </p>

                <div className="my-6">
                  <ReactiveDomainRadar node={activeNode} theme={theme} />
                </div>

                <p className={`text-[13.5px] leading-[1.68] ${theme.textSecondary}`}>
                  {activeNode.description}
                </p>

                <p
                  className={`mt-5 pt-3.5 border-t font-mono text-[9.5px] tracking-[0.1em] ${theme.border} ${theme.textMuted}`}
                >
                  VISUAL DOMAIN SIGNATURE — QUALITATIVE REPRESENTATION OF
                  EXPLORED FIELDS
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
