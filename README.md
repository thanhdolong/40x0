# 40X0 Training

Rebranded marketing site for **40X0 Training** — strength & mobility coaching with
A.J. Harper at DIAKADI, San Francisco.

> Move Better. Lift Heavier. Last Longer.

The brand system (voice, color, motion, imagery rules) lives in **[BRAND.md](./BRAND.md)** —
read it before changing copy, color, or animation.

## Stack

- **Next.js 15** (App Router) + **React 19**
- **Tailwind CSS v4** (tokens in `app/globals.css` `@theme`)
- **GSAP + ScrollTrigger** (entrance, scroll reveals, count-ups, parallax)
- **next/og** for the dynamically generated social image
- **sharp** (dev only) — used once to process the credential logos

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

> Note: don't run `npm run build` while `npm run dev` is live — they share `.next`
> and the dev cache can corrupt. Stop dev first.

## Contact form

The form posts to `app/api/contact/route.ts`, which validates input and (optionally)
delivers via [Resend](https://resend.com). Without an API key it still validates and
returns success, so the UX is fully testable locally.

Set these environment variables in production (e.g. Vercel project settings) to enable
real email delivery:

| Variable | Required | Description |
|---|---|---|
| `RESEND_API_KEY` | to send email | Resend API key |
| `CONTACT_TO` | optional | Recipient (default `aj@40x0training.com`) |
| `CONTACT_FROM` | optional | Verified sender (default Resend sandbox) |

A honeypot field (`company`) silently drops bot submissions.

## Deploy (Vercel)

```bash
npm i -g vercel
vercel            # preview
vercel --prod     # production
```

`robots.txt`, `sitemap.xml`, the favicon (`app/icon.svg`), and the OpenGraph image
(`app/opengraph-image.tsx`) are all generated automatically. Update the domain in
`app/robots.ts`, `app/sitemap.ts`, and `app/layout.tsx` (`metadataBase`) if it changes.

## Content notes

- **All marketing copy is the original site's, preserved verbatim** (see BRAND.md §3).
- Photography in `public/images/` is scraped from the live site as a stand-in. Replacing
  the hero with real training **video** is the single biggest visual upgrade.
- The 1RM planner uses the Epley formula client-side — it's an estimate, labeled as such.

## Structure

```
app/
  layout.tsx            # fonts, metadata, JSON-LD
  page.tsx              # homepage composition
  globals.css           # design tokens + base styles
  api/contact/route.ts  # form handler (Resend-ready)
  opengraph-image.tsx   # social card
  icon.svg / robots.ts / sitemap.ts / not-found.tsx
components/             # Nav, Hero, Metrics, Services, About,
                        # Testimonials, Planner, Contact, Footer, Animator
```
