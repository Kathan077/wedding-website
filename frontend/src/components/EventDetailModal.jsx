import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Calendar, Clock, Sparkles } from 'lucide-react';
import { EventCardArtwork } from './WeddingArtwork';
import { FloatingGoldSparkles } from './AmbientParticles';
import { LUXURY_EASE } from '../styles/motionTokens';

/**
 * Full-Screen Animated Editorial Ceremony Page
 * Opens with a sharp architectural curtain transition, Ken Burns watercolor motion,
 * staggered schedule & ritual choreography, direct chapter switcher, and swipe/keyboard support.
 */
export function EventDetailModal({ events, activeIndex, onClose, onSelectIndex }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < events.length;

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onSelectIndex((activeIndex - 1 + events.length) % events.length);
      if (e.key === 'ArrowRight') onSelectIndex((activeIndex + 1) % events.length);
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, activeIndex, events.length, onClose, onSelectIndex]);

  const event = isOpen ? events[activeIndex] : null;
  const isLightTop = Boolean(event?.lightTopHeader);
  const indexStr = isOpen ? String(activeIndex + 1).padStart(2, '0') : '01';
  const totalStr = String(events.length).padStart(2, '0');

  return (
    <AnimatePresence>
      {isOpen && event && (
        <motion.div
          key="ceremony-fullpage-overlay"
          initial={{ opacity: 0, clipPath: 'inset(6% 4% 6% 4%)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ opacity: 0, clipPath: 'inset(4% 4% 4% 4%)' }}
          transition={{ duration: 0.52, ease: LUXURY_EASE }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 85,
            width: '100vw',
            height: '100dvh',
            background: '#091E3D',
            color: '#FFFFFF',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <style>{`
            .ceremony-spread-body {
              flex: 1;
              min-height: 0;
              display: flex;
              flex-direction: column;
              overflow-y: auto;
              overflow-x: hidden;
            }
            .ceremony-art-pane {
              position: relative;
              width: 100%;
              height: clamp(230px, 38dvh, 360px);
              flex-shrink: 0;
              overflow: hidden;
              border-bottom: 1px solid rgba(244, 223, 176, 0.35);
            }
            .ceremony-dossier-pane {
              flex: 1;
              padding: clamp(1.5rem, 3.6vw, 3.5rem) clamp(1.25rem, 4vw, 4rem);
              display: flex;
              flex-direction: column;
              justify-content: center;
              position: relative;
            }
            .ceremony-meta-grid {
              display: grid;
              grid-template-columns: 1fr;
              border: 1px solid rgba(244, 223, 176, 0.35);
              margin-top: clamp(1.25rem, 2.5vw, 2rem);
            }
            .ceremony-meta-cell {
              padding: clamp(0.85rem, 1.8vw, 1.25rem) clamp(0.9rem, 1.8vw, 1.35rem);
              border-bottom: 1px solid rgba(244, 223, 176, 0.22);
            }
            .ceremony-meta-cell:last-child {
              border-bottom: none;
            }
            .ceremony-tab-title {
              display: none;
            }
            @media (min-width: 640px) {
              .ceremony-meta-grid {
                grid-template-columns: repeat(3, minmax(0, 1fr));
              }
              .ceremony-meta-cell {
                border-bottom: none;
                border-right: 1px solid rgba(244, 223, 176, 0.25);
              }
              .ceremony-meta-cell:last-child {
                border-right: none;
              }
            }
            @media (min-width: 960px) {
              .ceremony-spread-body {
                flex-direction: row;
                overflow: hidden;
              }
              .ceremony-art-pane {
                width: 45%;
                height: 100%;
                border-bottom: none;
                border-right: 1px solid rgba(244, 223, 176, 0.38);
              }
              .ceremony-dossier-pane {
                width: 55%;
                height: 100%;
                overflow-y: auto;
              }
              .ceremony-tab-title {
                display: inline;
              }
            }
          `}</style>

          {/* Dynamic Ceremonial Radial Wash & Subtle Particles */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: event.themeGradient,
              opacity: 0.34,
              pointerEvents: 'none',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 72% 42%, rgba(223, 190, 130, 0.14) 0%, rgba(7, 22, 46, 0.88) 70%)',
              pointerEvents: 'none',
            }}
          />
          <FloatingGoldSparkles count={7} />

          {/* Top Bar: Ceremony Breadcrumb & Crisp Close Button */}
          <header
            style={{
              position: 'relative',
              zIndex: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 'clamp(1rem, 2vw, 1.65rem) clamp(1.35rem, 3vw, 2.75rem)',
              borderBottom: '1px solid rgba(244, 223, 176, 0.22)',
              background: 'rgba(8, 24, 50, 0.45)',
              backdropFilter: 'blur(8px)',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(0.62rem, 0.56rem + 0.22vw, 0.76rem)',
                  letterSpacing: '0.26em',
                  color: '#F4DFB0',
                  fontWeight: 600,
                }}
              >
                THE CELEBRATIONS · {indexStr} / {totalStr}
              </span>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03, backgroundColor: 'rgba(244, 223, 176, 0.16)' }}
              whileTap={{ scale: 0.97 }}
              onClick={onClose}
              aria-label="Close ceremony page"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                padding: '0.5rem 1rem',
                borderRadius: '0px',
                border: '1px solid rgba(244, 223, 176, 0.48)',
                background: 'rgba(9, 28, 58, 0.72)',
                color: '#F4DFB0',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.68rem',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              <span>CLOSE</span>
              <X size={15} />
            </motion.button>
          </header>

          {/* Main Split Interactive Ceremony Spread (Swipeable horizontally) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={event.id}
              className="ceremony-spread-body"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.42, ease: LUXURY_EASE }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              onDragEnd={(_, info) => {
                if (info.offset.x < -75) onSelectIndex((activeIndex + 1) % events.length);
                else if (info.offset.x > 75) onSelectIndex((activeIndex - 1 + events.length) % events.length);
              }}
              style={{ position: 'relative', zIndex: 5 }}
            >
              {/* LEFT / TOP ARTWORK STAGE with Continuous Ken Burns Breath */}
              <div className="ceremony-art-pane">
                <motion.div
                  initial={{ scale: 1.08 }}
                  animate={{ scale: [1.02, 1.08, 1.02] }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ width: '100%', height: '100%' }}
                >
                  <EventCardArtwork type={event.artworkType} />
                </motion.div>

                {/* Sharp Watercolor Atmospheric Overlay */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: isLightTop
                      ? 'linear-gradient(180deg, rgba(255, 250, 240, 0.25) 0%, rgba(9, 26, 54, 0.1) 50%, rgba(9, 26, 54, 0.72) 100%)'
                      : 'linear-gradient(180deg, rgba(9, 26, 54, 0.35) 0%, rgba(9, 26, 54, 0.08) 50%, rgba(9, 26, 54, 0.75) 100%)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Sharp Gold Frame Accent inside Artwork */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 'clamp(12px, 2vw, 22px)',
                    border: '1px solid rgba(244, 223, 176, 0.42)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Bottom-Left Ceremony Stamp */}
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.18, ease: LUXURY_EASE }}
                  style={{
                    position: 'absolute',
                    left: 'clamp(22px, 3vw, 38px)',
                    bottom: 'clamp(20px, 3vw, 34px)',
                    right: 'clamp(22px, 3vw, 38px)',
                    pointerEvents: 'none',
                  }}
                >
                  <p
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.62rem',
                      letterSpacing: '0.26em',
                      textTransform: 'uppercase',
                      color: '#F4DFB0',
                      marginBottom: '0.25rem',
                    }}
                  >
                    CHAPTER {indexStr}
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontStyle: 'italic',
                      fontSize: 'clamp(1.15rem, 1rem + 0.8vw, 1.55rem)',
                      color: '#FFFFFF',
                      textShadow: '0 2px 10px rgba(0, 0, 0, 0.55)',
                    }}
                  >
                    {event.subtitle || event.title}
                  </p>
                </motion.div>
              </div>

              {/* RIGHT / BOTTOM ANIMATED CEREMONY DOSSIER */}
              <div className="ceremony-dossier-pane">
                <div style={{ maxWidth: '640px', width: '100%', marginInline: 'auto' }}>
                  {/* Animated Eyebrow + Expanding Gold Rule */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.1, ease: LUXURY_EASE }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.85rem' }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: 'clamp(0.62rem, 0.58rem + 0.18vw, 0.74rem)',
                        letterSpacing: '0.28em',
                        color: '#DFBE82',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      CEREMONY {indexStr} OF {totalStr}
                    </span>
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.65, delay: 0.18, ease: LUXURY_EASE }}
                      style={{
                        flex: 1,
                        height: '1px',
                        transformOrigin: 'left center',
                        background: 'linear-gradient(90deg, rgba(223, 190, 130, 0.85) 0%, transparent 100%)',
                      }}
                    />
                  </motion.div>

                  {/* Monumental Display Headline */}
                  <motion.h2
                    initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.58, delay: 0.16, ease: LUXURY_EASE }}
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontStyle: 'italic',
                      fontSize: 'clamp(2rem, 1.45rem + 2.5vw, 3.6rem)',
                      fontWeight: 600,
                      lineHeight: 1.08,
                      color: '#FFFFFF',
                      margin: 0,
                    }}
                  >
                    {event.title}
                  </motion.h2>

                  {event.subtitle && (
                    <motion.p
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.48, delay: 0.24, ease: LUXURY_EASE }}
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: 'clamp(0.74rem, 0.66rem + 0.32vw, 0.96rem)',
                        letterSpacing: '0.16em',
                        color: '#F4DFB0',
                        marginTop: '0.5rem',
                        fontWeight: 500,
                      }}
                    >
                      {event.subtitle}
                    </motion.p>
                  )}

                  {/* Sharp Rectangular 3-Cell Editorial Schedule Grid */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.52, delay: 0.3, ease: LUXURY_EASE }}
                    className="ceremony-meta-grid"
                    style={{ background: 'rgba(6, 20, 44, 0.45)' }}
                  >
                    <div className="ceremony-meta-cell">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#DFBE82', marginBottom: '0.35rem' }}>
                        <Calendar size={13} />
                        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', letterSpacing: '0.22em', fontWeight: 600 }}>
                          AUSPICIOUS DATE
                        </span>
                      </div>
                      <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(0.98rem, 0.9rem + 0.3vw, 1.15rem)', fontWeight: 600, color: '#FFFFFF', margin: 0 }}>
                        {event.date}
                      </p>
                      {event.dateSub && (
                        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', color: 'rgba(255,255,255,0.72)', marginTop: '0.2rem' }}>
                          {event.dateSub}
                        </p>
                      )}
                    </div>

                    <div className="ceremony-meta-cell">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#DFBE82', marginBottom: '0.35rem' }}>
                        <Clock size={13} />
                        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', letterSpacing: '0.22em', fontWeight: 600 }}>
                          MUHURAT TIME
                        </span>
                      </div>
                      <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(0.98rem, 0.9rem + 0.3vw, 1.15rem)', fontWeight: 600, color: '#FFFFFF', margin: 0 }}>
                        {event.time}
                      </p>
                      {event.timeSub && (
                        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', color: 'rgba(255,255,255,0.72)', marginTop: '0.2rem' }}>
                          {event.timeSub}
                        </p>
                      )}
                    </div>

                    <div className="ceremony-meta-cell">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#DFBE82', marginBottom: '0.35rem' }}>
                        <Sparkles size={13} />
                        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', letterSpacing: '0.22em', fontWeight: 600 }}>
                          DRESS CODE
                        </span>
                      </div>
                      <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(0.95rem, 0.88rem + 0.28vw, 1.1rem)', color: '#F4DFB0', margin: 0 }}>
                        {event.dressCode || 'Traditional Wedding Attire'}
                      </p>
                    </div>
                  </motion.div>

                  {/* Staggered Ceremonial Proceedings Timeline (when available) */}
                  {event.proceedings && event.proceedings.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.52, delay: 0.38, ease: LUXURY_EASE }}
                      style={{
                        marginTop: 'clamp(1.1rem, 2.2vw, 1.65rem)',
                        padding: 'clamp(0.95rem, 2vw, 1.35rem)',
                        border: '1px solid rgba(244, 223, 176, 0.32)',
                        background: 'rgba(255, 255, 255, 0.04)',
                      }}
                    >
                      <p
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.62rem',
                          letterSpacing: '0.26em',
                          color: '#DFBE82',
                          fontWeight: 600,
                          marginBottom: '0.85rem',
                        }}
                      >
                        CEREMONY PROCEEDINGS
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {event.proceedings.map((item, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.42, delay: 0.42 + idx * 0.1, ease: LUXURY_EASE }}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '1rem',
                              paddingBottom: idx < event.proceedings.length - 1 ? '0.65rem' : 0,
                              borderBottom:
                                idx < event.proceedings.length - 1
                                  ? '1px solid rgba(244, 223, 176, 0.16)'
                                  : 'none',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                              <span
                                aria-hidden="true"
                                style={{
                                  width: '6px',
                                  height: '6px',
                                  transform: 'rotate(45deg)',
                                  background: '#DFBE82',
                                  flexShrink: 0,
                                }}
                              />
                              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', fontWeight: 600, color: '#FFFFFF' }}>
                                {item.label}
                              </span>
                            </div>
                            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: '#F4DFB0', textAlign: 'right' }}>
                              {item.time}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Poetic Narrative Note Framed by Sharp Left Gold Rule */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.44, ease: LUXURY_EASE }}
                    style={{
                      marginTop: 'clamp(1.25rem, 2.5vw, 1.85rem)',
                      paddingLeft: '1.15rem',
                      borderLeft: '2px solid rgba(223, 190, 130, 0.72)',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontStyle: 'italic',
                        fontSize: 'clamp(1rem, 0.92rem + 0.36vw, 1.24rem)',
                        lineHeight: 1.62,
                        color: 'rgba(255, 255, 255, 0.92)',
                        margin: 0,
                      }}
                    >
                      {event.description}
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Interactive Ceremony Navigation Strip */}
          <footer
            style={{
              position: 'relative',
              zIndex: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              padding: 'clamp(0.75rem, 1.6vw, 1.15rem) clamp(1.1rem, 3vw, 2.75rem)',
              borderTop: '1px solid rgba(244, 223, 176, 0.25)',
              background: 'rgba(7, 20, 42, 0.78)',
              backdropFilter: 'blur(8px)',
              flexShrink: 0,
            }}
          >
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex - 1 + events.length) % events.length)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.5rem 0.9rem',
                borderRadius: '0px',
                border: '1px solid rgba(244, 223, 176, 0.4)',
                background: 'rgba(13, 53, 102, 0.65)',
                color: '#F4DFB0',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.66rem',
                letterSpacing: '0.2em',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <ChevronLeft size={15} />
              <span>PREV</span>
            </button>

            {/* Quick Ceremony Switcher Tabs */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(0.35rem, 1vw, 0.85rem)', overflowX: 'auto' }}>
              {events.map((ev, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => onSelectIndex(idx)}
                    style={{
                      position: 'relative',
                      padding: '0.45rem 0.65rem',
                      border: 'none',
                      background: 'transparent',
                      color: isActive ? '#FFFFFF' : 'rgba(244, 223, 176, 0.62)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.65rem',
                      letterSpacing: '0.16em',
                      fontWeight: isActive ? 600 : 400,
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <span>{String(idx + 1).padStart(2, '0')}</span>
                    <span className="ceremony-tab-title"> · {ev.title}</span>
                    {isActive && (
                      <motion.span
                        layoutId="activeCeremonyUnderline"
                        style={{
                          position: 'absolute',
                          left: 0,
                          right: 0,
                          bottom: 0,
                          height: '2px',
                          background: '#DFBE82',
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % events.length)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.5rem 0.9rem',
                borderRadius: '0px',
                border: '1px solid rgba(244, 223, 176, 0.4)',
                background: 'rgba(13, 53, 102, 0.65)',
                color: '#F4DFB0',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.66rem',
                letterSpacing: '0.2em',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <span>NEXT</span>
              <ChevronRight size={15} />
            </button>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
