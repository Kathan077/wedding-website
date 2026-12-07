import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { MapPin, ChevronRight } from 'lucide-react';
import { ScrollStagger } from '../components/ScrollChoreography';
import { LUXURY_EASE, staggerItemVariant } from '../styles/motionTokens';

/**
 * The Venue Section (00:34 - 00:35 in video)
 * Restructured as a classy widescreen royal venue card on laptop/desktop (>= 840px)
 * with scroll-scrubbed entrance and animated map pin crest.
 */
export function VenueSection({ venue }) {
  const sectionRef = useRef(null);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.mapQuery)}`;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });
  const cardY = useTransform(smoothProgress, [0, 1], [30, 0]);
  const cardScale = useTransform(smoothProgress, [0, 1], [0.95, 1]);

  return (
    <section
      ref={sectionRef}
      id="venue"
      className="section-container"
      style={{ textAlign: 'center' }}
    >
      <style>{`
        .venue-card-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(1.25rem, 3vw, 2.5rem);
          align-items: center;
          text-align: center;
        }
        @media (min-width: 840px) {
          .venue-card-grid {
            grid-template-columns: 1fr auto 1.25fr;
            text-align: left;
          }
          .venue-divider-vertical {
            width: 1px;
            height: 150px;
            background: linear-gradient(180deg, transparent 0%, rgba(184,139,74,0.5) 50%, transparent 100%);
          }
        }
        @media (max-width: 839px) {
          .venue-divider-vertical {
            width: 160px;
            height: 1px;
            margin-inline: auto;
            background: linear-gradient(90deg, transparent 0%, rgba(184,139,74,0.5) 50%, transparent 100%);
          }
        }
      `}</style>

      <motion.div
        style={{
          maxWidth: '1020px',
          marginInline: 'auto',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, #FFFFFF 0%, #FCF9F2 100%)',
          border: '1px solid rgba(184, 139, 74, 0.34)',
          boxShadow: '0 22px 54px rgba(19, 58, 102, 0.1)',
          padding: 'clamp(1.6rem, 4vw, 3rem) clamp(1.25rem, 4vw, 3.25rem)',
          position: 'relative',
          overflow: 'hidden',
          y: cardY,
          scale: cardScale,
          willChange: 'transform',
        }}
      >
        {/* Hairline Inner Frame */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 'clamp(7px, 1.3vw, 11px)',
            borderRadius: '12px',
            border: '1px solid rgba(19, 74, 135, 0.12)',
            pointerEvents: 'none',
          }}
        />

        <ScrollStagger staggerChildren={0.1}>
          <div className="venue-card-grid" style={{ position: 'relative', zIndex: 4 }}>
            {/* Left Side: Ornamental Arch Crest + Heading */}
            <motion.div variants={staggerItemVariant}>
              <p className="eyebrow-label" style={{ marginBottom: '0.45rem', letterSpacing: '0.26em' }}>
                {venue.eyebrow}
              </p>
              <h2
                style={{
                  fontFamily: 'var(--font-luxury)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  fontSize: 'var(--text-heading)',
                  color: 'var(--color-royal-blue)',
                  lineHeight: 1.15,
                  marginBottom: '0.5rem',
                }}
              >
                {venue.heading}
              </h2>
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(0.88rem, 0.82rem + 0.3vw, 1.05rem)',
                  color: 'var(--color-ink-muted)',
                }}
              >
                We await your warm presence and blessings.
              </p>
            </motion.div>

            {/* Center Gold Divider */}
            <div className="venue-divider-vertical" aria-hidden="true" />

            {/* Right Side: Venue Name, Address & Map CTA */}
            <motion.div variants={staggerItemVariant}>
              <h3
                className="gold-shimmer-text"
                style={{
                  fontFamily: 'var(--font-luxury)',
                  fontSize: 'clamp(1.4rem, 1.15rem + 1vw, 2.15rem)',
                  fontWeight: 500,
                  marginBottom: '0.4rem',
                  lineHeight: 1.18,
                }}
              >
                {venue.venueName}
              </h3>

              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(0.95rem, 0.88rem + 0.35vw, 1.18rem)',
                  color: 'var(--color-ink-muted)',
                  lineHeight: 1.65,
                  marginBottom: 'clamp(1.1rem, 2.5vw, 1.6rem)',
                }}
              >
                {venue.streetAddress}
                <br />
                {venue.cityStatePostal}
              </p>

              <motion.a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: LUXURY_EASE }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  padding: 'clamp(0.68rem, 1.4vw, 0.9rem) clamp(1.35rem, 2.5vw, 1.95rem)',
                  borderRadius: '9999px',
                  background: 'var(--color-royal-blue)',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(0.62rem, 0.58rem + 0.22vw, 0.78rem)',
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  boxShadow: '0 10px 26px rgba(19, 74, 135, 0.25)',
                }}
              >
                <MapPin size={14} />
                <span>{venue.buttonText}</span>
                <ChevronRight size={14} />
              </motion.a>
            </motion.div>
          </div>
        </ScrollStagger>
      </motion.div>
    </section>
  );
}
