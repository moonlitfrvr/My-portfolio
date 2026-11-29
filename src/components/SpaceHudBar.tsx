import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LINKS } from '../data/portfolioData';
import {
  REALITY_ORDER,
  REALITY_THEMES,
  type RealityMode,
} from '../types/reality';

interface SpaceHudBarProps {
  reality: RealityMode;
  onCycleReality: () => void;
  onSelectReality: (mode: RealityMode) => void;
}

function WireframeGlobe({ className = 'w-5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 18"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <ellipse cx="14" cy="9" rx="12" ry="7.5" stroke="currentColor" strokeWidth="1" />
      <ellipse cx="14" cy="9" rx="5.5" ry="7.5" stroke="currentColor" strokeWidth="0.9" />
      <line x1="2" y1="9" x2="26" y2="9" stroke="currentColor" strokeWidth="0.9" />
      <path d="M5 4.8Q14 7.2 23 4.8" stroke="currentColor" strokeWidth="0.8" />
      <path d="M5 13.2Q14 10.8 23 13.2" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

export function SpaceHudBar({
  reality,
  onCycleReality,
  onSelectReality,
}: SpaceHudBarProps) {
  const theme = REALITY_THEMES[reality];
  const [clock, setClock] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };
    update();
    const timer = window.setInterval(update, 15000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 border-b transition-colors duration-300 backdrop-blur-md ${theme.pageBg}/90 ${theme.border} ${theme.textPrimary}`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-7 py-2 flex items-center justify-between gap-4 font-mono text-[10.5px] tracking-[0.12em]">
        {/* Left: Brand Identity */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-left hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
        >
          <span className="font-semibold">AN / 001</span>
          <span className={`hidden sm:inline ml-2.5 ${theme.textMuted}`}>
            APANSHULA ANI
          </span>
        </button>

        {/* Center: Iconic CHANGE REALITY switcher with wireframe globe */}
        <div className="flex flex-col items-center justify-center shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCycleReality}
              className={`px-2.5 py-0.5 border text-[10px] font-medium tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${theme.borderStrong} ${theme.hoverBgClass}`}
            >
              CHANGE REALITY
            </button>
            <div
              role="group"
              aria-label="Select reality theme"
              className="hidden sm:flex items-center gap-1"
            >
              {REALITY_ORDER.map((mode) => {
                const isCurrent = mode === reality;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onSelectReality(mode)}
                    aria-pressed={isCurrent}
                    className={`px-1.5 py-0.5 text-[9.5px] border transition-colors cursor-pointer tabular-nums ${
                      isCurrent
                        ? `${theme.titleBarBg} ${theme.titleBarText} ${theme.borderStrong}`
                        : `${theme.border} ${theme.textMuted} hover:opacity-100`
                    }`}
                  >
                    {REALITY_THEMES[mode].code}
                  </button>
                );
              })}
            </div>
          </div>
          <button
            type="button"
            onClick={onCycleReality}
            aria-label={`Switch reality mode (current: ${theme.label})`}
            className="mt-1 opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
          >
            <WireframeGlobe className="w-5 h-3" />
          </button>
        </div>

        {/* Right: Local Time + Direct Archive */}
        <div className="flex items-center gap-4 sm:gap-5 shrink-0 text-right tabular-nums">
          <div className="hidden md:block leading-tight">
            <span className={`block text-[9px] ${theme.textMuted}`}>
              LOCAL TIME
            </span>
            <span>{clock || '12:00 PM'}</span>
          </div>
          <a
            href={LINKS.drive}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 border px-2.5 py-1 transition-colors whitespace-nowrap shrink-0 ${theme.border} ${theme.hoverBgClass}`}
          >
            <span>ARCHIVE</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
