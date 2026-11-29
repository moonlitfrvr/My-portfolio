/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { SpaceHudBar } from './components/SpaceHudBar';
import { OrbitalOpening } from './components/OrbitalOpening';
import { AchievementConstellation } from './components/AchievementConstellation';
import { InteractiveGraphsLab } from './components/InteractiveGraphsLab';
import { ArchiveAndEndScreen } from './components/ArchiveAndEndScreen';
import {
  REALITY_ORDER,
  REALITY_THEMES,
  type RealityMode,
} from './types/reality';

export default function App() {
  const [reality, setReality] = useState<RealityMode>('blueprint');
  const theme = REALITY_THEMES[reality];
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const handleCycleReality = () => {
    setReality((curr) => {
      const idx = REALITY_ORDER.indexOf(curr);
      return REALITY_ORDER[(idx + 1) % REALITY_ORDER.length];
    });
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${theme.pageBg} ${theme.textPrimary}`}
    >
      {/* Calibrated 2px scroll-progress rule styled to active reality accent */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{
            scaleX: smoothProgress,
            transformOrigin: '0% 50%',
            backgroundColor: theme.accentHex,
          }}
          className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none"
        />
      )}

      <SpaceHudBar
        reality={reality}
        onCycleReality={handleCycleReality}
        onSelectReality={setReality}
      />

      <main>
        <OrbitalOpening
          reality={reality}
          onCycleReality={handleCycleReality}
        />
        <AchievementConstellation reality={reality} />
        <InteractiveGraphsLab reality={reality} />
        <ArchiveAndEndScreen
          reality={reality}
          onCycleReality={handleCycleReality}
        />
      </main>
    </div>
  );
}
