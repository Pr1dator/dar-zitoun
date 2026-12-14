# Dar Zitoun — business showcase site

A bilingual (French / Arabic) showcase site for a small Tunisian olive-oil house.
This is **portfolio project 1 of 5** by [Med Aziz Masri](https://github.com/). Everything below is **fictional**: the brand, the address, the phone number, the people and the reviews were invented for the demo.

- **Live demo:** _add your Vercel URL here_
- **Repository:** _add your GitHub URL here_

Screenshots: put your captures in `docs/` and link them here.

- `docs/screenshot-home.png` — home, light mode
- `docs/screenshot-services.png` — products
- `docs/screenshot-gallery.png` — gallery with the lightbox open
- `docs/screenshot-contact.png` — contact form with a validation error
- `docs/screenshot-arabic.png` — home in Arabic (RTL)

## What it does

- **Five pages**: home, products, about the house, gallery, contact (plus a 404 page).
- **French + Arabic** with a real RTL layout (`dir` switches, logical Tailwind utilities, Cairo for Arabic, Fraunces + Manrope for French).
- **Light and dark mode**, saved in `localStorage`, following the system preference on first visit.
- **Contact form**: Zod validation on both sides, honeypot field, rate limit (5 messages / 15 min per IP), message stored in MongoDB, optional email notification by Resend or SMTP.
- **Testimonials and FAQ** loaded from the API, with loading, empty and error states.
- **Gallery** with category filters and a keyboard-accessible lightbox.
- **WhatsApp** calls to action with a pre-filled message, and a click-to-load Google Maps embed (no request until the visitor asks).
- **SEO**: per-page title, description, Open Graph, canonical, `robots.txt`, `sitemap.xml`, `LocalBusiness` JSON-LD.
- **Accessibility and performance**: semantic landmarks, skip link, visible focus rings, labelled controls, alt text, lazy images, `prefers-reduced-motion` respected, route-level code splitting.
- **Graceful degradation**: the site builds and runs without a database or a mail provider. The contact form then explains the situation and offers WhatsApp instead of pretending to send.

## Stack

| Layer | Choice |
| --- | --- |
| Frontend | React 19, Vite 6, TypeScript (strict), Tailwind CSS 4, React Router 7, Framer Motion |
| UI base | shadcn/ui pattern (Button, Input, Label, Select, Textarea) with Radix primitives |
| Motion | Adapted free components: Aceternity *Spotlight*, React Bits *Blur Text*, Magic UI style *Marquee* (all rewritten as small local components) |
| Backend | Node.js, Express, TypeScript, one Vercel serverless function at `/api/*` |
| Database | MongoDB Atlas + Mongoose (connection cached between invocations) |
| Validation | Zod schemas shared by the form and the API (`shared/contact.ts`) |
| Security | helmet, CORS allowlist, `express-rate-limit`, 16 kB JSON limit, hashed IP, no secrets in git |

## Run locally

```bash
npm install
cp .env.example .env      # fill in what you have, nothing is mandatory
npm run dev               # web on :5173, api on :3001
```

Other scripts:

```bash
npm run build      # typecheck + production build
npm run typecheck  # three tsconfig projects (app, vite config, api)
npm run lint       # eslint
npm run seed       # write testimonials + FAQ to MongoDB
npm run preview    # serve the built site
```

Without `MONGODB_URI`, `/api/testimonials` and `/api/faq` return the curated seed content, so the pages stay complete. The contact form returns `503 db_not_configured` and the UI says so.

## Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | for the contact form | Atlas connection string |
| `CORS_ORIGINS` | recommended | Comma separated allowed origins (add the Vercel domain) |
| `RESEND_API_KEY` | no | Email notification through Resend |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` | no | SMTP notification instead of Resend |
| `MAIL_FROM` / `MAIL_TO` | no | Sender and recipient of the notification |
| `PORT` | no | Local API port, default `3001` |

`GET /api/health` reports what is configured, without leaking values.

## API

| Method | Route | Notes |
| --- | --- | --- |
| `POST` | `/api/contact` | Zod validation, honeypot, 5 requests / 15 min / IP, saves to MongoDB, optional email |
| `GET` | `/api/testimonials` | Published testimonials, `s-maxage=300`, seed fallback |
| `GET` | `/api/faq` | Published FAQ entries, same caching |
| `GET` | `/api/health` | Status of database and mail channel |

## Data models

- `ContactMessage`: name, email, phone, subject, message, locale, status, `emailDelivered`, hashed IP, timestamps.
- `Testimonial`: slug, author, role (fr/ar), quote (fr/ar), rating, order, published.
- `Faq`: slug, question (fr/ar), answer (fr/ar), order, published.

## Deploy on Vercel

1. Push this folder to its own GitHub repository.
2. Import the repository in Vercel. The included `vercel.json` sets the Vite build and keeps every `/api/*` request on one serverless function (`api/[...path].ts`).
3. Add the environment variables above in **Project → Settings → Environment Variables**. Set `CORS_ORIGINS` to your production domain.
4. In MongoDB Atlas, allow network access from `0.0.0.0/0` (Vercel IPs change), then run `npm run seed` once from your machine.
5. Deploy, then check `/api/health` and send one test message through the contact page.

## Images

The site expects these files in `public/images/`: `hero-still-life.jpg`, `bottle.jpg`, `harissa.jpg`, `pantry-flatlay.jpg`, `press-hands.jpg`, `pouring-oil.jpg`, `grove-harvest.jpg`, `atelier.jpg`. Image prompts were given in the chat. If one is missing, the layout keeps its space and shows a labelled placeholder instead of a broken image.

## Notes

- All content is fictional. The domain `example` is used for the e-mail address, and the phone number is a placeholder.
- The rate limiter is in memory: each serverless instance counts on its own. For stricter limits, use Upstash Redis later.
- License: MIT for the code. Text and fictional brand are demo content only.
