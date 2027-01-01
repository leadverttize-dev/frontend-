# Leadvertize Frontend

Next.js (App Router) + React + Tailwind CSS frontend for **Leadvertize — AI-Powered Revenue Operations for Real Estate**.

> **Scope note:** This repository implements the focused **Landing Page** (`/`, `src/app/page.tsx`) with all landing components isolated under `src/components/landing/`, leaving `/pricing`, `/platform`, `/about`, `/login`, and dashboard routes clean for teammates to build.

## Quick Start

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000` (with the Express backend running on `http://localhost:5000`).

## Scripts

- `npm run dev` — Start the Next.js dev server (Turbopack)
- `npm run build` — Production build
- `npm run start` — Serve the production build
- `npm run typecheck` — Generate Next.js route types (`next typegen`) and run `tsc --noEmit`

## Design & Architecture

- **Brand Palette:** Pure white page with soft ice-aqua surfaces (`#EEF7F8`, `#E3F1F3`), deep Petrol ink (`#0B2027`), Lime accent (`#C8F560`), and Coral accent (`#FF6B4A`). Fonts: Space Grotesk (headings) + Plus Jakarta Sans (body).
- **Focused, Uncluttered 6-Section Flow:**
  1. **Hero (`HeroSection.tsx`)** — Positioning, trust strip, and an interactive 3-tab product workspace preview (Dormant Leads / AI Sales Inbox / Booked Meetings).
  2. **Why Leadvertize (`ValueSection.tsx`)** — Today (Manual) vs. With Leadvertize comparison switcher.
  3. **How It Works (`PlatformSection.tsx`)** — 4-stage interactive workflow (Connect & Segment → Draft & Approve → Qualify & Handoff → Book & Measure) plus the "Five connected engines" dark band.
  4. **Pricing (`PricingSection.tsx`)** — 4 subscription tiers (Starter $149, Growth $299 — Most Popular, Professional $599, Enterprise Custom) with proposed-pricing disclaimer; each CTA pre-selects that plan interest and scrolls to the demo form.
  5. **Operator Trust (`TrustSection.tsx`)** — Founder story card with verified experience highlights.
  6. **2-Step Book a Demo (`BookDemoSection.tsx`)** — Progressive 2-step booking form with pill selectors (including plan interest and database size), timezone detection, and live Express backend integration.
- **Landing Assistant (`ChatWidget.tsx`)** — Floating guardrailed chat widget wired to `POST /api/v1/chat`.

## Backend Integration

All API calls live in `src/lib/api.ts` and target `NEXT_PUBLIC_API_URL` (defaults to `http://localhost:5000`):

- `GET /api/v1/landing/config` — Dynamic pilot status, demo slots, and database-size options (falls back to bundled defaults if unreachable)
- `POST /api/v1/demo-requests` — 2-step demo booking submission
- `POST /api/v1/pilot-updates` — Pilot rollout email subscription
- `POST /api/v1/chat` — Guardrailed landing assistant replies
