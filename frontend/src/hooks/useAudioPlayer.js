import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Manages background music playback with graceful Web Audio ambient fallback
 * when no custom MP3 URL is configured yet.
 */
export function useAudioPlayer(audioSrc = '') {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const gainRef = useRef(null);
  const oscRefs = useRef([]);

  const stopSynth = useCallback(() => {
    oscRefs.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already-stopped oscillators
      }
    });
    oscRefs.current = [];
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
  }, []);

  const startSynthPad = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 1.8);
      masterGain.connect(ctx.destination);

      // Gentle warm tanpura-inspired drone (Sa-Pa-Sa in D)
      const freqs = [146.83, 220.0, 293.66];
      const oscs = freqs.map((freq, idx) => {
        const osc = ctx.createOscillator();
        const subGain = ctx.createGain();
        osc.type = idx === 1 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        subGain.gain.setValueAtTime(idx === 0 ? 0.5 : 0.25, ctx.currentTime);
        osc.connect(subGain);
        subGain.connect(masterGain);
        osc.start();
        return osc;
      });

      ctxRef.current = ctx;
      gainRef.current = masterGain;
      oscRefs.current = oscs;
      return true;
    } catch {
      return false;
    }
  }, []);

  const play = useCallback(async () => {
    if (audioSrc) {
      try {
        if (!audioRef.current) {
          audioRef.current = new Audio(audioSrc);
          audioRef.current.loop = true;
          audioRef.current.volume = 0.55;
        }
        await audioRef.current.play();
        setIsPlaying(true);
        return;
      } catch {
        // Fallback to ambient drone if audio file is missing or blocked
      }
    }
    const started = startSynthPad();
    if (started) setIsPlaying(true);
  }, [audioSrc, startSynthPad]);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopSynth();
    setIsPlaying(false);
  }, [stopSynth]);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      stopSynth();
    };
  }, [stopSynth]);

  return { isPlaying, play, pause, toggle };
}

