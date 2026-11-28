/**
 * Central configuration: brand, commercial hypotheses, CTA copy and integrations.
 * Everything marked PROVISIONAL is a working assumption, not a decision.
 */

const env = import.meta.env;

export const site = {
  // PROVISIONAL working name. Not cleared for trademark, company or domain use.
  name: 'Landfall',
  descriptor: 'Executive personal development retreat, Portugal',
  nameIsProvisional: true,

  url: (env.PUBLIC_SITE_URL as string | undefined) || '',
  contactEmail: (env.PUBLIC_CONTACT_EMAIL as string | undefined) || '',
  indexable: env.PUBLIC_INDEXABLE === 'true',

  headline: 'Build on your success through deeper self-understanding.',
  subhead:
    'Five immersive days in Portugal combining physical challenge, nature, philosophical reflection and guided psychedelic exploration. A proposed founding cohort, open to registration of interest.',
  description:
    'A proposed five-day personal development retreat in Portugal for accomplished, intellectually curious professionals. Register your interest in the founding cohort.',
};

/** PROVISIONAL test assumptions. Not validated pricing, capacity or a final offer. */
export const cohort = {
  sizeLabel: '8 to 12 people',
  durationLabel: 'Approximately five days',
  priceLabel: '£3,500 to £5,000 per person',
  priceNote:
    'Indicative only, used to test interest. Inclusions have not been defined and nothing can be booked or paid for.',
  location: 'Portugal',
  locationNote: 'No venue or region has been selected.',
  statusLabel: 'Proposed founding cohort',
  statusDetail: 'Registration of interest only. No dates, venue or bookings yet.',
};

export const cta = {
  cohort: 'Register interest in the founding cohort',
  cohortShort: 'Register interest',
  guideAvailable: 'Download the free guide',
  guideForthcoming: 'Register for the free guide',
  nonBinding:
    'Registering is non-binding. No payment is taken, and details will be shared as the programme develops.',
};

/**
 * The guide is advertised as downloadable ONLY when a real, reviewed file exists.
 * To switch on: put the PDF in /public/downloads and set fileUrl below.
 */
export const guide = {
  title: 'Psychedelics and Human Performance: A Guide for the Intellectually Curious',
  titleIsProvisional: true,
  fileUrl: '' as string, // e.g. '/downloads/guide.pdf' once written and reviewed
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
  { href: '/experience', label: 'Experience' },
  { href: '/philosophy', label: 'Philosophy' },
  { href: '/psychedelic-exploration', label: 'Psychedelic exploration' },
  { href: '/founding-cohort', label: 'Founding cohort' },
  { href: '/guide', label: 'Free guide' },
  { href: '/faq', label: 'FAQ' },
];

export const consent = {
  guide: (name: string) =>
    `I agree that ${name} may email me the guide and occasional updates about this proposed programme. I can unsubscribe at any time.`,
  cohort: (name: string) =>
    `I agree that ${name} may contact me by email about the founding cohort and related updates. I can unsubscribe at any time.`,
};
