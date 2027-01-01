# Leadvertize Frontend

Next.js (App Router) + React + Tailwind CSS frontend for **Leadvertize — AI-Powered Revenue Operations for Real Estate**.

> **Scope note:** This repository implements only the focused **Landing Page** (`/`, `src/app/page.tsx`) with all landing components isolated under `src/components/landing/`, leaving `/pricing`, `/platform`, `/about`, `/login`, and dashboard routes clean for teammates to build.

## Quick Start

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000` (with the Express backend running on `http://localhost:5000`).

## Design & Architecture

- **Logo-Matched Brand Identity:** Deep Royal Navy (`#143A78`), Vibrant Blue (`#2F76F6`), Ocean Cyan (`#2B95C6`), Emerald Teal (`#139E9B`), Midnight Navy (`#0B192C`), and clean Ice Mist (`#F6F9FD`) surfaces.
- **Focused, Uncluttered 5-Section Flow:**
  1. **Hero (`HeroSection.tsx`)** — Clean positioning + interactive 3-node Lead-to-Appointment preview mirroring the Leadvertize logo.
  2. **Why Leadvertize (`ValueSection.tsx`)** — 3 clear value pillars + compact Today vs. Leadvertize comparison switcher.
  3. **How It Works (`PlatformSection.tsx`)** — Deep Midnight Navy 4-stage interactive workflow stepper (`Connect & Segment → Reactivate & Nurture → AI Qualify & Handoff → Book & Measure`).
  4. **Operator Trust (`TrustSection.tsx`)** — Compact founder story card with verified experience highlights.
  5. **2-Step Book a Demo (`BookDemoSection.tsx`)** — Progressive 2-step booking form with pill selectors, timezone detection, and live Express backend integration (`POST /api/v1/demo-requests` & `POST /api/v1/pilot-updates`).
