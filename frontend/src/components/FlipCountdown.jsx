import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useCountdown } from '../hooks/useCountdown';

function getPreviousStep(valStr) {
  const num = Number.parseInt(valStr, 10);
  if (Number.isNaN(num)) return valStr;
  return String(num + 1).padStart(valStr.length, '0');
}

/**
 * Single Realistic Spiral Desk-Calendar Flip Card
 * - Viewport wake-up split-flap cascade across all 4 cards
 * - Continuous mechanical 3D two-stage flip with recoil bounce & brass ring rattle
 * - Tap/Click any card for an interactive manual calendar page flip
 * - Staggered sapphire satin shimmer & live seconds gold filament
 */
function CalendarFlipCard({ value, label, index, isSeconds = false }) {
  const cardWrapperRef = useRef(null);
  const isInView = useInView(cardWrapperRef, { once: true, amount: 0.35 });
  const hasTriggeredEntranceRef = useRef(false);

  const [flipState, setFlipState] = useState({
    curr: value,
    prev: getPreviousStep(value),
    flipId: 0,
  });

  if (value !== flipState.curr) {
    setFlipState({
      curr: value,
      prev: flipState.curr,
      flipId: flipState.flipId + 1,
    });
  }

  // Trigger a staggered wake-up page flip on all 4 cards when scrolled into view
  useEffect(() => {
    if (!isInView || hasTriggeredEntranceRef.current) return;
    hasTriggeredEntranceRef.current = true;
    const timer = setTimeout(() => {
      setFlipState((s) => ({
        curr: s.curr,
        prev: getPreviousStep(s.curr),
        flipId: s.flipId + 1,
      }));
    }, 180 + index * 140);
    return () => clearTimeout(timer);
  }, [isInView, index]);

  const handleManualFlip = () => {
    setFlipState((s) => ({
      curr: s.curr,
      prev: getPreviousStep(s.curr),
      flipId: s.flipId + 1,
    }));
  };

  const { curr, prev, flipId } = flipState;
  const shouldAnimate = flipId > 0;

  const digitStyle = {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(1.25rem, 0.8rem + 3vw, 3.85rem)',
    fontWeight: 500,
    lineHeight: 1,
    letterSpacing: '0.03em',
    fontVariantNumeric: 'tabular-nums',
    background: 'linear-gradient(180deg, #FFFFFF 0%, #F5E8CC 65%, #DFBE82 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    filter: 'drop-shadow(0 2px 3px rgba(5, 18, 40, 0.45))',
    userSelect: 'none',
  };

  const topFaceBg =
    'linear-gradient(180deg, #1E5DA5 0%, #154B8A 68%, #0E376A 100%)';
  const bottomFaceBg =
    'linear-gradient(180deg, #0D3566 0%, #134784 48%, #1B589C 100%)';

  const secProgressPct = isSeconds
    ? Math.max(4, Math.min(100, ((60 - (Number.parseInt(curr, 10) || 0)) / 60) * 100))
    : 0;

  return (
    <motion.div
      ref={cardWrapperRef}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      onClick={handleManualFlip}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      title="Tap to flip page"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'clamp(0.5rem, 1.3vw, 1.15rem)',
        position: 'relative',
        paddingTop: 'clamp(8px, 1.2vw, 12px)',
        width: '100%',
        minWidth: 0,
        cursor: 'pointer',
      }}
    >
      {/* Physical Calendar Card Body + Brass Spiral Rings + Mechanical Settle */}
      <motion.div
        key={`recoil-${flipId}`}
        animate={shouldAnimate ? { y: [0, 0, 1.5, 0] } : { y: 0 }}
        transition={{
          duration: 0.48,
          times: [0, 0.44, 0.62, 1],
          ease: 'easeOut',
        }}
        style={{
          width: '100%',
          aspectRatio: '1 / 1.16',
          position: 'relative',
        }}
      >
        {/* Stacked Calendar Pages Thickness Layers Underneath */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: 'clamp(3px, 0.6vw, 6px)',
            right: 'clamp(3px, 0.6vw, 6px)',
            bottom: 'clamp(-7px, -0.7vw, -5px)',
            height: 'clamp(12px, 1.6vw, 18px)',
            borderRadius: '0 0 clamp(6px, 1.1vw, 13px) clamp(6px, 1.1vw, 13px)',
            background: '#DDD3BE',
            border: '1px solid rgba(184, 139, 74, 0.38)',
            boxShadow: '0 14px 28px -6px rgba(10, 32, 66, 0.28)',
            zIndex: 0,
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: 'clamp(2px, 0.3vw, 3px)',
            right: 'clamp(2px, 0.3vw, 3px)',
            bottom: 'clamp(-4px, -0.35vw, -3px)',
            height: 'clamp(10px, 1.4vw, 16px)',
            borderRadius: '0 0 clamp(7px, 1.1vw, 14px) clamp(7px, 1.1vw, 14px)',
            background: '#EFE7D6',
            border: '1px solid rgba(184, 139, 74, 0.45)',
            zIndex: 1,
          }}
        />

        {/* Twin Antique-Brass Spiral Binding Rings & Punched Eyelets at Top */}
        {[24, 76].map((leftPct) => (
          <motion.div
            key={`${leftPct}-${flipId}`}
            aria-hidden="true"
            animate={shouldAnimate ? { rotate: [0, 0, -3.5, 2.2, 0] } : { rotate: 0 }}
            transition={{ duration: 0.5, times: [0, 0.42, 0.58, 0.8, 1] }}
            style={{
              position: 'absolute',
              top: 'clamp(-11px, -1vw, -7px)',
              left: `${leftPct}%`,
              marginLeft: 'calc(clamp(6px, 1.1vw, 13px) / -2)',
              width: 'clamp(6px, 1.1vw, 13px)',
              height: 'clamp(14px, 2.5vw, 28px)',
              transformOrigin: '50% 85%',
              zIndex: 12,
              pointerEvents: 'none',
            }}
          >
            {/* Dark punched ring hole inside the calendar card top */}
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 'clamp(6px, 1.05vw, 12px)',
                height: 'clamp(6px, 1.05vw, 12px)',
                borderRadius: '9999px',
                background: 'radial-gradient(circle, #061A36 52%, #C59B5F 88%)',
                boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.65)',
              }}
            />
            {/* 3D Brushed Gold Ring Loop */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 'clamp(3.5px, 0.6vw, 7px)',
                height: 'clamp(11px, 2vw, 22px)',
                borderRadius: '9999px',
                background:
                  'linear-gradient(90deg, #8B6528 0%, #F7E4B6 42%, #DFBE82 65%, #73511B 100%)',
                boxShadow: '0 2px 4px rgba(10, 28, 56, 0.35)',
              }}
            />
          </motion.div>
        ))}

        {/* Main 3D Split-Flap Calendar Frame */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: 'clamp(10px, 1.4vw, 16px)',
            background: '#0D3566',
            boxShadow:
              '0 18px 36px -8px rgba(10, 34, 70, 0.38), inset 0 1px 0 rgba(255, 240, 200, 0.28)',
            border: '1.5px solid rgba(214, 178, 114, 0.72)',
            overflow: 'hidden',
            perspective: '880px',
            zIndex: 2,
          }}
        >
          {/* Subtle Inset Antique-Gold Inner Hairline Trim + Brass Corner Rivets */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 'clamp(5px, 0.8vw, 8px)',
              borderRadius: 'clamp(6px, 0.9vw, 10px)',
              border: '1px solid rgba(223, 190, 130, 0.34)',
              pointerEvents: 'none',
              zIndex: 9,
            }}
          />
          {[
            { bottom: 'clamp(9px, 1.3vw, 13px)', left: 'clamp(9px, 1.3vw, 13px)' },
            { bottom: 'clamp(9px, 1.3vw, 13px)', right: 'clamp(9px, 1.3vw, 13px)' },
          ].map((pos, rIdx) => (
            <span
              key={rIdx}
              aria-hidden="true"
              style={{
                position: 'absolute',
                ...pos,
                width: '3.5px',
                height: '3.5px',
                borderRadius: '9999px',
                background: '#DFBE82',
                opacity: 0.72,
                pointerEvents: 'none',
                zIndex: 9,
              }}
            />
          ))}

          {/* Live Bottom Edge Golden Time-Progress Filament inside Seconds Card */}
          {isSeconds && (
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: 'clamp(10px, 1.4vw, 15px)',
                right: 'clamp(10px, 1.4vw, 15px)',
                bottom: 'clamp(5px, 0.8vw, 8px)',
                height: '2px',
                background: 'rgba(223, 190, 130, 0.14)',
                borderRadius: '9999px',
                overflow: 'hidden',
                zIndex: 10,
                pointerEvents: 'none',
              }}
            >
              <motion.div
                animate={{ width: `${secProgressPct}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #B88B4A 0%, #FFF2CC 100%)',
                  boxShadow: '0 0 8px rgba(248, 224, 168, 0.75)',
                }}
              />
            </div>
          )}

          {/* Staggered Diagonal Gold Satin Sheen Sweep */}
          <motion.div
            aria-hidden="true"
            animate={{ x: ['-140%', '240%'] }}
            transition={{
              duration: 2.1,
              repeat: Infinity,
              repeatDelay: 3.6,
              delay: index * 0.34,
              ease: 'easeInOut',
            }}
            style={{
              position: 'absolute',
              top: '-20%',
              bottom: '-20%',
              width: '38%',
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 240, 200, 0.16) 50%, transparent 100%)',
              transform: 'skewX(-20deg)',
              pointerEvents: 'none',
              zIndex: 8,
            }}
          />

          {/* LAYER 1: Static TOP Half (shows NEW `curr` digit while old top folds away) */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '50%',
              background: topFaceBg,
              overflow: 'hidden',
              zIndex: 1,
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '200%',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <span style={digitStyle}>{curr}</span>
            </div>
            {/* Cast shadow lifted off newly revealed top half */}
            {shouldAnimate && (
              <motion.div
                key={`top-reveal-shadow-${flipId}`}
                initial={{ opacity: 0.52 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.32, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(4, 14, 32, 0.72) 0%, rgba(4, 14, 32, 0.2) 100%)',
                  pointerEvents: 'none',
                }}
              />
            )}
          </div>

          {/* LAYER 2: Static BOTTOM Half (holds `prev` digit until landing flap covers it) */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '50%',
              background: bottomFaceBg,
              overflow: 'hidden',
              zIndex: 1,
            }}
          >
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '200%',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <span style={digitStyle}>{shouldAnimate ? prev : curr}</span>
            </div>
          </div>

          {/* LAYER 3: Falling TOP Flap (`prev` digit rotating 0deg -> -90deg downward around center hinge) */}
          {shouldAnimate && (
            <motion.div
              key={`top-flap-${flipId}`}
              initial={{ rotateX: 0, opacity: 1 }}
              animate={{ rotateX: -90, opacity: [1, 1, 0] }}
              transition={{ duration: 0.25, times: [0, 0.9, 1], ease: [0.42, 0, 0.72, 1] }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '50%',
                background: topFaceBg,
                overflow: 'hidden',
                transformOrigin: '50% 100%',
                backfaceVisibility: 'hidden',
                zIndex: 4,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '200%',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <span style={digitStyle}>{prev}</span>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.58 }}
                transition={{ duration: 0.25 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 0%, rgba(4, 14, 30, 0.9) 100%)',
                  pointerEvents: 'none',
                }}
              />
            </motion.div>
          )}

          {/* LAYER 4: Landing BOTTOM Flap (`curr` digit rotating 90deg -> 0deg onto lower half) */}
          {shouldAnimate && (
            <motion.div
              key={`bot-flap-${flipId}`}
              initial={{ rotateX: 90, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              transition={{
                delay: 0.22,
                duration: 0.3,
                ease: [0.22, 1.2, 0.36, 1],
                opacity: { delay: 0.22, duration: 0.04 },
              }}
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '50%',
                background: bottomFaceBg,
                overflow: 'hidden',
                transformOrigin: '50% 0%',
                backfaceVisibility: 'hidden',
                zIndex: 5,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '200%',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <span style={digitStyle}>{curr}</span>
              </div>
              <motion.div
                initial={{ opacity: 0.48 }}
                animate={{ opacity: 0 }}
                transition={{ delay: 0.22, duration: 0.34 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(255, 244, 214, 0.42) 0%, transparent 72%)',
                  pointerEvents: 'none',
                }}
              />
            </motion.div>
          )}

          {/* Recessed Center Split-Flap Hinge Line */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: '50%',
              height: '2px',
              marginTop: '-1px',
              background: 'rgba(5, 16, 36, 0.68)',
              boxShadow: '0 1px 0 rgba(255, 236, 194, 0.14)',
              zIndex: 10,
              pointerEvents: 'none',
            }}
          />

          {/* Left & Right Mechanical Brushed-Brass Hinge Clasps */}
          {['left', 'right'].map((side) => (
            <div
              key={side}
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '50%',
                [side]: 0,
                transform: 'translateY(-50%)',
                width: 'clamp(5px, 0.6vw, 7px)',
                height: 'clamp(14px, 1.8vw, 20px)',
                borderRadius: side === 'left' ? '0 3px 3px 0' : '3px 0 0 3px',
                background: 'linear-gradient(180deg, #F5E0B0 0%, #B88B4A 55%, #73511B 100%)',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.45)',
                zIndex: 11,
                pointerEvents: 'none',
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Engraved Unit Label with Subtle Live Pulse on Seconds */}
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 'clamp(0.25rem, 0.5vw, 0.4rem)', whiteSpace: 'nowrap' }}>
        {isSeconds && (
          <motion.span
            aria-hidden="true"
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85] }}
            transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: 'clamp(4px, 0.45vw, 5.5px)',
              height: 'clamp(4px, 0.45vw, 5.5px)',
              borderRadius: '9999px',
              background: '#B88B4A',
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
        )}
        <span
          className="eyebrow-label"
          style={{
            fontSize: 'clamp(0.45rem, 0.35rem + 0.38vw, 0.82rem)',
            letterSpacing: 'clamp(0.08em, 0.22vw, 0.24em)',
            fontWeight: 600,
            color: '#134A87',
          }}
        >
          {label}
        </span>
      </div>
    </motion.div>
  );
}

/**
 * Realistic Luxury Spiral-Bound Split-Flap Wedding Calendar Countdown
 */
export function FlipCountdown({ targetIso }) {
  const { days, hours, minutes, seconds } = useCountdown(targetIso);

  const units = [
    { label: 'DAYS', value: days },
    { label: 'HOURS', value: hours },
    { label: 'MINUTES', value: minutes },
    { label: 'SECONDS', value: seconds, isSeconds: true },
  ];

  return (
    <div className="flip-countdown-grid">
      <style>{`
        .flip-countdown-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          align-items: stretch;
          gap: clamp(0.42rem, 2.2vw, 1.85rem);
          width: 100%;
          max-width: min(940px, 95vw);
          margin-inline: auto;
        }
        @media (max-width: 265px) {
          .flip-countdown-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.75rem 0.5rem;
          }
        }
      `}</style>
      {units.map((unit, idx) => (
        <CalendarFlipCard
          key={unit.label}
          value={unit.value}
          label={unit.label}
          index={idx}
          isSeconds={Boolean(unit.isSeconds)}
        />
      ))}
    </div>
  );
}
