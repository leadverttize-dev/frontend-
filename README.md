# Leadvertize Frontend

Next.js (App Router) + React + Tailwind CSS frontend for **Leadvertize — AI-Powered Revenue Operations for Real Estate**.

> **Scope note:** This repository implements only the public **Landing Page** (`src/app/page.tsx`) with all landing components isolated under `src/components/landing/`, so teammates can cleanly build additional application routes (`/login`, `/dashboard`, `/leads`, `/campaigns`, etc.) without conflicts.

## Quick Start

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. Ensure the Node.js + Express backend (`backend-leadverttize-`) is running on `http://localhost:5000` (or update `NEXT_PUBLIC_API_URL` in `.env.local`).

## Design & UX Highlights

- **Architectural Luxury + Precision Tech Theme:** Warm Alabaster Ivory (`#FAF9F6`), Deep Obsidian (`#0B1215`), Signature Emerald (`#047857` / `#34D399`), Champagne Gold accents (`#C89B3C`), `Plus Jakarta Sans` + `Instrument Serif` + `Inter`.
- **Floating Glass Pill Navigation:** Active section tracking with clean mobile drawer.
- **Centered Editorial Hero + Dark Command Deck:** Full-width interactive 3-column RevOps workspace preview switching across Dormant Recovery, AI Qualification, and Booked Handover (clearly labelled illustrative).
- **Asymmetric Problem Bento + Workload Check:** Interactive Before/After funnel toggle paired with a live Dormant Database operational workload slider.
- **Vertical Sticky 5-Engine Explorer:** Accordion rail on the left paired with a sticky dark stage preview on the right.
- **Dark Pipeline Walkthrough & Editorial Founder Spread:** Interactive 8-step animated journey, magazine-style founder story with integrated Dubai → UK → Pakistan rollout strip, and a high-contrast pricing matrix.
- **User-Friendly Demo Booking:** Executive split panel with one-tap pill selectors for Business Type & Market, auto-detected timezone, date/slot picker, consent logging, and live Express backend integration.
