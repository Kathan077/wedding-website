import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { OrnamentalHeader } from '../components/OrnamentalHeader';
import { ScrollStagger } from '../components/ScrollChoreography';
import { LUXURY_EASE, staggerItemVariant } from '../styles/motionTokens';
import floralCornerImg from '../assets/images/hero/floral-corner.jpg';

/**
 * Full-Bleed Vivid Royal Wedding Backdrop
 * Fills the entire viewport width with a heavenly powder-blue & champagne-gold watercolor wash,
 * warm sunlit radial glow, and cascading watercolor blossom branches framing the Invitation Card.
 */
function WeddingFullBackground() {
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
      {/* Rich Powder-Blue & Warm Champagne Watercolor Atmospheric Wash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, var(--color-cream) 0%, #E7F0F9 16%, #DCE9F7 50%, #E7F0F9 84%, var(--color-cream) 100%)',
        }}
      />

      {/* Warm Sunlit Golden Radial Glow in Center Behind Card */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 'min(90vw, 960px)',
          height: 'min(70vw, 640px)',
          transform: 'translate(-50%, -50%)',
          borderRadius: '9999px',
          background:
            'radial-gradient(ellipse at center, rgba(255, 246, 224, 0.92) 0%, rgba(226, 194, 136, 0.36) 48%, transparent 76%)',
          filter: 'blur(26px)',
        }}
      />

      {/* Left & Right Cascading Watercolor Blossom Branches (blended cleanly into sky wash) */}
      <img
        src={floralCornerImg}
        alt=""
        style={{
          position: 'absolute',
          top: '4%',
          left: '-2%',
          width: 'clamp(140px, 24vw, 340px)',
          height: 'auto',
          mixBlendMode: 'multiply',
          opacity: 0.72,
          WebkitMaskImage: 'radial-gradient(circle at top left, black 55%, transparent 94%)',
          maskImage: 'radial-gradient(circle at top left, black 55%, transparent 94%)',
        }}
      />
      <img
        src={floralCornerImg}
        alt=""
        style={{
          position: 'absolute',
          top: '4%',
          right: '-2%',
          width: 'clamp(140px, 24vw, 340px)',
          height: 'auto',
          mixBlendMode: 'multiply',
          transform: 'scaleX(-1)',
          opacity: 0.72,
          WebkitMaskImage: 'radial-gradient(circle at top left, black 55%, transparent 94%)',
          maskImage: 'radial-gradient(circle at top left, black 55%, transparent 94%)',
        }}
      />

      {/* Bottom Left & Right Symmetrical Blossom Corners */}
      <img
        src={floralCornerImg}
        alt=""
        style={{
          position: 'absolute',
          bottom: '2%',
          left: '-2%',
          width: 'clamp(130px, 22vw, 310px)',
          height: 'auto',
          mixBlendMode: 'multiply',
          transform: 'scaleY(-1)',
          opacity: 0.62,
          WebkitMaskImage: 'radial-gradient(circle at top left, black 55%, transparent 94%)',
          maskImage: 'radial-gradient(circle at top left, black 55%, transparent 94%)',
        }}
      />
      <img
        src={floralCornerImg}
        alt=""
        style={{
          position: 'absolute',
          bottom: '2%',
          right: '-2%',
          width: 'clamp(130px, 22vw, 310px)',
          height: 'auto',
          mixBlendMode: 'multiply',
          transform: 'scale(-1, -1)',
          opacity: 0.62,
          WebkitMaskImage: 'radial-gradient(circle at top left, black 55%, transparent 94%)',
          maskImage: 'radial-gradient(circle at top left, black 55%, transparent 94%)',
        }}
      />
    </div>
  );
}

/**
 * Handcrafted Engraved Gold Rosette / Lotus Emblem
 */
function HandcraftedLotusSeal({ size = 22 }) {
  return (
    <svg
      viewBox="0 0 36 36"
      style={{ width: `${size}px`, height: `${size}px`, display: 'block' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="rosetteGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8A642C" />
          <stop offset="50%" stopColor="#DFBE82" />
          <stop offset="100%" stopColor="#7A5520" />
        </linearGradient>
      </defs>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <path
          key={deg}
          d="M18 4 C20.5 9, 20.5 13, 18 16 C15.5 13, 15.5 9, 18 4 Z"
          fill="url(#rosetteGold)"
          opacity="0.94"
          transform={`rotate(${deg} 18 18)`}
        />
      ))}
      <circle cx="18" cy="18" r="4.2" fill="#FAF5EA" stroke="#9C7537" strokeWidth="1.2" />
      <circle cx="18" cy="18" r="1.6" fill="#9C7537" />
    </svg>
  );
}

function GoldCornerFlourish({ position }) {
  const transforms = {
    'top-left': 'none',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)',
  };

  const coords = {
    'top-left': { top: '14px', left: '14px' },
    'top-right': { top: '14px', right: '14px' },
    'bottom-left': { bottom: '14px', left: '14px' },
    'bottom-right': { bottom: '14px', right: '14px' },
  };

  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      style={{
        position: 'absolute',
        ...coords[position],
        width: 'clamp(22px, 4vw, 38px)',
        height: 'auto',
        transform: transforms[position],
        pointerEvents: 'none',
        opacity: 0.78,
        zIndex: 3,
      }}
    >
      <path d="M4 44 L4 12 Q4 4 12 4 L44 4" fill="none" stroke="#9E7332" strokeWidth="1.6" />
      <path d="M10 34 L10 14 Q10 10 14 10 L34 10" fill="none" stroke="#D5B16A" strokeWidth="1" />
      <circle cx="10" cy="10" r="2.2" fill="#9E7332" />
    </svg>
  );
}

function AnimatedGoldDivider() {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, scaleX: 0.2 },
        visible: {
          opacity: 1,
          scaleX: 1,
          transition: { duration: 0.85, ease: LUXURY_EASE },
        },
      }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.6rem',
        marginBlock: 'clamp(0.85rem, 1.8vw, 1.35rem)',
        width: 'min(78%, 260px)',
        marginInline: 'auto',
      }}
    >
      <span
        style={{
          flex: 1,
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, rgba(166,126,62,0.8) 100%)',
        }}
      />
      <svg viewBox="0 0 44 18" style={{ width: '32px', height: '14px', flexShrink: 0 }} aria-hidden="true">
        <path
          d="M2 9 Q10 3 16 9 Q10 15 2 9 Z M42 9 Q34 3 28 9 Q34 15 42 9 Z"
          fill="none"
          stroke="#9E7332"
          strokeWidth="1.3"
        />
        <circle cx="22" cy="9" r="3.4" fill="#FAF5EA" stroke="#9E7332" strokeWidth="1.3" />
        <circle cx="22" cy="9" r="1.4" fill="#9E7332" />
      </svg>
      <span
        style={{
          flex: 1,
          height: '1px',
          background: 'linear-gradient(90deg, rgba(166,126,62,0.8) 0%, transparent 100%)',
        }}
      />
    </motion.div>
  );
}

/**
 * Royal Kankotri Invitation Section
 */
export function InvitationSection({ couple, sideConfig, activeSide }) {
  const sectionRef = useRef(null);
  const isBridePrimary = activeSide === 'bride';

  const firstPartner = isBridePrimary
    ? { name: couple.brideFirstName, family: couple.brideFamilyName }
    : { name: couple.groomFirstName, family: couple.groomFamilyName };

  const secondPartner = isBridePrimary
    ? { name: couple.groomFirstName, family: couple.groomFamilyName }
    : { name: couple.brideFirstName, family: couple.brideFamilyName };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const cardScale = useTransform(smoothProgress, [0, 1], [0.94, 1]);
  const cardRotateX = useTransform(smoothProgress, [0, 1], [5, 0]);
  const cardY = useTransform(smoothProgress, [0, 1], [34, 0]);
  const leftFolioX = useTransform(smoothProgress, [0, 1], [-20, 0]);
  const rightFolioX = useTransform(smoothProgress, [0, 1], [20, 0]);
  const spineScaleY = useTransform(smoothProgress, [0.15, 0.95], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="invitation"
      style={{
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingBlock: 'clamp(3.25rem, 6vw, 6rem)',
        paddingInline: 'clamp(0.75rem, 3vw, 2.5rem)',
        perspective: '1200px',
      }}
    >
      <style>{`
        .kankotri-spread-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(1.25rem, 3vw, 2.25rem);
          align-items: center;
          position: relative;
          z-index: 4;
        }
        .kankotri-spine-desktop {
          display: none;
        }
        .kankotri-divider-mobile {
          display: block;
        }
        @media (min-width: 900px) {
          .kankotri-spread-grid {
            grid-template-columns: 1fr auto 1fr;
            gap: clamp(1.5rem, 3.2vw, 3rem);
          }
          .kankotri-spine-desktop {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100%;
            min-height: 280px;
          }
          .kankotri-divider-mobile {
            display: none;
          }
        }
      `}</style>

      {/* Full-Bleed Colored Royal Watercolor & Wedding Mandap Backdrop */}
      <WeddingFullBackground />

      {/* Top Centered Envelope Crest + Title */}
      <div style={{ position: 'relative', zIndex: 5 }}>
        <OrnamentalHeader
          crestType="envelope"
          eyebrow={sideConfig.eyebrowGreeting}
          title={sideConfig.invitationHeading}
          subtitle="to celebrate the wedding of"
        />
      </div>

      {/* Centered Jewel Double-Fold Royal Parchment Card */}
      <motion.div
        style={{
          position: 'relative',
          zIndex: 5,
          width: '100%',
          maxWidth: '920px',
          marginInline: 'auto',
          borderRadius: '18px',
          background:
            'linear-gradient(135deg, rgba(255,255,255,0.94) 0%, rgba(252,249,242,0.92) 50%, rgba(255,255,255,0.94) 100%)',
          border: '1px solid rgba(184, 139, 74, 0.45)',
          boxShadow: '0 24px 62px rgba(19, 58, 102, 0.14), 0 6px 18px rgba(184, 139, 74, 0.1)',
          padding: 'clamp(1.6rem, 3.8vw, 2.9rem) clamp(1.15rem, 3.6vw, 3.25rem)',
          overflow: 'hidden',
          scale: cardScale,
          rotateX: cardRotateX,
          y: cardY,
          willChange: 'transform',
        }}
      >
        {/* Hairline Royal Frame */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 'clamp(7px, 1.4vw, 12px)',
            borderRadius: '12px',
            border: '1px solid rgba(19, 74, 135, 0.14)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* Subtle Gold Foil Light Sweep */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-130%', '220%'] }}
          transition={{ duration: 3.1, repeat: Infinity, repeatDelay: 4.5, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '32%',
            background:
              'linear-gradient(90deg, transparent 0%, rgba(241, 219, 169, 0.18) 50%, transparent 100%)',
            transform: 'skewX(-20deg)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        <GoldCornerFlourish position="top-left" />
        <GoldCornerFlourish position="top-right" />
        <GoldCornerFlourish position="bottom-left" />
        <GoldCornerFlourish position="bottom-right" />

        <div className="kankotri-spread-grid">
          {/* LEFT FOLIO: Couple Names */}
          <motion.div style={{ x: leftFolioX }}>
            <ScrollStagger staggerChildren={0.1}>
              <motion.p
                variants={staggerItemVariant}
                className="eyebrow-label"
                style={{
                  color: '#7D5B27',
                  fontWeight: 600,
                  letterSpacing: '0.26em',
                  marginBottom: 'clamp(0.75rem, 1.5vw, 1.15rem)',
                  fontSize: 'clamp(0.54rem, 0.5rem + 0.2vw, 0.7rem)',
                }}
              >
                SHUBH LAGNA INVITATION · {sideConfig.gujaratiLabel}
              </motion.p>

              <motion.div variants={staggerItemVariant} style={{ marginBottom: '0.4rem' }}>
                <h3
                  className="gold-shimmer-text"
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 600,
                    fontSize: 'clamp(2rem, 1.55rem + 1.9vw, 3.25rem)',
                    lineHeight: 1.08,
                    letterSpacing: '0.025em',
                  }}
                >
                  &lt;{firstPartner.name}&gt;
                </h3>
                <p
                  className="eyebrow-label"
                  style={{
                    color: '#4E5663',
                    fontWeight: 600,
                    fontSize: 'clamp(0.54rem, 0.48rem + 0.2vw, 0.7rem)',
                    letterSpacing: '0.24em',
                    marginTop: '0.32rem',
                  }}
                >
                  &lt;{firstPartner.family}&gt;
                </p>
              </motion.div>

              <motion.div
                variants={staggerItemVariant}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 'clamp(38px, 6vw, 46px)',
                  height: 'clamp(38px, 6vw, 46px)',
                  borderRadius: '9999px',
                  border: '1px solid rgba(158, 115, 50, 0.5)',
                  background: 'radial-gradient(circle, #FFFFFF 0%, #F5E9D1 100%)',
                  boxShadow: '0 2px 8px rgba(158, 115, 50, 0.14)',
                  marginBlock: '0.6rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontWeight: 600,
                    fontSize: 'clamp(1.25rem, 1.1rem + 0.45vw, 1.6rem)',
                    color: '#7D5B27',
                    lineHeight: 1,
                  }}
                >
                  &amp;
                </span>
              </motion.div>

              <motion.div variants={staggerItemVariant}>
                <h3
                  className="gold-shimmer-text"
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 600,
                    fontSize: 'clamp(2rem, 1.55rem + 1.9vw, 3.25rem)',
                    lineHeight: 1.08,
                    letterSpacing: '0.025em',
                  }}
                >
                  &lt;{secondPartner.name}&gt;
                </h3>
                <p
                  className="eyebrow-label"
                  style={{
                    color: '#4E5663',
                    fontWeight: 600,
                    fontSize: 'clamp(0.54rem, 0.48rem + 0.2vw, 0.7rem)',
                    letterSpacing: '0.24em',
                    marginTop: '0.32rem',
                  }}
                >
                  &lt;{secondPartner.family}&gt;
                </p>
              </motion.div>
            </ScrollStagger>
          </motion.div>

          {/* CENTER GOLD SPINE WITH HANDCRAFTED LOTUS ROSETTE SEAL */}
          <div className="kankotri-spine-desktop" aria-hidden="true">
            <motion.div
              style={{
                width: '1px',
                height: '110px',
                background: 'linear-gradient(180deg, transparent 0%, rgba(158,115,50,0.75) 100%)',
                transformOrigin: 'top center',
                scaleY: spineScaleY,
              }}
            />
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '9999px',
                border: '1px solid rgba(158, 115, 50, 0.55)',
                background: 'radial-gradient(circle, #FFFDF8 0%, #F7EEDB 100%)',
                boxShadow: '0 3px 12px rgba(158, 115, 50, 0.2)',
                display: 'grid',
                placeItems: 'center',
                marginBlock: '10px',
              }}
            >
              <HandcraftedLotusSeal size={22} />
            </div>
            <motion.div
              style={{
                width: '1px',
                height: '110px',
                background: 'linear-gradient(180deg, rgba(158,115,50,0.75) 0%, transparent 100%)',
                transformOrigin: 'top center',
                scaleY: spineScaleY,
              }}
            />
          </div>

          <div className="kankotri-divider-mobile">
            <AnimatedGoldDivider />
          </div>

          {/* RIGHT FOLIO: Parents' Blessings & Royal Date Capsule */}
          <motion.div style={{ x: rightFolioX }}>
            <ScrollStagger staggerChildren={0.1}>
              <motion.div variants={staggerItemVariant}>
                <p
                  className="eyebrow-label"
                  style={{
                    fontSize: 'clamp(0.54rem, 0.5rem + 0.18vw, 0.7rem)',
                    fontWeight: 600,
                    letterSpacing: '0.26em',
                    color: '#7D5B27',
                    marginBottom: '0.65rem',
                  }}
                >
                  WITH THE BLESSINGS OF
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 600,
                    fontSize: 'clamp(1.02rem, 0.92rem + 0.45vw, 1.32rem)',
                    color: '#1F2630',
                    lineHeight: 1.85,
                    letterSpacing: '0.02em',
                  }}
                >
                  &lt;{couple.groomMother}&gt; &amp; &lt;{couple.groomFather}&gt;
                  <br />
                  &lt;{couple.brideMother}&gt; &amp; &lt;{couple.brideFather}&gt;
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontWeight: 500,
                    marginTop: '0.5rem',
                    fontSize: 'clamp(0.92rem, 0.85rem + 0.32vw, 1.12rem)',
                    color: '#4E5663',
                  }}
                >
                  and our loving families
                </p>
              </motion.div>

              <AnimatedGoldDivider />

              <motion.div variants={staggerItemVariant}>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '0.5rem 1.45rem',
                    borderRadius: '9999px',
                    border: '1px solid rgba(19, 74, 135, 0.28)',
                    background: 'rgba(19, 74, 135, 0.06)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'clamp(0.56rem, 0.52rem + 0.2vw, 0.7rem)',
                    fontWeight: 600,
                    letterSpacing: '0.22em',
                    color: 'var(--color-royal-blue)',
                    textTransform: 'uppercase',
                  }}
                >
                  {sideConfig.heroDates}
                </span>
              </motion.div>
            </ScrollStagger>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
