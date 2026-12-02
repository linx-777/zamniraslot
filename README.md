# ZAMNIRA 2026 – Digital Slot Allocation

Digital replacement for the paper-slip draw at ZAMNIRA, Department of Computer Science & Applications, Loyola College, Chennai.
The organiser enters the team count. Participants browse the cards one at a time, tap one, and a unique random slot is revealed.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # test the production build
```
Requires Node.js 18 or newer.

## Push to GitHub
```bash
git init
git add .
git commit -m "ZAMNIRA slot allocation"
git branch -M main
git remote add origin https://github.com/<you>/zamnira-slot-allocation.git
git push -u origin main
```

## Deploy
- **Vercel:** Add New Project, import the repo. Framework Vite, build `npm run build`, output `dist`. Deploy.
- **Netlify:** Add new site, import the repo. Build `npm run build`, publish directory `dist`.
- **GitHub Pages:** `npm run build`, then publish the `dist` folder (for example with the `gh-pages` package or a Pages workflow). `base` is already `./`.

## How it works
- A shuffled array of 1..N (Fisher-Yates with `crypto.getRandomValues`) is assigned to cards at generation time. Numbers are only rendered after a card is picked.
- State is saved in `localStorage` (key `zamnira-slots-v1`), so a refresh keeps the allocation. Reset Event clears it.
- Picking is locked while a reveal is open, so rapid taps cannot select two cards.

## Structure
```
src/
  App.jsx                 state, pick / reset logic
  lib.js                  shuffle, storage, validation, sound
  styles.css              ZAMNIRA theme
  components/             Header, Setup, Deck, Dashboard, Reveal, Modal
```
