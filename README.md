# Pulse — AI Recovery Coach

> Know whether to push, rest, or go moderate — every day, based on your actual biometric data.

A mobile-first UI/UX portfolio project built in React. Pulse ingests wearable data (HRV, sleep, calories) and surfaces a plain-language daily readiness score with a contextual AI recommendation.

**Live demo:** https://[your-github-username].github.io/pulse-app/

---

## Screens

| Screen | Description |
|---|---|
| **Home (empty)** | First-visit state with report CTA and previous days archive |
| **Diet log sheet** | 3/4 modal — meal chips, audio, photo, chat input |
| **Home (filled)** | Carousel summary + AI recommendation + feedback field |
| **Explore** | Workouts and meal plans, categorised and filterable |
| **Calendar** | 7-day card archive + full calendar toggle |
| **Account** | 30-day summary, HRV graph, settings |

---

## Stack

- React 18 + Vite
- Pure CSS (no component library — all custom)
- DM Serif Display + DM Sans (Google Fonts)

---

## Run locally

```bash
git clone https://github.com/[your-username]/pulse-app.git
cd pulse-app
npm install
npm run dev
```

Open `http://localhost:5173/pulse-app/`

---

## Deploy to GitHub Pages

This repo is configured to auto-deploy via GitHub Actions on every push to `main`.

1. Push to GitHub
2. Go to **Settings → Pages → Source → GitHub Actions**
3. Your site will be live at `https://[your-username].github.io/pulse-app/`

---

## Design decisions

- **Dark organic aesthetic** — charcoal backgrounds, teal system, grain texture. Feels premium, not clinical.
- **Contextual illustrations** — mountain (push), beach (rest), forest (moderate). The AI recommendation has a visual identity, not just text.
- **Carousel data summary** — sleep, energy, diet as swipeable cards. Data is scannable in under 5 seconds.
- **Feedback loop** — open text field feeds the AI personalisation layer. The model learns what works for you individually.
- **Grade system (A+, B, C+)** — instantly readable readiness score. Emotionally resonant, avoids clinical percentage feel.

---

## Case study

Full case study available at: [your-portfolio-url]/pulse

*Designed and built by [Your Name] — UI/UX Designer with a backend engineering background.*
