# Nana Swahili Restaurant — "Dine with Nana"

Official web platform for **Nana Swahili Restaurant** (and sub-brand **BBQ by Nana**) in Westlands, Nairobi.
Tagline: *"Bringing joy to food."*

---

## Architecture Decision Record (ADR)

- **Stack:** **Next.js (App Router, TypeScript)** + **Tailwind CSS** + **Zod** + **Fontsource (self-hosted fonts)** + **Vitest**.
- **Why Next.js App Router:**
  - Delivers fast SSR/SSG HTML on Kenyan 3G/4G mobile networks with minimal client JavaScript.
  - Built-in SEO support (`metadata`, dynamic `sitemap.xml`, `robots.txt`, JSON-LD structured data).
  - Automatic `next/image` optimization (`AVIF`/`WebP`, responsive `srcset`, lazy loading) once real restaurant photography is added.
  - Co-located API Route Handlers (`/api/reservations`, `/api/enquiries`, `/api/health`) handle Zod validation, input sanitization, honeypot spam traps, IP rate limiting, persistence, and email notifications without maintaining a separate backend server.
- **Self-Hosted Fonts:** `@fontsource/plus-jakarta-sans`, `@fontsource/fraunces`, `@fontsource/pacifico`, and `@fontsource/zilla-slab` bundle fonts directly with the app (zero runtime Google Fonts requests, zero layout shift).

---

## Setup & Scripts

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template and configure values
cp .env.example .env.local

# 3. Start local development server
npm run dev

# 4. Run typecheck, unit tests, and production build
npm run typecheck
npm test
npm run build
npm start
```

> **Windows PowerShell note:** If PowerShell execution policy blocks `npm`, use `npm.cmd` (e.g., `npm.cmd run dev`).

---

## How the Owner Updates Content (Zero Code Changes)

All menu prices, hours, locations, delivery links, and media slots live in four JSON files inside `src/data/`:

### 1. Menu Prices, Dishes & Data Conflicts (`src/data/menu.json`)
- Single source of truth for **Main Menu**, **BBQ by Nana**, and **Drinks**.
- Every item uses `price` (integer KES) or `variants` (e.g. `Single` / `Happy Hour (For 2)`, `Bottle` / `Glass`, `With Coconut Rice` / `With 2 Chapatis`).
- Items with conflicting source prices are flagged with `"needsReview": true` and `"reviewNote"` (Orange Juice, Strawberry Smoothie, Fish Fingers with Fries/Chips, and Fruit Salad). Update the numbers once confirmed and remove `"needsReview"`.

### 2. Hours, Locations, Contact & Delivery Links (`src/data/site-config.json`)
- **Opening Hours:** Stored once under `hours` with `"TODO_CONFIRM_WITH_OWNER": true`. Update `displaySummary`, `schedule`, and `happyHour` once confirmed.
- **Locations (`locations` array):** Westlands (`Four Greenway, Westlands Road`) is primary. Kilimani (`Timau Plaza`) is included with `"confirmed": false`; set `"enabled": false` to hide it or `"confirmed": true` once verified.
- **Delivery URLs (`deliveryPartners`):** Replace the placeholder Uber Eats, Glovo, and Bolt Food links with the restaurant's live store URLs and set `"isPlaceholderUrl": false`.

### 3. Supplied Logos, Media & Videos (`public/media/` + `media-manifest.json`)
- **Untouched Originals:** All raw photos, videos, and `logo.jpg` backups live inside `media/_originals/` (excluded from Git and production builds).
- **Organized Production Media (`public/media/`):**
  - `public/media/brand/` — Favicons (`favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`, `maskable-icon-512x512.png`), cropped emblem (`nana-emblem.webp/.png`), wordmark (`nana-wordmark.webp/.png`), full lockup (`nana-logo-full.webp/.png`), and social share cards (`og-image.jpg`, `og-square.jpg`). Root `public/favicon.ico` and `public/site.webmanifest` are wired into `<head>`.
  - `public/media/images/` — WebP + JPEG fallback + responsive 640w assets organized into `hero/`, `home/`, `menu/{breakfast,starters,swahili-mains,lunch-dinner,snacks}`, `bbq/`, `drinks/`, `events/`, `gallery/`, and `about/`.
  - `public/media/videos/` & `public/media/video-stills/` — Compressed web MP4/WebM loops (stripped audio for ambient loops, lazy-loaded offscreen, poster fallback on `prefers-reduced-motion` and `Save-Data`) plus crisp extracted video stills.
- **Swap in one line:** Update any slot path in `src/data/assets.json` (synced with `media-manifest.json`).

### 4. Gallery (`src/data/gallery.json`)
- Add or reorder gallery entries and assign `imageId` keys matching `src/data/assets.json`.

---

## Swappable Reservation & Email Adapters

- **Reservations (`src/lib/reservations/provider.ts`):** Defaults to `LocalJsonReservationProvider` (writes to `data/submissions/` when the filesystem is writable and optionally forwards to `RESERVATION_WEBHOOK_URL`). Swap in EatApp, SevenRooms, or a custom POS client by implementing `ReservationProvider`.
- **Notifications (`sendNotificationEmail`):** Supports `console` (dev/local outbox), `webhook`, or `resend` (`RESEND_API_KEY`).

---

## Environment Variables (`.env.example`)

- `NEXT_PUBLIC_SITE_URL` — Canonical URL (e.g., `https://dinewithnana.co.ke`)
- `EMAIL_PROVIDER` — `console` | `webhook` | `resend`
- `NOTIFICATION_TO_EMAIL` / `NOTIFICATION_FROM_EMAIL`
- `RESEND_API_KEY` / `NOTIFICATION_WEBHOOK_URL`
- `RESERVATION_WEBHOOK_URL` — Optional external booking receiver
- `NEXT_PUBLIC_ANALYTICS_ENDPOINT` — Optional privacy-first beacon URL

---

## Deployment

Deploy to **Vercel**, **Netlify**, **Cloudflare**, or any Node 20+ host with a single command:

```bash
npm run build
```

Then start with `npm start` (or let Vercel/Netlify handle `.next` output automatically).
