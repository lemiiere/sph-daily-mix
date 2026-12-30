# SPH Daily Mix

Interactive, mobile-first news experience prototype for the **SPH × Google** challenge, designed for young Singaporeans aged 18–24.

> **Transparency note:** All news briefs, poll distributions, and follow-up updates inside this prototype are clearly labelled demonstration content created for pitching and UX validation. No fabricated breaking news or real-world statistics are presented as fact.

## Features

- **Home (`Mix`)** — SPH Daily Mix branding, personalised greeting, daily progress ring, topic filter chips (`Money`, `Lifestyle`, `Education`, `Technology`, `Entertainment`, `For You`), lead hero story card, reading time estimates, and `"Previously on"` follow-up updates.
- **Full-Screen Story Viewer** — 6-slide vertical swipe/tap experience (`Cover`, `What's happening`, `Why it matters` with reusable infographic blocks, `How it affects you`, interactive quiz/poll with explanations, and `What's next` with timeline and sample publication links). Keyboard navigation (`←`, `→`, `Esc`) and bookmarking included.
- **Play Desk** — Playable 5×5 Singapore-themed Daily Mini Crossword (`KAYA`, `KOPI`, `YOUTH`, `MRT`, `CHAT`) plus a 3-question Daily Rapid Quiz with Singapore everyday-life explanations.
- **Daily Recap** — Spotify Wrapped–style shareable recap card showing stories explored, reading time, most-read category, reader persona, category breakdown bars, Copy Caption, and HTML5 Canvas PNG card export.
- **Personalise (`You`) & Journalist Story Studio** — Select interests, update display name, view saved & recently explored stories, inspect the CMS-ready JSON template, or publish a live demo story card right into the feed.
- **Desktop Presentation Rail** — Clean side rail with one-click pitch shortcuts (`Launch Story Experience`, `Journalist Story Studio`, `Preview Full Daily Recap`, `Reset Demo State`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy a Public Link (Vercel / Netlify)

1. Import this repository in **Vercel** or **Netlify**.
2. Build command: `npm run build`
3. Output directory: `dist`

*(All five bespoke editorial illustrations in `src/assets/` are optimized and bundled directly for fast, reliable previews.)*
