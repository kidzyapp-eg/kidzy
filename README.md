# Kidzy (كيدزي)

Arabic web app and PWA for parents of children aged 6 months to 5 years: vaccination tracker, weight and height charts, educational games, healthy food and lunchbox ideas, milestones, reminders and Q&A.

## Structure
```
index.html              entry page
public/                 manifest, app icon (copied as is)
src/
  main.jsx              app bootstrap
  App.jsx               shell, navigation and screens
  Landing.jsx           landing page
  Char.jsx              3D-style companion characters (SVG)
  games.jsx             educational games
  data.js, store.js     content and local state
  fx.js                 ripple, tilt, scroll reveal, confetti
  icons/                custom icon set and illustrations (SVG)
  css/                  tokens, screens, motion, landing, icons
.github/workflows/      build and deploy to GitHub Pages
```

## Develop
```
npm install
npm run dev
npm run build
```
Everything is free and open: React, Vite, GitHub Pages, Firebase (Spark plan).
