# De Zwaluw

Static club website for ATC 1A, season 2026–2027.

Data verified 2026-09-11 from:
- https://www.atc-tafelvoetbal.be/clubs/186
- https://www.atc-tafelvoetbal.be/competition/35
- https://www.atc-tafelvoetbal.be/calendar
- Each linked match detail page (venues).

Scores, individual points and the 1A table come from ATC. `node scripts/update-scores.cjs` reads only De Zwaluw pages (`/clubs/186`, `/competition/35`, and `/wedstrijden/{id}` where De Zwaluw plays). It writes `dist/data.json`, keeps `clubData` in `dist/app.js` in sync, updates the standings markup, and rebuilds the ICS file. Do not invent scores, kick-off times, or cup qualification from empty cup dates.

GitHub Action `.github/workflows/atc-sync.yml` runs that script on Saturday morning, with backup runs on Saturday evening and Sunday morning because GitHub often delays or skips scheduled runs (and manually via Actions → ATC-sync). Each ATC page is tried up to four times (5 s, 20 s and 60 s apart) when the connection fails, takes longer than 30 s, or ATC answers 408, 429 or 5xx; a 404 or 403 stops at once. When it still fails, the error names the cause (DNS, connection refused or dropped, time-out). A push to `main` publishes via Vercel. You can still run the script locally.

Generated swallow and Belgian wooden foosball imagery. Local fonts: Barlow Condensed and Manrope.

Design: «Over het veld» (canvas «De Zwaluw: 4 designvoorstellen», ronde 2, voorstel 1): green pitch with centre line and circle, cream cards, the swallow in flight (`assets/swallow-flight.webp`), sets shown as beads (cream = De Zwaluw, red = opponent). Matches have two tabs, «Nog te spelen» first and active, then «Gespeeld» (newest first). The standings card has three tabs: Ploegen, Individueel, Aanwezigheid. The squad stands on foosball rods (3 · 5 · 2 · 1) with small webp portraits in `assets/players/thumbs/`; the rods are static in `index.html` and `app.js` fills in the current points.

Responsive calendar filters, expandable match details, full season, cup reservations, player links, standings, directions. CSS scroll parallax, pointer-responsive hero, entry animation, reduced-motion support and an animation toggle.

Plain static hosting: dist/index.html. No build step.

Installable as a PWA. The swallow logo is the app icon (`dist/manifest.webmanifest` plus `dist/assets/icon-*.png` and `apple-touch-icon.png`).

GitHub- en Vercel-project: zie [HOSTING.md](HOSTING.md). Niet een nieuwe repo of een nieuw Vercel-project aanmaken.

## Team portraits

Ten user-supplied portraits are stored in `dist/assets/players/` and linked to their ATC member IDs in the static gallery. D. De Bie remains listed without a photo. The gallery applies a cool monochrome treatment in CSS; the full-screen dialog displays each complete supplied photo in its original colours. Original Downloads files are untouched.

`gallery.js` handles modal navigation, keyboard controls, touch swipes, focus restoration, image error fallback and optional browser fullscreen. `gallery.css` includes mobile layouts and reduced-motion support. Run `node --test tests/gallery.test.cjs` for asset mapping and interaction logic checks. Native browser rendering is not covered by these tests.
