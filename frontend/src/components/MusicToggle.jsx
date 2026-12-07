import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export function MusicToggle({ isPlaying, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 rounded-full border border-[#c59b5f]/40 bg-white/90 px-3.5 py-2 text-xs font-sans font-medium tracking-wider text-[#134a87] shadow-[0_8px_24px_rgba(11,51,99,0.18)] backdrop-blur-md transition-all hover:scale-105 active:scale-95"
      style={{
        position: 'fixed',
        bottom: 'clamp(0.65rem, 2vw, 1.4rem)',
        right: 'clamp(0.65rem, 2vw, 1.4rem)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        gap: '0.4rem',
        padding: 'clamp(0.38rem, 1vw, 0.62rem) clamp(0.68rem, 1.4vw, 1.05rem)',
        borderRadius: '9999px',
        border: '1px solid rgba(197, 155, 95, 0.45)',
        background: 'rgba(255, 255, 255, 0.92)',
        color: '#134a87',
        fontFamily: 'var(--font-sans)',
        fontSize: 'clamp(0.58rem, 0.54rem + 0.22vw, 0.78rem)',
        fontWeight: 500,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        cursor: 'pointer',
        boxShadow: '0 8px 24px rgba(11, 51, 99, 0.18)',
        backdropFilter: 'blur(10px)',
      }}
    >
      {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
      <span>{isPlaying ? 'Music on' : 'Music off'}</span>
    </button>
  );
}

