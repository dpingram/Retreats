# Retreat brochure site (provisional)

Static brochure and demand-validation site for a proposed five-day personal development retreat in Portugal. Built with [Astro](https://astro.build) (static output, no client framework). Direction and guardrails come from the project brief; open items are in [`LAUNCH_BLOCKERS.md`](LAUNCH_BLOCKERS.md).

Why this stack: pure static HTML, near-zero runtime JS (only the nav toggle and form handler), fast, deployable anywhere for free, easy to edit.

## Local development

```bash
npm install
cp .env.example .env   # optional
npm run dev            # http://localhost:4321
npm run build          # outputs to dist/
npm run preview        # serves dist/
npm run check:links    # after build: verifies internal links and anchors
```

Requires Node 20+.

## Where to change things

| What | Where |
|------|-------|
| Name, headline, dates, price, inclusions, CTA text, nav, consent wording | `src/config/site.ts` |
| Five-day programme | `src/config/programme.ts` |
| Colours, fonts, spacing (brand tokens) | `:root` in `src/styles/global.css` |
| Page copy | `src/pages/*.astro` |
| Placeholder illustrations | `src/components/Landscape.astro` (replace with real photography) |
| Share image | `public/og.png` (1200x630) |

Everything marked PROVISIONAL in `site.ts` is a working assumption, not a decision.

## Configuration (environment variables)

All are public (shipped to the browser). Never put secrets here. See `.env.example`.

- `PUBLIC_SITE_URL` canonical and social URLs
- `PUBLIC_FORM_ENDPOINT` where lead forms POST JSON
- `PUBLIC_CONTACT_EMAIL` shown only when set
- `PUBLIC_PLAUSIBLE_DOMAIN` enables Plausible analytics; blank = no analytics
- `PUBLIC_INDEXABLE` `true` only at launch; default is `noindex`

## Forms

Two paths: **free ebook** (`/ebook`) and **expedition application** (`/dates`). Email and a marketing-consent tick are required; everything else is optional. No medical or sensitive data is collected. A hidden honeypot field filters basic bots.

**Development mode (no endpoint set):** the form validates and shows success, but nothing is stored or sent, and the success panel says so in a visible "not delivered" banner. Nothing is silently lost or falsely claimed.

**Live mode:** set `PUBLIC_FORM_ENDPOINT` to any service that accepts a JSON `POST` and returns 2xx (a form provider, or your own serverless function that forwards to your email platform). Payload:

```json
{
  "form": "apply",
  "submitted_at": "2026-01-01T12:00:00.000Z",
  "page": "/dates",
  "email": "...", "name": "", "role_sector": "", "motivation": "", "price_comfort": "", "departure": "autumn-2027",
  "marketing_consent": true,
  "consent_text": "exact wording shown",
  "attribution": { "utm_source": "", "utm_medium": "", "utm_campaign": "", "referrer": "hostname" }
}
```

Non-2xx or network failure shows an error and keeps the user's input. If your provider needs a different shape or CORS handling, add a small adapter function and point the endpoint at it.

### Testing forms

1. `npm run dev`, open `/dates`.
2. Submit empty: inline errors for email and consent, focus moves to the first error.
3. Enter a malformed email: format error.
4. Submit valid: success panel with dev-mode banner.
5. For live mode, set the endpoint, repeat, and confirm the record arrives. Also test an endpoint failure (wrong URL) shows the error state.

## Analytics

Off by default. When `PUBLIC_PLAUSIBLE_DOMAIN` is set, the Plausible script loads and a `Lead` event fires with the form type only. Form content is never sent to analytics. Update the privacy notice if you choose a different tool.

## The free ebook

Not written yet, so it is advertised as forthcoming. When a reviewed PDF exists, put it in `public/downloads/` and set `ebook.fileUrl` in `src/config/site.ts`; the site switches to "Get the free ebook" and shows the link after sign-up.

## Deployment

`npm run build` produces static files in `dist/`. Deploy to any static host (Netlify, Vercel, Cloudflare Pages, S3 and CDN). Build setting: command `npm run build`, output directory `dist`. Set the environment variables in the host's dashboard. Before going live, work through `LAUNCH_BLOCKERS.md`.

## Accessibility and quality notes

Semantic landmarks, skip link, visible focus, labelled fields with inline and summary errors (`role="alert"`), reduced-motion support, mobile-first layout, no external fonts or trackers by default. Checked at 1280px and 390px with no horizontal overflow. Run a screen-reader and contrast pass before launch.
