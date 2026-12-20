# QA evidence — Sanctuaire de l'Apôtre

Latest run: **20 December 2026** · `scripts/qa.mjs` · Playwright Core + local Chrome (headless) · report: [`report.json`](./report.json).

The only console error in the report is **intentional**: the `js-failure` case aborts `app.js` on purpose. All other pages loaded with **0 console errors, 0 page errors, 0 failed requests and 0 HTTP ≥ 400**.

## Matrix

| Case | Result |
| --- | --- |
| Desktop 1440×900, lightbox, filters, audio, candle altar | PASS |
| Tablet 834×1112 | PASS |
| Mobile 390×844 — menu, lightbox, hero, overflow | PASS |
| Small 320×720 — hero title fit, overflow, lightbox | PASS |
| Reduced motion — candles note, static flames, no motes/marquee/parallax, content visible | PASS |
| No JavaScript — gallery, credits, primary nav, composed static altar | PASS |
| JS failure (app.js aborted; 2.6 s failsafe) | PASS — downgrades to `.no-js`, content visible, filters hidden, no overflow |
| `file://` double-click path — fonts via inline mirror, lightbox, candle persistence | PASS |
| Images | 44/44 loaded after scroll; 0 broken; 0 missing `alt` |
| Anchors / external links | 0 broken internal anchors; 0 `target="_blank"` links without `noopener`/`noreferrer` |
| Contrast | 18/18 rendered small-text pairs pass AA (the noscript note only exists without JS) |
| Lightbox keyboard | ← →, Home, End, Escape; focus restored to the opened card; filtered count `01 / 11`; live announcer updates |
| Candle persistence | Restores `[0..11]`; all-lit state; reset; `flandre-sanctuary-candles-v2` |
| Hero | Covers the viewport at 1440, 390 and 320; title fits at 320; 2000×1125, 211,543 bytes |
| Featured skin | 1000×1500, 195,878 bytes |
| Audio | Hymn toggles on/off, `aria-pressed`, label changes; Web Audio available |

## Artifacts

- `desktop-hero.png` — first impression at 1440.
- `desktop-full.png` — full-page desktop.
- `desktop-lightbox.png` — illuminated viewer.
- `desktop-altar-full.png` — all twelve candles lit.
- `tablet-full.png` — tablet.
- `mobile-hero.png`, `mobile-full.png`, `mobile-menu.png`, `mobile-lightbox.png` — 390 px.
- `mobile-320-hero.png` — 320 px hero.
- `nojs-hero.png` — JavaScript disabled.
- `js-failure-mobile.png` — app.js blocked, no-JS fallback after the failsafe.
- `report.json` — full machine-readable output.

## Reading the report

- `checks.imagesAfterScroll` — includes the hidden lightbox image; all load.
- `checks.contrast` — computed against approximate section backgrounds; `noscript note` is marked missing because it only renders with JS off.
- `checks.jsFailure` — the `console`/`failedRequests` entry for `app.js` is the deliberate abort.
- `checks.fileUrl` — `Cinzel Decorative 400` reads `unloaded` because only weight 700 is used; all applied faces are `loaded`.

Re-run from `D:\deepseek\flandre`:

```powershell
node scripts/qa.mjs
```

Chrome is launched from `C:\Program Files\Google\Chrome\Application\chrome.exe`; under the DSH Windows sandbox the spawn needs `danger-full-access`. Change `CHROME` at the top of `scripts/qa.mjs` if Chrome lives elsewhere.
