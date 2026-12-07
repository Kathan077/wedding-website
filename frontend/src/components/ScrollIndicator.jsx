import React from 'react';
import { ChevronDown } from 'lucide-react';

export function ScrollIndicator({ targetId = 'moments' }) {
  const handleClick = () => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Scroll to invitation details"
      className="animate-scroll-bounce"
      style={{
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '2px',
        color: '#8a642c',
        fontFamily: 'var(--font-sans)',
        fontSize: 'clamp(0.55rem, 0.5rem + 0.25vw, 0.72rem)',
        letterSpacing: '0.28em',
        textTransform: 'uppercase',
      }}
    >
      <span>SCROLL</span>
      <ChevronDown size={15} strokeWidth={1.7} />
      <ChevronDown size={15} strokeWidth={1.7} style={{ marginTop: '-10px', opacity: 0.7 }} />
    </button>
  );
}

