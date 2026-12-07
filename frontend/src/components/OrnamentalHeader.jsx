import React from 'react';
import { motion } from 'framer-motion';
import { OrnamentalCrest } from './WeddingArtwork';
import { ParallaxScroll } from './ScrollChoreography';
import { LUXURY_EASE } from '../styles/motionTokens';

export function OrnamentalHeader({
  crestType,
  eyebrow,
  title,
  subtitle,
  dark = false,
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.1 },
        },
      }}
      style={{
        textAlign: 'center',
        maxWidth: '680px',
        marginInline: 'auto',
        marginBottom: 'clamp(1.5rem, 3.2vw, 2.75rem)',
      }}
    >
      {crestType && (
        <ParallaxScroll offsetY={[-10, 10]} scaleRange={[0.96, 1.03]}>
          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.88, y: 18 },
              visible: {
                opacity: 1,
                scale: 1,
                y: 0,
                transition: { duration: 0.8, ease: LUXURY_EASE },
              },
            }}
            style={{ marginBottom: 'clamp(0.55rem, 1.5vw, 1.05rem)' }}
          >
            <OrnamentalCrest type={crestType} />
          </motion.div>
        </ParallaxScroll>
      )}

      {eyebrow && (
        <motion.p
          className="eyebrow-label"
          variants={{
            hidden: { opacity: 0, y: 14, letterSpacing: '0.12em' },
            visible: {
              opacity: 1,
              y: 0,
              letterSpacing: '0.24em',
              transition: { duration: 0.72, ease: LUXURY_EASE },
            },
          }}
          style={{
            color: dark ? 'rgba(255,255,255,0.78)' : 'var(--color-ink-muted)',
            marginBottom: '0.45rem',
          }}
        >
          {eyebrow}
        </motion.p>
      )}

      {title && (
        <motion.h2
          className="section-title"
          variants={{
            hidden: { opacity: 0, y: 22 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, ease: LUXURY_EASE },
            },
          }}
          style={{
            fontFamily: 'var(--font-serif)',
            color: dark ? '#FFFFFF' : 'var(--color-royal-blue)',
            marginBottom: subtitle ? '0.45rem' : 0,
            fontWeight: 600,
          }}
        >
          {title}
        </motion.h2>
      )}

      {subtitle && (
        <motion.p
          className="section-subtitle"
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.75, ease: LUXURY_EASE },
            },
          }}
          style={{
            color: dark ? 'rgba(255,255,255,0.85)' : 'var(--color-ink-muted)',
          }}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
