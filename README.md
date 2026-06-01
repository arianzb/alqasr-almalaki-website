# AlQasr AlMalaki Events (القصر الملكي للحفلات)

Bilingual (English / Arabic) marketing site for a Dubai-based events and
entertainment company. Built with Next.js App Router, TypeScript, and Tailwind v4.

## Stack

- **Next.js 16** (App Router, React 19) + **TypeScript**
- **Tailwind CSS v4** with brand design tokens (cobalt on ivory, dual light/dark)
- **Motion** (`motion/react`) for the mobile menu; IntersectionObserver + CSS for scroll reveals
- **Phosphor** icons (`@phosphor-icons/react`)
- **react-hook-form** + **Zod** for the contact form, **Resend** for email delivery
- Bilingual routing via a `[locale]` segment with full RTL support for Arabic

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000  (redirects to /en)
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

The root path redirects to the visitor's preferred language (`/en` or `/ar`).

## Contact form email

The contact form posts to `app/api/contact/route.ts`, which sends mail via
[Resend](https://resend.com). Without credentials the form gracefully falls back
to a prefilled `mailto:` link, so it works out of the box.

To enable real delivery, copy `.env.example` to `.env.local` and set:

```
RESEND_API_KEY=...                  # from resend.com
CONTACT_TO_EMAIL=you@yourdomain.com # where enquiries are delivered
CONTACT_FROM_EMAIL="AlQasr AlMalaki Events <hello@yourdomain.com>"  # a verified sender
```

## Editing content

- **Copy / translations:** `i18n/dictionaries/en.ts` and `ar.ts` (identical shape).
- **Services (the 9 licensed activities):** `lib/services.ts`.
- **Contact details, phone, email, map:** `lib/site.ts`.
- **Brand colors, fonts, light/dark tokens:** `app/globals.css`.

## Assets

- `public/logo/` holds the crown + palace logo (extracted from the company profile).
  Replace `logo-mark.png` / `logo-full.png` and `app/icon.png` to swap the brand mark.
- `public/images/` holds the event photography. Drop in real event photos using the
  same filenames to replace the placeholders. They render black and white via the
  `.brand-photo` treatment in `app/globals.css`.

## Structure

```
app/
  [locale]/            # root layout (sets lang/dir) + Home, About, Services, Contact
  api/contact/         # Resend email route
i18n/                  # locale config, dictionaries, loader
components/            # Header, Footer, ContactForm, ServiceCard, Reveal, etc.
lib/                   # site constants + services data
proxy.ts               # locale negotiation + redirect
```
