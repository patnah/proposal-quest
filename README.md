# The Quest of Proposal Presentation

A two-panel educational game for EN30203 Effective Presentation (KVIS Thailand). Students play through 5 dragon-rider-themed stages reviewing the components of a research proposal presentation.

- **Dragonstone** — the student game, at `/`
- **Dragonpit** — the teacher dashboard, at `/dragonpit` (password-gated, opens in a new tab)

## Tech stack

React + TypeScript + Vite, Tailwind CSS, Framer Motion, Zustand, Howler.js, Firebase Firestore.

## Local setup

```bash
npm install
npm run dev
```

The app runs fully without Firebase configured — gameplay, scoring, and progress-saving all work via `localStorage`. Without Firebase env vars, Dragonpit just has nothing to display (a banner explains this).

## Firebase setup (for live Dragonpit sync)

1. Create a project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Firestore Database** (production mode is fine — rules are below).
3. In Project settings → General → Your apps, add a Web app and copy the config values.
4. Copy `.env.example` to `.env` and fill in the `VITE_FIREBASE_*` values.
5. In Firestore Database → Rules, paste the contents of [`firestore.rules`](firestore.rules) (it validates the shape of `students/*` documents without requiring auth — this is an open classroom tool, not a multi-tenant app).
6. Restart `npm run dev`.

No student login/auth is used. Each student's document is keyed by a sanitized `riderName_house` string.

## Audio

Background music, dragon roar, and SFX are **not bundled** — see [`public/audio/README.md`](public/audio/README.md) for the exact filenames and suggested CC0/royalty-free sources (Pixabay Audio, Freesound). The game runs fine without them; missing files just log a console warning.

## Dragonpit password

The teacher dashboard is gated by a client-side password (`FLD@303`, set in [`src/pages/dragonpit/PasswordGate.tsx`](src/pages/dragonpit/PasswordGate.tsx)). This is a classroom deterrent only — the password is visible in the bundled JS, and Firestore reads are open. Do not use this to protect anything more sensitive than viewing classroom progress.

## Extending content

- Banned rider-name words: [`src/data/bannedWords.ts`](src/data/bannedWords.ts) — a plain string array, safe to extend.
- Question bank (all 5 stages, primary + reserve sets): [`src/data/questions.ts`](src/data/questions.ts).
- House themes/colors: [`src/data/houses.ts`](src/data/houses.ts).

## Deploying to Netlify

Live at **[proposal-quest.netlify.app](https://proposal-quest.netlify.app)**, connected to this repo's `main` branch — every push here triggers an automatic rebuild and deploy.

Setup, for reference (already done for this project):

1. Push this repo to GitHub (or use `netlify deploy --prod` from the CLI directly).
2. In Netlify: **Add new site → Import from Git**, or link the existing repo.
3. Build settings are already defined in [`netlify.toml`](netlify.toml) (`npm run build`, publish `dist`, SPA redirect rule so `/dragonpit` doesn't 404 on refresh).
4. In Site settings → Environment variables, add the six `VITE_FIREBASE_*` values from your `.env`. **Never commit `.env`.**
5. Deploy. Test both `/` and `/dragonpit` after deploy, and confirm Firestore writes appear live in the dashboard from a second device.

## Project structure

```
src/
  data/          question bank, houses, banned words
  store/         zustand game state + audio mute state
  engine/        the generic 5-stage game engine (instruction → questions → cutscene)
  components/    shared visuals (avatars, house seals, HUD, backgrounds)
  pages/
    dragonstone/ student-facing screens
    dragonpit/   teacher dashboard + password gate
  lib/           firebase init, firestore sync, audio manager
  utils/         name validation, formatting, route-guard helpers
```
