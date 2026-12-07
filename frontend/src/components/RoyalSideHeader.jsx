import React from 'react';
import { motion } from 'framer-motion';
import { LUXURY_EASE } from '../styles/motionTokens';

/**
 * Persistent Top Luxury Stationery Side Switcher
 * Always accessible across every section on the site with zero generic pill styling.
 * Distinct Royal Sapphire (Groom Side) & Couture Crimson-Gold (Bride Side) plaques.
 */
export function RoyalSideHeader({ activeSide, onSwitchSide, couple }) {
  const sides = [
    {
      key: 'groom',
      eng: 'Groom Side',
      guj: 'વર પક્ષ',
      activeBg: 'linear-gradient(135deg, #164E8E 0%, #0B3363 100%)',
      accentColor: '#DFBE82',
    },
    {
      key: 'bride',
      eng: 'Bride Side',
      guj: 'કન્યા પક્ષ',
      activeBg: 'linear-gradient(135deg, #7B2233 0%, #4E111D 100%)',
      accentColor: '#F4DFB0',
    },
  ];

  const groomInit = couple?.groomFirstName?.charAt(0) || 'C';
  const brideInit = couple?.brideFirstName?.charAt(0) || 'N';

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: LUXURY_EASE }}
      style={{
        position: 'fixed',
        top: 'clamp(7px, 1.3vw, 14px)',
        left: 0,
        right: 0,
        zIndex: 65,
        display: 'flex',
        justifyContent: 'center',
        paddingInline: 'clamp(0.45rem, 2vw, 1.25rem)',
        pointerEvents: 'none',
      }}
    >
      <style>{`
        .royal-header-monogram {
          display: none;
        }
        @media (min-width: 820px) {
          .royal-header-monogram {
            display: flex;
            align-items: center;
            gap: 0.45rem;
          }
        }
      `}</style>

      <nav
        aria-label="Wedding invitation side selector"
        style={{
          pointerEvents: 'auto',
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'stretch',
          maxWidth: '96vw',
          padding: '4px',
          borderRadius: '0px',
          background: 'rgba(252, 249, 242, 0.92)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(184, 139, 74, 0.58)',
          boxShadow:
            '0 10px 28px rgba(10, 32, 66, 0.14), inset 0 0 0 1px rgba(255, 255, 255, 0.7)',
        }}
      >
        {/* Optional Couple Monogram Wing on Desktop */}
        <div
          className="royal-header-monogram"
          style={{
            padding: '0 0.85rem 0 0.65rem',
            borderRight: '1px solid rgba(184, 139, 74, 0.35)',
            marginRight: '4px',
            color: '#134A87',
            fontFamily: 'var(--font-display)',
            fontSize: '0.72rem',
            letterSpacing: '0.18em',
            fontWeight: 600,
            userSelect: 'none',
          }}
        >
          <span>{groomInit}</span>
          <span
            aria-hidden="true"
            style={{
              width: '4px',
              height: '4px',
              transform: 'rotate(45deg)',
              background: '#B88B4A',
              display: 'inline-block',
            }}
          />
          <span>{brideInit}</span>
        </div>

        {/* Distinct Side Plaques */}
        <div style={{ display: 'flex', alignItems: 'stretch', gap: '4px' }}>
          {sides.map((item, idx) => {
            const selected = activeSide === item.key;
            return (
              <React.Fragment key={item.key}>
                {idx > 0 && (
                  <div
                    aria-hidden="true"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      paddingInline: '1px',
                    }}
                  >
                    <span
                      style={{
                        width: '1px',
                        height: '58%',
                        background: 'rgba(184, 139, 74, 0.35)',
                      }}
                    />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => onSwitchSide(item.key)}
                  aria-pressed={selected}
                  style={{
                    position: 'relative',
                    border: 'none',
                    borderRadius: '0px',
                    padding: 'clamp(0.32rem, 0.75vw, 0.48rem) clamp(0.65rem, 1.8vw, 1.25rem)',
                    background: 'transparent',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 'clamp(0.3rem, 0.7vw, 0.5rem)',
                    whiteSpace: 'nowrap',
                    transition: 'color 0.28s ease',
                  }}
                >
                  {selected && (
                    <motion.span
                      layoutId="royalSideActivePlaque"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: item.activeBg,
                        border: '1px solid rgba(223, 190, 130, 0.65)',
                        boxShadow: 'inset 0 0 0 1px rgba(255, 245, 220, 0.14)',
                        zIndex: 0,
                      }}
                    />
                  )}

                  <span
                    aria-hidden="true"
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      width: '4px',
                      height: '4px',
                      transform: 'rotate(45deg)',
                      background: selected ? item.accentColor : 'rgba(184, 139, 74, 0.45)',
                      flexShrink: 0,
                      transition: 'background 0.25s ease',
                    }}
                  />

                  <span
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      fontFamily: 'var(--font-sans)',
                      fontSize: 'clamp(0.5rem, 0.44rem + 0.28vw, 0.68rem)',
                      fontWeight: 600,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: selected ? '#FFFFFF' : '#2C313A',
                    }}
                  >
                    {item.eng}
                  </span>

                  <span
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'clamp(0.62rem, 0.54rem + 0.28vw, 0.82rem)',
                      color: selected ? item.accentColor : '#6B7280',
                      fontWeight: 500,
                    }}
                  >
                    ({item.guj})
                  </span>
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </nav>
    </motion.header>
  );
}

