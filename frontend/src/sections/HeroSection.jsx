import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroTempleImg from '../assets/images/hero/hero-temple-scene.jpg';
import floralCornerImg from '../assets/images/hero/floral-corner.jpg';
import { ScrollIndicator } from '../components/ScrollIndicator';
import { LUXURY_EASE } from '../styles/motionTokens';

/**
 * Hero Section (00:08 - 00:13 in reference video)
 * Responsive from 240px Nokia to 4K Projector screens using dynamic viewport flex spacing.
 */
export function HeroSection({ couple, sideConfig }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const leftFloralX = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const rightFloralX = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const floralY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const namesY = useTransform(scrollYProgress, [0, 1], [0, 58]);
  const namesOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.12]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  return (
    <section
      ref={heroRef}
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100dvh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        background:
          'linear-gradient(180deg, #DDECF9 0%, #EEF5FC 40%, #F8F4EA 78%, #F8F7F2 100%)',
        paddingTop: 'clamp(0.75rem, 2.2vw, 1.75rem)',
        paddingBottom: 'clamp(0.85rem, 2.5vh, 2rem)',
        paddingInline: '0.5rem',
      }}
    >
      {/* Watercolor Temple & Shiv-Parvati Centered Painting */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          pointerEvents: 'none',
          scale: sceneScale,
          zIndex: 2,
        }}
      >
        <img
          src={heroTempleImg}
          alt=""
          loading="eager"
          style={{
            width: 'min(100%, 760px)',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center bottom',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)',
            maskImage:
              'linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Gently Swaying Floral Branches */}
      <motion.img
        src={floralCornerImg}
        alt=""
        loading="eager"
        animate={{ rotate: [0, 1.6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 'clamp(75px, 22vw, 310px)',
          height: 'auto',
          mixBlendMode: 'multiply',
          pointerEvents: 'none',
          zIndex: 5,
          x: leftFloralX,
          y: floralY,
          transformOrigin: 'top left',
          WebkitMaskImage: 'radial-gradient(circle at top left, black 55%, transparent 95%)',
          maskImage: 'radial-gradient(circle at top left, black 55%, transparent 95%)',
        }}
      />

      <motion.img
        src={floralCornerImg}
        alt=""
        loading="eager"
        animate={{ rotate: [0, -1.6, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 'clamp(75px, 22vw, 310px)',
          height: 'auto',
          mixBlendMode: 'multiply',
          transform: 'scaleX(-1)',
          pointerEvents: 'none',
          zIndex: 5,
          x: rightFloralX,
          y: floralY,
          transformOrigin: 'top right',
          WebkitMaskImage: 'radial-gradient(circle at top left, black 55%, transparent 95%)',
          maskImage: 'radial-gradient(circle at top left, black 55%, transparent 95%)',
        }}
      />

      {/* Top breathing spacer beneath persistent RoyalSideHeader */}
      <div aria-hidden="true" style={{ height: 'clamp(2.6rem, 4.8vw, 3.6rem)' }} />

      {/* Center Hero Couple Names & Wedding Dates positioned cleanly in Open Sky */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: LUXURY_EASE }}
        style={{
          position: 'relative',
          zIndex: 15,
          textAlign: 'center',
          paddingInline: '1rem',
          paddingBlock: '0.5rem',
          marginTop: 'clamp(0.75rem, 3vh, 2.5rem)',
          marginBottom: 'auto',
          y: namesY,
          opacity: namesOpacity,
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.72) 0%, transparent 72%)',
        }}
      >
        <h1
          className="gold-shimmer-text"
          style={{
            fontFamily: 'var(--font-luxury)',
            fontStyle: 'italic',
            fontWeight: 500,
            fontSize: 'var(--text-hero-name)',
            lineHeight: 1.08,
            filter: 'drop-shadow(0 2px 10px rgba(255,255,255,0.8))',
          }}
        >
          &lt;{couple.groomFirstName}&gt;
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-calligraphy)',
            fontSize: 'clamp(1.5rem, 1.2rem + 1vw, 2.5rem)',
            color: 'var(--color-gold-dark)',
            margin: '0.05rem 0',
          }}
        >
          &amp;
        </p>

        <h1
          className="gold-shimmer-text"
          style={{
            fontFamily: 'var(--font-luxury)',
            fontStyle: 'italic',
            fontWeight: 500,
            fontSize: 'var(--text-hero-name)',
            lineHeight: 1.08,
            filter: 'drop-shadow(0 2px 10px rgba(255,255,255,0.8))',
          }}
        >
          &lt;{couple.brideFirstName}&gt;
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 'clamp(0.85rem, 0.8rem + 0.45vw, 1.35rem)',
            color: '#6E5530',
            marginTop: 'clamp(0.45rem, 1.2vh, 0.95rem)',
            letterSpacing: '0.04em',
          }}
        >
          {sideConfig.heroDates}
        </p>
      </motion.div>

      {/* Bottom Scroll Indicator anchored naturally via flex-end */}
      <div
        style={{
          position: 'relative',
          zIndex: 20,
          marginTop: 'auto',
          padding: '0.35rem 0.85rem',
          borderRadius: '999px',
          background: 'rgba(248, 247, 242, 0.78)',
          backdropFilter: 'blur(4px)',
        }}
      >
        <ScrollIndicator targetId="moments" />
      </div>
    </section>
  );
}
