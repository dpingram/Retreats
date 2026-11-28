# Launch blockers and unresolved decisions

Internal only. Nothing here appears on the public site. Source: project brief, sections 12-15.

## Hard blockers before the site goes public or any paid traffic runs

| # | Item | Why it blocks | Owner |
|---|------|---------------|-------|
| 1 | Form endpoint and email provider chosen | Without `PUBLIC_FORM_ENDPOINT`, forms run in development mode and nothing is delivered. The site tells visitors this. Do not launch like this. | Founder |
| 2 | Data processor named, privacy notice completed, unsubscribe mechanism live | UK GDPR / PECR. Privacy page has placeholders for processors and contact details. Every email needs an unsubscribe link. | Founder + adviser |
| 3 | Public contact email (or decision to have none) | Not invented. FAQ and privacy pages show a holding line until `PUBLIC_CONTACT_EMAIL` is set. | Founder |
| 4 | Name, domain and trademark clearance | "Landfall" is a working name. Not checked. No public provisional note any more, so clear it before launch. | Founder |
| 5 | Ad platform policy review (Meta, Google, LinkedIn) | Psychedelic-related content is restricted on most platforms. Do not disguise content to avoid moderation. Treat paid channels as unproven; organic LinkedIn, newsletters and communities are the safer first test. | Founder |
| 6 | Set `PUBLIC_INDEXABLE=true` deliberately | Site is `noindex` by default. | Founder |

## Demand-test copy now on the site (founder decision, 28 Nov 2026)

The site is written as if expeditions are running (Ferriss-style demand test). That means the public copy now asserts things that are not yet true. Each needs to become true, or the copy must change, before anyone is asked to pay:

- **Dates:** Spring 21-25 Apr, Summer 16-20 Jun, Autumn 22-26 Sep, Winter 1-5 Dec 2027 (`src/config/site.ts`). Decide now what you tell applicants if a date doesn't run.
- **Price and inclusions:** £4,500 all-inclusive from Lisbon; inclusions listed on /dates (basecamp under canvas, transfers, meals, kit, coaching, preparation calls, six weeks of integration). None are contracted.
- **Team:** copy describes trained psilocybin facilitators, an outdoor lead and a coach, and medical/psychological screening. No one is engaged. No names or credentials are published.
- **Location:** "coastal basecamp on Portugal's Atlantic coast, a couple of hours from Lisbon". No site exists.
- **Legal commitment:** /psilocybin and FAQ state the session "only runs in a form that Portuguese legal advice confirms is lawful". You must obtain that advice before taking money, and honour the promise to tell applicants first if delivery changes.
- **Guardrails kept:** no payment taken at application (stated on the form), no fake scarcity beyond the real 12-person group size, no testimonials, no invented names or credentials, no efficacy or treatment claims.
- **Risk to note:** advertising a retreat built around a controlled substance as if it is running increases exposure under UK consumer protection and advertising rules and with ad platforms. Get the lawyer to read the live copy before paid traffic.

## Application fee (€250)

- Site states shortlisted applicants pay €250 after the call, credited to the place or refunded in full if not accepted **or if the expedition doesn't run**. Keep that last clause: without it you are holding money for a service that may never exist.
- The site does not collect it. Do not collect it from anyone until: Portuguese legal advice is in hand; a payment provider has approved the business (Stripe and most processors restrict drug-related businesses, so get written approval first or risk frozen funds); refund terms and a written policy exist; and you can actually run the expedition you're taking the fee for.
- Mixed currencies: price is in £, fee in €. Pick one before launch.

## Must be resolved before accepting bookings or delivering anything (not before registering interest)

- Portuguese legal advice on whether a commercial retreat can lawfully supply or administer psilocybin. Decriminalisation of personal possession does not settle this.
- Qualified facilitation, screening, informed consent, emergency arrangements, insurance and a safe delivery model.
- Venue, dates, inclusions and final price.

## Open decisions

- Brand: name, logo, palette, typography. Current identity is provisional (tokens in `src/styles/global.css`, copy in `src/config/site.ts`).
- Imagery: all visuals are placeholder illustrations. Source licensed or commissioned photography (Portuguese landscapes, trails, Atlantic coast, simple outdoor settings, reflective moments). No stock models posed as participants.
- Hosting provider, analytics platform (Plausible wired in, off by default), CRM.
- Programme: the five-day outline is illustrative and labelled as such. How the programme works for someone who opts out of the psychedelic element is unresolved (FAQ says so).
- Pricing and capacity: 8-12 people and £3,500-£5,000 are test assumptions.
- No go/no-go threshold has been agreed for the demand test.

## Ebook

- Not written or scientifically reviewed. Site shows a "forthcoming guide" registration. To switch to download mode: add the reviewed PDF to `public/downloads/` and set `guide.fileUrl` in `src/config/site.ts`.
- Title is provisional. Needs verified primary sources, no dosing/sourcing/self-administration content, and a qualified reviewer.

## Steve Tappin

- Internal action item only. Speak with him about the concept and possible involvement. Do not assume agreement. His name, image and credentials are not on the site and must not be added without his agreement.

## Demand test (after launch)

- Interview 10-15 prospects (motivation, concerns, programme fit, willingness to pay the indicative price).
- Do not treat guide sign-ups as proof of demand. Distinguish free-download leads from qualified retreat prospects.
- Track by source/medium/campaign: visits, guide requests, cohort registrations, conversion, cost per lead, interview bookings, stated willingness to pay. The forms capture `utm_*` and referrer hostname; this goes to the form endpoint only, never to analytics.

## Logo

- Files in `public/brand/` (horizontal, reversed, stacked, mark, reversed mark) plus `public/favicon.svg`. Wordmark is Cormorant Garamond SemiBold (SIL Open Font License, free for logo use), converted to outlines so it needs no font installed.
- The mark (arched doorway, sun on the Atlantic horizon) is tied to the working name only loosely and would survive a rename. Run a basic trademark search on the mark and name together before investing in print or signage.
