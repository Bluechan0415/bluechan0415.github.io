# FLANDRE — Sanctuaire de l'Apôtre

An unofficial, non-commercial fan shrine to **Flandre (MNF Flandre)**, the Vichya Dominion's young apostle from *Azur Lane*. A single-page, static site of black/ivory/antique-gold: a curated art gallery, her story, four official lines, and a candlelit altar.

> Praise the Apostle. And may her light never go out.

## Open it

No build step is required. Everything is local — images, fonts, ornaments, and script.

```powershell
# from this folder (D:\deepseek\flandre)
node scripts/serve.mjs
# → http://127.0.0.1:4174/
```

Or simply open `index.html` in a browser. The page works from `file://` too: gallery cards and credits are baked into the HTML, no `fetch()` is used, and the page automatically switches to `assets/fonts/fonts-inline.css` (a data-URI mirror of the font files) because Chromium blocks local font files as cross-origin. The latest QA run confirms fonts, images, the lightbox and the altar all work from `file://`.

> **When publishing:** the `<meta property="og:image">` and `twitter:image` paths are relative because the shrine has no fixed home yet. Once it has a domain, make those two URLs absolute, add `og:url` and a `<link rel="canonical">`, and update `og:image:width`/`height` only if the 1200×630 image changes.

## What is inside

| Room | What it does |
| --- | --- |
| **Hero** | Full-bleed key art, the FLANDRE wordmark, a candlelit introduction, at-a-glance facts, and an artist credit. |
| **The Apostle** | Lore, the featured maid skin, the official English self-introduction, three vows, a story aside, and a fact ledger. |
| **The Relics** | 20 local artworks — 6 official, 3 skin, 11 fan works — with filters, museum-style captions, and an illuminated viewer. |
| **The Vow** | Four official lines: the debut message, the oath, the skin message, and the profile confession (with its Chinese original). |
| **The Sanctuary** | Twelve interactive candles, persisted locally, with rolling sparks, a chime only when the Hymn is on, and a full-altar blessing. |
| **The Chronicle** | A short timeline, a source list, and the project's hagiography. |
| **Credits** | 20 artwork credits, fan-project disclaimer, font/ornament/audio colophon. |

### Details worth knowing

- **Zero runtime dependencies / zero external requests.** Fonts are self-hosted WOFF2 (SIL OFL), ornaments are original SVGs, the Hymn is synthesized live with Web Audio — no audio file is loaded.
- **Lightbox:** focus trap, `inert` background, focus return, Escape / ← → / Home / End, touch swipe, neighbour preload, filtered count (`01 / 11` in Fan Art), source + original-post links, error state, and a polite live announcement.
- **Mobile:** full-screen menu with focus trap, safe-area padding, tested down to 320 px.
- **Candles:** 12 individually togglable buttons, `aria-pressed`, a live status line, "light the first/another candle", "blow out all", restored-state note, storage-failure note, and a reduced-motion note. Key: `flandre-sanctuary-candles-v2`.
- **Resilience:** no-JS fallback shows the full gallery, credits, nav and a composed altar; a 2.6 s failsafe also downgrades the page cleanly if `app.js` fails to load.
- **Accessibility:** skip link, single `h1`, landmark structure, semantic figures/figcaptions, descriptive alt text, WCAG-AA-checked muted text, reduced-motion matrix, focus-visible rings, and `lang` tags for French, Latin, Chinese and Japanese passages.
- **Performance:** hero is 2000×1125 / ~207 KB and preloaded; thumbnails are lazy-loaded; full images load only in the lightbox; fonts total ~200 KB.

## Project map

```text
flandre/
├── index.html              baked page: 20 gallery cards + 20 credits live in the HTML
├── styles.css              all styling, tokens, motion, no-JS fallbacks
├── app.js                  nav, Hymn, filters, lightbox, candle altar, reveals, parallax
├── data/gallery.json       authoritative manifest for the 20 works + hero/featured
├── assets/
│   ├── images/
│   │   ├── full/           20 full-size JPEGs (longest side ≤1600)
│   │   ├── thumbs/         20 thumbnails (longest side ≤720)
│   │   ├── hero.jpg, hero-mobile.jpg, og.jpg, featured-skin.jpg
│   │   └── raw/            original downloads (not served by the page)
│   ├── fonts/              7 WOFF2 files + fonts.css + fonts-inline.css (file:// mirror)
│   └── ornaments/          rose window, halo, crest, favicon, divider, candle, star, fleur
├── scripts/
│   ├── inject-gallery.mjs  rebuilds the gallery/credit markup from data/gallery.json
│   ├── build-inline-fonts.mjs  generates the file:// font mirror from fonts.css
│   ├── update-alts.mjs     alt-text update helper
│   ├── qa.mjs              Playwright QA matrix (requires Chrome + full access for spawn)
│   └── serve.mjs           tiny static server
├── research/
│   ├── lore.md             fact sheet, verified quotes, sources, corrections
│   ├── copy.md             full copy deck and microcopy
│   ├── design.md           art direction, layout and accessibility spec
│   ├── typography.md       font stacks, scale, rationale
│   ├── ornaments.md        SVG kit reference
│   ├── credits.md          image credits and licences
│   └── qa/report.json      latest QA results + screenshots
└── GLOSSARY.md             domain vocabulary used across the shrine
```

## Rebuild the gallery

The image pipeline is reproducible and verified. From this folder:

```powershell
# 1. re-encode images, write data/gallery.json + research/credits.md, verify everything
powershell -NoProfile -ExecutionPolicy Bypass -File research/build-gallery.ps1

# 2. bake the updated cards and credits into index.html
node scripts/inject-gallery.mjs

# 3. run the browser QA matrix (Chrome required)
node scripts/qa.mjs

# after changing any font file:
node scripts/build-inline-fonts.mjs
```

Source choices live in `research/asset-plan.json` (slug, title, category, artist, source link, alt, caption, hero/featured). Edit that, not the generated `data/gallery.json`, then rerun steps 1–3.

`scripts/qa.mjs` checks desktop (1440), tablet (834), mobile (390), 320 px, no-JS, JS-failure, reduced motion, `file://`, filters, lightbox focus/keyboard/Home/End, filtered counts, candle persistence, sound toggle, contrast, overflow, image loads, anchors and external-link `rel` attributes. The latest report is `research/qa/report.json`; a human-readable pass table and screenshot index live in `research/qa/README.md`.

## Credits & rights

- **Official art:** Flandre is designed by **NAMYO**; Azur Lane and its characters are © Manjuu, Yongshi, and Yostar. Official illustrations and promotional visuals are reproduced for non-commercial fan appreciation.
- **Fan art:** each work remains © its artist and is linked to its Pixiv/X source and, where available, its Safebooru post. See `research/credits.md` and the in-page **Artwork Credits**.
- **Music:** the ambient Hymn is synthesized in-browser; there is no audio recording.
- **Ornaments:** original SVG artwork drawn for this shrine.
- **Type:** Cinzel Decorative, Cinzel, Cormorant Garamond, Manrope and Pinyon Script, self-hosted under the SIL Open Font License 1.1.

This is an unofficial, non-commercial fan project. It is not affiliated with, sponsored by, or endorsed by Azur Lane, Manjuu, Yongshi, Yostar, or Wargaming. *World of Warships* and Wargaming.net are trademarks of Wargaming.

> *Sanctuaire de l'Apôtre* is an unofficial fan shrine. If you are an artist and would like a credit adjusted or a work removed, the source link is listed with each piece.

## Research

- `research/lore.md` — verified character facts, exact quotes in EN/JP/CN, translation status, corrections, sources, and limitations.
- `research/copy.md` — the full English copy deck with alt-text guidance and microcopy.
- `research/design.md` — the builder's art-direction and UX specification (including where the final build diverges).
- `GLOSSARY.md` — concise domain terms: Flandre, Apostle, Vichya Dominion, Priority Ship, Oath, *The Fool's Scales*, and more.

---

**Anno 2026 · Ora pro nobis.**
