# ItsLife — Indonesian Year-by-Year Life Simulation Sandbox & Interactive Story

**Crafted by KM**

> *“Hidup cuma sekali. Kecuali di sini.” / “You only live once. Except right here.”*

**ItsLife** is a sunlit, colorful, studio-grade **Year-by-Year Life Simulation Sandbox** written natively in **Bahasa Indonesia** and **English**. Live from birth (`Age 0`) or high school (`Age 15`) through retirement (`Age 58+`) and into **Generation 2** via your Last Will—featuring all **5 persistent sandbox tabs**, full Rupiah (`Rp`) payslip/tax/KPR/investment economy, aging modular vector SVG portraits, **17 interactive mini-games**, **32 collectible stamps**, **Time-Machine Rewind**, plus bonus narrative modes (5-Chapter Story Mode, 6 What-Ifs, Daily Dilemma, and Zero-Backend Scenario Studio).

---

## Highlights & Features

- **Full Year-by-Year Life Sandbox (`Age 0 → 80+` & Generation 2 Legacy)**
  - Start from **Birth** or **High School** across **13 Indonesian cities** (including Hard-Mode Kabupaten) or relocate to **13 overseas countries**, with randomized family backgrounds (`1/500` Conglomerate Dynasty roll), Origins, Traits, Ambitions, and **aging 3×4 Pas Foto SVG portraits** (red/blue ID backdrop by odd/even birth year, school uniforms, toga, cabinet lapel pin, graying senior hair).
  - Progress `+1` calendar year per turn across Indonesian eras (`2000s → 2010s → 2020s → 2030s → Indonesia 2045 → 2050+`), complete with `LONCAT →` post-retirement skip, `BERITA DUKA` 9:16 PNG obituary cards, **`SURAT WASIAT` Gen 2 heir inheritance**, 3-tab `CERMIN DIRI` reflection, and **`SEANDAINYA…` Time-Machine Rewind**.
- **All 5 Persistent Sandbox Tabs**
  - **LIFE (`HIDUP`):** Stage-adaptive Identity Card, 4 primary + 6 `Modal Diri` stats, shortcuts, `TAHUN INI` checklist, `KORAN EKONOMI` macro shocks, and reverse-chronological Life Diary.
  - **ACTIVITIES (`AKTIVITAS`):** SD/SMP/SMA SPMB, Campus SNBT/Mandiri/Overseas, S2 night school, Weekly Hour Allocator with Burnout gauge & 16 courses, 5 skills (`Lv 1–5`), `SIM C` & `SIM A`, 4 annual certifications, Sports/Hobbies/KilasGram/Travel, Retirement activities, Clinic & Insurance (`BPJS` / Private).
  - **PEOPLE (`ORANG`):** `TemuSapa` dating matcher, `PDKT → Pacaran → Lamaran → Menikah → Parenthood`, pet adoption, 7-expression SVG contact portraits, memory timelines, and yearly interactions.
  - **WORK (`KERJA`):** Annual `MEMO` dilemmas, full monthly `SLIP GAJI` (BPJS + progressive PPh 21), 16 career tracks (5 ranks each + Cabinet Minister official agenda), 3 side hustles, 9 independent businesses, and 4 high-risk shady shortcuts with 3-second reflective pause.
  - **ASSETS (`ASET`):** `BUKU TABUNGAN`, Debt payoff (`Pinjol`/`Paylater`), 16 investment instruments across 4 risk tiers, 10 vehicles (SIM-gated), 8 properties (Cash or KPR mortgage + FLPP cap), Smartphone/Laptop buff gadgets, and `IBUN Asset Management` portfolio terminal with recurring Auto-Invest.
- **All 17 Interactive 60fps Mini-Games & Exams**
  - 3-Bucket Allowance/THR/Wedding Allocator, Aug 17 Trivia, 8s Tug-of-War Timing Bar, TKA Entrance Exam, SIM C/A Theory (with answer key), 60fps Canvas Satpas S-Curve Motorcycle Steering Track, 3×3 Live Ticket War (+ Relaxed Mode), Thesis Defense, Psychotest, `Nota Nego` Salary Negotiation, Financial Literacy Quiz, Family Chat Hoax Fact-Checker, 14s SEV-1 Debug & Deploy Outage Triage, LPDP Interview, 14s Harbolnas 11.11 Order Packing Triage, Child Math Homework Helper, and 4 Annual Professional Certification Exams.
- **Bonus Narrative Modes + Supabase Live Telemetry**
  - Includes the full 5-Chapter Narrative Mode (105 nodes, 28 quests, 42 encounters, 16 endings), 6 Curated What-Ifs, Daily Seeded Dilemma, Zero-Backend Scenario Studio (`#s=...`), procedural Web Audio SFX, and `@supabase/supabase-js` telemetry + Ghost Echoes + Anonymous Auth cloud sync.

---

## Tech Stack

- **Frontend:** React 19, Vite 8, TypeScript (strict), Tailwind CSS v4
- **Animation & State:** Framer Motion, Zustand (v2 `localStorage` persistence), Lucide Icons
- **Audio & Graphics:** Web Audio API procedural synthesizer, HTML5 Canvas 2D (`1080×1920` poster export), Modular SVG illustration engine
- **Online & Testing:** `@supabase/supabase-js`, Vitest, compile-time `validateStoryGraph()` integrity checker

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Verify story graph integrity (105 main nodes, 42 encounters, 28 quests, 6 What-Ifs, Daily)
npm run validate:story

# 3. Run unit tests
npm run test

# 4. Start dev server
npm run dev

# 5. Typecheck & production build
npm run build
```

---

## Supabase Setup (Live Telemetry, Ghost Echoes & Cloud Sync)

ItsLife works out of the box with zero configuration (gracefully falling back to local persistence and realistic telemetry baselines). To enable **live global choice percentages**, **real ending rarities**, **Ghost Echoes**, and **anonymous cloud archive sync**:

1. Create a free project at [supabase.com](https://supabase.com).
2. Enable **Anonymous Sign-Ins** under **Authentication → Providers → Allow anonymous sign-ins** (required for Ghost Echo submissions and cloud profile sync).
3. Run the entire contents of [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL Editor (creates RLS-protected tables + atomic RPCs).
4. Copy `.env.example` to `.env.local` and fill in your credentials:
   - `VITE_SUPABASE_URL` — your project API URL (`https://<ref>.supabase.co`)
   - `VITE_SUPABASE_PUBLISHABLE_KEY` — your project publishable key (`sb_publishable_...`; legacy `VITE_SUPABASE_ANON_KEY` is also accepted as a fallback)

---

## Deploy to Vercel

1. Import this GitHub repository in [vercel.com/new](https://vercel.com/new).
2. Vercel auto-detects [`vercel.json`](./vercel.json) (`framework: vite`, build command `npm run build`, output directory `dist`, SPA rewrites, and `/api/og` serverless function).
3. In **Project Settings → Environment Variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `VITE_SITE_URL` *(optional — e.g. your custom domain or `https://<project>.vercel.app`)*
4. Click **Deploy** (or push to `main` for automatic deployments).

---

*Crafted by KM.*
