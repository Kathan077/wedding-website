import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { OrnamentalHeader } from '../components/OrnamentalHeader';
import { ScratchCard } from '../components/ScratchCard';

/**
 * Interactive Scratch-to-Reveal Date Section (00:21 - 00:25 in video)
 * Full-bleed full-screen-width torn watercolor poster with scroll-linked rise.
 */
export function ScratchDateSection({ sideConfig, venue }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 105, damping: 24 });

  const posterY = useTransform(smoothProgress, [0, 1], [40, 0]);
  const posterScale = useTransform(smoothProgress, [0, 1], [0.96, 1]);

  return (
    <section
      ref={sectionRef}
      id="scratch-date"
      style={{
        position: 'relative',
        overflow: 'hidden',
        paddingBlock: 'clamp(3rem, 6vw, 5.5rem)',
      }}
    >
      <div style={{ paddingInline: 'clamp(0.75rem, 3vw, 2.5rem)' }}>
        <OrnamentalHeader
          crestType="calendar"
          eyebrow="A LITTLE SECRET AWAITS"
          title="A date to remember"
          subtitle="Scratch the keepsake to reveal our special day."
        />
      </div>

      {/* Full-Bleed Screen-Wide Poster */}
      <motion.div
        style={{
          width: '100%',
          y: posterY,
          scale: posterScale,
          willChange: 'transform',
        }}
      >
        <ScratchCard
          dayText={sideConfig.scratchDay}
          dateText={sideConfig.scratchDate}
          subText="Our forever begins."
          ceremonyTime={sideConfig.id === 'groom' ? 'સાંજે 6:30 વાગે' : '6:30 PM'}
          venueLabel={venue?.streetAddress || 'Unjha, Gujarat'}
          sideLabel={`SHUBH VIVAH · ${sideConfig.gujaratiLabel}`}
        />
      </motion.div>
    </section>
  );
}
