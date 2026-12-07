import { useState, useEffect } from 'react';

/**
 * Tracks normalized page scroll position (0 to 1) and whether user has scrolled past threshold.
 */
export function useScrollProgress(thresholdPx = 60) {
  const [scrollY, setScrollY] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      setScrollY(y);
      setHasScrolled(y > thresholdPx);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [thresholdPx]);

  return { scrollY, hasScrolled };
}

