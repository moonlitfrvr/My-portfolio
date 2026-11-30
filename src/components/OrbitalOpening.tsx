import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { LINKS, MEDIA } from '../data/portfolioData';
import { REALITY_THEMES, type RealityMode } from '../types/reality';

interface OrbitalOpeningProps {
  reality: RealityMode;
  onCycleReality: () => void;
}

/**
 * Interactive 3D Cobalt-Blue Point-Cloud Wave Canvas for Reality 03 (Blueprint).
 * Ripples and tilts fluidly in response to pointer movement or touch.
 */
function BlueprintPointCloud({
  onActivityChange,
}: {
  onActivityChange: (level: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false, energy: 0.25 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, canvas.offsetWidth);
      const h = Math.max(1, canvas.offsetHeight);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);

    // Precompute flowing orbital torus/ribbon point manifold (~1,500 drafting points)
    const rings = 54;
    const segs = 28;
    const pts: Array<{ u: number; v: number }> = [];
    for (let i = 0; i < rings; i++) {
      for (let j = 0; j < segs; j++) {
        pts.push({
          u: (i / rings) * Math.PI * 2,
          v: (j / segs) * Math.PI * 2,
        });
      }
    }

    let raf = 0;
    let t = 0;
    let lastReport = 0;

    const render = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      if (w < 2 || h < 2) {
        if (!prefersReduced) {
          raf = requestAnimationFrame(render);
        }
        return;
      }
      ctx.clearRect(0, 0, w, h);

      t += prefersReduced ? 0 : 0.011;
      const p = pointerRef.current;
      p.energy += ((p.active ? 0.88 : 0.28) - p.energy) * 0.06;

      if (performance.now() - lastReport > 140) {
        lastReport = performance.now();
        onActivityChange(p.energy);
      }

      const cx = w / 2;
      const cy = h / 2;
      const baseR = Math.min(w, h) * 0.28;
      const rotY = t * 0.65 + (p.x - 0.5) * 1.1;
      const rotX = 0.55 + Math.sin(t * 0.4) * 0.16 + (p.y - 0.5) * 0.8;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      for (let k = 0; k < pts.length; k++) {
        const { u, v } = pts[k];
        const wave =
          Math.sin(u * 2.5 + t * 1.4) * 0.22 +
          Math.cos(v * 2 - t) * 0.12 * p.energy;
        const tubeR = baseR * (0.34 + 0.18 * Math.sin(u * 1.5 - t) + wave * 0.25);
        const majorR = baseR * (1.02 + 0.16 * Math.cos(u * 2 + t * 0.7));

        const x0 = (majorR + tubeR * Math.cos(v)) * Math.cos(u);
        const y0 = (majorR + tubeR * Math.cos(v)) * Math.sin(u) * 0.82;
        const z0 = tubeR * Math.sin(v) + Math.sin(u * 3 + t) * baseR * 0.18;

        // 3D rotation
        const x1 = x0 * cosY - z0 * sinY;
        const z1 = x0 * sinY + z0 * cosY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;

        const persp = 580 / (580 - z2);
        const sx = cx + x1 * persp;
        const sy = cy + y2 * persp;

        const alpha = Math.max(0.16, Math.min(0.92, (z2 + baseR * 1.4) / (baseR * 2.6)));
        const sz = persp > 1.05 ? 1.65 : 1.1;
        ctx.fillStyle = `rgba(147, 197, 253, ${alpha.toFixed(2)})`;
        ctx.fillRect(sx, sy, sz, sz);
      }

      if (!prefersReduced) {
        raf = requestAnimationFrame(render);
      }
    };

    render();
    return () => {
      window.removeEventListener('resize', resize);
      ro?.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [prefersReduced, onActivityChange]);

  return (
    <canvas
      ref={canvasRef}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: (e.clientX - r.left) / r.width,
          y: (e.clientY - r.top) / r.height,
          active: true,
          energy: 0.92,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      aria-label="Interactive 3D cobalt blueprint orbital point-cloud sculpture"
      className="w-full h-full cursor-crosshair"
    />
  );
}

const CORE_THREADS = [
  { num: '01', label: 'ORBITAL ACHIEVEMENTS', target: 'constellation' },
  { num: '02', label: 'INTERACTIVE GRAPHS', target: 'graphs' },
  { num: '03', label: 'SPACE + CODE SYSTEMS', target: 'graphs' },
  { num: '04', label: 'ARCHIVE / GOOGLE DRIVE', target: 'domains' },
] as const;

export function OrbitalOpening({
  reality,
  onCycleReality,
}: OrbitalOpeningProps) {
  const theme = REALITY_THEMES[reality];
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [blueprintActivity, setBlueprintActivity] = useState(0.35);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const titleShift = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const centerY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: (e.clientX - r.left) / r.width - 0.5,
      y: (e.clientY - r.top) / r.height - 0.5,
    });
  };

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const activeBars = Math.round(blueprintActivity * 16);

  return (
    <section
      ref={sectionRef}
      id="opening"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      className={`relative min-h-[100svh] pt-20 pb-10 flex flex-col justify-between transition-colors duration-300 border-b overflow-hidden ${theme.pageBg} ${theme.gridClass} ${theme.textPrimary} ${theme.border}`}
    >
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-7 flex-1 flex flex-col justify-between">
        {/* TOP ROW: Oversized Sutéra-inspired Display Headline on Left */}
        <motion.div
          style={prefersReduced ? undefined : { y: titleShift }}
          className="pt-2 sm:pt-4 flex flex-wrap items-start justify-between gap-4"
        >
          <div className="relative">
            <h1
              className={`uppercase leading-[0.88] text-[clamp(2.6rem,7.2vw,6.2rem)] ${theme.displayFontClass} ${theme.textPrimary}`}
            >
              <span className="block">APANSHULA,</span>
              <span className="block">
                BY DESIGN
                <span className={theme.accentTextClass}>.</span>
              </span>
            </h1>

            {/* Tiny boxed reality badge right beside headline (matching reference "LAB REALITY") */}
            <button
              type="button"
              onClick={onCycleReality}
              className={`mt-2.5 sm:mt-0 sm:absolute sm:top-2 sm:-right-28 inline-flex items-center px-2 py-0.5 border font-mono text-[9.5px] tracking-[0.14em] cursor-pointer transition-colors ${theme.borderStrong} ${theme.hoverBgClass}`}
            >
              {theme.badgeText}
            </button>
          </div>

          <div
            className={`hidden md:block text-right font-mono text-[10px] tracking-[0.14em] space-y-1 ${theme.textMuted}`}
          >
            <p className={theme.textPrimary}>const curiosity = ∞;</p>
            <p>INDIA → JAPAN · 2026</p>
            <p>ISRO YUVIKA · INSPIRE ×2 · RSBVP</p>
          </div>
        </motion.div>

        {/* CENTER INTERACTIVE REALITY STAGE */}
        <motion.div
          style={prefersReduced ? undefined : { y: centerY }}
          className="relative my-6 sm:my-4 flex-1 min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] flex items-center justify-center"
        >
          <AnimatePresence mode="wait">
            {/* ============== REALITY 01: EARTH / LAB REALITY ============== */}
            {reality === 'earth' && (
              <motion.div
                key="stage-earth"
                initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full h-[390px] sm:h-[440px] lg:h-[480px] flex items-center justify-center"
              >
                {/* Floating Basalt & Moss Meteorite Specimen */}
                <div
                  className="relative w-[270px] sm:w-[340px] lg:w-[390px] aspect-square transition-transform duration-300 ease-out"
                  style={{
                    transform: prefersReduced
                      ? 'none'
                      : `translate3d(${pointer.x * 16}px, ${pointer.y * 12}px, 0)`,
                  }}
                >
                  <img
                    src={MEDIA.earthSpecimen}
                    alt="Floating basalt meteorite topped with moss and a tiny red flower"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain mix-blend-multiply select-none"
                  />
                  {/* Translucent frosted pixel-glass optical inspection squares over the specimen (direct reference motif) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[46%] top-[41%] w-12 h-14 border border-white/60 bg-white/25 backdrop-blur-[3px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[56%] top-[55%] w-11 h-11 border border-white/60 bg-white/25 backdrop-blur-[2px]"
                  />
                </div>

                {/* Desktop Technical Angled Elbow Callout Lines */}
                <svg
                  viewBox="0 0 1000 460"
                  fill="none"
                  aria-hidden="true"
                  className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full"
                >
                  {/* Top-left elbow callout */}
                  <polyline
                    points="220,120 325,120 375,185"
                    stroke="#111111"
                    strokeWidth="0.9"
                  />
                  <rect x="372" y="182" width="6" height="6" fill="#111111" />
                  {/* Top-center flower elbow callout */}
                  <polyline
                    points="520,110 545,62 630,62"
                    stroke="#111111"
                    strokeWidth="0.9"
                  />
                  <rect x="517" y="107" width="6" height="6" fill="#DC2626" />
                  {/* Mid-right callout to definition card */}
                  <polyline
                    points="622,235 705,235 745,190"
                    stroke="#111111"
                    strokeWidth="0.9"
                  />
                  <rect x="619" y="232" width="6" height="6" fill="#111111" />
                  {/* Bottom elbow callout */}
                  <polyline
                    points="515,375 572,375 596,422 650,422"
                    stroke="#111111"
                    strokeWidth="0.9"
                  />
                  <rect x="512" y="372" width="6" height="6" fill="#111111" />
                </svg>

                {/* Desktop Floating Technical Labels */}
                <div className="hidden lg:block absolute left-[10%] top-[21%] max-w-[190px] font-mono text-[9.5px] leading-relaxed tracking-[0.08em] text-[#333]">
                  FROM SMALL BUILDS TO ORBITAL TRACKING — SENSORS, CODE & EARTH.
                </div>

                <div className="hidden lg:block absolute left-[63.5%] top-[8%] max-w-[180px] font-mono text-[9.5px] leading-relaxed tracking-[0.08em] text-[#333]">
                  INDIA → JAPAN / 2026
                  <br />
                  ASIA KAKEHASHI & OKUSHIRI DRONES
                </div>

                {/* Iconic Right-Side Technical Definition Box (Sutéra motif) */}
                <div className="hidden lg:block absolute right-[4%] top-[29%] w-[220px] border border-[#161614] bg-[#ECEBE6]">
                  <div className="px-2.5 py-1 border-b border-[#161614] bg-[#DDDCD5] flex items-center justify-between font-mono text-[10px] tracking-[0.12em]">
                    <span className="font-semibold">AN / 001</span>
                    <span>/ 26</span>
                  </div>
                  <div className="p-3 font-mono text-[10px] leading-[1.65] tracking-[0.06em] text-[#161614]">
                    <p>MATH + COMPUTING</p>
                    <p>+ EARTH OBSERVATION</p>
                    <p className="mt-1.5 text-[#C22727]">
                      → QUESTIONS TURNED INTO SYSTEMS
                    </p>
                  </div>
                </div>

                <div className="hidden lg:block absolute left-[65.5%] bottom-[6%] max-w-[190px] font-mono text-[9.5px] leading-relaxed tracking-[0.08em] text-[#444]">
                  ISRO YUVIKA · INSPIRE ×2
                  <br />
                  RSBVP · NCSC · CDRI–CSIR
                </div>
              </motion.div>
            )}

            {/* ============== REALITY 02: CYBER / BIO-MINT REALITY ============== */}
            {reality === 'cyber' && (
              <motion.div
                key="stage-cyber"
                initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full h-[390px] sm:h-[440px] lg:h-[480px] flex items-center justify-center"
              >
                {/* Faint concentric orbital HUD radar behind X-ray specimen */}
                <svg
                  viewBox="0 0 600 460"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full opacity-40"
                >
                  <circle
                    cx="300"
                    cy="230"
                    r="178"
                    stroke="#4ADE80"
                    strokeOpacity="0.28"
                    strokeDasharray="3 7"
                  />
                  <circle
                    cx="300"
                    cy="230"
                    r="122"
                    stroke="#67E8F9"
                    strokeOpacity="0.22"
                  />
                  <line
                    x1="80"
                    y1="230"
                    x2="520"
                    y2="230"
                    stroke="#4ADE80"
                    strokeOpacity="0.16"
                  />
                  <line
                    x1="300"
                    y1="30"
                    x2="300"
                    y2="430"
                    stroke="#4ADE80"
                    strokeOpacity="0.16"
                  />
                </svg>

                {/* Translucent X-Ray Glass Lily (3:4 vertical stem rising seamlessly from darkness) */}
                <div
                  className="relative w-[290px] sm:w-[350px] lg:w-[395px] aspect-[3/4] transition-transform duration-300 ease-out"
                  style={{
                    transform: prefersReduced
                      ? 'none'
                      : `translate3d(${pointer.x * 14}px, ${pointer.y * 10}px, 0)`,
                    maskImage:
                      'linear-gradient(to bottom, transparent 0%, #000 7%, #000 84%, transparent 100%)',
                    WebkitMaskImage:
                      'linear-gradient(to bottom, transparent 0%, #000 7%, #000 84%, transparent 100%)',
                  }}
                >
                  <img
                    src={MEDIA.cyberSpecimen}
                    alt="Translucent bioluminescent X-ray oriental lily specimen"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain mix-blend-screen select-none brightness-[0.96] contrast-[1.06]"
                  />
                </div>

                {/* Cyber HUD Elbow Lines */}
                <svg
                  viewBox="0 0 1000 460"
                  fill="none"
                  aria-hidden="true"
                  className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full"
                >
                  <polyline
                    points="220,175 330,175 395,215"
                    stroke="#4ADE80"
                    strokeOpacity="0.6"
                    strokeWidth="0.9"
                  />
                  <circle cx="395" cy="215" r="3" fill="#4ADE80" />
                  <polyline
                    points="605,190 715,96 765,96"
                    stroke="#E5F2EA"
                    strokeOpacity="0.7"
                    strokeWidth="0.9"
                  />
                  <circle cx="605" cy="190" r="3" fill="#67E8F9" />
                </svg>

                {/* Left Cyber HUD tag */}
                <div className="hidden lg:block absolute left-[8%] top-[33%] max-w-[180px] font-mono text-[9.5px] leading-relaxed tracking-[0.1em] text-[#86EFAC]">
                  <p className="text-white">ORBITAL SENSING</p>
                  <p className="opacity-75">SPACE + AI + GEOSPATIAL</p>
                  <p className="mt-1.5 text-[#67E8F9]">system.observe();</p>
                </div>

                {/* Right Chamfered Cyber Definition Panel */}
                <div className="hidden lg:block absolute right-[4%] top-[14%] w-[235px] border border-[#4ADE80]/60 bg-[#0A100D]/90 cyber-chamfer p-3.5">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#050806] bg-white px-2 py-0.5 mb-2.5">
                    <span className="font-bold">AN / 001</span>
                    <span>CYBER</span>
                  </div>
                  <div className="font-mono text-[10px] leading-[1.7] text-[#D7EAE0]">
                    <p>ISRO YUVIKA · SATELLITE RX</p>
                    <p>CS50x · C / PYTHON / SQL</p>
                    <p className="text-[#4ADE80] mt-1">
                      → DATA TO SCIENTIFIC INSIGHT
                    </p>
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-3 pt-2 border-t border-[#4ADE80]/25 flex items-center justify-between font-mono text-[8.5px] text-[#4ADE80]/75"
                  >
                    <span>|||| || |||| |||</span>
                    <span>28.6°N → 42.1°N</span>
                  </div>
                </div>

                {/* Bottom-Left Mini Cyber Telemetry Box */}
                <div className="hidden lg:block absolute left-[24%] bottom-[12%] border border-[#4ADE80]/40 bg-[#070B09]/85 px-3 py-2 font-mono text-[9.5px] text-[#B2C2B8]">
                  <span className="text-[#4ADE80] block">AN / CYBER 2026</span>
                  <span>HOKKAIDO AERIAL & UNDERWATER DRONES</span>
                </div>
              </motion.div>
            )}

            {/* ============== REALITY 03: BLUEPRINT / COBALT POINT-CLOUD ============== */}
            {reality === 'blueprint' && (
              <motion.div
                key="stage-blueprint"
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="relative w-full h-[400px] sm:h-[450px] lg:h-[490px] grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
              >
                {/* Left Blueprint INSTRUCTION + Circuit Window */}
                <div className="hidden lg:flex lg:col-span-3 flex-col gap-3">
                  <div className="border border-[#93C5FD]/60 bg-[#101F47]">
                    <div className="bg-[#2B59C3] text-[#EFF6FF] px-2.5 py-1 flex items-center justify-between font-mono text-[9.5px] tracking-[0.14em]">
                      <span>INSTRUCTION</span>
                      <span>×</span>
                    </div>
                    <div className="p-3.5 space-y-3">
                      <p className="font-mono text-[9.5px] leading-relaxed tracking-[0.08em] text-[#DCE8FF]">
                        TOUCH / MOVE CURSOR ACROSS THE ORBITAL MESH TO INTERACT
                        WITH THE SYSTEM.
                      </p>
                      <svg
                        viewBox="0 0 180 68"
                        fill="none"
                        aria-hidden="true"
                        className="w-full h-16"
                      >
                        <rect
                          x="8"
                          y="10"
                          width="48"
                          height="48"
                          stroke="#93C5FD"
                          strokeWidth="1"
                        />
                        <line x1="24" y1="10" x2="24" y2="58" stroke="#93C5FD" strokeOpacity="0.4" />
                        <line x1="40" y1="10" x2="40" y2="58" stroke="#93C5FD" strokeOpacity="0.4" />
                        <line x1="8" y1="26" x2="56" y2="26" stroke="#93C5FD" strokeOpacity="0.4" />
                        <line x1="8" y1="42" x2="56" y2="42" stroke="#93C5FD" strokeOpacity="0.4" />
                        <path
                          d="M56 34 H92 V20 H126 M92 34 V48 H126"
                          stroke="#93C5FD"
                          strokeWidth="1"
                        />
                        <rect
                          x="126"
                          y="14"
                          width="38"
                          height="40"
                          stroke="#93C5FD"
                          strokeWidth="1.1"
                        />
                        <circle cx="145" cy="34" r="6" fill="#60A5FA" fillOpacity="0.25" stroke="#93C5FD" />
                      </svg>
                      <div className="flex justify-between font-mono text-[8.5px] text-[#9BB5EB] pt-1 border-t border-[#60A5FA]/25">
                        <span>CHIP N° 01</span>
                        <span>ARDUINO · SENSORS</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Center Interactive 3D Blueprint Point-Cloud Canvas */}
                <div className="lg:col-span-6 h-full relative border border-[#60A5FA]/35 bg-[#0A132D]/85">
                  <div className="absolute top-2.5 right-2.5 z-10 bg-[#2B59C3] text-[#EFF6FF] px-2 py-0.5 font-mono text-[9.5px] tracking-[0.14em]">
                    AN / 001
                  </div>
                  <BlueprintPointCloud onActivityChange={setBlueprintActivity} />
                  <div className="pointer-events-none absolute bottom-2 left-3 right-3 flex justify-between font-mono text-[8.5px] text-[#9BB5EB]">
                    <span>0m</span>
                    <span>10m</span>
                    <span>20m</span>
                    <span>40m</span>
                    <span>60m</span>
                  </div>
                </div>

                {/* Right Blueprint INTERACTIVITY & OVERALL Mini-Graph Windows */}
                <div className="hidden lg:flex lg:col-span-3 flex-col gap-3">
                  <div className="border border-[#93C5FD]/60 bg-[#101F47]">
                    <div className="bg-[#2B59C3] text-[#EFF6FF] px-2.5 py-1 flex items-center justify-between font-mono text-[9.5px] tracking-[0.14em]">
                      <span>INTERACTIVITY</span>
                      <span>×</span>
                    </div>
                    <div className="p-3 space-y-2.5">
                      <div className="flex justify-between font-mono text-[8.5px] text-[#9BB5EB] tabular-nums">
                        <span>28.61°N</span>
                        <span>42.17°N</span>
                      </div>
                      <p className="font-mono text-[9px] tracking-[0.08em] text-[#DCE8FF]">
                        STRENGTH AND INTENSITY
                      </p>
                      <div className="grid grid-cols-16 gap-0.5 h-3">
                        {Array.from({ length: 16 }, (_, i) => (
                          <span
                            key={i}
                            className={`block h-full transition-colors duration-150 ${
                              i < activeBars
                                ? 'bg-[#60A5FA]'
                                : 'bg-[#60A5FA]/18'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border border-[#93C5FD]/60 bg-[#101F47] p-3">
                    <div className="flex items-center justify-between font-mono text-[9px] text-[#9BB5EB] mb-2">
                      <span>OVERALL · SIGNAL</span>
                      <span className="text-[#DCE8FF] font-medium tabular-nums">
                        LEVEL {Math.round(blueprintActivity * 100)}
                      </span>
                    </div>
                    <svg viewBox="0 0 180 54" fill="none" className="w-full h-12" aria-hidden="true">
                      <rect x="8" y="18" width="6" height="30" fill="#60A5FA" fillOpacity="0.25" />
                      <rect x="8" y="30" width="6" height="18" fill="#60A5FA" />
                      <rect x="22" y="10" width="6" height="38" fill="#60A5FA" fillOpacity="0.25" />
                      <rect x="22" y="20" width="6" height="28" fill="#60A5FA" />
                      <rect x="36" y="14" width="6" height="34" fill="#60A5FA" fillOpacity="0.25" />
                      <rect x="36" y="26" width="6" height="22" fill="#60A5FA" />
                      <rect x="64" y="6" width="108" height="42" stroke="#93C5FD" strokeOpacity="0.35" />
                      <line x1="64" y1="27" x2="172" y2="27" stroke="#93C5FD" strokeOpacity="0.22" />
                      <path
                        d="M66 27 Q84 8 102 27 T138 27 T170 27"
                        stroke="#93C5FD"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* BOTTOM ROW: [ CORE THREADS OF MY WORK ] on Left + NOT A STUDIO — JUST ME Window on Right */}
        <div className="pt-4 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          {/* Bottom-Left: Core Threads Matrix */}
          <div className="md:col-span-5 lg:col-span-4">
            <p className="font-mono text-[10px] tracking-[0.14em] font-semibold mb-2.5">
              [ CORE THREADS OF MY WORK ]
            </p>
            <div className="flex items-start gap-3">
              {/* 4-cell schematic matrix icon matching reference */}
              <div
                aria-hidden="true"
                className={`hidden sm:grid grid-cols-2 w-10 h-16 border shrink-0 ${theme.borderStrong}`}
              >
                <div className={`border-r border-b ${theme.border}`} />
                <div className={`border-b ${theme.border}`} />
                <div className={`border-r ${theme.border}`} />
                <div className={theme.titleBarBg} />
              </div>

              <div className="flex-1 divide-y divide-current/15 border-t border-b border-current/15">
                {CORE_THREADS.map((thread) => (
                  <button
                    key={thread.num}
                    type="button"
                    onClick={() => jumpTo(thread.target)}
                    className="group w-full py-1.5 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.1em] text-left hover:opacity-70 transition-opacity cursor-pointer"
                  >
                    <span>
                      <span className={`mr-2 ${theme.accentTextClass}`}>
                        {thread.num}.
                      </span>
                      {thread.label}
                    </span>
                    <ArrowDown className="w-2.5 h-2.5 opacity-45 group-hover:translate-y-0.5 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Center Subtle Scroll Cue */}
          <div className="hidden lg:flex lg:col-span-4 flex-col items-center justify-end pb-1">
            <button
              type="button"
              onClick={() => jumpTo('constellation')}
              className={`inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] hover:opacity-100 opacity-70 transition-opacity cursor-pointer py-1 ${theme.textPrimary}`}
            >
              <span>SCROLL TO EXPLORE TRAJECTORY</span>
              <ArrowDown className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>

          {/* Bottom-Right: NOT A STUDIO — JUST ME Window with tiny ~5% Explorer Cutout + Links */}
          <div className="md:col-span-7 lg:col-span-4 md:justify-self-end w-full max-w-[330px]">
            <div className={`border ${theme.borderStrong} ${theme.surfaceBg}`}>
              <div
                className={`px-2.5 py-1 flex items-center justify-between font-mono text-[9.5px] tracking-[0.14em] ${theme.titleBarBg} ${theme.titleBarText}`}
              >
                <span>NOT A STUDIO — JUST ME</span>
                <span>AN / 01</span>
              </div>
              <div className="p-3.5 flex items-start gap-3">
                {/* Tiny subtle cutout portrait (~5% visual weight) */}
                <div className="w-11 h-14 shrink-0 overflow-hidden explorer-cutout">
                  <img
                    src={MEDIA.smallCutout}
                    alt="Small portrait of Apanshula Ani"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover object-[50%_18%] scale-[1.2] ${
                      reality === 'blueprint'
                        ? 'grayscale contrast-[1.15] opacity-85'
                        : 'grayscale-[0.25] contrast-[1.06]'
                    }`}
                  />
                </div>
                <p
                  className={`font-mono text-[10px] leading-[1.58] ${theme.textSecondary}`}
                >
                  I’m Apanshula Ani — Class 11 PCM student exploring math, code,
                  space science & Earth observation from India to Japan. This
                  site is an interactive map of what I build and explore.
                </p>
              </div>
            </div>

            {/* Tiny Technical Social Links directly below the window (matching reference) */}
            <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[9.5px] tracking-[0.12em]">
              <a
                href={LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex-1 text-center py-1 border transition-colors ${theme.border} ${theme.hoverBgClass}`}
              >
                YOUTUBE
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex-1 text-center py-1 border transition-colors ${theme.border} ${theme.hoverBgClass}`}
              >
                LINKEDIN
              </a>
              <a
                href={LINKS.drive}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex-1 inline-flex items-center justify-center gap-1 py-1 border transition-colors ${theme.borderStrong} ${theme.hoverBgClass}`}
              >
                <span>ARCHIVE</span>
                <ArrowUpRight className="w-2.5 h-2.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
