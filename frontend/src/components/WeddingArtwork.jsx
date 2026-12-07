import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import crestCameraImg from '../assets/images/ornaments/crest-camera.png';
import crestEnvelopeImg from '../assets/images/ornaments/crest-envelope.png';
import crestCalendarImg from '../assets/images/ornaments/crest-calendar.png';
import crestHourglassImg from '../assets/images/ornaments/crest-hourglass.png';
import crestCeremonyImg from '../assets/images/ornaments/crest-ceremony.png';
import crestBanyanImg from '../assets/images/ornaments/crest-banyan.png';
import crestScrollImg from '../assets/images/ornaments/crest-scroll.png';
import eventHaldiImg from '../assets/images/events/event-haldi.jpg';
import eventMameruImg from '../assets/images/events/event-mameru.jpg';
import eventJanImg from '../assets/images/events/event-jan.jpg';

/**
 * Animated Gold Monogram Crest (00:01 - 00:04 in reference video)
 */
export function MonogramCrestSVG({ firstInitial = 'G', secondInitial = 'B' }) {
  return (
    <svg
      viewBox="0 0 280 280"
      style={{
        width: 'clamp(140px, 36vw, 225px)',
        height: 'auto',
        display: 'block',
        marginInline: 'auto',
        userSelect: 'none',
      }}
      aria-label={`${firstInitial} & ${secondInitial} Wedding Crest`}
    >
      <defs>
        <linearGradient id="goldFoil" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8A642C" />
          <stop offset="35%" stopColor="#D8B370" />
          <stop offset="65%" stopColor="#F1DBA9" />
          <stop offset="100%" stopColor="#9C7537" />
        </linearGradient>
        <linearGradient id="goldSoft" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B88B4A" stopOpacity="0.4" />
          <stop offset="50%" stopColor="#E4C585" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#A57D3E" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      <motion.circle
        cx="140"
        cy="140"
        r="104"
        fill="rgba(255, 255, 255, 0.42)"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      />

      <motion.circle
        cx="140"
        cy="140"
        r="96"
        fill="none"
        stroke="url(#goldFoil)"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0, rotate: -90 }}
        animate={{ pathLength: 1, rotate: -90 }}
        transition={{ duration: 1.25, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '140px 140px' }}
      />

      <motion.circle
        cx="140"
        cy="140"
        r="89"
        fill="none"
        stroke="url(#goldSoft)"
        strokeWidth="0.9"
        strokeDasharray="2 4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ duration: 0.7, delay: 1.2 }}
      />

      <motion.g
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.15 }}
        style={{ transformOrigin: '140px 140px' }}
        stroke="url(#goldFoil)"
        fill="none"
      >
        <path d="M116 42 Q140 24 164 42" strokeWidth="1.6" />
        <path d="M126 44 Q140 31 154 44" strokeWidth="1.2" />
        <circle cx="140" cy="30" r="3.2" fill="url(#goldFoil)" stroke="none" />
        <path d="M104 49 Q114 38 126 45" strokeWidth="1.2" />
        <path d="M176 49 Q166 38 154 45" strokeWidth="1.2" />

        <path d="M116 238 Q140 256 164 238" strokeWidth="1.6" />
        <path d="M126 236 Q140 249 154 236" strokeWidth="1.2" />
        <circle cx="140" cy="250" r="3.2" fill="url(#goldFoil)" stroke="none" />

        <path d="M44 126 Q32 140 44 154" strokeWidth="1.3" />
        <path d="M236 126 Q248 140 236 154" strokeWidth="1.3" />
      </motion.g>

      <motion.g
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 0.85, y: 0 }}
        transition={{ duration: 0.8, delay: 1.55 }}
      >
        <path d="M84 188 Q140 176 196 188" stroke="url(#goldFoil)" strokeWidth="1.2" fill="none" />
        <path
          d="M126 186 L126 174 L132 168 L140 160 L148 168 L154 174 L154 186 Z"
          fill="url(#goldSoft)"
        />
        <path
          d="M106 187 Q114 176 122 187 M158 187 Q166 176 174 187"
          stroke="url(#goldFoil)"
          strokeWidth="1.1"
          fill="none"
        />
      </motion.g>

      <motion.text
        x="119"
        y="148"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="66"
        fontWeight="500"
        fill="url(#goldFoil)"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 1.35 }}
      >
        {firstInitial}
      </motion.text>
      <motion.text
        x="161"
        y="162"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="66"
        fontWeight="500"
        fill="url(#goldFoil)"
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 1.6 }}
      >
        {secondInitial}
      </motion.text>
    </svg>
  );
}

/**
 * Ornamental Section Crests — Uniform proportions across every section
 */
export function OrnamentalCrest({ type, className = '' }) {

  if (type === 'camera') {
    return (
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 'clamp(210px, 34vw, 340px)',
          marginInline: 'auto',
        }}
      >
        <img
          src={crestCameraImg}
          alt="Vintage camera and roses crest"
          className={className}
          style={{
            display: 'block',
            width: '100%',
            height: 'auto',
            userSelect: 'none',
            filter: 'drop-shadow(0 6px 14px rgba(19, 58, 102, 0.12))',
          }}
        />
        <motion.span
          aria-hidden="true"
          animate={{ scale: [0.4, 1.2, 0.4], opacity: [0, 0.78, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '56%',
            left: '53.5%',
            width: '12px',
            height: '12px',
            borderRadius: '9999px',
            background:
              'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,243,196,0.55) 45%, transparent 75%)',
            pointerEvents: 'none',
          }}
        />
      </div>
    );
  }

  if (type === 'envelope') {
    return (
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 'clamp(210px, 34vw, 340px)',
          marginInline: 'auto',
        }}
      >
        <img
          src={crestEnvelopeImg}
          alt="Royal gold and floral wedding envelope crest"
          className={className}
          style={{
            display: 'block',
            width: '100%',
            height: 'auto',
            userSelect: 'none',
            filter: 'drop-shadow(0 6px 14px rgba(19, 58, 102, 0.12))',
          }}
        />
      </div>
    );
  }

  if (type === 'calendar') {
    return (
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 'clamp(210px, 34vw, 340px)',
          marginInline: 'auto',
        }}
      >
        <img
          src={crestCalendarImg}
          alt="Royal gold desk calendar and floral crest"
          className={className}
          style={{
            display: 'block',
            width: '100%',
            height: 'auto',
            userSelect: 'none',
            filter: 'drop-shadow(0 6px 14px rgba(19, 58, 102, 0.12))',
          }}
        />
      </div>
    );
  }

  if (type === 'hourglass') {
    return (
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 'clamp(210px, 34vw, 340px)',
          marginInline: 'auto',
        }}
      >
        <img
          src={crestHourglassImg}
          alt="Royal gold hourglass and floral crest"
          className={className}
          style={{
            display: 'block',
            width: '100%',
            height: 'auto',
            userSelect: 'none',
            filter: 'drop-shadow(0 6px 14px rgba(19, 58, 102, 0.12))',
          }}
        />
      </div>
    );
  }

  const pngCrests = {
    ceremony: {
      src: crestCeremonyImg,
      alt: 'Royal dholak, diya, haldi bowl and floral wedding crest',
      shadow: 'drop-shadow(0 8px 18px rgba(4, 14, 34, 0.35))',
    },
    lotus: {
      src: crestCeremonyImg,
      alt: 'Royal dholak, diya, haldi bowl and floral wedding crest',
      shadow: 'drop-shadow(0 8px 18px rgba(4, 14, 34, 0.35))',
    },
    banyan: {
      src: crestBanyanImg,
      alt: 'Intertwined golden heritage trees and floral wedding crest',
      shadow: 'drop-shadow(0 8px 18px rgba(4, 14, 34, 0.35))',
    },
    scroll: {
      src: crestScrollImg,
      alt: 'Royal gold wax-sealed wedding letter and floral crest',
      shadow: 'drop-shadow(0 6px 14px rgba(19, 58, 102, 0.12))',
    },
  };

  const item = pngCrests[type] || pngCrests.scroll;
  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 'clamp(210px, 34vw, 340px)',
        marginInline: 'auto',
      }}
    >
      <img
        src={item.src}
        alt={item.alt}
        className={className}
        style={{
          display: 'block',
          width: '100%',
          height: 'auto',
          userSelect: 'none',
          filter: item.shadow,
        }}
      />
    </div>
  );
}

function EventCardVideo({ src, poster, isActive = true }) {
  const videoRef = useRef(null);
  const isInViewportRef = useRef(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return undefined;

    const syncPlayback = () => {
      if (isActive && isInViewportRef.current && !document.hidden) {
        const playPromise = el.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      } else if (!el.paused) {
        el.pause();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isInViewportRef.current = Boolean(entries[0]?.isIntersecting);
        syncPlayback();
      },
      { threshold: 0.02, rootMargin: '140px 0px' }
    );

    observer.observe(el);
    syncPlayback();

    return () => {
      observer.disconnect();
    };
  }, [isActive]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay={isActive}
      loop
      muted
      playsInline
      preload={isActive ? 'auto' : 'metadata'}
      disablePictureInPicture
      aria-hidden="true"
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center center',
        display: 'block',
        pointerEvents: 'none',
        transform: 'translateZ(0)',
      }}
    />
  );
}

/**
 * Celebration Card Artwork
 */
export function EventCardArtwork({ type, isActive = true }) {
  const videoMap = {
    ganesh: { src: '/The%20Celebrations/web/ganesh%20staphna.mp4' },
    haldi: { src: '/The%20Celebrations/web/haldi.mp4', poster: eventHaldiImg },
    jan: { src: '/The%20Celebrations/web/wedding%20day.mp4', poster: eventJanImg },
    wedding: { src: '/The%20Celebrations/web/wedding%202.mp4' },
    reception: { src: '/The%20Celebrations/web/reception%20day.mp4' },
  };

  if (videoMap[type]) {
    return <EventCardVideo {...videoMap[type]} isActive={isActive} />;
  }

  return (
    <img
      src={eventMameruImg}
      alt=""
      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center bottom' }}
    />
  );
}
