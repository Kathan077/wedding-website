import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { LUXURY_EASE } from '../styles/motionTokens';

/**
 * Engraved Antique-Gold Architectural Corner Filigree (Sits cleanly inside inner border, zero line overlap)
 */
function EngravedGoldCorner({ position }) {
  const transforms = {
    'top-left': 'none',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)',
  };
  const coords = {
    'top-left': { top: 'clamp(26px, 3.2vw, 39px)', left: 'clamp(24px, 3.4vw, 43px)' },
    'top-right': { top: 'clamp(26px, 3.2vw, 39px)', right: 'clamp(24px, 3.4vw, 43px)' },
    'bottom-left': { bottom: 'clamp(26px, 3.2vw, 39px)', left: 'clamp(24px, 3.4vw, 43px)' },
    'bottom-right': { bottom: 'clamp(26px, 3.2vw, 39px)', right: 'clamp(24px, 3.4vw, 43px)' },
  };

  return (
    <svg
      viewBox="0 0 44 44"
      aria-hidden="true"
      style={{
        position: 'absolute',
        ...coords[position],
        width: 'clamp(22px, 3.4vw, 34px)',
        height: 'auto',
        transform: transforms[position],
        pointerEvents: 'none',
        zIndex: 9,
      }}
    >
      <path d="M2 30 L2 2 L30 2" fill="none" stroke="rgba(197, 155, 95, 0.72)" strokeWidth="1.2" />
      <path d="M2 16 Q13 13 16 2" fill="none" stroke="rgba(223, 190, 130, 0.85)" strokeWidth="1.05" />
      <circle cx="8" cy="8" r="1.8" fill="#C59B5F" />
      <circle cx="30" cy="2" r="1.4" fill="#DFBE82" />
      <circle cx="2" cy="30" r="1.4" fill="#DFBE82" />
    </svg>
  );
}

/**
 * Top & Bottom Center Keystone Finial (Floats cleanly inside broken double-border opening; transparent interior)
 */
function FrameKeystoneOrnament({ position }) {
  const isBottom = position === 'bottom';
  return (
    <svg
      viewBox="0 0 64 20"
      aria-hidden="true"
      style={{
        position: 'absolute',
        left: '50%',
        transform: `translate(-50%, ${isBottom ? '50%' : '-50%'}) ${isBottom ? 'scaleY(-1)' : ''}`,
        top: isBottom ? undefined : 'clamp(19px, 2.45vw, 29.5px)',
        bottom: isBottom ? 'clamp(19px, 2.45vw, 29.5px)' : undefined,
        width: 'clamp(42px, 6.2vw, 58px)',
        height: 'auto',
        pointerEvents: 'none',
        zIndex: 9,
      }}
    >
      <circle cx="8" cy="10" r="1.7" fill="#C59B5F" />
      <line x1="13" y1="10" x2="21" y2="10" stroke="#DFBE82" strokeWidth="1.15" strokeLinecap="round" />
      <path
        d="M32 3 L38 10 L32 17 L26 10 Z"
        fill="none"
        stroke="#C59B5F"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="10" r="2.1" fill="#DFBE82" />
      <line x1="43" y1="10" x2="51" y2="10" stroke="#DFBE82" strokeWidth="1.15" strokeLinecap="round" />
      <circle cx="56" cy="10" r="1.7" fill="#C59B5F" />
    </svg>
  );
}

/**
 * Engraved Intertwined Gold Wedding Rings Seal (Classy editorial alternative to SaaS pill icons)
 */
function EngravedRingsSeal() {
  return (
    <svg viewBox="0 0 38 20" style={{ width: '28px', height: '15px', display: 'block' }} aria-hidden="true">
      <circle cx="14" cy="10" r="6.5" fill="none" stroke="#9E7332" strokeWidth="1.35" />
      <circle cx="24" cy="10" r="6.5" fill="none" stroke="#134A87" strokeWidth="1.25" />
      <circle cx="19" cy="4.2" r="1.4" fill="#B88B4A" />
    </svg>
  );
}

/**
 * Delicate Wing Floral Divider for 3-Zone Editorial Reveal
 */
function WingOrnamentDivider() {
  return (
    <svg viewBox="0 0 80 18" style={{ width: '64px', height: '14px', display: 'block', margin: '0.55rem auto' }} aria-hidden="true">
      <line x1="2" y1="9" x2="28" y2="9" stroke="rgba(166,126,62,0.75)" strokeWidth="1" />
      <path d="M32 9 Q36 5 40 9 Q36 13 32 9 Z M48 9 Q44 5 40 9 Q44 13 48 9 Z" fill="none" stroke="#9E7332" strokeWidth="1.1" />
      <circle cx="40" cy="9" r="2.2" fill="#9E7332" />
      <line x1="52" y1="9" x2="78" y2="9" stroke="rgba(166,126,62,0.75)" strokeWidth="1" />
    </svg>
  );
}

/**
 * Pure-Vector Pro-Level Save-the-Date Keepsake Scratch Poster
 * - Zero external sticker images; 100% razor-sharp architectural SVG border & letterpress watermark
 * - Unclipped symmetrical borders across all viewports (240px Nokia to 4K Projector)
 * - 3-zone widescreen editorial reveal on laptop/desktop (>= 860px)
 */
export function ScratchCard({
  dayText,
  dateText,
  subText = 'Our forever begins.',
  ceremonyTime = '6:30 PM',
  venueLabel = 'Unjha, Gujarat',
  sideLabel = 'SHUBH VIVAH',
}) {
  const containerRef = useRef(null);
  const foilCanvasRef = useRef(null);
  const particleCanvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);
  const lastSizeRef = useRef({ w: 0, h: 0 });

  const [hasInteracted, setHasInteracted] = useState(false);
  const [scratchPct, setScratchPct] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);

  const paintFoil = useCallback(
    (force = false) => {
      const canvas = foilCanvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container || isRevealed) return;

      const width = Math.max(240, container.clientWidth);
      const height = Math.max(240, container.clientHeight);
      if (!force && lastSizeRef.current.w === width && lastSizeRef.current.h === height) {
        return;
      }
      lastSizeRef.current = { w: width, h: height };
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      const pCanvas = particleCanvasRef.current;
      if (pCanvas) {
        pCanvas.width = width * dpr;
        pCanvas.height = height * dpr;
      }

      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Mottled Royal Blue Watercolor Base
      const baseGrad = ctx.createLinearGradient(0, 0, width, height);
      baseGrad.addColorStop(0, '#10498A');
      baseGrad.addColorStop(0.5, '#195AA3');
      baseGrad.addColorStop(1, '#0E3F78');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      const clouds = [
        [width * 0.18, height * 0.25, width * 0.28, 'rgba(52, 126, 204, 0.42)'],
        [width * 0.52, height * 0.45, width * 0.34, 'rgba(84, 152, 222, 0.36)'],
        [width * 0.82, height * 0.32, width * 0.26, 'rgba(13, 56, 112, 0.48)'],
        [width * 0.35, height * 0.78, width * 0.32, 'rgba(11, 49, 98, 0.44)'],
        [width * 0.68, height * 0.72, width * 0.28, 'rgba(56, 130, 206, 0.34)'],
        [width * 0.12, height * 0.65, width * 0.22, 'rgba(92, 160, 228, 0.28)'],
      ];
      for (const [cx, cy, r, col] of clouds) {
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, col);
        g.addColorStop(1, 'rgba(20, 74, 138, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
      const titleSize = Math.max(22, Math.min(44, Math.round(width * 0.042)));
      ctx.font = `italic 400 ${titleSize}px "Cormorant Garamond", serif`;
      ctx.fillText('A little secret awaits', width / 2, height / 2 - 14);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      const subSize = Math.max(9.5, Math.min(13, Math.round(width * 0.013)));
      ctx.font = `500 ${subSize}px "Montserrat", sans-serif`;
      ctx.fillText('S C R A T C H   T O   R E V E A L', width / 2, height / 2 + 22);

      const lineW = Math.min(260, width * 0.34);
      ctx.strokeStyle = 'rgba(232, 203, 148, 0.78)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(width / 2 - lineW / 2, height / 2 + 44);
      ctx.lineTo(width / 2 + lineW / 2, height / 2 + 44);
      ctx.stroke();
    },
    [isRevealed]
  );

  useEffect(() => {
    paintFoil(true);
    const observer = new ResizeObserver(() => {
      if (!isRevealed) paintFoil(false);
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [paintFoil, isRevealed]);

  // Real-time flying metallic gold/blue foil dust particles
  useEffect(() => {
    const step = () => {
      const pCanvas = particleCanvasRef.current;
      if (pCanvas && particlesRef.current.length > 0) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const ctx = pCanvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, pCanvas.width / dpr, pCanvas.height / dpr);

        const alive = [];
        for (const p of particlesRef.current) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.16;
          p.rot += p.vrot;
          p.life -= 0.032;
          if (p.life > 0) {
            alive.push(p);
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
            ctx.restore();
          }
        }
        particlesRef.current = alive;
      } else if (pCanvas) {
        const ctx = pCanvas.getContext('2d');
        ctx.clearRect(0, 0, pCanvas.width, pCanvas.height);
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const spawnFoilFlakes = (x, y, count = 5) => {
    const colors = ['#DFBE82', '#F8E7BA', '#67A2E6', '#2162AB', '#FFFFFF'];
    for (let i = 0; i < count; i++) {
      particlesRef.current.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y + (Math.random() - 0.5) * 18,
        vx: (Math.random() - 0.5) * 3.6,
        vy: -Math.random() * 2.5 - 0.5,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.28,
        size: 2.5 + Math.random() * 4.5,
        life: 0.9 + Math.random() * 0.35,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  };

  const checkRevealProgress = useCallback(() => {
    const canvas = foilCanvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const { width, height } = canvas;

    const sx = Math.floor(width * 0.18);
    const sy = Math.floor(height * 0.18);
    const sw = Math.max(10, Math.floor(width * 0.64));
    const sh = Math.max(10, Math.floor(height * 0.64));

    const pixels = ctx.getImageData(sx, sy, sw, sh).data;
    let transparentCount = 0;
    const stride = 12;
    let totalSamples = 0;
    for (let i = 3; i < pixels.length; i += 4 * stride) {
      totalSamples++;
      if (pixels[i] < 45) transparentCount++;
    }
    if (totalSamples > 0) {
      const pct = Math.round((transparentCount / totalSamples) * 100);
      setScratchPct(pct);
      if (pct >= 36) {
        setIsRevealed(true);
      }
    }
  }, [isRevealed]);

  const scratchAt = (clientX, clientY) => {
    const canvas = foilCanvasRef.current;
    if (!canvas || isRevealed) return;
    const rect = canvas.getBoundingClientRect();
    const cssW = canvas.clientWidth || rect.width;
    const cssH = canvas.clientHeight || rect.height;
    const x = ((clientX - rect.left) / rect.width) * cssW;
    const y = ((clientY - rect.top) / rect.height) * cssH;

    const ctx = canvas.getContext('2d');
    const brushRadius = Math.max(26, Math.min(48, cssW * 0.045));

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushRadius * 2;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, brushRadius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    spawnFoilFlakes(x, y, 5);
    lastPointRef.current = { x, y };
  };

  const handlePointerDown = (e) => {
    if (isRevealed) return;
    setHasInteracted(true);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || isRevealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkRevealProgress();
  };

  return (
    <div style={{ width: '100%', position: 'relative' }}>
      <style>{`
        .scratch-keepsake-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
          align-items: center;
          width: 100%;
          max-width: 1080px;
          margin-inline: auto;
          text-align: center;
        }
        .scratch-side-wing {
          display: none;
        }
        @media (min-width: 860px) {
          .scratch-keepsake-grid {
            grid-template-columns: 1fr auto 1.4fr auto 1fr;
            gap: clamp(1rem, 2.5vw, 2.25rem);
          }
          .scratch-side-wing {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
          }
        }
      `}</style>

      {/* FULL-SCREEN-WIDTH TORN-EDGE WATERCOLOR POSTER BANNER */}
      <div
        ref={containerRef}
        style={{
          position: 'relative',
          width: '100%',
          minHeight: 'clamp(300px, 42vw, 450px)',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden',
          touchAction: 'none',
          background:
            'radial-gradient(ellipse at center, #FFFFFF 0%, #FAF5E9 58%, #EFE4CE 100%)',
        }}
      >
        {/* Torn Deckled Top Watercolor Edge */}
        <svg
          viewBox="0 0 1440 28"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: 'clamp(12px, 1.8vw, 22px)',
            zIndex: 12,
            pointerEvents: 'none',
          }}
        >
          <path
            d="M0,0 L1440,0 L1440,14 L1410,18 L1380,11 L1340,20 L1295,12 L1245,19 L1190,10 L1140,18 L1085,11 L1030,20 L975,12 L920,18 L865,10 L810,19 L755,11 L700,19 L645,12 L590,18 L535,10 L480,19 L425,11 L370,18 L315,12 L260,20 L205,11 L150,18 L95,10 L45,19 L0,13 Z"
            fill="var(--color-cream)"
          />
        </svg>

        {/* Torn Deckled Bottom Watercolor Edge */}
        <svg
          viewBox="0 0 1440 28"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: 'clamp(12px, 1.8vw, 22px)',
            zIndex: 12,
            pointerEvents: 'none',
          }}
        >
          <path
            d="M0,28 L1440,28 L1440,14 L1405,10 L1365,17 L1320,9 L1270,16 L1220,10 L1165,18 L1110,9 L1055,17 L1000,11 L945,18 L890,10 L835,17 L780,9 L725,18 L670,11 L615,17 L560,10 L505,18 L450,9 L395,17 L340,11 L285,18 L230,10 L175,17 L120,9 L65,18 L20,11 L0,16 Z"
            fill="var(--color-cream)"
          />
        </svg>

        {/* Unclipped Symmetrical Double Gold Frame (Cleanly split at top/bottom center for Keystone Finial) */}
        {[
          /* Outer vertical rails */
          { top: 'clamp(16px, 2.2vw, 26px)', bottom: 'clamp(16px, 2.2vw, 26px)', left: 'clamp(14px, 2.4vw, 30px)', width: '1.6px', background: 'rgba(197, 155, 95, 0.85)' },
          { top: 'clamp(16px, 2.2vw, 26px)', bottom: 'clamp(16px, 2.2vw, 26px)', right: 'clamp(14px, 2.4vw, 30px)', width: '1.6px', background: 'rgba(197, 155, 95, 0.85)' },
          /* Outer horizontal rails (split cleanly around center finial) */
          { top: 'clamp(16px, 2.2vw, 26px)', left: 'clamp(14px, 2.4vw, 30px)', right: 'calc(50% + clamp(24px, 3.6vw, 34px))', height: '1.6px', background: 'rgba(197, 155, 95, 0.85)' },
          { top: 'clamp(16px, 2.2vw, 26px)', right: 'clamp(14px, 2.4vw, 30px)', left: 'calc(50% + clamp(24px, 3.6vw, 34px))', height: '1.6px', background: 'rgba(197, 155, 95, 0.85)' },
          { bottom: 'clamp(16px, 2.2vw, 26px)', left: 'clamp(14px, 2.4vw, 30px)', right: 'calc(50% + clamp(24px, 3.6vw, 34px))', height: '1.6px', background: 'rgba(197, 155, 95, 0.85)' },
          { bottom: 'clamp(16px, 2.2vw, 26px)', right: 'clamp(14px, 2.4vw, 30px)', left: 'calc(50% + clamp(24px, 3.6vw, 34px))', height: '1.6px', background: 'rgba(197, 155, 95, 0.85)' },
          /* Inner vertical rails */
          { top: 'clamp(22px, 2.7vw, 33px)', bottom: 'clamp(22px, 2.7vw, 33px)', left: 'clamp(20px, 2.9vw, 37px)', width: '1px', background: 'rgba(223, 190, 130, 0.65)' },
          { top: 'clamp(22px, 2.7vw, 33px)', bottom: 'clamp(22px, 2.7vw, 33px)', right: 'clamp(20px, 2.9vw, 37px)', width: '1px', background: 'rgba(223, 190, 130, 0.65)' },
          /* Inner horizontal rails (split cleanly around center finial) */
          { top: 'clamp(22px, 2.7vw, 33px)', left: 'clamp(20px, 2.9vw, 37px)', right: 'calc(50% + clamp(24px, 3.6vw, 34px))', height: '1px', background: 'rgba(223, 190, 130, 0.65)' },
          { top: 'clamp(22px, 2.7vw, 33px)', right: 'clamp(20px, 2.9vw, 37px)', left: 'calc(50% + clamp(24px, 3.6vw, 34px))', height: '1px', background: 'rgba(223, 190, 130, 0.65)' },
          { bottom: 'clamp(22px, 2.7vw, 33px)', left: 'clamp(20px, 2.9vw, 37px)', right: 'calc(50% + clamp(24px, 3.6vw, 34px))', height: '1px', background: 'rgba(223, 190, 130, 0.65)' },
          { bottom: 'clamp(22px, 2.7vw, 33px)', right: 'clamp(20px, 2.9vw, 37px)', left: 'calc(50% + clamp(24px, 3.6vw, 34px))', height: '1px', background: 'rgba(223, 190, 130, 0.65)' },
        ].map((railStyle, idx) => (
          <div
            key={idx}
            aria-hidden="true"
            style={{
              position: 'absolute',
              pointerEvents: 'none',
              zIndex: 8,
              ...railStyle,
            }}
          />
        ))}

        {/* Pure-Vector Architectural Corner Scrolls & Top/Bottom Keystones */}
        <EngravedGoldCorner position="top-left" />
        <EngravedGoldCorner position="top-right" />
        <EngravedGoldCorner position="bottom-left" />
        <EngravedGoldCorner position="bottom-right" />
        <FrameKeystoneOrnament position="top" />
        <FrameKeystoneOrnament position="bottom" />

        {/* Subtle Embossed Letterpress Lotus Watermark Behind Revealed Date */}
        <svg
          viewBox="0 0 320 320"
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: 'clamp(220px, 32vw, 320px)',
            height: 'auto',
            opacity: 0.085,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          <g fill="none" stroke="#9E7332" strokeWidth="1.1">
            <circle cx="160" cy="160" r="144" strokeDasharray="3 5" />
            <circle cx="160" cy="160" r="118" />
            <circle cx="160" cy="160" r="82" />
            {Array.from({ length: 16 }).map((_, i) => (
              <path
                key={i}
                d="M160 20 Q174 52 160 82 Q146 52 160 20 Z"
                transform={`rotate(${i * 22.5} 160 160)`}
              />
            ))}
          </g>
        </svg>

        {/* REVEALED 3-ZONE EDITORIAL KEEPSAKE POSTER */}
        <motion.div
          animate={
            isRevealed
              ? { scale: [0.93, 1.02, 1], opacity: 1 }
              : { scale: 1, opacity: 1 }
          }
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          style={{
            width: '100%',
            padding: 'clamp(2.4rem, 5vw, 4rem) clamp(2rem, 4.5vw, 4.5rem)',
            userSelect: 'none',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <div className="scratch-keepsake-grid">
            {/* LEFT EDITORIAL WING (Laptop / Desktop >= 860px) */}
            <div className="scratch-side-wing">
              <p
                className="eyebrow-label"
                style={{
                  color: '#7D5B27',
                  fontWeight: 600,
                  letterSpacing: '0.24em',
                  fontSize: '0.64rem',
                }}
              >
                {sideLabel}
              </p>
              <WingOrnamentDivider />
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '1.08rem',
                  color: '#4E5663',
                  lineHeight: 1.45,
                }}
              >
                Two Souls,
                <br />
                One Sacred Journey
              </p>
            </div>

            {/* Left Sculpted Vertical Gold Hairline */}
            <div
              className="scratch-side-wing"
              aria-hidden="true"
              style={{
                width: '1px',
                height: '130px',
                background: 'linear-gradient(180deg, transparent 0%, rgba(166,126,62,0.6) 50%, transparent 100%)',
              }}
            />

            {/* CENTER MONUMENTAL DATE MEDALLION */}
            <div style={{ textAlign: 'center' }}>
              <p
                className="eyebrow-label"
                style={{
                  color: '#7D5B27',
                  fontWeight: 600,
                  letterSpacing: '0.28em',
                  marginBottom: '0.55rem',
                }}
              >
                {dayText}
              </p>
              <h3
                className="gold-shimmer-text"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2.2rem, 1.6rem + 2.6vw, 4rem)',
                  fontWeight: 600,
                  lineHeight: 1.08,
                  marginBottom: '0.55rem',
                  letterSpacing: '0.03em',
                }}
              >
                {dateText}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(1rem, 0.9rem + 0.45vw, 1.35rem)',
                  color: '#4E5663',
                }}
              >
                {subText}
              </p>

              {/* Classic Engraved Editorial Save-the-Date Seal (no SaaS pill chip) */}
              <motion.div
                initial={false}
                animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0.92, y: 0 }}
                style={{
                  marginTop: '1.25rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem',
                }}
              >
                <span
                  style={{
                    width: 'clamp(28px, 6vw, 48px)',
                    height: '1px',
                    background: 'linear-gradient(90deg, transparent 0%, rgba(166,126,62,0.8) 100%)',
                  }}
                />
                <EngravedRingsSeal />
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(0.62rem, 0.56rem + 0.22vw, 0.76rem)',
                    fontWeight: 600,
                    letterSpacing: '0.26em',
                    color: '#134A87',
                    textTransform: 'uppercase',
                  }}
                >
                  SAVE THE DATE
                </span>
                <span
                  style={{
                    width: 'clamp(28px, 6vw, 48px)',
                    height: '1px',
                    background: 'linear-gradient(90deg, rgba(166,126,62,0.8) 0%, transparent 100%)',
                  }}
                />
              </motion.div>
            </div>

            {/* Right Sculpted Vertical Gold Hairline */}
            <div
              className="scratch-side-wing"
              aria-hidden="true"
              style={{
                width: '1px',
                height: '130px',
                background: 'linear-gradient(180deg, transparent 0%, rgba(166,126,62,0.6) 50%, transparent 100%)',
              }}
            />

            {/* RIGHT EDITORIAL WING (Laptop / Desktop >= 860px) */}
            <div className="scratch-side-wing">
              <p
                className="eyebrow-label"
                style={{
                  color: '#7D5B27',
                  fontWeight: 600,
                  letterSpacing: '0.24em',
                  fontSize: '0.64rem',
                }}
              >
                HASTA MELAP · {ceremonyTime}
              </p>
              <WingOrnamentDivider />
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '1.08rem',
                  color: '#4E5663',
                  lineHeight: 1.45,
                }}
              >
                {venueLabel}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Interactive Mottled Royal Blue Watercolor Foil Canvas */}
        <AnimatePresence>
          {!isRevealed && (
            <motion.canvas
              ref={foilCanvasRef}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.75, ease: 'easeOut' } }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                display: 'block',
                cursor: 'grab',
                touchAction: 'none',
                zIndex: 4,
              }}
            />
          )}
        </AnimatePresence>

        {/* Gentle Animated Shimmer + Pointer Scratch Cue before first touch */}
        {!isRevealed && !hasInteracted && (
          <>
            <motion.div
              aria-hidden="true"
              animate={{ x: ['-120%', '220%'] }}
              transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                inset: 0,
                width: '32%',
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.16) 50%, transparent 100%)',
                transform: 'skewX(-18deg)',
                pointerEvents: 'none',
                zIndex: 5,
              }}
            />
            <motion.div
              aria-hidden="true"
              animate={{
                x: [-70, 70, -70],
                y: [8, -8, 8],
                opacity: [0.25, 0.9, 0.25],
              }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                bottom: 'clamp(34px, 5.5vw, 56px)',
                left: '50%',
                width: '26px',
                height: '26px',
                marginLeft: '-13px',
                borderRadius: '9999px',
                border: '1.5px solid rgba(248, 231, 186, 0.85)',
                background: 'radial-gradient(circle, rgba(248,231,186,0.45) 0%, transparent 72%)',
                boxShadow: '0 0 14px rgba(248, 231, 186, 0.55)',
                pointerEvents: 'none',
                zIndex: 6,
              }}
            />
          </>
        )}

        {/* Real-time Flying Foil Flakes Canvas */}
        <canvas
          ref={particleCanvasRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            display: 'block',
            pointerEvents: 'none',
            zIndex: 7,
          }}
        />
      </div>

      {/* Subtle Progress Indicator + Accessible Tap-to-Reveal below Poster */}
      {!isRevealed && (
        <div
          style={{
            marginTop: '1rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.45rem',
          }}
        >
          {scratchPct > 0 && (
            <div style={{ width: 'min(220px, 70%)' }}>
              <div
                style={{
                  height: '4px',
                  borderRadius: '999px',
                  background: 'rgba(19, 74, 135, 0.14)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${Math.min(100, Math.round((scratchPct / 36) * 100))}%`,
                    background: 'linear-gradient(90deg, #B88B4A, #134A87)',
                    transition: 'width 0.18s ease',
                  }}
                />
              </div>
            </div>
          )}

          <motion.button
            type="button"
            whileHover={{ x: 3 }}
            onClick={() => setIsRevealed(true)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'transparent',
              border: 'none',
              color: 'var(--color-royal-blue)',
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.62rem, 0.56rem + 0.2vw, 0.76rem)',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              padding: '0.4rem 0.75rem',
            }}
          >
            <span>OR TAP TO REVEAL</span>
            <ChevronRight size={14} />
          </motion.button>
        </div>
      )}
    </div>
  );
}
