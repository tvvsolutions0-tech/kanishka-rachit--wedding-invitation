export const INVITATION_ASSETS = {
  floralCorner: '/src/assets/images/royal_floral_corner_1797710600894.jpg',
  jubileeWreath: '/src/assets/images/silver_jubilee_wreath_1797710601914.jpg',
  venueCourtyard: '/src/assets/images/jaipur_palace_courtyard_1797710601572.jpg',
  ivoryTexture: '/src/assets/images/ivory_gold_texture_1797710602716.jpg',
} as const;

export const EVENT_DETAILS = {
  coupleLine1: 'Shyam Dangayach',
  coupleLine2: 'Anita Dangayach',
  coupleShort: 'Shyam & Anita Dangayach',
  monogram: 'S & A',
  occasion: '25th Wedding Anniversary',
  subtitle: 'Silver Jubilee Celebration',
  headline: 'Celebrating 25 Beautiful Years of Togetherness',
  romanticQuote: '25 Years of Love, Laughter, Memories & Forever',
  journeyTitle: 'A Journey of Love',
  journeyBody:
    'Two hearts, one beautiful journey, and 25 wonderful years of togetherness. Join us as we celebrate a lifetime of love, cherished memories and everlasting companionship.',
  dateLabel: '26 DECEMBER 2026',
  dayOfWeek: 'Saturday',
  dinnerTime: '6:00 PM ONWARDS',
  venueName: 'County Ville',
  venueAddressLine1: 'Bagru Ajmer Road, Jaipur',
  venueAddressLine2: 'Rajasthan',
  fullVenueAddress: 'County Ville, Bagru Ajmer Road, Jaipur, Rajasthan',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=County+Ville+Bagru+Ajmer+Road+Jaipur+Rajasthan',
  // 26 December 2026, 18:00 IST (+05:30)
  eventIsoStart: '2026-12-26T18:00:00+05:30',
  rsvpTitle: 'We Would Be Delighted by Your Presence',
  rsvpSignOff: 'With love,',
  rsvpFamily: 'Dangayach Family',
} as const;

export const JOURNEY_MILESTONES = [
  {
    year: '2001',
    title: 'The Beginning',
    caption: 'Two souls united in love, family blessings, and a promise for life.',
  },
  {
    year: '2013',
    title: 'Growing Together',
    caption: 'Years filled with laughter, shared dreams, and timeless memories.',
  },
  {
    year: '2026',
    title: 'Silver Jubilee',
    caption: 'Twenty-five luminous years celebrated with everyone we hold dear.',
  },
] as const;

export function downloadCalendarInvite(): void {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Dangayach Family//Silver Jubilee Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:shyam-anita-25th-anniversary-2026@dangayach',
    'DTSTAMP:20261219T120000Z',
    // 18:00 IST = 12:30 UTC; 23:00 IST = 17:30 UTC
    'DTSTART:20261226T123000Z',
    'DTEND:20261226T173000Z',
    'SUMMARY:25th Wedding Anniversary — Shyam & Anita Dangayach',
    'DESCRIPTION:Celebrating 25 Beautiful Years of Togetherness (Silver Jubilee Celebration). Dinner 6:00 PM onwards. With love, Dangayach Family.',
    'LOCATION:County Ville, Bagru Ajmer Road, Jaipur, Rajasthan',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Shyam-Anita-25th-Anniversary.ics';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
