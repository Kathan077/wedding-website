import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { OrnamentalHeader } from '../components/OrnamentalHeader';
import { FlipCountdown } from '../components/FlipCountdown';

/**
 * Clean Atmospheric Silk & Warm Gold Backdrop (No stars, no corner florals, no floating lines)
 * Keeps 100% visual focus on the animated Flip Calendar cards.
 */
function CountdownCleanBackdrop() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      {/* Seamless Powder-Blue & Warm Cream Linear Wash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, var(--color-cream) 0%, #EEF4FA 18%, #E4EEF8 52%, #EEF4FA 84%, var(--color-cream) 100%)',
        }}
      />

      {/* Warm Sunlit Golden Halo Directly Behind the Calendar Cards */}
      <div
        style={{
          position: 'absolute',
          top: '54%',
          left: '50%',
          width: 'min(92vw, 1020px)',
          height: 'min(62vw, 520px)',
          transform: 'translate(-50%, -50%)',
          borderRadius: '9999px',
          background:
            'radial-gradient(ellipse at center, rgba(255, 248, 232, 0.96) 0%, rgba(235, 206, 152, 0.34) 48%, transparent 76%)',
          filter: 'blur(22px)',
        }}
      />
    </div>
  );
}

/**
 * Live Countdown Section (00:25 - 00:27 in video)
 * Clean soft-wash stage spotlighting the richly animated spiral-bound flip calendar cards.
 */
export function CountdownSection({ targetIso, sideConfig }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });
  const stageY = useTransform(smoothProgress, [0, 0.5, 1], [28, 0, -10]);
  const stageScale = useTransform(smoothProgress, [0, 0.45, 1], [0.95, 1, 1]);

  return (
    <section
      ref={sectionRef}
      id="countdown"
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        padding: 'clamp(4.2rem, 8vw, 6.8rem) var(--section-pad-x)',
        textAlign: 'center',
      }}
    >
      <CountdownCleanBackdrop />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 'var(--container-max)', marginInline: 'auto' }}>
        <OrnamentalHeader
          crestType="hourglass"
          eyebrow="EVERY MOMENT BRINGS US CLOSER"
          title="Countdown to Forever"
        />

        <motion.div style={{ y: stageY, scale: stageScale, willChange: 'transform' }}>
          <FlipCountdown targetIso={targetIso} />
        </motion.div>

        {/* Sculpted Brass Mantel Pedestal Rail + Traveling Moment Glint */}
        <div
          aria-hidden="true"
          style={{
            position: 'relative',
            maxWidth: 'min(960px, 92vw)',
            height: '3px',
            margin: 'clamp(1.65rem, 3vw, 2.35rem) auto 0',
            borderRadius: '9999px',
            background:
              'linear-gradient(90deg, transparent 0%, rgba(197, 155, 95, 0.55) 15%, rgba(223, 190, 130, 0.85) 50%, rgba(197, 155, 95, 0.55) 85%, transparent 100%)',
            overflow: 'hidden',
          }}
        >
          <motion.div
            animate={{ x: ['-25%', '125%'] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '22%',
              height: '100%',
              background:
                'linear-gradient(90deg, transparent 0%, #FFF8DE 50%, transparent 100%)',
            }}
          />
        </div>

        {/* Editorial Muhurat Date Seal flanked by Tapered Gold Hairlines */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          style={{
            marginTop: 'clamp(1.15rem, 2.4vw, 1.7rem)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'clamp(0.55rem, 1.5vw, 1rem)',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 'clamp(28px, 6vw, 56px)',
              height: '1px',
              background: 'linear-gradient(90deg, transparent 0%, rgba(184, 139, 74, 0.8) 100%)',
            }}
          />
          <span
            aria-hidden="true"
            style={{
              width: '5px',
              height: '5px',
              transform: 'rotate(45deg)',
              background: '#B88B4A',
              display: 'inline-block',
            }}
          />
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 'clamp(0.95rem, 0.85rem + 0.38vw, 1.24rem)',
              color: '#134A87',
              fontWeight: 500,
              margin: 0,
            }}
          >
            {sideConfig.countdownLabel}
          </p>
          <span
            aria-hidden="true"
            style={{
              width: '5px',
              height: '5px',
              transform: 'rotate(45deg)',
              background: '#B88B4A',
              display: 'inline-block',
            }}
          />
          <span
            aria-hidden="true"
            style={{
              width: 'clamp(28px, 6vw, 56px)',
              height: '1px',
              background: 'linear-gradient(90deg, rgba(184, 139, 74, 0.8) 0%, transparent 100%)',
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
