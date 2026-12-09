import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ScrollIndicator } from '../components/ScrollIndicator';
import { FloatingGoldSparkles } from '../components/AmbientParticles';
import { LUXURY_EASE } from '../styles/motionTokens';

const TOTAL_FRAMES = 209;
const LOGO_FRAME_INDEX = 173; // frame_174.webp ("आ C" completed mandala emblem)
const FINALE_FRAME_INDEX = TOTAL_FRAMES - 1; // frame_209.webp ("Aaditya & Chandni" Wedding Invitation finale)
const PART1_FPS = 24; // Silky calm ~7.2s opening sequence (Frame 1 -> Emblem)
const PART2_FPS = 18; // Smooth ~1.95s finale bloom (Emblem -> Temple Couple)

function getFrameUrl(index) {
  const num = String(index + 1).padStart(3, '0');
  return `/hero-frames/frame_${num}.webp`;
}

function findNearestDecodedFrame(targetIndex, loadedFlags) {
  if (loadedFlags[targetIndex]) return targetIndex;
  for (let offset = 1; offset < TOTAL_FRAMES; offset += 1) {
    const backward = targetIndex - offset;
    if (backward >= 0 && loadedFlags[backward]) return backward;
    const forward = targetIndex + offset;
    if (forward < TOTAL_FRAMES && loadedFlags[forward]) return forward;
  }
  return -1;
}

/**
 * Two-Tap Animated Hero Storyboard:
 * 1. Opening ('idle'): Displays Frame 1 clearly with "Tap Anywhere To Begin".
 * 2. Click #1 ('playing-part1'): Starts music and smoothly animates Frames 1 -> 174
 *    all the way to the completed "आ C" mandala emblem, then pauses crisply.
 * 3. Logo Stop ('logo-ready'): Shows "Tap Anywhere To Open Kankotri" on the emblem screen.
 * 4. Click #2 ('playing-part2' -> 'finale'): Smoothly blooms temple portal into the
 *    "Aaditya & Chandni" Wedding Invitation finale and opens the full Kankotri below.
 */
export function HeroSection({ onStartMusic, onCompleteIntro }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const framesRef = useRef(new Array(TOTAL_FRAMES).fill(null));
  const loadedRef = useRef(new Uint8Array(TOTAL_FRAMES));

  const currentFrameRef = useRef(0);
  const drawnFrameRef = useRef(-1);
  const drawRafRef = useRef(0);
  const forceDrawRef = useRef(false);
  const animRafRef = useRef(0);

  const shouldReduceMotion = useReducedMotion();
  const [stage, setStage] = useState('idle');

  const drawFrame = useCallback((requestedFloat) => {
    const stageEl = stageRef.current;
    const canvas = canvasRef.current;
    if (!stageEl || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const baseIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.floor(requestedFloat)));
    const blendAlpha = Math.max(0, Math.min(1, requestedFloat - baseIndex));

    const resolvedBase = findNearestDecodedFrame(baseIndex, loadedRef.current);
    if (resolvedBase < 0) return;

    const img = framesRef.current[resolvedBase];
    if (!img || !img.naturalWidth) return;

    const viewWidth = stageEl.clientWidth;
    const viewHeight = stageEl.clientHeight;
    if (!viewWidth || !viewHeight) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(viewWidth * dpr);
    const pixelHeight = Math.round(viewHeight * dpr);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, viewWidth, viewHeight);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const viewRatio = viewWidth / viewHeight;
    const isDesktopWide = viewRatio > 0.72;

    const topSafe = isDesktopWide ? Math.min(72, viewHeight * 0.085) : Math.min(62, viewHeight * 0.08);
    const bottomSafe = isDesktopWide ? 16 : 12;
    const availWidth = isDesktopWide ? viewWidth * 0.94 : viewWidth;
    const availHeight = Math.max(120, viewHeight - topSafe - bottomSafe);

    const scale = Math.min(availWidth / img.naturalWidth, availHeight / img.naturalHeight);
    const drawWidth = img.naturalWidth * scale;
    const drawHeight = img.naturalHeight * scale;
    const drawX = (viewWidth - drawWidth) * 0.5;
    const drawY = topSafe + (availHeight - drawHeight) * 0.5;

    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);

    // Sub-frame crossfade during playback transforms frames into silky 60fps motion
    if (blendAlpha > 0.02 && resolvedBase === baseIndex && baseIndex + 1 < TOTAL_FRAMES) {
      const nextImg = loadedRef.current[baseIndex + 1] ? framesRef.current[baseIndex + 1] : null;
      if (nextImg && nextImg.naturalWidth) {
        ctx.globalAlpha = blendAlpha;
        ctx.drawImage(nextImg, drawX, drawY, drawWidth, drawHeight);
        ctx.globalAlpha = 1;
      }
    }

    if (isDesktopWide) {
      ctx.globalCompositeOperation = 'destination-in';
      const hGrad = ctx.createLinearGradient(drawX, 0, drawX + drawWidth, 0);
      hGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      hGrad.addColorStop(0.08, 'rgba(0, 0, 0, 1)');
      hGrad.addColorStop(0.92, 'rgba(0, 0, 0, 1)');
      hGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = hGrad;
      ctx.fillRect(drawX - 2, drawY - 2, drawWidth + 4, drawHeight + 4);
    } else if (viewHeight - drawHeight > 28) {
      ctx.globalCompositeOperation = 'destination-in';
      const vGrad = ctx.createLinearGradient(0, drawY, 0, drawY + drawHeight);
      vGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vGrad.addColorStop(0.04, 'rgba(0, 0, 0, 1)');
      vGrad.addColorStop(0.96, 'rgba(0, 0, 0, 1)');
      vGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = vGrad;
      ctx.fillRect(drawX - 2, drawY - 2, drawWidth + 4, drawHeight + 4);
    }

    ctx.globalCompositeOperation = 'source-over';
    drawnFrameRef.current = resolvedBase;
  }, []);

  const scheduleDraw = useCallback(
    (force = false) => {
      if (force) forceDrawRef.current = true;
      if (drawRafRef.current) return;
      drawRafRef.current = window.requestAnimationFrame(() => {
        drawRafRef.current = 0;
        const shouldForce = forceDrawRef.current;
        forceDrawRef.current = false;
        if (shouldForce || drawnFrameRef.current !== currentFrameRef.current) {
          drawFrame(currentFrameRef.current);
        }
      });
    },
    [drawFrame],
  );

  // Stream all frames sequentially from index 0 -> end so playback never stalls
  useEffect(() => {
    let cancelled = false;
    let cursor = 0;
    const CONCURRENCY = 8;

    const markReady = (index) => {
      if (cancelled) return;
      loadedRef.current[index] = 1;

      const target = currentFrameRef.current;
      const drawn = drawnFrameRef.current;
      if (
        drawn < 0 ||
        index === target ||
        Math.abs(index - target) < Math.abs(drawn - target)
      ) {
        scheduleDraw(true);
      }
    };

    const loadSingle = (index) =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        framesRef.current[index] = img;

        const finish = () => {
          if (typeof img.decode === 'function') {
            img.decode().catch(() => {}).finally(() => {
              markReady(index);
              resolve();
            });
          } else {
            markReady(index);
            resolve();
          }
        };

        img.onload = finish;
        img.onerror = () => resolve();
        img.src = getFrameUrl(index);
      });

    const runWorker = async () => {
      while (!cancelled && cursor < TOTAL_FRAMES) {
        const nextIndex = cursor;
        cursor += 1;
        await loadSingle(nextIndex);
      }
    };

    for (let w = 0; w < CONCURRENCY; w += 1) {
      runWorker();
    }

    return () => {
      cancelled = true;
      if (drawRafRef.current) {
        window.cancelAnimationFrame(drawRafRef.current);
        drawRafRef.current = 0;
      }
      if (animRafRef.current) {
        window.cancelAnimationFrame(animRafRef.current);
        animRafRef.current = 0;
      }
    };
  }, [scheduleDraw]);

  // Keep canvas razor sharp on resize or orientation change
  useEffect(() => {
    const onResize = () => scheduleDraw(true);
    window.addEventListener('resize', onResize, { passive: true });

    let observer;
    if (stageRef.current && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(onResize);
      observer.observe(stageRef.current);
    }

    return () => {
      window.removeEventListener('resize', onResize);
      observer?.disconnect();
    };
  }, [scheduleDraw]);

  /**
   * Advances frame-by-frame cleanly via clamped delta timing so playback stays silky slow
   * without frame drops or stuttering even if the browser takes a moment on decode.
   */
  const playFrameRange = useCallback(
    ({ startFrame, endFrame, fps, nextStage, onDone }) => {
      if (animRafRef.current) {
        window.cancelAnimationFrame(animRafRef.current);
        animRafRef.current = 0;
      }

      if (shouldReduceMotion) {
        currentFrameRef.current = endFrame;
        scheduleDraw(true);
        setStage(nextStage);
        onDone?.();
        return;
      }

      let floatFrame = startFrame;
      let lastTime = performance.now();
      currentFrameRef.current = startFrame;
      scheduleDraw(true);

      const tick = (now) => {
        const dtSeconds = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
        lastTime = now;

        const candidate = floatFrame + dtSeconds * fps;
        const nextInt = Math.min(endFrame, Math.floor(candidate));

        // Hold slightly if the next frame hasn't finished decoding yet to keep cadence smooth
        if (nextInt <= currentFrameRef.current || loadedRef.current[nextInt]) {
          floatFrame = Math.min(endFrame, candidate);
          currentFrameRef.current = Math.min(endFrame, Math.floor(floatFrame));
          drawFrame(floatFrame);
        }

        if (floatFrame < endFrame) {
          animRafRef.current = window.requestAnimationFrame(tick);
        } else {
          animRafRef.current = 0;
          currentFrameRef.current = endFrame;
          drawFrame(endFrame);
          setStage(nextStage);
          onDone?.();
        }
      };

      animRafRef.current = window.requestAnimationFrame(tick);
    },
    [drawFrame, scheduleDraw, shouldReduceMotion],
  );

  // Tap #1: Begin experience -> start music + smoothly animate Frame 1 -> "आ C" logo (frame 174)
  const handleTapToBegin = useCallback(() => {
    if (stage !== 'idle') return;
    onStartMusic?.();
    setStage('playing-part1');
    playFrameRange({
      startFrame: 0,
      endFrame: LOGO_FRAME_INDEX,
      fps: PART1_FPS,
      nextStage: 'logo-ready',
    });
  }, [onStartMusic, playFrameRange, stage]);

  // Tap #2: On "आ C" logo -> slowly animate blossoms + Wedding Temple couple + open full Kankotri
  const handleTapToOpenKankotri = useCallback(() => {
    if (stage !== 'logo-ready') return;
    setStage('playing-part2');
    playFrameRange({
      startFrame: LOGO_FRAME_INDEX,
      endFrame: FINALE_FRAME_INDEX,
      fps: PART2_FPS,
      nextStage: 'finale',
      onDone: onCompleteIntro,
    });
  }, [onCompleteIntro, playFrameRange, stage]);

  // Allow tapping anywhere on the full Hero viewport when waiting for Tap #1 or Tap #2
  const isWaitingForTap = stage === 'idle' || stage === 'logo-ready';
  const handleStageTap = useCallback(() => {
    if (stage === 'idle') {
      handleTapToBegin();
    } else if (stage === 'logo-ready') {
      handleTapToOpenKankotri();
    }
  }, [handleTapToBegin, handleTapToOpenKankotri, stage]);

  return (
    <section
      id="hero"
      aria-label="Wedding Storyboard Introduction"
      style={{
        position: 'relative',
        width: '100%',
        backgroundColor: 'var(--color-cream)',
      }}
    >
      <style>{`
        .hero-cinema-stage {
          position: relative;
          width: 100%;
          height: 100vh;
          height: 100dvh;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hero-tap-button {
          pointer-events: auto;
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.72rem 2rem;
          background: radial-gradient(ellipse at center, rgba(252, 249, 242, 0.92) 0%, rgba(250, 245, 234, 0.68) 65%, rgba(250, 245, 234, 0) 100%);
          border: none;
          border-top: 1px solid rgba(158, 123, 59, 0.42);
          border-bottom: 1px solid rgba(158, 123, 59, 0.42);
          color: #5b4322;
          cursor: pointer;
          backdrop-filter: blur(4px);
          transition: transform 0.28s ease, opacity 0.28s ease, border-color 0.28s ease;
        }
        .hero-tap-button:hover {
          transform: translateY(-1px) scale(1.03);
          border-top-color: rgba(138, 100, 44, 0.75);
          border-bottom-color: rgba(138, 100, 44, 0.75);
        }
        .hero-tap-button:active {
          transform: scale(0.97);
        }
      `}</style>

      <div
        ref={stageRef}
        className="hero-cinema-stage"
        onClick={handleStageTap}
        style={{ cursor: isWaitingForTap ? 'pointer' : 'default' }}
      >
        {/* Seamless heavenly powder-blue sky blending gently down into #f8f7f2 cream */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background:
              'linear-gradient(180deg, #dbe9f6 0%, #e8f1f9 44%, #f4f1ea 82%, var(--color-cream) 100%)',
          }}
        />

        {/* Warm sunlit gold aura behind centered artwork */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            opacity: 0.72,
            background:
              'radial-gradient(circle at 50% 46%, rgba(255, 246, 224, 0.85) 0%, rgba(215, 184, 124, 0.16) 46%, transparent 72%)',
          }}
        />

        <FloatingGoldSparkles count={6} />

        {/* Sharp frame-by-frame high-DPI storyboard canvas */}
        <canvas
          ref={canvasRef}
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100%',
            display: 'block',
          }}
        />

        {/* Soft cream bottom dissolve seam into Our Moments section */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 'clamp(36px, 7vh, 68px)',
            pointerEvents: 'none',
            zIndex: 15,
            background:
              'linear-gradient(180deg, rgba(248, 247, 242, 0) 0%, rgba(248, 247, 242, 0.78) 65%, var(--color-cream) 100%)',
          }}
        />

        {/* Tap #1: Start slow animated opening story (Frame 1 -> "आ C" logo) */}
        <AnimatePresence>
          {stage === 'idle' && (
            <motion.div
              key="hero-tap-begin"
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
              style={{
                pointerEvents: 'none',
                position: 'absolute',
                bottom: 'clamp(22px, 5vh, 44px)',
                left: 0,
                right: 0,
                zIndex: 30,
                display: 'flex',
                justifyContent: 'center',
                paddingInline: '1rem',
              }}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleTapToBegin();
                }}
                className="hero-tap-button"
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '6px',
                    height: '6px',
                    transform: 'rotate(45deg)',
                    backgroundColor: '#9e7b3b',
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(0.68rem, 0.6rem + 0.35vw, 0.85rem)',
                    fontWeight: 600,
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    color: '#4a1c22',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Tap Anywhere To Begin
                </span>
                <span
                  aria-hidden="true"
                  style={{
                    width: '6px',
                    height: '6px',
                    transform: 'rotate(45deg)',
                    backgroundColor: '#9e7b3b',
                    flexShrink: 0,
                  }}
                />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tap #2: Pauses cleanly on "आ C" logo until clicked to open full Kankotri */}
        <AnimatePresence>
          {stage === 'logo-ready' && (
            <motion.div
              key="hero-tap-open"
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
              style={{
                pointerEvents: 'none',
                position: 'absolute',
                bottom: 'clamp(16px, 3.6vh, 32px)',
                left: 0,
                right: 0,
                zIndex: 30,
                display: 'flex',
                justifyContent: 'center',
                paddingInline: '1rem',
              }}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleTapToOpenKankotri();
                }}
                className="hero-tap-button"
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '6px',
                    height: '6px',
                    transform: 'rotate(45deg)',
                    backgroundColor: '#9e7b3b',
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(0.66rem, 0.58rem + 0.35vw, 0.82rem)',
                    fontWeight: 600,
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: '#4a1c22',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Tap Anywhere To Open Kankotri
                </span>
                <span
                  aria-hidden="true"
                  style={{
                    width: '6px',
                    height: '6px',
                    transform: 'rotate(45deg)',
                    backgroundColor: '#9e7b3b',
                    flexShrink: 0,
                  }}
                />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll continuation cue once Temple couple finale finishes & Kankotri opens */}
        <AnimatePresence>
          {stage === 'finale' && (
            <motion.div
              key="hero-finale-scroll"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
              style={{
                pointerEvents: 'none',
                position: 'absolute',
                bottom: 'clamp(12px, 2.8vh, 24px)',
                left: 0,
                right: 0,
                zIndex: 20,
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  pointerEvents: 'auto',
                  padding: '0.35rem 1.25rem',
                  background:
                    'radial-gradient(ellipse at center, rgba(248, 247, 242, 0.9) 0%, rgba(248, 247, 242, 0.55) 65%, transparent 100%)',
                }}
              >
                <ScrollIndicator />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
