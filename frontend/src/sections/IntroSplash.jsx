import React from 'react';
import { motion } from 'framer-motion';
import { MonogramCrestSVG } from '../components/WeddingArtwork';
import { FloatingGoldSparkles } from '../components/AmbientParticles';
import shivaHandImg from '../assets/images/intro/shiva-hand.jpg';
import brideHandImg from '../assets/images/intro/bride-hand.jpg';

/**
 * Intro / Splash Reveal Screen (00:00 - 00:07 in reference video)
 * Flex column layout prevents overlap across all heights (from 240x320 Nokia to 4K Projectors).
 */
export function IntroSplash({ monogram, onBegin }) {
  return (
    <motion.div
      key="intro-splash"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.05,
        filter: 'blur(10px)',
        transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 70,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        background:
          'radial-gradient(circle at 50% 44%, #FFFFFF 0%, #EFF5FB 42%, #CBE0F3 78%, #B5D2EC 100%)',
        padding: 'clamp(0.75rem, 3vh, 2.25rem) 1rem',
      }}
    >
      {/* Dreamy drifting cloud atmosphere layers */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-10%',
          background:
            'radial-gradient(ellipse at 20% 25%, rgba(255,255,255,0.85) 0%, transparent 48%), radial-gradient(ellipse at 82% 20%, rgba(255,255,255,0.8) 0%, transparent 45%), radial-gradient(ellipse at 25% 80%, rgba(255,255,255,0.88) 0%, transparent 50%), radial-gradient(ellipse at 78% 78%, rgba(255,255,255,0.82) 0%, transparent 50%)',
          animation: 'cloudDriftSlow 18s ease-in-out infinite',
          pointerEvents: 'none',
        }}
      />

      <FloatingGoldSparkles count={6} />

      {/* Centered Crest + Tap To Begin in flexible upper space */}
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'relative',
          zIndex: 10,
          flex: '1 1 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 0,
        }}
      >
        <div style={{ maxWidth: 'min(48vw, 220px)', width: '100%' }}>
          <MonogramCrestSVG
            firstInitial={monogram.firstInitial}
            secondInitial={monogram.secondInitial}
          />
        </div>

        <motion.button
          type="button"
          onClick={onBegin}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: [0.78, 1, 0.78], y: 0 }}
          transition={{
            opacity: { duration: 2.6, delay: 1.9, repeat: Infinity, ease: 'easeInOut' },
            y: { duration: 0.8, delay: 1.9, ease: 'easeOut' },
          }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          style={{
            marginTop: 'clamp(0.25rem, 1.4vh, 1rem)',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '0.55rem 1.25rem',
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(0.68rem, 0.6rem + 0.45vw, 1.05rem)',
            fontWeight: 500,
            letterSpacing: '0.26em',
            color: '#6E5A3D',
            textTransform: 'uppercase',
          }}
        >
          TAP TO BEGIN
        </motion.button>
      </motion.div>

      {/* Watercolor Hands Joining cleanly at bottom */}
      <div
        onClick={onBegin}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onBegin();
        }}
        aria-label="Tap to open wedding invitation"
        style={{
          position: 'relative',
          width: 'min(100vw, 680px)',
          maxHeight: '28vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          pointerEvents: 'auto',
          zIndex: 8,
          flexShrink: 0,
        }}
      >
        <motion.div
          initial={{ x: '-36%', opacity: 0 }}
          animate={{ x: '11%', opacity: 1 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ width: '54%', display: 'flex', justifyContent: 'flex-end' }}
        >
          <img
            src={shivaHandImg}
            alt="Shiva hand"
            loading="eager"
            style={{
              width: '100%',
              maxHeight: '26vh',
              objectFit: 'contain',
              mixBlendMode: 'multiply',
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 62%, transparent 98%)',
              maskImage: 'radial-gradient(ellipse at center, black 62%, transparent 98%)',
              pointerEvents: 'none',
            }}
          />
        </motion.div>

        <motion.div
          initial={{ x: '36%', opacity: 0 }}
          animate={{ x: '-11%', opacity: 1 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ width: '54%', display: 'flex', justifyContent: 'flex-start' }}
        >
          <img
            src={brideHandImg}
            alt="Bride hand"
            loading="eager"
            style={{
              width: '100%',
              maxHeight: '26vh',
              objectFit: 'contain',
              mixBlendMode: 'multiply',
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 62%, transparent 98%)',
              maskImage: 'radial-gradient(ellipse at center, black 62%, transparent 98%)',
              pointerEvents: 'none',
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
