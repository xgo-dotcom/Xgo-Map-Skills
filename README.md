# 🗺️ Xgo Map Skills — v1000.0

An educational map-reading app by Joel Garland: compass directions, map
scale, grid references, contour lines, symbols, latitude/longitude and
route planning — phone-first, dark terminal style, left scrolling spacey
3D nebula icon rail, big transparent 3D watermark icon behind the title,
smaller clearer 15.5px font, and a labelled SVG "How it works — picture
guide" in 4 steps.

**Subscription: A$20/month · By Joel Garland · Single-file `index.html` ·
Works offline (links need internet) · Every button works

## Features

- **Start** — 4-step picture guide, a generated map/compass picture, and
  tap-to-learn cards for the parts of a map (north arrow, scale, legend,
  grid, contours, date/edition).
- **Compass** — labelled compass-rose SVG with a rotating needle, bearing
  slider, 8 direction buttons, direction name and back bearing.
- **Scale** — calculator both ways (map cm ↔ real distance) for
  1:10,000–1:250,000 plus custom scales, with working shown and a
  labelled scale-bar diagram.
- **Grid game** — find features on a practice grid (eastings first, then
  northings) with score; 4-figure vs 6-figure references explained.
- **Contours** — hill map + side-profile diagram, and tap-to-learn
  landforms (hill, depression, steep/gentle slope, valley, spur, saddle).
- **Symbols** — searchable legend of 12 common symbols with ground tips.
- **Lat/long** — equator/Prime Meridian diagram and sliders that name any
  point's hemisphere and distance from the equator.
- **Route** — leg-by-leg route planning exercise with Naismith's-rule
  time estimate, sample walk, copyable plan and a safety checklist.
- **Quiz** — 8 questions with instant feedback and score.
- **Practice log** — sessions saved in this browser only (localStorage),
  with totals, copy and .txt export.
- **Links** — Geoscience Australia, Bureau of Meteorology and Australian
  Hydrographic Office (official), plus OpenStreetMap clearly labelled
  third party; each opens a detail panel with copy link.
- **Realistic icon** — `icon.webp` (256×256) embedded in `index.html` as a
  base64 data URI for the watermark, favicon and apple-touch icon, so the
  single-file preview shows it. **AI-generated illustration — not a
  photograph.** The map/compass picture is likewise an AI-generated
  illustration embedded as compressed WebP.

## Honest limits — read this

- **Education only — not a navigation or safety device.** This app does
  not use live GPS or tracking and cannot tell you where you are.
- Diagrams and the practice grid are teaching examples, not real places.
- Symbols, declination and contour intervals vary by map — always use the
  legend and notes on an official, up-to-date map for real trips, tell
  someone your plan, and check official weather and track alerts.
- In an emergency in Australia call Triple Zero (000).
- Not affiliated with Geoscience Australia, the Bureau of Meteorology or
  any map maker. Names belong to their owners.
- Privacy: practice log in localStorage only. No account, no tracking, no
  network calls except links you tap.

## Run it

Open `index.html` in any browser. No build step, no dependencies.

## Test

```sh
node test.js
```

## Files

`index.html` · `icon.webp` · `README.md` · `LICENSE` · `CODEOWNERS` ·
`CONTRIBUTING.md` · `BRANCH-PROTECTION.md` · `CODE_OF_CONDUCT.md` ·
`test.js` (9 files)

## Rules

© 2026 Joel Garland / Xgo — All Rights Reserved. Ask first before coding,
pull request only, at least one approval from moelzy, moelzy merges.
See `CONTRIBUTING.md`.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

