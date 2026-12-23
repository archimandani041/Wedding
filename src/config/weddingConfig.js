/**
 * ============================================================================
 *  SHANKAR-PARVATI 6-PAGE WEDDING INVITATION — CENTRAL CONFIGURATION
 * ============================================================================
 *  Edit ALL customizable details here without touching any UI component code.
 *
 *  ASSET GUIDE (`public/images/`):
 *    Page 1: shiva-hand.png, parvati-hand.png, couple-silhouette.png, elephant-table.png
 *    Page 2: om-symbol.png, temple-bells.png, hands-close.png
 *    Page 3: temple-pillar.png, lotus-corner.png
 *    Page 4: trishul.png, temple-bells.png, kalash.png, lotus-corner.png
 *    Page 5: standing-diya.png
 *    Page 6: hanging-diya.png, elephant-table.png
 *
 *  AUDIO GUIDE (`public/audio/`):
 *    Place your music file at: public/audio/wedding-song.mp3
 */

export const weddingConfig = {
  // ── Couple Names ──────────────────────────────────────────────────────────
  couple: {
    brideFirst: 'Princy',
    brideLast: 'Godhani',
    brideFull: 'Princy Godhani',
    groomFirst: 'Parthiv',
    groomLast: 'Mangukiya',
    groomFull: 'Parthiv Mangukiya',
    hashtag: '#PrincyWedsParthiv',
  },

  // ── Parents / Family Details ──────────────────────────────────────────────
  parents: {
    bride: {
      label: 'Parents of the Bride',
      names: "[Bride's Parents Names]",
    },
    groom: {
      label: 'Parents of the Groom',
      names: "[Groom's Parents Names]",
      prefix: 'S/o',
    },
  },

  // ── Wedding Date & Countdown Target ───────────────────────────────────────
  date: {
    dayNumber: '26',
    monthYear: 'JANUARY 2027',
    dayName: 'Tuesday',
    time: '[Time]',
    displayDate: '26 JANUARY 2027',
    displayDayWithTime: 'Tuesday | [Time]',
    // Target: January 26, 2027 00:00:00 IST (+05:30)
    countdownTargetISO: '2027-01-26T00:00:00+05:30',
  },

  // ── Copy & Headings Across All 6 Pages ────────────────────────────────────
  copy: {
    heroEyebrow: 'THE WEDDING OF',
    formalInviteLine:
      'Cordially solicit your gracious presence on the auspicious occasion of the wedding of our daughter',
    withLabel: 'with',
    saveTheDateHeading: 'SAVE THE DATE',
    countdownLabel: 'Wedding in',
    celebrationsHeading: 'Wedding Celebrations',
    thankYouHeading: 'Thank You',
    thankYouMessage:
      'Thank you for being part of our special celebration and making our beginning even more beautiful.',
  },

  // ── Calendar Event (Apple .ics & Google Calendar) ─────────────────────────
  calendar: {
    title: 'Wedding of Princy & Parthiv',
    description:
      'With the divine blessings of Lord Shiva & Goddess Parvati, join us to celebrate the sacred wedding of Princy Godhani & Parthiv Mangukiya on Tuesday, 26 January 2027.',
    location: '[Venue Name, Address]',
    // All-day event on January 26, 2027 (endDate exclusive per RFC 5545)
    startDate: '20270126',
    endDate: '20270127',
    isTimedEvent: false,
    icsFileName: 'princy-parthiv-wedding.ics',
  },

  // ── Page 5: Celebrations Timeline ─────────────────────────────────────────
  events: [
    {
      id: 'wedding',
      iconType: 'rings',
      title: 'Wedding',
      dateTime: '26 January 2027 - [Time]',
      venue: '[Venue Name, Address]',
      mapUrl: 'https://maps.google.com/?q=India',
      buttonLabel: 'Get Directions',
    },
    {
      id: 'reception',
      iconType: 'lantern',
      title: 'Wedding Reception & Dinner',
      dateTime: '26 January 2027 - [Time]',
      venue: '[Venue Name, Address]',
      mapUrl: 'https://maps.google.com/?q=India',
      buttonLabel: 'Get Directions',
    },
  ],

  // ── Background Music ──────────────────────────────────────────────────────
  audio: {
    src: '/audio/wedding-song.mp3',
    title: 'Wedding Melody',
    autoStartOnInteraction: true,
    volume: 0.45,
  },

  // ── Share Settings ────────────────────────────────────────────────────────
  share: {
    title: 'Princy & Parthiv — Wedding Invitation',
    text: 'With the divine blessings of Lord Shiva & Goddess Parvati, you are cordially invited to the wedding of Princy Godhani & Parthiv Mangukiya on 26 January 2027.',
    url: '',
  },

  // ── Image Asset Paths (`public/images/`) ──────────────────────────────────
  images: {
    shivaHand: '/images/shiva-hand-page1.png',
    parvatiHand: '/images/parvati-hand-page1.png',
    parvatiHandOnly: '/images/parvati-hand-only.png',
    parvatiSareePage1: '/images/parvati-saree-page1.png',
    couple: '/images/couple-silhouette.png',
    bridePage1: '/images/bride-page1.png',
    groomPage1: '/images/groom-page1.png',
    handsClose: '/images/hands-close.png',
    omSymbol: '/images/om-symbol.png',
    templeBells: '/images/temple-bells.png',
    templePillar: '/images/temple-pillar.png',
    lotusCorner: '/images/lotus-corner.png',
    trishul: '/images/trishul.png',
    kalash: '/images/kalash.png',
    standingDiya: '/images/standing-diya.png',
    hangingDiya: '/images/hanging-diya.png',
    elephantTable: '/images/elephant-table.png',
  },
};

export default weddingConfig;
