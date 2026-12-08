import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { OrnamentalHeader } from '../components/OrnamentalHeader';
import { CarouselControls } from '../components/CarouselControls';
import { momentsData } from '../data/momentsData';
import { LUXURY_EASE } from '../styles/motionTokens';

const CARD_TILTS_4 = [-1.4, 0.75, -0.85, 1.25];

/**
 * Individual Interactive 3D Polaroid Card with Cursor Tilt + Glossy Glare + Tap-to-Zoom
 */
function PolaroidCard({ item, idx, startIdx, visibleCount, direction, onOpenLightbox }) {
  const [tiltXY, setTiltXY] = useState({ rx: 0, ry: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const baseTilt = visibleCount === 1 ? 0 : CARD_TILTS_4[idx % CARD_TILTS_4.length];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltXY({
      rx: -py * 10,
      ry: px * 10,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTiltXY({ rx: 0, ry: 0 });
  };

  return (
    <motion.article
      key={`${item.id}-${startIdx}-${idx}`}
      layout
      custom={direction}
      onClick={() => onOpenLightbox(item)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{
        opacity: 0,
        x: direction > 0 ? 48 : -48,
        y: 26,
        scale: 0.92,
        rotateY: direction > 0 ? 14 : -14,
        rotate: baseTilt * 1.5,
      }}
      animate={{
        opacity: 1,
        x: 0,
        y: isHovered ? -10 : [0, idx % 2 === 0 ? -5 : 5, 0],
        scale: isHovered ? 1.035 : 1,
        rotate: isHovered ? 0 : baseTilt,
        rotateX: tiltXY.rx,
        rotateY: tiltXY.ry,
      }}
      exit={{
        opacity: 0,
        x: direction > 0 ? -48 : 48,
        scale: 0.92,
      }}
      transition={{
        opacity: { duration: 0.42 },
        x: { duration: 0.55, ease: LUXURY_EASE },
        scale: { duration: 0.35, ease: LUXURY_EASE },
        rotate: { duration: 0.35, ease: LUXURY_EASE },
        rotateX: { duration: 0.18 },
        rotateY: { duration: 0.18 },
        y: isHovered
          ? { duration: 0.25 }
          : {
              duration: 4.5 + idx * 0.55,
              repeat: Infinity,
              ease: 'easeInOut',
            },
      }}
      style={{
        background: 'linear-gradient(180deg, #F6FAFD 0%, #E7F2F9 100%)',
        padding:
          'clamp(0.55rem, 1.1vw, 0.85rem) clamp(0.55rem, 1.1vw, 0.85rem) clamp(0.85rem, 1.7vw, 1.25rem)',
        borderRadius: '4px',
        boxShadow: isHovered
          ? '0 24px 48px rgba(19, 74, 135, 0.22), 0 6px 16px rgba(184, 139, 74, 0.18)'
          : '0 14px 32px rgba(24, 58, 94, 0.14), 0 2px 8px rgba(24, 58, 94, 0.06)',
        border: '1px solid rgba(145, 175, 200, 0.44)',
        display: 'flex',
        flexDirection: 'column',
        transformOrigin: 'center center',
        transformStyle: 'preserve-3d',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
      }}
    >
      {/* Traveling Glossy Light Sheen on Hover */}
      <motion.div
        aria-hidden="true"
        animate={isHovered ? { x: ['-120%', '220%'] } : { x: '-120%' }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          inset: 0,
          width: '45%',
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.42) 50%, transparent 100%)',
          transform: 'skewX(-18deg)',
          pointerEvents: 'none',
          zIndex: 8,
        }}
      />

      {/* Crisp White Inner Photo Mat */}
      <div
        style={{
          padding: '4px',
          background: '#FFFFFF',
          boxShadow: '0 3px 10px rgba(15, 35, 60, 0.15)',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            paddingBottom: '92.5%',
            overflow: 'hidden',
            background: '#EAE3D5',
          }}
        >
          <motion.img
            src={item.imageUrl}
            alt={item.caption}
            loading="eager"
            decoding="async"
            draggable={false}
            animate={{ scale: [1, 1.045, 1] }}
            transition={{
              duration: 9 + idx,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: item.focalPosition || 'center 22%',
              display: 'block',
            }}
          />
        </div>
      </div>

      {/* Centered Italic Polaroid Caption */}
      <p
        style={{
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontWeight: 500,
          fontSize: 'clamp(0.84rem, 0.76rem + 0.3vw, 1.04rem)',
          lineHeight: 1.32,
          color: '#2A3B4F',
          textAlign: 'center',
          paddingTop: 'clamp(0.65rem, 1.4vw, 0.95rem)',
          paddingInline: '0.2rem',
          minHeight: '3.1em',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {item.caption}
      </p>
    </motion.article>
  );
}

/**
 * Our Moments 4-Card Polaroid Carousel
 */
export function OurMomentsSection() {
  const sectionRef = useRef(null);
  const [startIdx, setStartIdx] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);
  const [direction, setDirection] = useState(1);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const stageY = useTransform(scrollYProgress, [0, 0.5, 1], [36, 0, -28]);
  const stageScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.95, 1, 0.98]);

  useEffect(() => {
    const updateCount = () => {
      const w = window.innerWidth;
      if (w < 500) setVisibleCount(1);
      else if (w < 760) setVisibleCount(2);
      else if (w < 1024) setVisibleCount(3);
      else setVisibleCount(4);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') setLightboxIdx((prev) => (prev - 1 + momentsData.length) % momentsData.length);
      if (e.key === 'ArrowRight') setLightboxIdx((prev) => (prev + 1) % momentsData.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const total = momentsData.length;

  const handlePrev = () => {
    setDirection(-1);
    setStartIdx((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setStartIdx((prev) => (prev + 1) % total);
  };

  const visibleCards = Array.from({ length: visibleCount }, (_, offset) => {
    const idx = (startIdx + offset) % total;
    return { ...momentsData[idx], globalIdx: idx };
  });

  const activeLightboxItem = lightboxIdx !== null ? momentsData[lightboxIdx] : null;

  return (
    <section
      ref={sectionRef}
      id="moments"
      style={{
        position: 'relative',
        overflow: 'hidden',
        paddingBlock: 'var(--section-pad-y)',
        paddingInline: 'clamp(0.75rem, 2.5vw, 2.5rem)',
        background:
          'radial-gradient(ellipse 80% 55% at 50% 55%, rgba(226, 194, 136, 0.12) 0%, transparent 72%), var(--color-cream)',
      }}
    >
      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1300px', marginInline: 'auto' }}>
        <OrnamentalHeader
          crestType="camera"
          eyebrow="MOMENTS TO TREASURE"
          title="Our Moments"
          subtitle="The little moments. The lasting memories."
        />

        {/* Scroll-Linked Horizontal 4-Card Polaroid Stage */}
        <motion.div
          style={{
            y: stageY,
            scale: stageScale,
            perspective: '1200px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.14 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50) handleNext();
              else if (info.offset.x > 50) handlePrev();
            }}
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${visibleCount}, minmax(0, 1fr))`,
              gap: 'clamp(0.85rem, 1.8vw, 1.6rem)',
              maxWidth: visibleCount === 1 ? '310px' : '1260px',
              marginInline: 'auto',
              padding: '1rem 0.4rem 1.35rem',
              cursor: 'grab',
            }}
          >
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              {visibleCards.map((item, idx) => (
                <PolaroidCard
                  key={`${item.id}-${startIdx}-${idx}`}
                  item={item}
                  idx={idx}
                  startIdx={startIdx}
                  visibleCount={visibleCount}
                  direction={direction}
                  onOpenLightbox={(clicked) => setLightboxIdx(clicked.globalIdx)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        <CarouselControls
          currentIndex={startIdx}
          total={total}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </div>

      {/* Tap-to-Zoom Frosted Polaroid Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 90,
              background: 'rgba(11, 51, 99, 0.84)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(0.75rem, 3vw, 2rem)',
            }}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo"
              style={{
                position: 'fixed',
                top: '1rem',
                right: '1rem',
                width: '40px',
                height: '40px',
                borderRadius: '9999px',
                border: '1px solid rgba(255,255,255,0.35)',
                background: 'rgba(13, 53, 102, 0.85)',
                color: '#FFFFFF',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                zIndex: 95,
              }}
            >
              <X size={18} />
            </button>

            <button
              type="button"
              className="modal-flank-btn"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((prev) => (prev - 1 + total) % total);
              }}
              aria-label="Previous photo"
              style={{
                position: 'fixed',
                left: 'clamp(0.75rem, 2vw, 1.5rem)',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '42px',
                height: '42px',
                borderRadius: '9999px',
                border: '1px solid rgba(255,255,255,0.35)',
                background: 'rgba(13, 53, 102, 0.85)',
                color: '#FFFFFF',
                cursor: 'pointer',
                zIndex: 95,
              }}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              className="modal-flank-btn"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((prev) => (prev + 1) % total);
              }}
              aria-label="Next photo"
              style={{
                position: 'fixed',
                right: 'clamp(0.75rem, 2vw, 1.5rem)',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '42px',
                height: '42px',
                borderRadius: '9999px',
                border: '1px solid rgba(255,255,255,0.35)',
                background: 'rgba(13, 53, 102, 0.85)',
                color: '#FFFFFF',
                cursor: 'pointer',
                zIndex: 95,
              }}
            >
              <ChevronRight size={20} />
            </button>

            <motion.div
              key={activeLightboxItem.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) setLightboxIdx((prev) => (prev + 1) % total);
                else if (info.offset.x > 50) setLightboxIdx((prev) => (prev - 1 + total) % total);
              }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '440px',
                background: 'linear-gradient(180deg, #F6FAFD 0%, #E7F2F9 100%)',
                padding: 'clamp(0.65rem, 2vw, 1.1rem) clamp(0.65rem, 2vw, 1.1rem) 1.35rem',
                borderRadius: '6px',
                boxShadow: '0 28px 70px rgba(0, 0, 0, 0.45)',
              }}
            >
              <div style={{ padding: '4px', background: '#FFFFFF' }}>
                <img
                  src={activeLightboxItem.imageUrl}
                  alt={activeLightboxItem.caption}
                  style={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(1rem, 0.9rem + 0.5vw, 1.25rem)',
                  color: '#2A3B4F',
                  textAlign: 'center',
                  marginTop: '0.85rem',
                }}
              >
                {activeLightboxItem.caption}
              </p>
            </motion.div>

            {/* Mobile-only clean bottom navigation */}
            <div className="modal-mobile-nav" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setLightboxIdx((prev) => (prev - 1 + total) % total)}
                aria-label="Previous photo"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(255,255,255,0.4)',
                  background: 'rgba(13, 53, 102, 0.85)',
                  color: '#FFFFFF',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((prev) => (prev + 1) % total)}
                aria-label="Next photo"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(255,255,255,0.4)',
                  background: 'rgba(13, 53, 102, 0.85)',
                  color: '#FFFFFF',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
