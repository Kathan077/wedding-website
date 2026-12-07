import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { OrnamentalHeader } from '../components/OrnamentalHeader';
import { EventCardArtwork } from '../components/WeddingArtwork';
import { EventDetailModal } from '../components/EventDetailModal';
import { FloatingGoldSparkles } from '../components/AmbientParticles';

/**
 * Crisp 90-degree Engraved Corner L-Brackets for Sharp Architectural Cards
 */
function SharpCardCorners({ lightTop }) {
  const strokeColor = lightTop ? 'rgba(138, 100, 44, 0.72)' : 'rgba(244, 223, 176, 0.78)';
  const corners = [
    { top: '13px', left: '13px', transform: 'none' },
    { top: '13px', right: '13px', transform: 'scaleX(-1)' },
    { bottom: '13px', left: '13px', transform: 'scaleY(-1)' },
    { bottom: '13px', right: '13px', transform: 'scale(-1, -1)' },
  ];

  return (
    <>
      {corners.map((pos, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          aria-hidden="true"
          style={{
            position: 'absolute',
            ...pos,
            width: '18px',
            height: '18px',
            pointerEvents: 'none',
            zIndex: 6,
          }}
        >
          <path d="M1 22 L1 1 L22 1" fill="none" stroke={strokeColor} strokeWidth="1.5" />
          <rect x="4" y="4" width="3" height="3" fill={strokeColor} />
        </svg>
      ))}
    </>
  );
}

/**
 * Celebrations Section (00:27 - 00:34 in video)
 * Single clean showcase where cards grow smoothly bigger on scroll (GPU-only transform + opacity)
 * with wider card proportions, comfortable downward spacing, and lightweight web-optimized videos.
 */
export function CelebrationsSection({ events, sideConfig }) {
  const [activeModalIndex, setActiveModalIndex] = useState(null);
  const gridStageRef = useRef(null);
  const isGridInView = useInView(gridStageRef, { margin: '240px 0px' });

  const { scrollYProgress } = useScroll({
    target: gridStageRef,
    offset: ['start 96%', 'start 22%'],
  });
  const gridScale = useTransform(scrollYProgress, [0, 1], [0.84, 1]);
  const gridY = useTransform(scrollYProgress, [0, 1], [44, 0]);
  const gridOpacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.45, 0.92, 1]);

  return (
    <section id="celebrations" className="royal-blue-band" style={{ position: 'relative' }}>
      <FloatingGoldSparkles count={7} />
      {/* Soft Torn Watercolor Wave Top Divider */}
      <div className="wave-edge-top" aria-hidden="true">
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none" style={{ width: '100%', height: 'clamp(28px, 4vw, 56px)', display: 'block' }}>
          <path
            d="M0,0 L1440,0 L1440,26 C1260,58 1060,8 880,34 C700,60 510,12 320,38 C170,58 75,26 0,44 Z"
            fill="var(--color-cream)"
          />
        </svg>
      </div>

      <div
        style={{
          width: '100%',
          maxWidth: 'min(99vw, 1920px)',
          marginInline: 'auto',
          padding: 'var(--section-pad-y) clamp(0.25rem, 0.65vw, 0.85rem)',
          paddingBottom: 'clamp(3.25rem, 6vw, 5.5rem)',
          position: 'relative',
        }}
      >
        <div style={{ maxWidth: 'var(--container-max)', marginInline: 'auto' }}>
          <OrnamentalHeader
            crestType="ceremony"
            eyebrow={
              events.length === 5
                ? 'FIVE OCCASIONS, ONE BEAUTIFUL STORY'
                : 'FOUR OCCASIONS, ONE BEAUTIFUL STORY'
            }
            title="The Celebrations"
            subtitle={sideConfig.celebrationsSubtitle}
            dark
          />
        </div>

        {/* Scroll-Growing Wider Celebration Cards (Positioned Slightly Lower Beneath Header) */}
        <motion.div
          ref={gridStageRef}
          className="celebrations-grid"
          data-count={events.length}
          style={{
            marginTop: 'clamp(1.75rem, 3.6vw, 3.25rem)',
            scale: gridScale,
            y: gridY,
            opacity: gridOpacity,
            transformOrigin: 'center center',
            willChange: 'transform, opacity',
          }}
        >
          <style>{`
            .celebrations-grid {
              display: grid;
              grid-template-columns: 1fr;
              align-items: stretch;
              gap: clamp(1rem, 2vw, 1.55rem);
              max-width: min(440px, 93vw);
              margin-inline: auto;
            }
            @media (min-width: 540px) {
              .celebrations-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr));
                max-width: min(920px, 96vw);
              }
            }
            @media (min-width: 1024px) {
              .celebrations-grid[data-count='4'] {
                grid-template-columns: repeat(4, minmax(0, 1fr));
                max-width: min(1760px, 98vw);
                gap: clamp(0.75rem, 1.25vw, 1.35rem);
              }
              .celebrations-grid[data-count='5'] {
                grid-template-columns: repeat(3, minmax(0, 1fr));
                max-width: min(1320px, 97vw);
              }
            }
            @media (min-width: 1180px) {
              .celebrations-grid[data-count='5'] {
                grid-template-columns: repeat(5, minmax(0, 1fr));
                max-width: min(1920px, 99vw);
                gap: clamp(0.45rem, 0.8vw, 0.95rem);
              }
            }
          `}</style>

          {events.map((event, idx) => {
            const isLightTop = Boolean(event.lightTopHeader);
            return (
              <motion.button
                key={event.id}
                type="button"
                className="celebration-card-sheen"
                onClick={() => setActiveModalIndex(idx)}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.99 }}
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  minWidth: 0,
                  minHeight: 'clamp(440px, 34vw, 590px)',
                  aspectRatio: '3 / 4.85',
                  borderRadius: '0px',
                  overflow: 'hidden',
                  border: '1px solid rgba(244, 223, 176, 0.52)',
                  boxShadow: '0 22px 50px rgba(5, 19, 41, 0.42)',
                  cursor: 'pointer',
                  padding: 0,
                  background: event.themeGradient,
                  textAlign: 'center',
                  color: '#FFFFFF',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Sharp Inner Architectural Hairline Frame */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: '7px',
                    borderRadius: '0px',
                    border: isLightTop
                      ? '1px solid rgba(138, 100, 44, 0.32)'
                      : '1px solid rgba(244, 223, 176, 0.28)',
                    zIndex: 5,
                    pointerEvents: 'none',
                  }}
                />

                <SharpCardCorners lightTop={isLightTop} />

                {/* Card Background Watercolor / Web-Optimized Video Art */}
                <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', contain: 'strict' }}>
                  <EventCardArtwork type={event.artworkType} isActive={isGridInView} />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: isLightTop
                        ? 'linear-gradient(180deg, rgba(255, 250, 240, 0.86) 0%, rgba(255, 250, 240, 0.52) 24%, rgba(10, 20, 40, 0) 48%, rgba(10, 20, 40, 0.85) 100%)'
                        : 'linear-gradient(180deg, rgba(10, 20, 40, 0.62) 0%, rgba(10, 20, 40, 0.12) 48%, rgba(10, 20, 40, 0.82) 100%)',
                    }}
                  />
                </div>

                {/* Card Overlay Text */}
                <div
                  style={{
                    position: 'relative',
                    zIndex: 4,
                    height: '100%',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: 'clamp(1.4rem, 2.8vw, 1.95rem) clamp(1rem, 2vw, 1.45rem)',
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontStyle: 'italic',
                        fontSize: 'clamp(1.5rem, 1.22rem + 1vw, 2.15rem)',
                        fontWeight: 600,
                        lineHeight: 1.14,
                        color: isLightTop ? '#143866' : '#FFFFFF',
                        textShadow: isLightTop
                          ? '0 1px 10px rgba(255,255,255,0.92)'
                          : '0 2px 12px rgba(0,0,0,0.48)',
                      }}
                    >
                      {event.title}
                    </h3>
                    {event.subtitle && (
                      <p
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: 'clamp(0.68rem, 0.6rem + 0.24vw, 0.84rem)',
                          color: isLightTop ? '#3D3124' : 'rgba(255,255,255,0.92)',
                          marginTop: '0.35rem',
                          letterSpacing: '0.07em',
                          fontWeight: isLightTop ? 600 : 400,
                        }}
                      >
                        {event.subtitle}
                      </p>
                    )}
                  </div>

                  <div
                    style={{
                      borderTop: '1px solid rgba(244, 223, 176, 0.34)',
                      paddingTop: '0.85rem',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(1rem, 0.88rem + 0.38vw, 1.24rem)',
                        fontWeight: 600,
                        color: '#F4DFB0',
                      }}
                    >
                      {event.date}
                    </p>
                    <p
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: 'clamp(0.7rem, 0.65rem + 0.22vw, 0.82rem)',
                        opacity: 0.95,
                        marginTop: '0.2rem',
                      }}
                    >
                      {event.time}
                    </p>
                    <p
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.62rem',
                        letterSpacing: '0.22em',
                        textTransform: 'uppercase',
                        marginTop: '0.55rem',
                        color: 'rgba(255,255,255,0.9)',
                        fontWeight: 600,
                      }}
                    >
                      EXPLORE CEREMONY &rarr;
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* Soft Torn Watercolor Wave Bottom Divider */}
      <div className="wave-edge-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none" style={{ width: '100%', height: 'clamp(28px, 4vw, 56px)', display: 'block' }}>
          <path
            d="M0,38 C190,10 380,54 570,28 C760,2 960,52 1150,24 C1280,6 1380,32 1440,20 L1440,64 L0,64 Z"
            fill="var(--color-cream)"
          />
        </svg>
      </div>

      <EventDetailModal
        events={events}
        activeIndex={activeModalIndex}
        onClose={() => setActiveModalIndex(null)}
        onSelectIndex={setActiveModalIndex}
      />
    </section>
  );
}
