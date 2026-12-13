# ItsLife — Interactive Bilingual Life & Dilemma Game

**Crafted by KM**

> *“Hidup cuma sekali. Kecuali di sini.” / “You only live once. Except right here.”*

**ItsLife** is a sunlit, colorful, studio-grade interactive narrative web game written natively in **Bahasa Indonesia** and **English**. Customize your character’s origin, traits, and modular SVG avatar, build relationships across 8 expressive illustrated characters, complete multi-step side missions with late-game payoffs, and discover 16 nuanced endings (including 4 hidden secret endings) across a 5-chapter journey from age 17 to 35.

---

## Highlights & Features

- **Streamlined Character Creator & Modular Vector SVG Avatar Studio**
  - Customize **Name**, **Pronouns**, **Starting Stage** (Age 17 / 20 / 23), **6 Origin Backgrounds**, **2–3 Personality Traits** (from 12 impactful traits), and **6 Life Ambitions**.
  - Pure layered vector SVG portraits (skin tones, 8 hairstyles including casual hijab, eye expressions, accessories, outfits, pastel backdrops) with **Randomize** and **Quick Start**.
  - **Real Gameplay Impact:** Origins and Traits shift starting metrics, unlock exclusive color-coded dialogue choices, boost probability checks, and extend timed panic decisions.
- **8 Expressive Illustrated NPCs & Live Bond Meters**
  - Recurring characters (*Nadia*, *Raka*, *Pak Darmawan*, *Bu Ratna*, *Pak Bima*, *Pak Harun*, *Tari*, and *Sinta*) appear with modular SVG portraits, subtle breathing animation, live Affinity bars (`0–100`), and 7 dynamic expression swaps (`neutral`, `happy`, `worried`, `angry`, `shocked`, `sad`, `smirk`).
- **Massive Branching Bilingual Library (126+ Nodes · 42 Encounters · 28 Quests · 38 Endings)**
  - **Main Story (5 Full Chapters, 105 Nodes, 16 Endings including 4 Hidden Secret Endings):** Escalating crossroads with 10+ year delayed butterfly-effect callbacks.
  - **28 Multi-Step Side Missions (3 steps each):** Organized across **Career**, **Social**, **Family**, and **Mystery**, tracked in the **Quests** drawer with step progress and turn deadlines—earning unique Keepsakes that unlock secret rescues and hidden endings in Chapters 4–5.
  - **42 Grounded Slice-of-Life Encounters:** Contemporary Indonesian & modern city moments distributed across Acts 1–5.
  - **6 Curated "What If" Scenarios** + **Deterministic Daily Seeded Dilemma** + **Zero-Backend Scenario Studio (`#s=...`)**.
- **Warm, Tactile Daylight Aesthetic & Procedural Web Audio**
  - Warm sunlit cream canvas (`#FAF8F5`), crisp white cards (`#FFFFFF`), harmonious coral/marigold/sage/cobalt/lilac accents, **Bricolage Grotesque** + **Plus Jakarta Sans** + **JetBrains Mono**.
  - Zero-dependency procedural Web Audio API sound synthesizer (toggleable).
  - Clean, uncluttered stage (keyboard shortcuts `1–3`, `Space`, `M`, `Esc` work silently under the hood with zero on-screen clutter).
- **Viral Polish, Share Cards & Optional Supabase Telemetry**
  - **9:16 (`1080×1920`) Ending Card PNG Generator** with live global rarity %, top pivotal choices, final stats, and **Crafted by KM** signature.
  - **Interactive "Tree of Fate" (Pohon Takdir)** pan-and-zoom node graph showing visited paths vs. locked `???` branches.
  - **Challenge a Friend (`?challenge=...`)** side-by-side Fate Comparison mode.
  - **Supabase Live Telemetry & Cloud Sync** (`supabase/schema.sql` with strict RLS + atomic RPCs) with seamless offline simulation fallback when `.env` keys are absent.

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
