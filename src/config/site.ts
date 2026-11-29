/**
 * Central configuration: brand, dates, price, CTA copy and integrations.
 * Dates and price are demand-test values (see LAUNCH_BLOCKERS.md). Change them here only.
 */

const env = import.meta.env;

export const site = {
  // Working name. Not yet cleared for trademark, company or domain use (internal note only).
  name: 'Landfall',
  descriptor: 'Five-day expeditions on Portugal’s Atlantic coast',

  url: (env.PUBLIC_SITE_URL as string | undefined) || '',
  contactEmail: (env.PUBLIC_CONTACT_EMAIL as string | undefined) || '',
  indexable: env.PUBLIC_INDEXABLE === 'true',

  headline: 'Trail, ocean, psilocybin and the hard questions.',
  subhead:
    'Five days on Portugal’s wild Atlantic coast for successful people who want to know themselves better. We sleep under canvas, run the cliffs, surf cold water and spend one day in a guided psilocybin session, with the preparation and integration to make it count.',
  thesis: 'The work is yours. We build the conditions.',
  description:
    'Five-day personal development expeditions on Portugal’s Atlantic coast combining trail running, surfing, wild camping, practical philosophy and a guided psilocybin session. 2027 dates open for applications.',
};

export const expedition = {
  groupSize: 12,
  groupLabel: '12 people maximum',
  nights: 4,
  durationLabel: '5 days, 4 nights',
  location: 'Portugal’s Atlantic coast',
  meetingPoint: 'Lisbon',
  price: '£4,500',
  priceNote: 'per person',
  included: [
    'Two preparation calls in the weeks before you arrive',
    'Medical and psychological screening',
    'All transfers from and back to Lisbon',
    'Four nights at our coastal basecamp, under canvas',
    'All meals, cooked over fire and from local producers',
    'Trail running, surfing and all kit and instruction',
    'Wood-fired sauna and ice bath, every day but one',
    'Coaching, facilitation and the guided psilocybin session',
    'Integration sessions for six weeks after you leave',
  ],
  excluded: ['Flights to and from Lisbon', 'Travel insurance'],
};

export type Departure = { id: string; season: string; dates: string; note: string };

export const departures: Departure[] = [
  { id: 'spring-2027', season: 'Spring', dates: 'Wed 21 to Sun 25 April 2027', note: 'Wildflowers on the cliffs, cool mornings, clean swell.' },
  { id: 'summer-2027', season: 'Summer', dates: 'Wed 16 to Sun 20 June 2027', note: 'Long light, warm evenings, the friendliest surf.' },
  { id: 'autumn-2027', season: 'Autumn', dates: 'Wed 22 to Sun 26 September 2027', note: 'Warmest sea of the year and the first big Atlantic swells.' },
  { id: 'winter-2027', season: 'Winter', dates: 'Wed 1 to Sun 5 December 2027', note: 'Cold water, empty trails, wild weather. For the committed.' },
];

/**
 * Application fee. Shown on the site; NOT collected by the site.
 * Collect manually after the first call, and only once legal advice and a payment
 * provider are in place (see LAUNCH_BLOCKERS.md).
 */
export const applicationFee = {
  amount: '€250',
  summary: 'Shortlisted applicants pay a €250 application fee before screening. It comes off your expedition price if you’re accepted, and it’s refunded in full if you’re not, or if your expedition doesn’t run.',
};

export const cta = {
  apply: 'Apply for a place',
  applyShort: 'Apply',
  ebook: 'Get the free ebook',
  applyTerms:
    'Every applicant is vetted. Sending this form is free; if we shortlist you after a call, there is a €250 application fee, credited to your place or refunded in full. Nothing is charged on this website.',
};

/**
 * The ebook is offered as a download ONLY when a real, reviewed file exists.
 * Until then the page takes sign-ups and sends it on publication.
 * To switch on: put the PDF in /public/downloads and set fileUrl.
 */
export const ebook = {
  title: 'Psychedelics and Human Performance',
  subtitle: 'A guide for the intellectually curious',
  fileUrl: '' as string,
  publishedLabel: 'Out early 2027',
  get available() {
    return this.fileUrl !== '';
  },
};

export const integrations = {
  /** POST endpoint receiving JSON. Blank = development mode (nothing delivered). */
  formEndpoint: (env.PUBLIC_FORM_ENDPOINT as string | undefined) || '',
  plausibleDomain: (env.PUBLIC_PLAUSIBLE_DOMAIN as string | undefined) || '',
};

export const nav = [
  { href: '/programme', label: 'The programme' },
  { href: '/psilocybin', label: 'Psilocybin' },
  { href: '/philosophy', label: 'Philosophy' },
  { href: '/dates', label: 'Dates & price' },
  { href: '/ebook', label: 'Free ebook' },
  { href: '/faq', label: 'FAQ' },
];

export const consent = {
  ebook: (name: string) =>
    `Send me the ebook and occasional emails from ${name}. I can unsubscribe at any time.`,
  apply: (name: string) =>
    `${name} may contact me by email about my application and future expeditions. I can unsubscribe at any time.`,
};
