import React, { useEffect, useRef } from 'react';

const PETAL_PALETTES = [
  // Blush Rose Petal
  { tip: '#FCE3EA', mid: '#E895AE', base: '#FFF6F8', vein: 'rgba(196, 98, 130, 0.22)' },
  // Creamy Mogra / Jasmine Petal (stands out gently on both Cream & Royal Blue)
  { tip: '#FFFDF7', mid: '#F2E5C8', base: '#E4C78D', vein: 'rgba(184, 139, 74, 0.18)' },
  // Powder-Blue Wedding Blossom Petal
  { tip: '#F2F8FE', mid: '#B2D1EE', base: '#FAFBFD', vein: 'rgba(65, 118, 178, 0.2)' },
  // Champagne Peach Rose Petal
  { tip: '#FFF3E2', mid: '#E9BD87', base: '#FFFBF2', vein: 'rgba(176, 122, 62, 0.2)' },
];

function createPetal(width, height, randomY = false, laneIndex = 0, totalLanes = 1) {
  const palette = PETAL_PALETTES[Math.floor(Math.random() * PETAL_PALETTES.length)];
  const depth = 0.55 + Math.random() * 0.45; // 0.55 (far/delicate) -> 1.0 (near)
  const laneWidth = width / Math.max(1, totalLanes);
  const laneCenter = (laneIndex + 0.15 + Math.random() * 0.7) * laneWidth;

  return {
    x: laneCenter,
    y: randomY ? Math.random() * height : -20 - Math.random() * (height * 0.14),
    baseSize: (9 + Math.random() * 5.5) * (0.78 + depth * 0.32),
    vy: (0.48 + Math.random() * 0.55) * (0.75 + depth * 0.35),
    swayAmp: 16 + Math.random() * 28,
    swayFreq: 0.008 + Math.random() * 0.01,
    swayPhase: Math.random() * Math.PI * 2,
    yaw: Math.random() * Math.PI * 2,
    vyaw: (Math.random() - 0.5) * 0.018,
    pitch: Math.random() * Math.PI * 2,
    vpitch: 0.014 + Math.random() * 0.022,
    alpha: (0.45 + Math.random() * 0.3) * depth,
    shapeVariant: Math.floor(Math.random() * 3),
    palette,
  };
}

/**
 * Draw a natural botanical flower petal with soft watercolor fill, subtle curl shadow, and center vein.
 */
function drawRealisticPetal(ctx, p, fadeAlpha) {
  const s = p.baseSize;
  const tiltScaleY = 0.32 + 0.68 * Math.abs(Math.cos(p.pitch));

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.yaw);
  ctx.scale(1, tiltScaleY);
  ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha * fadeAlpha));

  ctx.beginPath();
  if (p.shapeVariant === 0) {
    // Heart-notched rose petal
    ctx.moveTo(0, s * 0.72);
    ctx.bezierCurveTo(-s * 0.85, s * 0.38, -s * 0.92, -s * 0.52, -s * 0.18, -s * 0.72);
    ctx.quadraticCurveTo(0, -s * 0.58, s * 0.18, -s * 0.72);
    ctx.bezierCurveTo(s * 0.92, -s * 0.52, s * 0.85, s * 0.38, 0, s * 0.72);
  } else if (p.shapeVariant === 1) {
    // Teardrop / mogra blossom petal
    ctx.moveTo(0, s * 0.78);
    ctx.bezierCurveTo(-s * 0.68, s * 0.3, -s * 0.64, -s * 0.45, 0, -s * 0.8);
    ctx.bezierCurveTo(s * 0.64, -s * 0.45, s * 0.68, s * 0.3, 0, s * 0.78);
  } else {
    // Slightly curled asymmetric rose petal
    ctx.moveTo(0, s * 0.72);
    ctx.bezierCurveTo(-s * 0.78, s * 0.42, -s * 0.86, -s * 0.38, -s * 0.08, -s * 0.74);
    ctx.bezierCurveTo(s * 0.76, -s * 0.58, s * 0.84, s * 0.28, 0, s * 0.72);
  }
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, s * 0.75, 0, -s * 0.8);
  grad.addColorStop(0, p.palette.base);
  grad.addColorStop(0.55, p.palette.mid);
  grad.addColorStop(1, p.palette.tip);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.strokeStyle = p.palette.vein;
  ctx.lineWidth = 0.65;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.56);
  ctx.quadraticCurveTo(s * 0.06, 0, 0, -s * 0.52);
  ctx.stroke();

  ctx.restore();
}

/**
 * Subtle, Airy, Site-Wide Falling Wedding Petals (Pushpa-Varsha)
 * Intentionally sparse & organic so petals enhance the royal atmosphere without cluttering text.
 */
export function GlobalPetalShower() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const getTargetCount = (w) => {
      if (w < 640) return 11;
      if (w < 1024) return 17;
      if (w < 1600) return 22;
      return 26;
    };

    const targetCount = getTargetCount(width);
    const petals = Array.from({ length: targetCount }, (_, idx) =>
      createPetal(width, height, true, idx, targetCount)
    );

    const resize = () => {
      const prevWidth = width || window.innerWidth;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prevWidth !== width) {
        const scaleX = width / prevWidth;
        for (let i = 0; i < petals.length; i += 1) {
          petals[i].x *= scaleX;
        }
      }
    };

    resize();

    let rafId = null;
    let frameTick = 0;

    const renderFrame = () => {
      if (!document.hidden) {
        frameTick += 1;
        ctx.clearRect(0, 0, width, height);

        const desired = getTargetCount(width);
        while (petals.length < desired) {
          petals.push(createPetal(width, height, false, petals.length, desired));
        }
        if (petals.length > desired) {
          petals.length = desired;
        }

        for (let i = 0; i < petals.length; i += 1) {
          const p = petals[i];
          p.y += p.vy;
          p.x += Math.sin(frameTick * p.swayFreq + p.swayPhase) * (p.swayAmp * 0.015);
          p.yaw += p.vyaw;
          p.pitch += p.vpitch;

          // Wrap horizontally gently
          if (p.x < -30) p.x = width + 24;
          if (p.x > width + 30) p.x = -24;

          // Respawn cleanly in the same horizontal lane to keep even full-screen distribution
          if (p.y > height + 30) {
            petals[i] = createPetal(width, height, false, i, desired);
            continue;
          }

          // Smooth top & bottom edge opacity fades across full viewport
          let fadeAlpha = 1;
          if (p.y < height * 0.03) {
            fadeAlpha = Math.max(0, p.y / (height * 0.03));
          } else if (p.y > height * 0.9) {
            fadeAlpha = Math.max(0, (height - p.y) / (height * 0.1));
          }

          drawRealisticPetal(ctx, p, fadeAlpha);
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    window.addEventListener('resize', resize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 35,
      }}
    />
  );
}

