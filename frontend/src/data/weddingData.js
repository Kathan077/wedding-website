/**
 * Central wedding configuration for both Groom Side and Bride Side invitations.
 * Replace placeholder couple/family names when final names are provided.
 */
export const weddingConfig = {
  monogram: {
    firstInitial: 'G',
    secondInitial: 'B',
  },
  couple: {
    groomFirstName: 'Groom',
    groomFamilyName: "GROOM'S FAMILY NAME",
    groomMother: "Groom's Mother",
    groomFather: "Groom's Father",
    brideFirstName: 'Bride',
    brideFamilyName: "BRIDE'S FAMILY NAME",
    brideMother: "Bride's Mother",
    brideFather: "Bride's Father",
  },
  dates: {
    heroDates: '11 – 13 February 2027',
    weddingDayName: 'Friday',
    weddingDateDisplay: '12th February 2027',
    weddingTimeDisplay: '6:30 PM (Hasta Melap)',
    countdownTargetIso: '2027-02-12T18:30:00+05:30',
  },
  audio: {
    // Drop your custom MP3 into frontend/public/audio/madhaniya.mp3 to auto-play it
    src: '/audio/madhaniya.mp3',
  },
  sides: {
    groom: {
      id: 'groom',
      label: 'Groom Side',
      gujaratiLabel: 'વર પક્ષ',
      heroDates: '11 – 13 February 2027',
      eyebrowGreeting: 'TOGETHER WITH OUR FAMILIES',
      invitationHeading: 'We Joyfully Invite You',
      celebrationsSubtitle: 'શુભ પ્રસંગો • આવો, ઉત્સવ અને આશીર્વાદના આ પળોને સાથે ઉજવીએ.',
      primaryOrder: 'groom-first',
      scratchDay: 'શુક્રવાર • Friday',
      scratchDate: '12/02/2027',
      countdownLabel: '12 February 2027 • Evening at 6:30 PM',
    },
    bride: {
      id: 'bride',
      label: 'Bride Side',
      gujaratiLabel: 'કન્યા પક્ષ',
      heroDates: '11 – 12 February 2027',
      eyebrowGreeting: 'WITH THE DIVINE BLESSINGS OF THE ALMIGHTY & OUR ELDERS',
      invitationHeading: 'We Joyfully Invite You',
      celebrationsSubtitle: 'We cordially invite you and your family to grace our auspicious celebrations.',
      primaryOrder: 'bride-first',
      scratchDay: 'Friday',
      scratchDate: '12th February 2027',
      countdownLabel: '12th February 2027 · 6:30 PM (Hasta Melap)',
    },
  },
};

