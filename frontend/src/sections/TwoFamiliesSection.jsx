import React from 'react';
import { OrnamentalHeader } from '../components/OrnamentalHeader';
import { FloatingGoldSparkles } from '../components/AmbientParticles';

/**
 * Two Families, One Beautiful Beginning (00:35 - 00:37 in video)
 */
export function TwoFamiliesSection() {
  return (
    <section id="two-families" className="royal-blue-band" style={{ position: 'relative' }}>
      <FloatingGoldSparkles count={6} />
      <div className="wave-edge-top" aria-hidden="true">
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" style={{ width: '100%', height: 'clamp(24px, 3.5vw, 48px)', display: 'block' }}>
          <path
            d="M0,0 L1440,0 L1440,22 C1200,52 960,8 720,34 C480,56 240,12 0,36 Z"
            fill="var(--color-cream)"
          />
        </svg>
      </div>

      <div className="section-container">
        <OrnamentalHeader
          crestType="banyan"
          title="Two Families, One Beautiful Beginning"
          subtitle="The love that raised us. The blessings that bring us together."
          dark
        />
      </div>

      <div className="wave-edge-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" style={{ width: '100%', height: 'clamp(24px, 3.5vw, 48px)', display: 'block' }}>
          <path
            d="M0,32 C240,8 480,48 720,24 C960,2 1200,46 1440,20 L1440,56 L0,56 Z"
            fill="var(--color-cream)"
          />
        </svg>
      </div>
    </section>
  );
}
