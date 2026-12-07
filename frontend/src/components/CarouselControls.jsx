import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function CarouselControls({ currentIndex, total, onPrev, onNext, light = false }) {
  const formatNum = (n) => String(n).padStart(2, '0');
  const strokeColor = light ? '#FFFFFF' : '#134A87';
  const borderColor = light ? 'rgba(255,255,255,0.35)' : 'rgba(19,74,135,0.22)';
  const bg = light ? 'rgba(255,255,255,0.12)' : '#FFFFFF';

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'clamp(0.85rem, 2vw, 1.5rem)',
        marginTop: 'clamp(1.25rem, 2.5vw, 2rem)',
      }}
    >
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous item"
        style={{
          width: 'clamp(36px, 8vw, 44px)',
          height: 'clamp(36px, 8vw, 44px)',
          borderRadius: '9999px',
          border: `1px solid ${borderColor}`,
          background: bg,
          color: strokeColor,
          display: 'grid',
          placeItems: 'center',
          cursor: 'pointer',
          boxShadow: '0 6px 18px rgba(12, 34, 68, 0.08)',
          transition: 'transform 0.2s ease, background 0.2s ease',
        }}
      >
        <ArrowLeft size={16} strokeWidth={1.7} />
      </button>

      <span
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 'clamp(0.68rem, 0.62rem + 0.25vw, 0.82rem)',
          letterSpacing: '0.2em',
          color: light ? 'rgba(255,255,255,0.88)' : 'var(--color-ink-muted)',
          minWidth: '58px',
          textAlign: 'center',
        }}
      >
        {formatNum(currentIndex + 1)} / {formatNum(total)}
      </span>

      <button
        type="button"
        onClick={onNext}
        aria-label="Next item"
        style={{
          width: 'clamp(36px, 8vw, 44px)',
          height: 'clamp(36px, 8vw, 44px)',
          borderRadius: '9999px',
          border: `1px solid ${borderColor}`,
          background: bg,
          color: strokeColor,
          display: 'grid',
          placeItems: 'center',
          cursor: 'pointer',
          boxShadow: '0 6px 18px rgba(12, 34, 68, 0.08)',
          transition: 'transform 0.2s ease, background 0.2s ease',
        }}
      >
        <ArrowRight size={16} strokeWidth={1.7} />
      </button>
    </div>
  );
}

