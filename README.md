# Leadvertize Frontend

Next.js (App Router) + React + Tailwind CSS frontend for **Leadvertize — AI-Powered Revenue Operations for Real Estate**.

> **Scope note:** This repository currently implements the public **Landing Page** (`src/app/page.tsx`) with all reusable landing components isolated under `src/components/landing/`, so teammates can cleanly add additional application routes (`/login`, `/dashboard`, `/leads`, `/campaigns`, etc.) without conflicts.

## Quick Start

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. Ensure the Node.js + Express backend (`backend-leadverttize-`) is running on `http://localhost:5000` (or update `NEXT_PUBLIC_API_URL` in `.env.local`).

## Scripts

- `npm run dev` — Start Next.js dev server (Turbopack)
- `npm run typecheck` — Run TypeScript type check
- `npm run build` — Create production build
- `npm start` — Run production server

## Key Features Implemented

- **Brand Design System:** Deep Navy (`#173C70`), Electric Blue (`#3478F6`), Teal (`#16A6A1`), `Manrope` + `Inter` typography, geometric L logo lockup.
- **Interactive Illustrative RevOps Dashboard:** Filterable pipeline activity rows and interactive weekly reactivation chart (clearly labelled illustrative).
- **Before / After Problem Comparison:** Interactive toggle comparing manual lead leakage vs. Leadvertize recovery.
- **Five Connected AI Engines:** Accessible tabbed showcase with engine-specific illustrative previews.
- **Animated 8-Step Workflow:** Interactive pipeline spotlight with replay control and reduced-motion support.
- **Founder & Validation Pricing:** Authentic founder portrait, PRD-compliant footnotes, and pricing cards that pre-select the chosen tier in the Demo Booking form.
- **Live Backend Integration:** Timezone-aware Book a Demo form (`POST /api/v1/demo-requests`), Pilot Updates signup (`POST /api/v1/pilot-updates`), and dynamic config (`GET /api/v1/landing/config`).
