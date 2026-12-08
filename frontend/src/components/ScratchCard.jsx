import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { OrnamentalCrest } from './WeddingArtwork';
import floralCornerImg from '../assets/images/hero/floral-corner.jpg';
import { LUXURY_EASE } from '../styles/motionTokens';

const UNLOCK_THRESHOLD = 0.34;

function computeResponsiveScrollHeight() {
  if (typeof window === 'undefined') return 380;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (vw < 340 || vh < 600) return 295;
  if (vw < 520 || vh < 720) return 350;
  return 428;
}

/**
 * Fine-line minimal Ganesha crest icon centered cleanly inside scroll top border
 */
function GaneshaLineCrest() {
  return (
    <svg
      viewBox="0 0 44 40"
      style={{
        width: 'clamp(26px, 6vw, 36px)',
        height: 'auto',
        display: 'block',
        marginInline: 'auto',
      }}
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="#6B2034"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 10 L22 3.5 L26 10" />
        <path d="M15.5 13.5 Q22 9.5 28.5 13.5" />
        <path d="M15.5 14.5 Q8 12.2 8 19.5 Q8 25 14 24" />
        <path d="M28.5 14.5 Q36 12.2 36 19.5 Q36 25 30 24" />
        <path d="M15.5 14.5 Q15 22 18.8 24.8 Q22 27 22 31.5 Q22 36 26.5 34.8 Q28.8 34 27.6 31.8" />
        <path d="M28.5 14.5 Q29 21.5 24.8 24.5" />
        <circle cx="22" cy="15.6" r="1.05" fill="#6B2034" />
      </g>
    </svg>
  );
}

/**
 * Sculpted Continuous Antique-Gold Scroll Rod with rolled parchment sleeve shadow
 * Overlaps scroll top/bottom paper cleanly so the parchment visibly emerges directly from behind the spindle.
 */
function GoldScrollRod({ isBottom = false, shimmer = false }) {
  const idPrefix = isBottom ? 'bot' : 'top';
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: 'clamp(22px, 4.2vw, 28px)',
        display: 'flex',
        alignItems: 'center',
        zIndex: 8,
        filter: isBottom
          ? 'drop-shadow(0 12px 18px rgba(58, 24, 32, 0.3))'
          : 'drop-shadow(0 8px 14px rgba(58, 24, 32, 0.24))',
      }}
    >
      {/* Left Turned Brass Finial Knob + Collar */}
      <svg
        viewBox="0 0 36 32"
        style={{ width: 'clamp(24px, 5vw, 34px)', height: '100%', flexShrink: 0 }}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`${idPrefix}KnobL`} cx="36%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF9E3" />
            <stop offset="44%" stopColor="#E6BF6E" />
            <stop offset="84%" stopColor="#9A6A22" />
            <stop offset="100%" stopColor="#583808" />
          </radialGradient>
          <linearGradient id={`${idPrefix}RingL`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8A5E1C" />
            <stop offset="38%" stopColor="#FFF3C8" />
            <stop offset="72%" stopColor="#D3A249" />
            <stop offset="100%" stopColor="#65410D" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="16" r="10.2" fill={`url(#${idPrefix}KnobL)`} />
        <rect x="20.5" y="7.5" width="4.5" height="17" rx="2" fill={`url(#${idPrefix}RingL)`} />
        <rect x="25.5" y="4.5" width="9.5" height="23" rx="2.5" fill={`url(#${idPrefix}RingL)`} />
      </svg>

      {/* Main Seamless Cylindrical Brushed Gold Spindle (covers full tucked scroll width) */}
      <div
        style={{
          flex: 1,
          height: 'clamp(17px, 3.3vw, 22px)',
          marginInline: '-3px',
          position: 'relative',
          overflow: 'hidden',
          background:
            'linear-gradient(180deg, #8B5F1C 0%, #DFB565 18%, #FFF6D6 41%, #D2A149 70%, #784F12 95%, #553508 100%)',
          boxShadow:
            'inset 0 1px 1.5px rgba(255, 253, 240, 0.82), inset 0 -2px 3px rgba(62, 38, 6, 0.45)',
        }}
      >
        {shimmer && (
          <motion.div
            aria-hidden="true"
            animate={{ x: ['-40%', '240%'] }}
            transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              inset: 0,
              width: '36%',
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.52) 50%, transparent 100%)',
              transform: 'skewX(-22deg)',
            }}
          />
        )}
      </div>

      {/* Right Turned Brass Finial Knob + Collar */}
      <svg
        viewBox="0 0 36 32"
        style={{ width: 'clamp(24px, 5vw, 34px)', height: '100%', flexShrink: 0 }}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`${idPrefix}KnobR`} cx="36%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF9E3" />
            <stop offset="44%" stopColor="#E6BF6E" />
            <stop offset="84%" stopColor="#9A6A22" />
            <stop offset="100%" stopColor="#583808" />
          </radialGradient>
          <linearGradient id={`${idPrefix}RingR`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8A5E1C" />
            <stop offset="38%" stopColor="#FFF3C8" />
            <stop offset="72%" stopColor="#D3A249" />
            <stop offset="100%" stopColor="#65410D" />
          </linearGradient>
        </defs>
        <rect x="1" y="4.5" width="9.5" height="23" rx="2.5" fill={`url(#${idPrefix}RingR)`} />
        <rect x="11" y="7.5" width="4.5" height="17" rx="2" fill={`url(#${idPrefix}RingR)`} />
        <circle cx="24" cy="16" r="10.2" fill={`url(#${idPrefix}KnobR)`} />
      </svg>
    </div>
  );
}

/**
 * Suspended Crimson Bead & Gold Collar Silk Tassel Hanging Cleanly From Bottom Spindle Center
 */
function CrimsonScrollTassel({ isDragging, elasticStretch }) {
  return (
    <motion.div
      style={{
        transformOrigin: 'top center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: '-4px',
        scaleY: elasticStretch,
        filter: 'drop-shadow(0 8px 14px rgba(72, 24, 38, 0.22))',
      }}
    >
      <motion.div
        animate={
          isDragging
            ? { rotate: 0, scale: 1.05 }
            : { rotate: [-2.4, 2.4, -2.4], scale: 1 }
        }
        transition={
          isDragging
            ? { duration: 0.14 }
            : { rotate: { duration: 3.1, repeat: Infinity, ease: 'easeInOut' } }
        }
        style={{ transformOrigin: 'top center' }}
      >
        <svg
          viewBox="0 0 46 96"
          style={{ width: 'clamp(30px, 6.5vw, 38px)', height: 'auto', display: 'block' }}
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="crimsonBeadGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#C4415A" />
              <stop offset="55%" stopColor="#7C1B2E" />
              <stop offset="100%" stopColor="#460B17" />
            </radialGradient>
            <linearGradient id="tasselCollarGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9C6F29" />
              <stop offset="50%" stopColor="#F4DC9A" />
              <stop offset="100%" stopColor="#8F6321" />
            </linearGradient>
          </defs>

          <line x1="23" y1="0" x2="23" y2="34" stroke="#7A1D31" strokeWidth="1.9" />
          <circle cx="23" cy="39.5" r="6" fill="url(#crimsonBeadGrad)" />
          <rect x="16.5" y="45" width="13" height="5.5" rx="1.6" fill="url(#tasselCollarGold)" />

          {[-7, -3.5, 0, 3.5, 7].map((dx, idx) => (
            <line
              key={idx}
              x1={23 + dx * 0.52}
              y1="50.5"
              x2={23 + dx * 1.42}
              y2="92"
              stroke="#6C172A"
              strokeWidth={idx === 2 ? '1.85' : '1.45'}
              strokeLinecap="round"
            />
          ))}
        </svg>
      </motion.div>
    </motion.div>
  );
}

/**
 * Responsive Photorealistic Pull-to-Reveal Royal Wedding Scroll
 * Scroll parchment nests strictly inside the turned brass spindle collars and tucks seamlessly behind
 * top & bottom gold rods (zero floating rod gaps) across every screen from 240px phones to 4K monitors.
 */
export function ScratchCard({
  dayLabel = 'FRIDAY',
  dateDay = '12',
  dateMonth = 'February',
  dateYear = '2027',
  ceremonyDetails = 'Hasta Melap at 6:30 PM • Unjha, Gujarat',
  footerNote = 'See you on Friday, 12 February 2027',
}) {
  const stageRef = useRef(null);
  const confettiCanvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);
  const animRef = useRef(null);
  const dragStateRef = useRef(null);

  const [scrollMaxHeight, setScrollMaxHeight] = useState(computeResponsiveScrollHeight);
  const [isDragging, setIsDragging] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  const unrollProgress = useMotionValue(0);
  const scrollBodyHeight = useTransform(unrollProgress, [0, 1], [0, scrollMaxHeight]);
  const scrollBodyOpacity = useTransform(unrollProgress, [0, 0.1], [0, 1]);
  // Seamless tucked overlap: -22px when rolled shut (looks like one bar), -8px tucked behind bottom rod when open
  const bottomRodOverlapY = useTransform(unrollProgress, [0, 0.12], [-22, -8]);
  const hintOpacity = useTransform(unrollProgress, [0, 0.25], [1, 0]);
  const elasticStretch = useTransform(unrollProgress, [0, 0.35], [1, 1.1]);

  useEffect(() => {
    const onResize = () => {
      setScrollMaxHeight(computeResponsiveScrollHeight());
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const syncSize = () => {
      const stage = stageRef.current;
      const canvas = confettiCanvasRef.current;
      if (!stage || !canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(240, stage.clientWidth) * dpr;
      canvas.height = Math.max(240, stage.clientHeight) * dpr;
    };
    syncSize();
    const ro = new ResizeObserver(syncSize);
    if (stageRef.current) ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, []);

  // Multi-layered 3D spinning metallic foil confetti + swirling petals + starburst sparks
  useEffect(() => {
    const tick = () => {
      const canvas = confettiCanvasRef.current;
      if (canvas && particlesRef.current.length > 0) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

        const alive = [];
        for (const p of particlesRef.current) {
          p.x += p.vx + Math.sin(p.life * 8 + p.swayPhase) * (p.isPetal ? 0.65 : 0.3);
          p.y += p.vy;
          p.vy += p.gravity;
          p.vx *= 0.988;
          p.rot += p.vrot;
          p.flipAngle += p.vFlip;
          p.life -= p.decay;
          if (p.life > 0) {
            alive.push(p);
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            const scaleFlip = p.isSpark ? 1 : 0.35 + Math.abs(Math.cos(p.flipAngle)) * 0.65;
            ctx.scale(1, scaleFlip);
            ctx.globalAlpha = Math.min(1, p.life * 1.45);
            ctx.fillStyle = p.color;

            if (p.isSpark) {
              ctx.beginPath();
              ctx.arc(0, 0, p.size, 0, Math.PI * 2);
              ctx.fill();
            } else if (p.isPetal) {
              ctx.beginPath();
              ctx.ellipse(0, 0, p.size * 1.25, p.size * 0.72, 0, 0, Math.PI * 2);
              ctx.fill();
            } else {
              ctx.fillRect(-p.size * 0.75, -p.size * 0.38, p.size * 1.5, p.size * 0.76);
            }
            ctx.restore();
          }
        }
        particlesRef.current = alive;
      } else if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const triggerBlastExplosion = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    const originX = W * 0.5;
    const originY = H * 0.48;

    const petalPalette = ['#E8B0BE', '#F6CFD8', '#D88299', '#FAE2E8'];
    const foilPalette = ['#E6C174', '#B88735', '#7B1D33', '#FFF0BA'];

    for (let i = 0; i < 96; i += 1) {
      const isPetal = i % 3 !== 0;
      const palette = isPetal ? petalPalette : foilPalette;
      const angle = (Math.PI * 2 * i) / 96 + (Math.random() - 0.5) * 0.35;
      const speed = 3 + Math.random() * 8.4;

      particlesRef.current.push({
        x: originX + (Math.random() - 0.5) * Math.min(44, W * 0.14),
        y: originY + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.4,
        gravity: isPetal ? 0.048 : 0.085,
        size: isPetal ? 5 + Math.random() * 4.8 : 3.8 + Math.random() * 3.8,
        color: palette[Math.floor(Math.random() * palette.length)],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.18,
        flipAngle: Math.random() * Math.PI,
        vFlip: 0.08 + Math.random() * 0.14,
        swayPhase: Math.random() * 6,
        isPetal,
        isSpark: false,
        decay: isPetal ? 0.0068 : 0.0082,
        life: 1.2 + Math.random() * 0.85,
      });
    }

    for (let s = 0; s < 30; s += 1) {
      const angle = (Math.PI * 2 * s) / 30;
      const speed = 5.2 + Math.random() * 6.8;
      particlesRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        gravity: 0.04,
        size: 1.6 + Math.random() * 2,
        color: '#FFF4C8',
        rot: 0,
        vrot: 0,
        flipAngle: 0,
        vFlip: 0,
        swayPhase: 0,
        isPetal: false,
        isSpark: true,
        decay: 0.022,
        life: 0.85 + Math.random() * 0.35,
      });
    }
  }, []);

  const completeUnroll = useCallback(() => {
    if (isRevealed) return;
    animRef.current?.stop();
    setIsRevealed(true);
    triggerBlastExplosion();

    animRef.current = animate(unrollProgress, 1, {
      type: 'spring',
      stiffness: 165,
      damping: 18,
      mass: 0.95,
    });
  }, [isRevealed, triggerBlastExplosion, unrollProgress]);

  const handlePointerDown = (e) => {
    if (isRevealed) return;
    e.preventDefault();
    animRef.current?.stop();
    setIsDragging(true);

    dragStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      baseProgress: unrollProgress.get(),
      maxMoved: 0,
    };

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Synthetic event fallback
    }
  };

  const handlePointerMove = (e) => {
    if (!isDragging || isRevealed || !dragStateRef.current) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    dragStateRef.current.maxMoved = Math.max(dragStateRef.current.maxMoved, Math.hypot(dx, dy));

    const pullRatio = Math.max(0, dy) / (scrollMaxHeight * 0.82);
    const nextProgress = Math.min(1, dragStateRef.current.baseProgress + pullRatio);
    unrollProgress.set(nextProgress);

    if (nextProgress >= UNLOCK_THRESHOLD) {
      setIsDragging(false);
      dragStateRef.current = null;
      completeUnroll();
    }
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    const info = dragStateRef.current;
    setIsDragging(false);
    dragStateRef.current = null;

    if (isRevealed) return;

    if (!info || info.maxMoved < 8 || unrollProgress.get() >= UNLOCK_THRESHOLD) {
      completeUnroll();
    } else {
      animRef.current = animate(unrollProgress, 0, {
        type: 'spring',
        stiffness: 280,
        damping: 22,
      });
    }
  };

  return (
    <div
      ref={stageRef}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '720px',
        marginInline: 'auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingBottom: '1.25rem',
      }}
    >
      {/* Celebratory Blast Shower & Tumbling Confetti Overlay */}
      <canvas
        ref={confettiCanvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-50px -24px',
          width: 'calc(100% + 48px)',
          height: 'calc(100% + 100px)',
          pointerEvents: 'none',
          zIndex: 20,
        }}
      />

      {/* Top Calendar Crest & Section Header */}
      <div style={{ marginBottom: '0.5rem' }}>
        <OrnamentalCrest type="calendar" />
      </div>

      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 'clamp(0.54rem, 0.48rem + 0.25vw, 0.76rem)',
          fontWeight: 500,
          letterSpacing: '0.32em',
          textTransform: 'uppercase',
          color: '#7A545D',
          marginBottom: '0.28rem',
          textAlign: 'center',
        }}
      >
        SAVE THE DATE
      </p>

      <h2
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(1.75rem, 1.35rem + 2vw, 3.1rem)',
          fontWeight: 500,
          color: '#5C1B2D',
          lineHeight: 1.12,
          marginBottom: 'clamp(1.1rem, 2.8vw, 1.85rem)',
          textAlign: 'center',
        }}
      >
        Pull to Reveal
      </h2>

      {/* FULL-RESPONSIVE SCROLL KEEPSAKE (fits smoothly from 240px micro phones to 4K monitors) */}
      <div
        style={{
          width: 'min(94vw, 500px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
          zIndex: 10,
        }}
      >
        {/* Expanding Radiant Golden Shockwave Halo behind Scroll right on Blast Open */}
        {isRevealed && (
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.4, opacity: 0.75 }}
            animate={{ scale: 1.55, opacity: 0 }}
            transition={{ duration: 0.9, ease: LUXURY_EASE }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: 'min(76vw, 320px)',
              height: 'min(76vw, 320px)',
              transform: 'translate(-50%, -50%)',
              borderRadius: '9999px',
              background:
                'radial-gradient(circle, rgba(245, 214, 148, 0.55) 0%, rgba(235, 168, 184, 0.25) 45%, transparent 72%)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
        )}

        {/* Top Turned Antique-Gold Scroll Rod (sits cleanly OVER paper edge so paper emerges from beneath) */}
        <GoldScrollRod shimmer={!isRevealed} />

        {/* Parchment Body: tucked strictly INSIDE brass collar shoulders & tucked -8px behind BOTH rods */}
        <motion.div
          style={{
            width: 'calc(100% - clamp(52px, 11vw, 72px))',
            height: scrollBodyHeight,
            opacity: scrollBodyOpacity,
            marginTop: '-8px',
            overflow: 'hidden',
            position: 'relative',
            zIndex: 4,
            background:
              'linear-gradient(90deg, #EDE0DE 0%, #FCF7F5 6%, #FFFDFC 50%, #FCF7F5 94%, #EDE0DE 100%)',
            boxShadow:
              '0 28px 65px rgba(72, 28, 42, 0.18), 0 10px 24px rgba(120, 80, 40, 0.12), inset 0 26px 26px -12px rgba(62, 32, 14, 0.34), inset 0 -26px 26px -12px rgba(62, 32, 14, 0.32)',
            borderLeft: '1px solid rgba(168, 126, 68, 0.42)',
            borderRight: '1px solid rgba(168, 126, 68, 0.42)',
          }}
        >
          {/* Ambient Luminous Paper Glint Sweep when Revealed */}
          {isRevealed && (
            <motion.div
              aria-hidden="true"
              initial={{ x: '-120%' }}
              animate={{ x: '220%' }}
              transition={{ duration: 1.4, delay: 0.2, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                inset: 0,
                width: '40%',
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255, 246, 224, 0.52) 50%, transparent 100%)',
                transform: 'skewX(-18deg)',
                pointerEvents: 'none',
                zIndex: 5,
              }}
            />
          )}

          {/* Fixed-height fluid inner editorial scroll card */}
          <div
            style={{
              width: '100%',
              height: `${scrollMaxHeight}px`,
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(1.25rem, 3.8vw, 2.2rem) clamp(1rem, 3.6vw, 1.95rem)',
              textAlign: 'center',
              userSelect: 'none',
            }}
          >
            {/* Delicate Double Architectural Inner Frame */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 'clamp(9px, 2.2vw, 15px)',
                border: '1px solid rgba(122, 46, 64, 0.3)',
                pointerEvents: 'none',
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 'clamp(13px, 3vw, 20px)',
                border: '1px solid rgba(184, 139, 74, 0.32)',
                pointerEvents: 'none',
              }}
            />

            {/* Authentic Watercolor Rose Blossom Branches at Top-Left & Bottom-Right Corners */}
            <img
              src={floralCornerImg}
              alt=""
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '8px',
                left: '8px',
                width: 'clamp(56px, 18vw, 128px)',
                height: 'auto',
                mixBlendMode: 'multiply',
                opacity: 0.42,
                pointerEvents: 'none',
                WebkitMaskImage: 'radial-gradient(circle at top left, black 45%, transparent 90%)',
                maskImage: 'radial-gradient(circle at top left, black 45%, transparent 90%)',
              }}
            />
            <img
              src={floralCornerImg}
              alt=""
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: '8px',
                right: '8px',
                width: 'clamp(60px, 19vw, 136px)',
                height: 'auto',
                transform: 'rotate(180deg)',
                mixBlendMode: 'multiply',
                opacity: 0.42,
                pointerEvents: 'none',
                WebkitMaskImage: 'radial-gradient(circle at top left, black 45%, transparent 90%)',
                maskImage: 'radial-gradient(circle at top left, black 45%, transparent 90%)',
              }}
            />

            {/* Staggered Premium Entrance Choreography Inside Unrolled Card */}
            <motion.div
              initial={false}
              animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0.9, y: 6 }}
              transition={{ duration: 0.5, delay: 0.12, ease: LUXURY_EASE }}
              style={{ position: 'relative', zIndex: 2, marginBottom: 'clamp(0.45rem, 1.5vw, 0.85rem)' }}
            >
              <GaneshaLineCrest />
            </motion.div>

            <motion.p
              initial={false}
              animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0.85, y: 8 }}
              transition={{ duration: 0.52, delay: 0.18, ease: LUXURY_EASE }}
              style={{
                position: 'relative',
                zIndex: 2,
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.6rem, 0.52rem + 0.35vw, 0.78rem)',
                fontWeight: 500,
                letterSpacing: '0.32em',
                color: '#7A545D',
                textTransform: 'uppercase',
                marginBottom: 'clamp(0.22rem, 0.8vw, 0.45rem)',
              }}
            >
              {dayLabel}
            </motion.p>

            <motion.h3
              initial={false}
              animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0.9, scale: 0.94 }}
              transition={{ duration: 0.65, delay: 0.24, ease: LUXURY_EASE }}
              style={{
                position: 'relative',
                zIndex: 2,
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.8rem, 2.2rem + 3vw, 5.2rem)',
                fontWeight: 600,
                color: '#631D30',
                lineHeight: 0.92,
                marginBottom: 'clamp(0.18rem, 0.7vw, 0.35rem)',
                textShadow: '0 2px 12px rgba(99, 29, 48, 0.08)',
              }}
            >
              {dateDay}
            </motion.h3>

            <motion.p
              initial={false}
              animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0.85, y: 8 }}
              transition={{ duration: 0.55, delay: 0.3, ease: LUXURY_EASE }}
              style={{
                position: 'relative',
                zIndex: 2,
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: 'clamp(1.5rem, 1.2rem + 1.4vw, 2.65rem)',
                fontWeight: 500,
                color: '#631D30',
                lineHeight: 1.15,
                marginBottom: 'clamp(0.18rem, 0.7vw, 0.35rem)',
              }}
            >
              {dateMonth}
            </motion.p>

            <motion.p
              initial={false}
              animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0.85, y: 8 }}
              transition={{ duration: 0.55, delay: 0.35, ease: LUXURY_EASE }}
              style={{
                position: 'relative',
                zIndex: 2,
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.72rem, 0.65rem + 0.35vw, 0.92rem)',
                fontWeight: 500,
                letterSpacing: '0.38em',
                color: '#7A545D',
                marginBottom: 'clamp(0.65rem, 2vw, 1.2rem)',
              }}
            >
              {dateYear}
            </motion.p>

            <motion.p
              initial={false}
              animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0.8, y: 8 }}
              transition={{ duration: 0.55, delay: 0.42, ease: LUXURY_EASE }}
              style={{
                position: 'relative',
                zIndex: 2,
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.6rem, 0.54rem + 0.25vw, 0.82rem)',
                fontWeight: 500,
                color: '#634A51',
                lineHeight: 1.45,
                maxWidth: '90%',
              }}
            >
              {ceremonyDetails}
            </motion.p>
          </div>
        </motion.div>

        {/* Interactive Bottom Turned Gold Rod (overlaps bottom edge seamlessly) + Crimson Tassel */}
        <motion.div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              completeUnroll();
            }
          }}
          aria-label="Pull down or tap the gold scroll rod and crimson tassel to reveal the wedding date"
          style={{
            width: '100%',
            marginTop: bottomRodOverlapY,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            touchAction: isRevealed ? 'pan-y' : 'none',
            cursor: isRevealed ? 'default' : isDragging ? 'grabbing' : 'grab',
            userSelect: 'none',
            position: 'relative',
            zIndex: 8,
          }}
        >
          <GoldScrollRod isBottom shimmer={!isRevealed} />
          <CrimsonScrollTassel isDragging={isDragging} elasticStretch={elasticStretch} />
        </motion.div>

        {/* Prompt Below Tassel Before Opening */}
        {!isRevealed && (
          <motion.div
            style={{
              opacity: hintOpacity,
              marginTop: '0.45rem',
              textAlign: 'center',
              pointerEvents: 'none',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.56rem, 0.5rem + 0.2vw, 0.66rem)',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#8B6870',
              }}
            >
              Drag Tassel Down To Unroll ↓
            </p>
          </motion.div>
        )}

        {/* Revealed Summary Capsule Below Tassel (wraps gracefully cleanly on micro-phones too) */}
        {isRevealed && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.35, ease: LUXURY_EASE }}
            style={{
              marginTop: '0.75rem',
              padding: '0.5rem clamp(0.85rem, 3vw, 1.55rem)',
              maxWidth: '92vw',
              background: 'rgba(255, 252, 252, 0.94)',
              border: '1px solid rgba(166, 126, 62, 0.3)',
              borderRadius: '9999px',
              boxShadow: '0 8px 22px rgba(84, 34, 48, 0.1)',
              textAlign: 'center',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.62rem, 0.56rem + 0.22vw, 0.8rem)',
                fontWeight: 500,
                color: '#5C1B2D',
                letterSpacing: '0.03em',
              }}
            >
              {footerNote}
            </span>
          </motion.div>
        )}
      </div>
    </div>
  );
}
