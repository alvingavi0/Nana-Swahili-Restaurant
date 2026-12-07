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

### 3. Supplied Logos & Photography (`public/assets/` + `src/data/assets.json`)
- Drop supplied logo files into `public/assets/brand/` (never redraw, recolor, or distort) and set `logos.nanaMain` / `logos.bbqByNana` in `src/data/assets.json`.
- Drop dish, interior, BBQ, bar, and event photos into `public/assets/` and assign their `/assets/...` paths in `src/data/assets.json`.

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
