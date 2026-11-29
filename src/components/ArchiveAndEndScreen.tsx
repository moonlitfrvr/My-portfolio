import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { ARCHIVE_DOMAINS, LINKS } from '../data/portfolioData';
import { REALITY_THEMES, type RealityMode } from '../types/reality';

interface ArchiveAndEndScreenProps {
  reality: RealityMode;
  onCycleReality: () => void;
}

export function ArchiveAndEndScreen({
  reality,
  onCycleReality,
}: ArchiveAndEndScreenProps) {
  const theme = REALITY_THEMES[reality];
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard is unavailable
    }
  };

  return (
    <>
      {/* SECONDARY PROJECT ARTIFACTS INDEX (Directs straight to Google Drive Archive) */}
      <section
        id="domains"
        className={`relative py-20 sm:py-28 border-b transition-colors duration-300 ${theme.pageBg} ${theme.gridClass} ${theme.textPrimary} ${theme.border}`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-7">
          <div
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b ${theme.border}`}
          >
            <div className="lg:col-span-7">
              <p
                className={`font-mono text-[10.5px] tracking-[0.16em] mb-3 ${theme.accentTextClass}`}
              >
                03 / EXTERNAL BUILD ARCHIVE
              </p>
              <h2
                className={`uppercase leading-[0.9] text-[clamp(2.2rem,5.5vw,4.5rem)] ${theme.displayFontClass}`}
              >
                ARTIFACTS IN DRIVE<span className={theme.accentTextClass}>.</span>
              </h2>
            </div>
            <div
              className={`lg:col-span-5 font-mono text-[10.5px] tracking-[0.12em] lg:text-right ${theme.textMuted}`}
            >
              <p className={theme.textPrimary}>
                THIS SITE IS THE EXPERIENCE. DRIVE IS THE ARCHIVE.
              </p>
              <p className="mt-1">
                SELECT ANY DOMAIN TO OPEN VIDEOS, ORBIT APK & DOCS
              </p>
            </div>
          </div>

          {/* 5 Clean Technical Domain Index Rows */}
          <div className={`divide-y border-b ${theme.border}`}>
            {ARCHIVE_DOMAINS.map((domain, idx) => (
              <motion.a
                key={domain.id}
                href={LINKS.drive}
                target="_blank"
                rel="noopener noreferrer"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center transition-colors px-3 -mx-3 ${theme.hoverBgClass}`}
              >
                <div
                  className={`md:col-span-1 font-mono text-xs tabular-nums ${theme.accentTextClass}`}
                >
                  {domain.index}
                </div>
                <div
                  className={`md:col-span-3 text-2xl sm:text-3xl uppercase ${theme.displayFontClass} ${theme.textPrimary}`}
                >
                  {domain.tag}
                </div>
                <div className={`md:col-span-5 text-[14px] ${theme.textSecondary}`}>
                  {domain.artifacts}
                </div>
                <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4 font-mono text-[11px]">
                  <code className={theme.textMuted}>{domain.code}</code>
                  <ArrowUpRight
                    className={`w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform ${theme.accentTextClass}`}
                    aria-hidden="true"
                  />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* CLEAN ALMOST-EMPTY FINAL SCREEN */}
      <footer
        id="end"
        className={`relative min-h-[78svh] flex flex-col justify-between px-4 sm:px-7 py-12 sm:py-16 transition-colors duration-300 overflow-hidden ${theme.pageBg} ${theme.gridClass} ${theme.textPrimary}`}
      >
        {/* Ultra-minimal sweeping orbital ring in negative space */}
        <svg
          viewBox="0 0 800 500"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
        >
          <ellipse
            cx="400"
            cy="250"
            rx="340"
            ry="110"
            stroke={theme.accentHex}
            strokeOpacity="0.45"
            strokeWidth="0.9"
            transform="rotate(-12 400 250)"
          />
          <circle
            cx="400"
            cy="250"
            r="210"
            stroke={theme.strokeHex}
            strokeOpacity="0.16"
            strokeDasharray="2 6"
          />
        </svg>

        <div
          className={`relative z-10 max-w-[1440px] w-full mx-auto flex items-center justify-between font-mono text-[10.5px] tracking-[0.16em] ${theme.textMuted}`}
        >
          <span>AN / 001 · REALITY {theme.code} ({theme.label})</span>
          <button
            type="button"
            onClick={onCycleReality}
            className={`px-2.5 py-1 border transition-colors cursor-pointer ${theme.borderStrong} ${theme.textPrimary} ${theme.hoverBgClass}`}
          >
            CHANGE REALITY
          </button>
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto my-auto py-16">
          <h2
            className={`uppercase leading-[0.86] text-[clamp(3.2rem,11vw,9.8rem)] ${theme.displayFontClass} ${theme.textPrimary}`}
          >
            APANSHULA ANI<span className={theme.accentTextClass}>.</span>
          </h2>

          <p
            className={`mt-6 font-mono text-xs tracking-[0.18em] ${theme.textMuted}`}
          >
            STUDENT / BUILDER / EXPLORER
          </p>

          {/* Three Simple Technical Links: YOUTUBE · LINKEDIN · ARCHIVE */}
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 font-mono text-xs tracking-[0.16em]">
            <a
              href={LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 border px-4 py-2 transition-colors ${theme.border} ${theme.hoverBgClass}`}
            >
              <span>YOUTUBE</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 border px-4 py-2 transition-colors ${theme.border} ${theme.hoverBgClass}`}
            >
              <span>LINKEDIN</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={LINKS.drive}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 border px-4 py-2 transition-colors ${theme.titleBarBg} ${theme.titleBarText} ${theme.borderStrong}`}
            >
              <span>ARCHIVE</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          className={`relative z-10 max-w-[1440px] w-full mx-auto pt-6 border-t flex flex-wrap items-center justify-between gap-4 font-mono text-[10.5px] tracking-[0.12em] ${theme.border} ${theme.textMuted}`}
        >
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${LINKS.email}`}
              className={`hover:opacity-100 transition-opacity lowercase ${theme.textPrimary}`}
            >
              {LINKS.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer ${theme.accentTextClass}`}
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3" aria-hidden="true" />
                  <span>COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" aria-hidden="true" />
                  <span>COPY</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`inline-flex items-center gap-2 transition-opacity hover:opacity-70 cursor-pointer py-1 ${theme.textPrimary}`}
          >
            <span>RETURN TO ORBIT 00</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </footer>
    </>
  );
}
