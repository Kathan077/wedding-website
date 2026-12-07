import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { LUXURY_EASE } from '../styles/motionTokens';

/**
 * Deterministic scroll-triggered entrance that animates cleanly on refresh
 * and gently re-animates on scroll without jarring jumps.
 */
export function ScrollReveal({
  children,
  delay = 0,
  duration = 0.78,
  y = 32,
  scale = 0.97,
  className = '',
  style = {},
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.16 }}
      transition={{
        duration,
        delay,
        ease: LUXURY_EASE,
      }}
      className={className}
      style={{ willChange: 'transform, opacity', ...style }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered children container for ceremonial lists, names, and cards.
 */
export function ScrollStagger({ children, delayChildren = 0.06, staggerChildren = 0.1, style = {} }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren,
            staggerChildren,
          },
        },
      }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/**
 * Continuous scroll-linked parallax wrapper (works smoothly scrolling down and up).
 */
export function ParallaxScroll({
  children,
  offsetY = [-24, 24],
  scaleRange = [1, 1],
  rotateRange = [0, 0],
  style = {},
  className = '',
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const y = useTransform(smoothProgress, [0, 1], offsetY);
  const scale = useTransform(smoothProgress, [0, 1], scaleRange);
  const rotate = useTransform(smoothProgress, [0, 1], rotateRange);

  return (
    <div ref={ref} className={className} style={{ position: 'relative', ...style }}>
      <motion.div style={{ y, scale, rotate, willChange: 'transform' }}>
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Top luxury gold scroll progress hairline indicator.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2.5px',
        background: 'linear-gradient(90deg, #b88b4a 0%, #f1dba9 50%, #134a87 100%)',
        transformOrigin: '0% 50%',
        scaleX,
        zIndex: 60,
        pointerEvents: 'none',
      }}
    />
  );
}

