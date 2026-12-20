# Gallery build notes

Everything in `assets/images/full/`, `assets/images/thumbs/`, `assets/images/hero.jpg`,
`assets/images/hero-mobile.jpg`, `assets/images/og.jpg`, `assets/images/featured-skin.jpg`,
`data/gallery.json` and `research/credits.md` is generated from
[`research/asset-plan.json`](asset-plan.json) by the scripts in this folder. Do not hand-edit the
outputs: edit the plan and rebuild.

## Rebuild

From `D:\deepseek\flandre` (PowerShell 5.1 + Node 24):

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File research/build-gallery.ps1
```

Or run the four steps individually:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File research/process-images.ps1
node research/build-manifest.cjs
powershell -NoProfile -ExecutionPolicy Bypass -File research/verify-images.ps1
node research/verify-manifest.cjs
```

## Pipeline

| Step | Script | Output |
|---|---|---|
| 1 | `process-images.ps1` | 44 JPEGs + `processed-images.json` (actual dimensions, byte sizes, qualities) |
| 2 | `build-manifest.cjs` | `data/gallery.json` + `research/credits.md` |
| 3 | `verify-images.ps1` | `verification-images.json` — re-opens every JPEG with System.Drawing, records dimensions, checks budgets, no-upscale/aspect, and compares a 24×24 RGB signature against the raw source |
| 4 | `verify-manifest.cjs` | `verification-manifest.json` — `JSON.parse`, plan fidelity, JPEG header dimensions, budgets, orphan files, credits coverage |

`probe-icc.cjs` is a one-off diagnostic that reported the embedded ICC profile of every raw file
(all sRGB: `sRGB IEC61966-2.1` or `sRGB`), so no colour-space conversion was required.

## Image decisions

- **Encoder:** System.Drawing (`Add-Type -AssemblyName System.Drawing`), `Image.FromFile`,
  high-quality bicubic `Graphics.DrawImage` into a 24-bit RGB `Bitmap`, JPEG saved through
  `ImageCodecInfo` with a quality `EncoderParameter`. Outputs are untagged 24-bit RGB sRGB JPEGs
  (clean, no EXIF/ICC baggage).
- **Alpha / PNG sources:** every image is drawn onto warm cream `#f5f0e6` before encoding, so
  transparent pixels (if any) flatten to the site's background instead of black. The three ARGB
  raws (`fan-nayqws.png`, `fan-shishiria.png`, `fan-winterfall.png`) were verified to be fully
  opaque, and the 24-bit PNGs (`fan-lump_saury.png`, `fan-negiunko_sarada.png`,
  `official-expressions.png`) pass through the same cream canvas.
- **Downscaling:** progressive 2× steps with HighQualityBicubic for large reductions, then a
  final high-quality step; no upscaling. 1:1 opaque images are copied bit-exactly
  (`DrawImageUnscaled`) before JPEG encoding.
- **Gallery full:** longest side ≤ 1600 px, quality 86, budget ≤ 900,000 bytes (decimal KB).
- **Gallery thumbs:** longest side ≤ 720 px, quality 80, budget ≤ 250,000 bytes. Thumbs are
  derived from the in-memory full-size composite; if the full image is already ≤ 720 px the thumb
  keeps native size (no upscale).
- **Hero:** `fan-yu_hydra.jpg` → `hero.jpg` 2000×1125 (q 78) and `hero-mobile.jpg` 1200×675
  (q 82). `og.jpg` is a 1200×630 centre crop of the hero framing: the 16:9 hero is scaled to
  fill 1200×630 and the source window `x=0, y=37, w=2000, h=1050` is drawn to 1200×630 (q 84).
- **Featured skin:** `official-skin-bili.jpg` → `featured-skin.jpg` 1000×1500 (already 1500 px
  tall; capped at 1500 and re-encoded at q 78).
- **Attribution:** `data/gallery.json` and `research/credits.md` copy slugs, titles, artists,
  categories, sources, posts, ALTs and captions verbatim from `asset-plan.json`. The plan is read
  BOM-tolerantly because it may be hand-edited.
- **Manifest shape:** `hero` adds `mobileWidth`/`mobileHeight`, `ogWidth`/`ogHeight`, `alt` and
  `caption`; `featured` adds `alt` and `caption`; the required fields are all present. Every
  item carries `postUrl: null` when the plan has no post link (official art).

## Raw inventory (21 files)

- 20 raws are consumed by the plan; 2 of them are reused (`fan-yu_hydra.jpg` for hero +
  `apostle-at-rest`; `official-skin-bili.jpg` for featured + `skin-forgiven`).
- 1 raw is deliberately unused: `official-base-bili.jpg` (lower-resolution alternate of
  `official-base-hi.jpg`).
- `official-skin-1.jpg` / `official-skin-2.jpg` are the two promo visuals (`skin-promo-one` /
  `skin-promo-two`); `official-base-hi.jpg` is the 3346×4093 default artwork.

## Current verification snapshot

See `verification-images.json` / `verification-manifest.json` for the machine-readable detail
(full per-file dimensions and byte sizes are in `processed-images.json`).

- 44/44 JPEGs open and fully decode with System.Drawing; all 24-bit RGB, valid JPEG SOI/EOI.
- 20 full (max longest 1600) + 20 thumbs (max longest 720), no upscaling, no aspect drift,
  no orphan or missing files.
- `full/`: 5,080,334 bytes (~4.84 MiB); `thumbs/`: 1,387,913 bytes (~1.32 MiB);
  combined 6,468,247 bytes (~6.17 MiB), well under the ~15 MB target.
- Hero 2000×1125 (q 78), hero-mobile 1200×675 (q 82), OG 1200×630 (q 84), featured 1000×1500 (q 78).
- Content signatures vs raws: max mean absolute difference 1.03 / 255, avg 0.30.
- `data/gallery.json` parses with `JSON.parse` (UTF-8, no BOM); 500/500 manifest checks passed.
- No image needed quality reduction: every full is q 86, every thumb q 80, hero q 78,
  hero-mobile q 82, OG q 84, featured q 78. Largest full is 400.9 KB, largest thumb is 120.2 KB.
- Hero and featured were deliberately re-encoded to q 78 so the LCP image stays under ~220 KB
  and the featured portrait under ~200 KB; `verify-images.ps1` / `verify-manifest.cjs` enforce
  the 2000×1125 hero dimensions.

## Files

- `process-images.ps1`, `build-manifest.cjs`, `verify-images.ps1`, `verify-manifest.cjs`,
  `build-gallery.ps1`, `probe-icc.cjs`
- `asset-plan.json` (input; do not edit from here), `processed-images.json`,
  `verification-images.json`, `verification-manifest.json`, `credits.md`
- Pre-existing research helpers kept untouched: `analyze-images.ps1`, `compare-images.ps1`,
  `download-results.json`, `fetch-bili.cjs`, `fetch-images.cjs`, `bili.html`.
- Other research content (not produced or consumed by this pipeline): `lore.md`, `typography.md`.
  `lore.md` is the source for the `NAMYO` spelling and the lowercase "is" in the skin title; both
  are reflected in `asset-plan.json`, `data/gallery.json` and `credits.md`.
