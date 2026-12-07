import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { OrnamentalCrest } from '../components/WeddingArtwork';
import { FloatingGoldSparkles } from '../components/AmbientParticles';
import { ScrollStagger, ParallaxScroll } from '../components/ScrollChoreography';
import { staggerItemVariant } from '../styles/motionTokens';

/**
 * Thank You Footer Section (00:40 - 00:41 in video)
 */
export function FooterSection({ couple }) {
  return (
    <footer className="royal-blue-band" style={{ position: 'relative', textAlign: 'center' }}>
      <FloatingGoldSparkles count={7} />
      <div className="wave-edge-top" aria-hidden="true">
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" style={{ width: '100%', height: 'clamp(24px, 3.5vw, 48px)', display: 'block' }}>
          <path
            d="M0,0 L1440,0 L1440,22 C1220,50 980,10 740,34 C500,56 260,12 0,34 Z"
            fill="var(--color-cream)"
          />
        </svg>
      </div>

      <ScrollStagger
        staggerChildren={0.1}
        style={{ paddingBottom: 'clamp(2.5rem, 5vw, 4rem)' }}
      >
        <div className="section-container" style={{ paddingBottom: 0 }}>
          <ParallaxScroll offsetY={[-8, 8]}>
            <motion.div variants={staggerItemVariant} style={{ marginBottom: '1rem' }}>
              <OrnamentalCrest type="lotus" />
            </motion.div>
          </ParallaxScroll>

          <motion.p variants={staggerItemVariant} className="eyebrow-label" style={{ marginBottom: '0.55rem' }}>
            THANK YOU
          </motion.p>

          <motion.h2
            variants={staggerItemVariant}
            className="section-title"
            style={{
              fontFamily: 'var(--font-luxury)',
              fontWeight: 400,
              color: '#FFFFFF',
              fontSize: 'clamp(1.85rem, 1.4rem + 2vw, 3.3rem)',
              marginBottom: '0.65rem',
            }}
          >
            For being a part of our story.
          </motion.h2>

          <motion.p
            variants={staggerItemVariant}
            className="section-subtitle"
            style={{
              color: 'rgba(255,255,255,0.86)',
              maxWidth: '520px',
              marginInline: 'auto',
              marginBottom: 'clamp(1.75rem, 3.5vw, 2.5rem)',
            }}
          >
            We cannot wait to celebrate this beautiful beginning with you.
          </motion.p>

          <motion.p
            variants={staggerItemVariant}
            className="eyebrow-label"
            style={{
              fontSize: '0.62rem',
              color: 'rgba(244, 223, 176, 0.85)',
              marginBottom: '0.45rem',
            }}
          >
            WITH LOVE
          </motion.p>

          <motion.p
            variants={staggerItemVariant}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.1rem, 0.95rem + 0.65vw, 1.55rem)',
              color: '#FFFFFF',
              marginBottom: 'clamp(1.8rem, 4vw, 2.8rem)',
            }}
          >
            &lt;{couple.groomFamilyName}&gt; &amp; &lt;{couple.brideFamilyName}&gt;
          </motion.p>

          <motion.div
            variants={staggerItemVariant}
            style={{
              borderTop: '1px solid rgba(255,255,255,0.16)',
              paddingTop: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'rgba(255,255,255,0.68)',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.66rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              CRAFTED WITH <Heart size={11} fill="#F4DFB0" color="#F4DFB0" /> FOR OUR SPECIAL DAY
            </span>
            <span>11 – 13 FEBRUARY 2027</span>
          </motion.div>
        </div>
      </ScrollStagger>
    </footer>
  );
}
