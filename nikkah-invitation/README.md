# Nikkah Invitation (React + Vite)

Soft pink-watercolor, arch-card invitation with dusty-blue flowers for the Nikkah of
Zainab Muhammad & Abdul Qadeer Khan: Thursday, 24 December 2026 at La Sortie,
Naval Anchorage Club Islamabad.

## Run it

```bash
npm install
npm run dev        # open the printed local URL
npm run build      # production files in /dist
npm run preview    # preview the production build
```

## Change the details

Everything (names, date, times, venue, credit line, optional music file) is in
`src/data/config.js`. The countdown follows `event.start`.

## Stack

- React 18 + Vite
- lucide-react (icons)
- animate.css and Tailwind CSS (animations / utilities)
- Web Audio API for the built-in soft melody (set `musicUrl` to use your own .mp3)

## Structure

```
src/
  App.jsx               page flow, cover, music, toast
  data/config.js        all invitation text
  art/botanical.jsx     flowers, palm shadow, map illustration
  hooks/                useMusic, useCountdown, useNamesTypewriter
  components/           Cover, Hero, Leaves, Card, Deco (arch + watercolor + flowers), Cards
  index.css             styles
```

Deploy the `dist` folder to any static host (Netlify, Vercel, GitHub Pages, ...).
