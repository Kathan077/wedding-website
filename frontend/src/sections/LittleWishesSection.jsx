import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { OrnamentalHeader } from '../components/OrnamentalHeader';
import { CarouselControls } from '../components/CarouselControls';
import { initialWishes } from '../data/wishesData';
import { LUXURY_EASE } from '../styles/motionTokens';

const STORAGE_KEY = 'wedding_kankotri_wishes_v1';

/**
 * Little Wishes Guestbook Section (00:37 - 00:40 in video)
 * - Laptop/Desktop (>= 900px): 2-column editorial spread (Left: Wish Form, Right: Wish Showcase Carousel)
 * - Mobile (< 900px): Clean vertical stack
 */
export function LittleWishesSection() {
  const sectionRef = useRef(null);
  const [wishes, setWishes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial wishes if localStorage is unavailable
    }
    return initialWishes;
  });

  const [nameInput, setNameInput] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [activeWishIdx, setActiveWishIdx] = useState(0);
  const [justSaved, setJustSaved] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });
  const leftColX = useTransform(smoothProgress, [0, 1], [-24, 0]);
  const rightColX = useTransform(smoothProgress, [0, 1], [24, 0]);
  const colOpacity = useTransform(smoothProgress, [0, 0.55], [0.25, 1]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishes]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = nameInput.trim();
    const trimmedMsg = messageInput.trim();
    if (!trimmedName || !trimmedMsg) return;

    const newWish = {
      id: `wish-${Date.now()}`,
      name: trimmedName,
      message: trimmedMsg,
    };

    setWishes((prev) => [newWish, ...prev]);
    setActiveWishIdx(0);
    setNameInput('');
    setMessageInput('');
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 3000);
  };

  const total = wishes.length;
  const activeWish = wishes[activeWishIdx] || wishes[0];

  return (
    <section
      ref={sectionRef}
      id="little-wishes"
      className="section-container"
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      <style>{`
        .wishes-spread-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(1.5rem, 3vw, 2.5rem);
          max-width: 580px;
          margin-inline: auto;
          align-items: start;
        }
        @media (min-width: 900px) {
          .wishes-spread-grid {
            grid-template-columns: 1fr 1fr;
            max-width: 1100px;
            align-items: stretch;
          }
        }
      `}</style>

      <div style={{ position: 'relative', zIndex: 5 }}>
        <OrnamentalHeader
          crestType="scroll"
          eyebrow="BLESSINGS & NOTES"
          title="Little Wishes"
          subtitle="Leave a warm note for the couple as they begin their forever."
        />

        <div className="wishes-spread-grid">
          {/* Left Column: Guestbook Form Card */}
          <motion.div style={{ x: leftColX, opacity: colOpacity, display: 'flex' }}>
            <form
              onSubmit={handleSubmit}
              style={{
                width: '100%',
                background: '#FFFFFF',
                borderRadius: '14px',
                padding: 'clamp(1.2rem, 3vw, 2.25rem)',
                boxShadow: '0 14px 36px rgba(17, 41, 77, 0.08)',
                border: '1px solid rgba(197, 155, 95, 0.28)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ marginBottom: '1rem' }}>
                  <label
                    htmlFor="wish-name"
                    className="eyebrow-label"
                    style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.62rem' }}
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="wish-name"
                    type="text"
                    required
                    maxLength={60}
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Enter your name"
                    style={{
                      width: '100%',
                      padding: '0.75rem 0.9rem',
                      borderRadius: '8px',
                      border: '1px solid rgba(19, 74, 135, 0.2)',
                      background: '#FAF9F5',
                      fontFamily: 'var(--font-serif)',
                      fontSize: '16px',
                      color: 'var(--color-ink)',
                      outline: 'none',
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1.15rem' }}>
                  <label
                    htmlFor="wish-message"
                    className="eyebrow-label"
                    style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.62rem' }}
                  >
                    YOUR MESSAGE
                  </label>
                  <textarea
                    id="wish-message"
                    required
                    rows={3}
                    maxLength={280}
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder="Write your wish..."
                    style={{
                      width: '100%',
                      padding: '0.75rem 0.9rem',
                      borderRadius: '8px',
                      border: '1px solid rgba(19, 74, 135, 0.2)',
                      background: '#FAF9F5',
                      fontFamily: 'var(--font-serif)',
                      fontSize: '16px',
                      color: 'var(--color-ink)',
                      outline: 'none',
                      resize: 'vertical',
                    }}
                  />
                </div>
              </div>

              <div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                    padding: '0.88rem 1.25rem',
                    borderRadius: '8px',
                    border: 'none',
                    background: 'var(--color-royal-blue)',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'clamp(0.65rem, 0.6rem + 0.2vw, 0.78rem)',
                    fontWeight: 600,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    boxShadow: '0 8px 20px rgba(19, 74, 135, 0.22)',
                  }}
                >
                  <span>{justSaved ? 'WISH SAVED WITH LOVE' : 'SAVE YOUR WISH'}</span>
                  <ChevronRight size={15} />
                </motion.button>

                <p
                  style={{
                    textAlign: 'center',
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontSize: '0.82rem',
                    color: 'var(--color-ink-light)',
                    marginTop: '0.65rem',
                  }}
                >
                  Your name and wish will be visible to all guests.
                </p>
              </div>
            </form>
          </motion.div>

          {/* Right Column: Displayed Wish Card Slider */}
          {activeWish && (
            <motion.div
              style={{
                x: rightColX,
                opacity: colOpacity,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWish.id}
                  initial={{ opacity: 0, y: 14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: LUXURY_EASE }}
                  style={{
                    flex: 1,
                    background: 'linear-gradient(180deg, #FFFFFF 0%, #F9FBFE 100%)',
                    borderRadius: '14px',
                    padding: 'clamp(1.5rem, 3.5vw, 2.6rem)',
                    boxShadow: '0 14px 36px rgba(17, 41, 77, 0.08)',
                    border: '1px solid rgba(197, 155, 95, 0.28)',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '240px',
                  }}
                >
                  <svg
                    viewBox="0 0 60 24"
                    style={{ width: '48px', height: 'auto', display: 'block', margin: '0 auto 0.85rem' }}
                    aria-hidden="true"
                  >
                    <path d="M8 12 Q20 6 30 12 Q40 6 52 12" stroke="#134A87" strokeWidth="1.4" fill="none" opacity="0.65" />
                    <circle cx="30" cy="11" r="3.5" fill="#134A87" opacity="0.75" />
                  </svg>

                  <p
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontStyle: 'italic',
                      fontSize: 'clamp(1.05rem, 0.95rem + 0.5vw, 1.38rem)',
                      color: 'var(--color-ink)',
                      lineHeight: 1.62,
                      marginBottom: '1.15rem',
                    }}
                  >
                    &ldquo;{activeWish.message}&rdquo;
                  </p>

                  <p
                    style={{
                      fontFamily: 'var(--font-calligraphy)',
                      fontSize: 'clamp(1.75rem, 1.45rem + 0.9vw, 2.5rem)',
                      color: 'var(--color-royal-blue)',
                    }}
                  >
                    {activeWish.name}
                  </p>
                </motion.div>
              </AnimatePresence>

              <CarouselControls
                currentIndex={activeWishIdx}
                total={total}
                onPrev={() => setActiveWishIdx((prev) => (prev - 1 + total) % total)}
                onNext={() => setActiveWishIdx((prev) => (prev + 1) % total)}
              />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
