import React from 'react';
import { ScratchCard } from '../components/ScratchCard';

/**
 * Interactive Pull-to-Reveal Wedding Scroll Section
 * Presents a large, richly textured royal wedding scroll with turned brass finials,
 * watercolor corner blossoms, festive confetti blast, and dynamic wedding date/venue details.
 */
export function ScratchDateSection({ sideConfig, venue }) {
  const isGroom = sideConfig?.id === 'groom';
  const rawAddress = venue?.streetAddress || '';
  const cleanVenue =
    rawAddress && !rawAddress.includes('<') ? rawAddress : 'Unjha, Gujarat';

  const ceremonyLine = isGroom
    ? `Hasta Melap • Evening at 6:30 PM • ${cleanVenue}`
    : `Hasta Melap at 6:30 PM • ${cleanVenue}`;

  return (
    <section
      id="scratch-date"
      style={{
        position: 'relative',
        overflow: 'hidden',
        paddingBlock: 'clamp(3.6rem, 7vw, 6.2rem)',
        paddingInline: 'clamp(1rem, 3vw, 2.5rem)',
        background:
          'radial-gradient(ellipse 85% 65% at 50% 50%, #FBF0F2 0%, #F9F4F1 50%, var(--color-cream) 100%)',
      }}
    >
      <ScratchCard
        dayLabel="FRIDAY"
        dateDay="12"
        dateMonth="February"
        dateYear="2027"
        ceremonyDetails={ceremonyLine}
        footerNote="See you on Friday, 12 February 2027"
      />
    </section>
  );
}
