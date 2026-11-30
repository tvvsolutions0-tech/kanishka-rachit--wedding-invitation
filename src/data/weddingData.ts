export const WEDDING_ASSETS = {
  ganeshaEmblem: '/src/assets/images/ganesha_emblem_1796071503638.jpg',
  royalArchFrame: '/src/assets/images/royal_arch_frame_1796071503940.jpg',
  peacockLawnVenue: '/src/assets/images/peacock_lawn_venue_1796071505270.jpg',
  jaipurHaveliVenue: '/src/assets/images/jaipur_haveli_venue_1796071505300.jpg',
  floralRoseGarland: '/src/assets/images/floral_rose_garland_1796071505576.jpg',
} as const;

/**
 * Configurable countdown target in Indian Standard Time (Asia/Kolkata, UTC+05:30).
 * Since no specific countdown clock hour was declared for the start of the day,
 * this defaults to the start of the wedding date (00:00:00 IST on 11 Dec 2026)
 * and can be adjusted in one place if the family specifies an exact ceremony start time.
 */
export const WEDDING_COUNTDOWN_CONFIG = {
  timeZone: 'Asia/Kolkata',
  defaultTimeIST: '00:00:00',
  targetIsoIST: '2026-12-11T00:00:00+05:30',
  displayLabel: '11 December 2026 · Indian Standard Time (IST)',
} as const;

export const INVITATION_DETAILS = {
  ganeshTitle: 'Om Shree Ganeshay Namah',
  ganeshShlokaLine1: 'ॐ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।',
  ganeshShlokaLine2: 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
  hostsLine: 'Smt. Rinku & Shri. Dinesh Kumar Vaid',
  requestLine: 'Request the honour of your presence for the wedding occasion of their daughter',
  bride: {
    displayName: 'KANISHKA (TANU)',
    shortName: 'Kanishka',
    nickname: 'Tanu',
    parents: 'Smt. Rinku & Shri. Dinesh Kumar Vaid',
    grandparentsLine: 'Grand D/o Late Smt. Shanti Devi & Late Shri. Satya Narayan Ji Vaid',
    familyName: 'Vaid Family',
    familyOrigin: '(Niwaru Wale)',
  },
  groom: {
    displayName: 'RACHIT',
    shortName: 'Rachit',
    parents: 'Smt. Roshni & Sh. Shrikishan Ji Koolwal',
    parentsLine: 'S/o Smt. Roshni & Sh. Shrikishan Ji Koolwal',
    grandparentsLine: 'Grand S/o Late Smt. Naangi Devi & Late Shri Nathulal Ji Koolwal',
    familyName: 'Koolwal Family',
  },
  weddingDateDisplay: 'Friday, 11 December 2026',
  saveTheDate: {
    title: 'SAVE THE DATE',
    couple: 'KANISHKA & RACHIT',
    date: '11 Dec 26',
  },
  thankYou: {
    message:
      'WE LOOK FORWARD TO CELEBRATING THIS SPECIAL OCCASION WITH YOU AND CREATING CHERISHED MEMORIES.',
    rsvpLabel: 'RSVP',
    familyLine: 'VAID Family',
    subLine: '(Niwaru Wale)',
  },
} as const;

export interface WeddingEventItem {
  id: string;
  name: string;
  date: string | null;
  time: string;
  venue?: string;
  note?: string;
  category: 'pre-wedding' | 'wedding';
  motif: 'rice' | 'ganesha' | 'home' | 'mehandi' | 'baraat' | 'dinner' | 'phere';
}

export const PRE_WEDDING_EVENTS: WeddingEventItem[] = [
  {
    id: 'peela-chawal',
    name: 'PEELA CHAWAL',
    date: 'Saturday, 5 December 2026',
    time: '7:15 AM',
    category: 'pre-wedding',
    motif: 'rice',
  },
  {
    id: 'sankadi-vinayak',
    name: 'SANKADI VINAYAK',
    date: 'Wednesday, 9 December 2026',
    time: '7:15 AM',
    category: 'pre-wedding',
    motif: 'ganesha',
  },
  {
    id: 'chaak-home',
    name: 'CHAAK (HOME)',
    date: null, // Date intentionally omitted as not specified in the invitation PDF
    time: '10:15 AM',
    note: 'At Residence',
    category: 'pre-wedding',
    motif: 'home',
  },
  {
    id: 'mehandi',
    name: 'MEHANDI',
    date: 'Thursday, 10 December 2026',
    time: '1:15 PM',
    venue: 'Khandelwal Mahashabha Bhawan, Shastri Nagar, Jaipur',
    category: 'pre-wedding',
    motif: 'mehandi',
  },
];

export const MAIN_WEDDING_EVENTS: WeddingEventItem[] = [
  {
    id: 'barat-swagat',
    name: 'BARAT SWAGAT',
    date: 'Friday, 11 December 2026',
    time: '8:15 PM',
    category: 'wedding',
    motif: 'baraat',
  },
  {
    id: 'dinner',
    name: 'DINNER',
    date: 'Friday, 11 December 2026',
    time: '8:15 PM',
    category: 'wedding',
    motif: 'dinner',
  },
  {
    id: 'phere',
    name: 'PHERE',
    date: 'Friday, 11 December 2026',
    time: 'MIDNIGHT',
    category: 'wedding',
    motif: 'phere',
  },
];

export interface VenueInfo {
  id: string;
  roleLabel: string;
  name: string;
  address: string;
  eventsSummary: string;
  image: string;
  imageAlt: string;
  mapsQueryUrl: string;
}

export const VENUES: VenueInfo[] = [
  {
    id: 'pre-wedding-venue',
    roleLabel: 'Mehandi Celebration Venue',
    name: 'Khandelwal Mahashabha Bhawan',
    address: 'Shastri Nagar, Jaipur',
    eventsSummary: 'Mehandi · Thursday, 10 December 2026',
    image: WEDDING_ASSETS.jaipurHaveliVenue,
    imageAlt: 'Traditional Rajasthani courtyard pavilion for pre-wedding ceremonies in Shastri Nagar, Jaipur',
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=Khandelwal+Mahashabha+Bhawan,+Shastri+Nagar,+Jaipur',
  },
  {
    id: 'wedding-venue',
    roleLabel: 'Wedding Ceremony & Reception Venue',
    name: 'Entertainment Paradise',
    address: 'Peacock Lawn, JLN Marg, Tonk Road, Jaipur',
    eventsSummary: 'Barat Swagat · Dinner · Phere',
    image: WEDDING_ASSETS.peacockLawnVenue,
    imageAlt: 'Peacock Lawn evening wedding pavilion at Entertainment Paradise, JLN Marg, Tonk Road, Jaipur',
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=Entertainment+Paradise,+Peacock+Lawn,+JLN+Marg,+Tonk+Road,+Jaipur',
  },
];
