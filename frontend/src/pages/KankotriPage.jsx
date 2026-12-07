import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { weddingConfig } from '../data/weddingData';
import { eventsData } from '../data/eventsData';
import { venueData } from '../data/venueData';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import { MusicToggle } from '../components/MusicToggle';
import { ScrollProgressBar } from '../components/ScrollChoreography';
import { GlobalPetalShower } from '../components/GlobalPetalShower';
import { RoyalSideHeader } from '../components/RoyalSideHeader';
import { IntroSplash } from '../sections/IntroSplash';
import { HeroSection } from '../sections/HeroSection';
import { OurMomentsSection } from '../sections/OurMomentsSection';
import { InvitationSection } from '../sections/InvitationSection';
import { ScratchDateSection } from '../sections/ScratchDateSection';
import { CountdownSection } from '../sections/CountdownSection';
import { CelebrationsSection } from '../sections/CelebrationsSection';
import { VenueSection } from '../sections/VenueSection';
import { TwoFamiliesSection } from '../sections/TwoFamiliesSection';
import { LittleWishesSection } from '../sections/LittleWishesSection';
import { FooterSection } from '../sections/FooterSection';

function getInitialSide() {
  if (typeof window === 'undefined') return 'groom';
  const path = window.location.pathname.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const querySide = params.get('side')?.toLowerCase();
  if (querySide === 'bride' || path.includes('/bride')) return 'bride';
  if (querySide === 'groom' || path.includes('/groom')) return 'groom';
  return 'groom';
}

export function KankotriPage({ initialSide }) {
  const [showIntro, setShowIntro] = useState(true);
  const [activeSide, setActiveSide] = useState(() => initialSide || getInitialSide());
  const { isPlaying, play, toggle } = useAudioPlayer(weddingConfig.audio.src);

  // Ensure every page refresh starts cleanly at top so all scroll animations play deterministically
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setActiveSide(getInitialSide());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleSwitchSide = (nextSide) => {
    setActiveSide(nextSide);
    const nextPath = `/${nextSide}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
  };

  const handleBegin = () => {
    play();
    setShowIntro(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const sideConfig = weddingConfig.sides[activeSide] || weddingConfig.sides.groom;
  const sideEvents = eventsData[activeSide] || eventsData.groom;
  const sideVenue = venueData[activeSide] || venueData.groom;

  return (
    <div className="invitation-shell">
      <div className="paper-grain-overlay" aria-hidden="true" />
      {!showIntro && <ScrollProgressBar />}
      {!showIntro && <GlobalPetalShower />}
      {!showIntro && (
        <RoyalSideHeader
          activeSide={activeSide}
          onSwitchSide={handleSwitchSide}
          couple={weddingConfig.couple}
        />
      )}

      <AnimatePresence>
        {showIntro && (
          <IntroSplash
            monogram={weddingConfig.monogram}
            onBegin={handleBegin}
          />
        )}
      </AnimatePresence>

      <main aria-hidden={showIntro}>
        <HeroSection
          couple={weddingConfig.couple}
          sideConfig={sideConfig}
        />

        <OurMomentsSection />

        <InvitationSection
          couple={weddingConfig.couple}
          sideConfig={sideConfig}
          activeSide={activeSide}
        />

        <ScratchDateSection sideConfig={sideConfig} venue={sideVenue} />

        <CountdownSection
          targetIso={weddingConfig.dates.countdownTargetIso}
          sideConfig={sideConfig}
        />

        <CelebrationsSection events={sideEvents} sideConfig={sideConfig} />

        <VenueSection venue={sideVenue} />

        <TwoFamiliesSection />

        <LittleWishesSection />
      </main>

      <FooterSection couple={weddingConfig.couple} />

      <MusicToggle isPlaying={isPlaying} onToggle={toggle} />
    </div>
  );
}
