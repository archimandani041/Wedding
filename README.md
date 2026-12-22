# Shankar-Parvati 6-Page Hindu Wedding Invitation

A single-page, mobile-first, interactive **6-page** luxury watercolor Hindu wedding invitation built with **React**, **Tailwind CSS**, and **Framer Motion**.

## Pages
1. **Page 1 — Opening Animated Intro:** Lord Shiva's blue-grey hand (top-left) and Goddess Parvati's mehndi hand (right) slide gracefully together above the bride & groom, banana leaves, and golden cloud swirls, then gently advance to Page 2.
2. **Page 2 — Hero Title Reveal:** Sacred Om symbol, swinging antique brass temple bells, `THE WEDDING OF / Princy & Parthiv` with lotus line dividers, and close-up hands meeting at the bottom.
3. **Page 3 — Formal Invitation Card:** Full-height carved teak temple pillar (left), Ganesha line-art icon, hanging floral toran tassels (top-right), pink lotus cluster (bottom-right), and formal family invitation text.
4. **Page 4 — Save The Date & Live Countdown:** Golden Trishul/Damaru, hanging bell, traditional Kalash (bottom-left), `26 JANUARY 2027`, live IST countdown, and working **Add to Apple Calendar (.ics)** + **Add to Google Calendar** buttons.
5. **Page 5 — Wedding Celebrations Timeline:** Ganesha emblem, mango leaves & gold beaded strands, dotted vertical timeline with ring & lantern icons, Google Maps pill buttons, and standing brass Nilavilakku lamp surrounded by jasmine & red petals.
6. **Page 6 — Thank You & Footer:** Hanging brass diya flanked by marigold strings, `Thank You` script heading, **Replay / Share / Close** buttons, and the elephant-on-carved-table vignette.

## Quick Customization
Edit all details in one file: **`src/config/weddingConfig.js`**

## Image Assets (`public/images/`)
`shiva-hand.png`, `parvati-hand.png`, `couple-silhouette.png`, `hands-close.png`, `om-symbol.png`, `temple-bells.png`, `temple-pillar.png`, `lotus-corner.png`, `trishul.png`, `kalash.png`, `standing-diya.png`, `hanging-diya.png`, `elephant-table.png`

## Background Music (`public/audio/`)
Place your audio track at:
`public/audio/wedding-song.mp3`

## Local Development & Deploy
```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
npm run preview  # preview dist/
```
Deploy directly to **Vercel** or **Netlify** with the **Vite** preset (`npm run build`, output directory `dist`).
