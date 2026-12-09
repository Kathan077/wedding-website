import React, { useEffect, useRef } from 'react';
import { useMotionValueEvent } from 'framer-motion';

const STRAND_COUNT = 44;

// Precompute deterministic multi-layer mulberry silk strand offsets so fringe looks organic and crisp
const SILK_STRANDS = Array.from({ length: STRAND_COUNT }, (_, i) => {
  const norm = (i / (STRAND_COUNT - 1)) * 2 - 1; // -1 .. +1
  const layer = i % 3; // 0 = deep shadow underlayer, 1 = mid crimson body, 2 = sunlit silk highlight
  const lengthBias = 1 - Math.abs(norm) * 0.08 + ((i * 7) % 5) * 0.012;
  const waveSeed = (i * 1.73) % (Math.PI * 2);
  return { norm, layer, lengthBias, waveSeed };
});

/**
 * Pure Procedural 60fps High-DPI Canvas Tassel & Braided Silk Cord ("લટકણ")
 * Renders zero raster images: draws a twisted silk-gold cord anchored into a brass collar,
 * faceted garnet bead with warm rim bounce, 7-pearl flared jhumka brass cap, and 44 layered
 * silk strands swaying with real spring-pendulum inertia & elastic tension.
 */
export function RealisticTasselCanvas({ unrollProgress, pullOffsetX, isDragging }) {
  const canvasRef = useRef(null);
  const pullProgressRef = useRef(0);
  const offsetXRef = useRef(0);
  const draggingRef = useRef(isDragging);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    draggingRef.current = isDragging;
  }, [isDragging]);

  useMotionValueEvent(unrollProgress, 'change', (v) => {
    pullProgressRef.current = v;
  });

  useMotionValueEvent(pullOffsetX, 'change', (v) => {
    offsetXRef.current = v;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let rafId = 0;
    const startTime = performance.now();
    let prevProgress = pullProgressRef.current;
    let prevX = offsetXRef.current;
    let pendulumAngle = 0;
    let pendulumVel = 0;
    let flareSpring = 0;
    let flareVel = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.02 },
    );
    observer.observe(canvas);

    const render = (now) => {
      rafId = requestAnimationFrame(render);
      if (!isVisibleRef.current) return;

      const W = canvas.clientWidth || 96;
      const H = canvas.clientHeight || 132;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(W * dpr);
      const targetH = Math.round(H * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const time = (now - startTime) * 0.001;
      const prog = pullProgressRef.current;
      const dx = offsetXRef.current;

      // Angular impulse from lateral finger drag + gentle breeze + spring return
      const dProg = prog - prevProgress;
      const vx = dx - prevX;
      prevProgress = prog;
      prevX = dx;

      const breezeTarget = Math.sin(time * 1.55) * 0.042 + Math.sin(time * 2.7) * 0.014;
      const targetAngle = draggingRef.current ? Math.max(-0.34, Math.min(0.34, -dx * 0.009)) : breezeTarget;
      const angleForce = (targetAngle - pendulumAngle) * 0.14 - vx * 0.014;
      pendulumVel = (pendulumVel + angleForce) * 0.88;
      pendulumAngle += pendulumVel;

      // Silk skirt subtly flares outward on snap release or fast pull motion
      const targetFlare = Math.min(0.45, Math.abs(dProg) * 6.5 + (draggingRef.current ? 0.08 : 0));
      const flareForce = (targetFlare - flareSpring) * 0.2;
      flareVel = (flareVel + flareForce) * 0.84;
      flareSpring += flareVel;

      // Elastic cord tension elongation when pulling before release
      const cordStretch = draggingRef.current ? Math.min(13, prog * 36) : Math.sin(flareSpring * 3) * 2;

      const cx = W * 0.5;
      const topY = 0;
      const cordLen = 33 + cordStretch;
      const knotX = cx + Math.sin(pendulumAngle) * cordLen;
      const knotY = topY + Math.cos(pendulumAngle) * cordLen;
      const ctrlX = cx + Math.sin(pendulumAngle * 0.45) * (cordLen * 0.5) - dx * 0.08;
      const ctrlY = cordLen * 0.5;

      // 1. Sculpted Top Brass Eyelet Ring & Wrapped Silk Collar Anchored to Rod Bottom
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, 3.2, 3.2, 0, Math.PI * 2);
      ctx.strokeStyle = '#DFBE72';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = '#5C1223';
      ctx.beginPath();
      ctx.roundRect(cx - 2.6, 4.5, 5.2, 3.6, 1.5);
      ctx.fill();
      ctx.restore();

      // 2. Twisted Two-Tone Silk-and-Gold Braided Cord along Live Curved Path
      ctx.save();
      ctx.shadowColor = 'rgba(54, 14, 24, 0.26)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetY = 2;

      ctx.beginPath();
      ctx.moveTo(cx, 6);
      ctx.quadraticCurveTo(ctrlX, ctrlY, knotX, knotY);
      ctx.strokeStyle = '#581122';
      ctx.lineWidth = 2.8;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Woven sheen thread spiraled lightly down cord
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.moveTo(cx, 6);
      ctx.quadraticCurveTo(ctrlX, ctrlY, knotX, knotY);
      ctx.strokeStyle = '#A8354E';
      ctx.lineWidth = 1.15;
      ctx.setLineDash([2.5, 2.5]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Rotate bead, ornate brass jhumka bell, and flowing skirt around live cord anchor
      ctx.save();
      ctx.translate(knotX, knotY);
      ctx.rotate(-pendulumAngle * 0.85);

      // 3. Faceted Deep Ruby-Garnet Bead with Studio Specular + Gold Bounce Rim
      const beadY = 5.5;
      const beadR = 6.2;
      ctx.save();
      ctx.shadowColor = 'rgba(54, 14, 24, 0.28)';
      ctx.shadowBlur = 5;
      ctx.shadowOffsetY = 2;

      const beadGrad = ctx.createRadialGradient(-2.1, beadY - 2.2, 0.8, 0, beadY, beadR);
      beadGrad.addColorStop(0, '#E37A8F');
      beadGrad.addColorStop(0.28, '#982039');
      beadGrad.addColorStop(0.76, '#570C1D');
      beadGrad.addColorStop(1, '#31040D');
      ctx.fillStyle = beadGrad;
      ctx.beginPath();
      ctx.arc(0, beadY, beadR, 0, Math.PI * 2);
      ctx.fill();

      // Tiny crisp specular catchlight + warm gold rim reflection from bell below
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(255, 232, 238, 0.88)';
      ctx.beginPath();
      ctx.ellipse(-2.1, beadY - 2.1, 1.8, 1.1, -0.55, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(246, 214, 140, 0.45)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(0, beadY, beadR - 0.5, 0.4, Math.PI - 0.4);
      ctx.stroke();
      ctx.restore();

      // 4. Flared Sculpted Antique-Brass Jhumka Bell Skirt Cap + 7 Micro-Gold Beads
      const capTopY = beadY + beadR - 1;
      const capBotY = capTopY + 12.5;

      ctx.save();
      ctx.shadowColor = 'rgba(54, 20, 12, 0.32)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 2;

      // Top collar ring above flared bell
      const collarGrad = ctx.createLinearGradient(-5.5, capTopY, 5.5, capTopY);
      collarGrad.addColorStop(0, '#7E5418');
      collarGrad.addColorStop(0.38, '#FFF0BE');
      collarGrad.addColorStop(0.75, '#C8963E');
      collarGrad.addColorStop(1, '#5D3C0C');
      ctx.fillStyle = collarGrad;
      ctx.beginPath();
      ctx.roundRect(-5.5, capTopY - 1, 11, 3.2, 1.6);
      ctx.fill();

      // Bell Dome Skirt
      const bellGrad = ctx.createLinearGradient(-10.5, capTopY, 10.5, capBotY);
      bellGrad.addColorStop(0, '#7C5216');
      bellGrad.addColorStop(0.28, '#E6BF6F');
      bellGrad.addColorStop(0.45, '#FFF6D8');
      bellGrad.addColorStop(0.72, '#BF8C36');
      bellGrad.addColorStop(1, '#583709');

      ctx.fillStyle = bellGrad;
      ctx.beginPath();
      ctx.moveTo(-4.8, capTopY + 1.8);
      ctx.quadraticCurveTo(-9.5, capTopY + 7.5, -10.8, capBotY);
      ctx.quadraticCurveTo(0, capBotY + 2.2, 10.8, capBotY);
      ctx.quadraticCurveTo(9.5, capTopY + 7.5, 4.8, capTopY + 1.8);
      ctx.closePath();
      ctx.fill();

      // Engraved gold hairline ring on bell
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(92, 56, 12, 0.45)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(-8.8, capBotY - 3.2);
      ctx.quadraticCurveTo(0, capBotY - 1.5, 8.8, capBotY - 3.2);
      ctx.stroke();

      // 7 miniature gleaming gold pearls rimming the bell edge
      for (let b = -3; b <= 3; b += 1) {
        const bx = b * 3.1;
        const by = capBotY + 0.6 + (1 - Math.abs(b) / 4) * 0.8;
        const pGrad = ctx.createRadialGradient(bx - 0.5, by - 0.5, 0.2, bx, by, 1.65);
        pGrad.addColorStop(0, '#FFF9E2');
        pGrad.addColorStop(0.55, '#DFB565');
        pGrad.addColorStop(1, '#784E12');
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(bx, by, 1.55, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 5. Lush 44-Strand Layered Mulberry Silk Fringe Skirt with Trailing Inertia
      const skirtLen = 49;
      const spreadFactor = 1 + flareSpring * 0.9;
      const trailingLag = -pendulumVel * 28;

      const drawStrandLayer = (targetLayer, strokeColor, lineWidth) => {
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = 'round';
        ctx.beginPath();

        for (const s of SILK_STRANDS) {
          if (s.layer !== targetLayer) continue;
          const sx = s.norm * 7.6;
          const sy = capBotY - 0.5;
          const ex = s.norm * 13.8 * spreadFactor + trailingLag + Math.sin(time * 2.1 + s.waveSeed) * 0.9;
          const ey = sy + skirtLen * s.lengthBias;
          const midX = (sx + ex) * 0.5 + trailingLag * 0.35 + Math.sin(time * 2.4 + s.waveSeed) * 0.75;
          const midY = (sy + ey) * 0.52;

          ctx.moveTo(sx, sy);
          ctx.quadraticCurveTo(midX, midY, ex, ey);
        }
        ctx.stroke();
      };

      // Soft ambient drop shadow beneath silk fringe
      ctx.save();
      ctx.shadowColor = 'rgba(54, 14, 24, 0.22)';
      ctx.shadowBlur = 7;
      ctx.shadowOffsetY = 3;
      drawStrandLayer(0, 'rgba(66, 12, 24, 0.92)', 1.25);
      ctx.restore();

      drawStrandLayer(1, 'rgba(118, 25, 44, 0.94)', 1.12);
      drawStrandLayer(2, 'rgba(176, 56, 80, 0.78)', 0.88);

      ctx.restore();
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        width: 'clamp(76px, 16vw, 96px)',
        height: 'clamp(112px, 23vw, 134px)',
        marginTop: '-3px',
        display: 'block',
        pointerEvents: 'none',
      }}
    />
  );
}

