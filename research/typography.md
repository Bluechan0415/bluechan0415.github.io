# Typography — Sanctuaire de l'Apôtre

*A self-hosted type system for the Flandre fan shrine: five Latin families, fifteen faces, seven WOFF2 files, and 191.7 KiB of font data.*

**Prepared:** 20 December 2026 · **Fonts fetched:** 20 December 2026 (16:16 UTC+8) from the official Google Fonts CSS2 API (Latin subset, WOFF2, Chrome UA)
**Production files:** [`assets/fonts/fonts.css`](../assets/fonts/fonts.css) + seven `.woff2` files in [`assets/fonts/`](../assets/fonts/) · **Linked from:** `index.html:33`

---

## 1. The typographic idea

The shrine's visual world is Vichya Dominion: a French-inflected, candlelit, quasi-liturgical court of devotion. Flandre is an *apostle* and a *maid*, a saint and a child, an object of reverence and a character who might leave a trembling handwritten note. The type has to hold both registers without turning into costume.

The system therefore uses **four voices, plus a system CJK fallback**, each with a clear job:

1. **The inscribed voice — Cinzel Decorative / Cinzel.** Roman monumental capitals for the wordmark, chapter markers, and short subheads. Cinzel Decorative supplies the ceremony; Cinzel supplies the same lapidary DNA in a quieter, more useful register. This is the voice of the name carved above the door.
2. **The liturgical-editorial voice — Cormorant Garamond.** A high-contrast Garamond revival with quill-like italics. It carries section titles, pull quotes, vows, and lore prose. It is the voice of the illuminated book on the altar: unmistakably old, but dramatic and readable at display sizes.
3. **The modern-verger voice — Manrope.** A restrained geometric sans for navigation, buttons, labels, and default body copy. It is the museum wayfinding, the candle counter, the quiet interface that lets the artwork and the editorial voice breathe.
4. **The handwritten voice — Pinyon Script.** A roundhand script for a benediction or a dedication. It appears only in short phrases: the hero's French subtitle and the footer's *Praise the Apostle.* It is the note left on the altar, not the text of the prayer.
5. **The CJK fallback.** Chinese and Japanese names are set in a system Song/Mincho serif stack, matching Cormorant's literary warmth while adding zero webfont bytes.

**The optional fifth family was added.** Cinzel 600/700 costs only **25,904 bytes (~25.3 KiB)**, about 13% of the font payload, and gives the system a disciplined subheading/numeral voice that keeps Cinzel Decorative special. It is the best value in the set; total payload is still roughly one-third of the ~600 KB budget.

**The governing ratio:** ornament should be scarce. About 80% of visible text should be Manrope or Cormorant Garamond; Cinzel Decorative appears in the wordmark and one or two hero moments, Cinzel in short uppercase subheads and numerals, and Pinyon Script in one or two short phrases. Scarcity is what makes the display faces feel expensive.

---

## 2. Font inventory

All 15 requested faces are present. Google Fonts serves Cormorant Garamond, Manrope and Cinzel as **variable WOFF2 files**, so one file per family/style backs several requested weight faces. The files were deduplicated (7 downloads for 15 faces) and the CSS declares one `@font-face` per requested weight, exactly as the upstream CSS does.

| Family | Requested faces | Production file | Variable `wght` axis | Bytes | Role |
|---|---|---|---|---|---:|---|
| **Cinzel Decorative** | 400, 700 (normal) | `cinzel-decorative-400.woff2` · `cinzel-decorative-700.woff2` | static (2 files) | 14,416 · 15,488 | Grand display / wordmark |
| **Cinzel** | 600, 700 (normal) | `cinzel-var.woff2` | 400–900 | 25,904 | Subheads, numerals, small caps |
| **Cormorant Garamond** | 400, 500, 600, 700 (normal) | `cormorant-garamond-var.woff2` | 300–700 | 37,640 | Section titles, editorial prose |
| **Cormorant Garamond Italic** | 400, 500 (italic) | `cormorant-garamond-italic-var.woff2` | 300–700 | 39,260 | Quotes, vows, emphasis |
| **Manrope** | 400, 500, 600, 700 (normal) | `manrope-var.woff2` | 200–800 | 24,532 | Body, UI, nav, buttons, labels |
| **Pinyon Script** | 400 (normal) | `pinyon-script-400.woff2` | static | 39,044 | Short handwritten accents |
| **Total** | **15 faces** | **7 WOFF2 files** | — | **196,284** | **191.7 KiB** |

`fonts.css` is **8,339 bytes (8.1 KiB)**, so the complete typography payload is **204,623 bytes (~199.8 KiB)**. The WOFF2 files alone are **32.7%** of a 600,000-byte ceiling; including CSS the payload is **34.1%** (33.3% of 600 KiB), leaving **395,377 bytes** of headroom under 600,000 bytes. Every face uses `font-display: swap`; every face carries the upstream Latin `unicode-range`; all URLs are relative to `fonts.css`.

### Why seven files for fifteen faces

The upstream CSS2 response maps several requested weights to the same `fonts.gstatic.com` URL for variable families. Downloading one file per requested weight would have duplicated the variable fonts (for example, four identical 37.6 KB Cormorant normals). Instead, each unique URL was downloaded once and named for what it actually is (`-var`), and `fonts.css` declares the requested weights as separate faces pointing at the shared file — the same pattern Google's own CSS uses. A browser caches the file by URL, so a page using Cormorant 500 and 600 downloads `cormorant-garamond-var.woff2` once.

This was confirmed by decompressing each WOFF2 and reading its `fvar` table:

- `cinzel-var.woff2` — `wght` 400–900 (default 400); faces declared: 600, 700.
- `cormorant-garamond-var.woff2` — `wght` 300–700 (default 300); faces declared: 400, 500, 600, 700.
- `cormorant-garamond-italic-var.woff2` — `wght` 300–700 (default 300); faces declared: 400, 500 italic.
- `manrope-var.woff2` — `wght` 200–800 (default 200); faces declared: 400, 500, 600, 700.
- `cinzel-decorative-400.woff2`, `cinzel-decorative-700.woff2`, `pinyon-script-400.woff2` — static, no `fvar` table.

The **Cinzel Decorative** face is static in the upstream API, which is why it needs two separate files. Extra axis ranges beyond the requested faces (Cinzel 400–500 / 800–900, Cormorant 300, Manrope 200–300 / 800) are not advertised by `fonts.css`; ask for those weights only if you add matching `@font-face` rules.

### What the Latin subset covers

Every face uses the same upstream range:

```text
U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193,
U+2212, U+2215, U+FEFF, U+FFFD
```

This covers the English and French copy on the page, including `à â ç é è ê ë î ï ô û ü ÿ`, `Œ/œ`, curly quotes, apostrophes, em dashes, ellipses, the middle dot (`·`), and `€`. It is **not** a full Latin Extended-A subset: `Ā`, `č`, `ł`, `ř`, `ș`, etc. would fall back. Also outside the range are the decorative glyphs `✦` (U+2726) and some arrow variants used in the markup (`←` U+2190, `→` U+2192, `↗` U+2197; note `↑` U+2191 and `↓` U+2193 are included). Those fall back to system fonts — acceptable for arrows and ornaments, but keep decorative stars in SVG or an ornament font if pixel-consistency matters.

No Cyrillic, Greek, Vietnamese, or Latin Extended subsets were downloaded. No CJK webfont is downloaded.

---

## 3. Font stacks

Use these exact stacks. The serif stacks append the requested system CJK stack before the generic `serif` so mixed-script text stays literary; Manrope-based stacks use system sans fallbacks, and CJK runs are explicitly wrapped in `.cjk` (already present in `index.html`).

| Role | Custom property | `font-family` stack |
|---|---|---|
| **Grand display** | `--font-display` | `'Cinzel Decorative', 'Cinzel', 'Cormorant Garamond', Georgia, 'Times New Roman', 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', 'Yu Mincho', 'MS Mincho', serif` |
| **Section headings** | `--font-heading` | `'Cormorant Garamond', 'Cinzel', Georgia, 'Times New Roman', 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', 'Yu Mincho', 'MS Mincho', serif` |
| **Subheadings** | `--font-subhead` | `'Cinzel', 'Cormorant Garamond', Georgia, 'Times New Roman', 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', 'Yu Mincho', 'MS Mincho', serif` |
| **Italic quotes** | `--font-quote` | `'Cormorant Garamond', Georgia, 'Times New Roman', 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', 'Yu Mincho', 'MS Mincho', serif` — set `font-style: italic` |
| **Editorial prose** | `--font-prose` | `'Cormorant Garamond', Georgia, 'Times New Roman', 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', 'Yu Mincho', 'MS Mincho', serif` |
| **Body paragraph** | `--font-body` | `'Manrope', 'Segoe UI', system-ui, -apple-system, 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', 'Yu Mincho', 'MS Mincho', serif` |
| **UI / buttons / nav** | `--font-ui` | `'Manrope', 'Segoe UI', system-ui, -apple-system, sans-serif` |
| **Eyebrow / kicker labels** | `--font-eyebrow` | `'Manrope', 'Segoe UI', system-ui, -apple-system, sans-serif` |
| **Script accents** | `--font-script` | `'Pinyon Script', 'Cormorant Garamond', cursive` |
| **CJK text** | `--font-cjk` | `'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', 'Yu Mincho', 'MS Mincho', serif` |

### Ready-to-use tokens

```css
:root {
  /* Families */
  --font-display: 'Cinzel Decorative', 'Cinzel', 'Cormorant Garamond', Georgia, 'Times New Roman',
    'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', 'Yu Mincho', 'MS Mincho', serif;
  --font-heading: 'Cormorant Garamond', 'Cinzel', Georgia, 'Times New Roman',
    'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', 'Yu Mincho', 'MS Mincho', serif;
  --font-subhead: 'Cinzel', 'Cormorant Garamond', Georgia, 'Times New Roman',
    'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', 'Yu Mincho', 'MS Mincho', serif;
  --font-quote: 'Cormorant Garamond', Georgia, 'Times New Roman',
    'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', 'Yu Mincho', 'MS Mincho', serif;
  --font-prose: 'Cormorant Garamond', Georgia, 'Times New Roman',
    'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', 'Yu Mincho', 'MS Mincho', serif;
  --font-body: 'Manrope', 'Segoe UI', system-ui, -apple-system,
    'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', 'Yu Mincho', 'MS Mincho', serif;
  --font-ui: 'Manrope', 'Segoe UI', system-ui, -apple-system, sans-serif;
  --font-eyebrow: 'Manrope', 'Segoe UI', system-ui, -apple-system, sans-serif;
  --font-script: 'Pinyon Script', 'Cormorant Garamond', cursive;
  --font-cjk: 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', 'Yu Mincho', 'MS Mincho', serif;
}
```

**Why the body/default stack is Manrope, while Cormorant is the prose stack:** the brief assigns *body* to Manrope and *prose* to Cormorant, and that split is right for this page. Manrope carries the dense, practical copy — facts, timeline entries, gallery notes, captions, status text — where 15–17 px must stay crisp against dark panels. Cormorant carries the literary passages — the hero lead, section ledes, the apostle's biography, vows, pull quotes — where 18–20 px and generous leading make the high-contrast serif sing. Do not set Cormorant below 18 px on dark backgrounds; do not set long lore paragraphs in Manrope if you want the "illuminated book" feel.

The body stack ends with the CJK serif stack before `serif` so any unmarked CJK in body copy still lands on a literary serif. UI labels keep a simple sans fallback; every CJK run in the markup is wrapped in `.cjk` (see §8).

### CJK runs

`.cjk` spans already exist in `index.html` with `lang="zh-Hans"` / `lang="ja"` for `弗兰德尔`, `フランドル`, and `守屋亨香`.

```css
.cjk {
  font-family: var(--font-cjk);
  font-size: 0.95em;          /* CJK em-squares read large next to Latin */
  font-weight: 500;
  letter-spacing: 0.02em;
  line-height: 1.65;
  white-space: nowrap;       /* names should not break mid-name */
  font-style: normal;
}
```

The requested stack is Simplified-Chinese-first. Because the markup carries `lang`, Japanese can optionally be refined without changing the canonical stack:

```css
.cjk:lang(ja) {
  font-family: 'Yu Mincho', 'MS Mincho', 'Noto Serif JP', 'Source Han Serif JP',
    'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', serif;
}
```

Without that refinement, Japanese names still render with the requested fallback; the refinement only improves Japanese glyph variants. Never set CJK in Pinyon Script, Cinzel Decorative, or Cormorant Garamond — none of the downloaded files contains CJK glyphs.

---

## 4. Type scale and letter-spacing

**Basis:** `1rem = 16px`. Body copy is 16–17 px; editorial prose steps up to 18–20 px. Headings follow a roughly 1.25 ratio on desktop and 1.2 on mobile, with deliberate display outliers (the wordmark at 104 px desktop / 48 px mobile; section titles at 44 / 30 px). Desktop values are the reference at a 1440 px viewport (they fluidly reduce toward 1024 px); mobile values are the reference at 375 px (fluid up to 640 px). Between those sizes, use the `clamp()` values below.

| Token / role | Face & treatment | Desktop (1440 px ref.) size / line-height | Mobile (375 px ref.) size / line-height | Letter-spacing (desktop → mobile) |
|---|---|---|---|---|
| **`--fs-wordmark`** · grand display, `.hero__title` | Cinzel Decorative 700, uppercase | **6.5rem** (104 px) / 0.90 | **3rem** (48 px) / 0.95 | **0.05em** → 0.05em |
| **`--fs-display`** · section headings, `.section-title` | Cormorant Garamond 600; `<em>` italic 500 | **2.75rem** (44 px) / 1.10 | **1.875rem** (30 px) / 1.15 | **0.01em** → 0.015em |
| **`--fs-subhead`** · subheads, `.tenets h3` (compact uses: `.brand__sub` 10 / 9.5 px, `.kicker__num` 13 / 12 px — see §5) | Cinzel 600, uppercase | **1.0625rem** (17 px) / 1.35 | **0.9375rem** (15 px) / 1.40 | **0.12em** → 0.10em |
| **`--fs-quote`** · italic quotes, `.pullquote p` (`.vow p` steps down to 26 / 20 px; `.vow--featured p` steps up to 32 / 24 px) | Cormorant Garamond italic 500 | **1.875rem** (30 px) / 1.35 | **1.375rem** (22 px) / 1.40 | **0.005em** → 0.005em |
| **`--fs-prose`** · editorial prose, `.hero__lead`, `.section-lede`, `.apostle__text p` | Cormorant Garamond 500 | **1.25rem** (20 px) / 1.65 | **1.125rem** (18 px) / 1.65 | **0.005em** → 0.005em |
| **`--fs-body`** · body paragraph (default; dense components step down — see §5), `.timeline__body p`, `.lightbox__desc`, `.altar__status` | Manrope 400 | **1.0625rem** (17 px) / 1.70 | **1rem** (16 px) / 1.65 | **0.005em** → 0.01em |
| **`--fs-ui`** · UI / buttons / nav, `.nav-link`, `.button`, `.filter-btn`, `.footer__nav a` | Manrope 600 (nav, filters) / 700 (buttons), uppercase | **0.8125rem** (13 px) / 1.20 | **0.8125rem** (13 px) / 1.20 | **0.08em** (buttons/nav) · **0.06em** (filters) |
| **`--fs-eyebrow`** · eyebrow / kicker, `.eyebrow`, `.kicker__label` | Manrope 700, uppercase | **0.75rem** (12 px) / 1.35 | **0.6875rem** (11 px) / 1.35 | **0.18em** → 0.15em (eyebrow: 0.22em → 0.18em) |
| **`--fs-script`** · script accents, `.hero__script`, `.footer__script` | Pinyon Script 400 | **2.75rem** (44 px) / 1.15 | **2rem** (32 px) / 1.20 | **0** — never letterspace script |
| **`--fs-caption`** · captions, legal, `.gallery-credit`, `.footer__legal`, `.vow cite` | Manrope 500; cites in Cormorant italic 400 | **0.8125rem** (13 px) / 1.55 | **0.75rem** (12 px) / 1.55 | **0.01em** → 0.01em |
| **`--fs-cjk`** · `.cjk` names | System CJK serif stack | **0.95em** (~14 px inside the 15 px facts list) / inherit | **0.95em** (~13 px inside the 14 px facts list) / inherit | **0.02em** → 0.02em |

**Touch targets and minimums.** The baseline UI text is 13 px; every button, nav link, filter, and icon control should have a **44 × 44 px minimum hit area** (visual text can be smaller, the padding cannot). Eyebrows should not drop below 11 px in the baseline; the live stylesheet's 0.62rem (≈10 px) tracked labels are the absolute floor and rely on high contrast and wide tracking. Cormorant should not drop below 18 px for prose or 22 px for quotes. Pinyon Script should not drop below 24 px.

**Line length.** Keep default body paragraphs at **60–65 characters**; editorial prose at **55–60 characters** (max-width roughly `34rem`–`38rem`); quotes at **26–32 characters**; section titles at **18–22 characters** so they break into two elegant lines rather than one cramped one. Center only short display lines, ledes, and the altar blessing; never center a multi-sentence paragraph.

### Fluid CSS and tracking tokens

```css
:root {
  /* Fluid scale — sizes follow the table above */
  --fs-wordmark: clamp(3rem, 7.2vw, 6.5rem);
  --fs-display: clamp(1.875rem, 3.4vw, 2.75rem);
  --fs-subhead: clamp(0.9375rem, 0.85rem + 0.25vw, 1.0625rem);
  --fs-quote: clamp(1.375rem, 1.15rem + 0.8vw, 1.875rem);
  --fs-prose: clamp(1.125rem, 1rem + 0.25vw, 1.25rem);
  --fs-body: clamp(1rem, 0.95rem + 0.2vw, 1.0625rem);
  --fs-ui: 0.8125rem;
  --fs-eyebrow: clamp(0.6875rem, 0.62rem + 0.15vw, 0.75rem);
  --fs-script: clamp(2rem, 2.5vw + 0.5rem, 2.75rem);
  --fs-caption: clamp(0.75rem, 0.72rem + 0.1vw, 0.8125rem);

  /* Tracking */
  --ls-wordmark: 0.05em;
  --ls-display: 0.01em;
  --ls-subhead: 0.12em;
  --ls-quote: 0.005em;
  --ls-prose: 0.005em;
  --ls-body: 0.005em;
  --ls-ui: 0.08em;
  --ls-eyebrow: 0.18em;
  --ls-script: 0;
  --ls-caption: 0.01em;

  /* Leading */
  --lh-wordmark: 0.90;
  --lh-display: 1.10;
  --lh-prose: 1.65;
  --lh-body: 1.70;
  --lh-ui: 1.20;
}

@media (max-width: 640px) {
  :root {
    --ls-display: 0.015em;
    --ls-subhead: 0.10em;
    --ls-body: 0.01em;
    --ls-eyebrow: 0.15em;
    --lh-wordmark: 0.95;
    --lh-display: 1.15;
    --lh-body: 1.65;
  }
}
```

`--fs-ui` intentionally does **not** shrink on mobile: 13 px uppercase tracked text is already near the floor; preserve it and give controls more padding instead. If a specific layout demands slightly smaller nav text, do not go below 12 px.

### Setting the text

- **Uppercase only for labels, not prose.** Eyebrows, kickers, buttons, nav, and subheads may be uppercase with tracking. Never set a sentence or paragraph in all caps; it destroys the difference between display and editorial voices.
- **Tracking belongs to capitals.** Use `0.10–0.22em` only on short uppercase labels. Script gets `0`; italic Cormorant and body prose get `0–0.01em`. Never apply label tracking to lowercase Cormorant.
- **Balance display lines; rag prose.** Use `text-wrap: balance` on `.hero__title`, `.section-title`, `.pullquote p`, and `.vow p`; `text-wrap: pretty` on paragraphs. Disable hyphenation in display and quotes; let long artist names wrap with `overflow-wrap: anywhere` rather than forcing layout overflow.
- **Dark-mode serif adjustment.** On near-black grounds, high-contrast serifs lose apparent weight. Use Cormorant **500** for prose and **600** for section titles, with warm ivory text (not pure white); avoid global `-webkit-font-smoothing: antialiased`, which thins strokes further. On photography, put a scrim behind text and step Cormorant to 600 if needed.
- **Numerals.** Use `font-variant-numeric: tabular-nums lining-nums` for counters and dates that align in columns (`.filter-btn__count`, `.lightbox__count`, `.timeline__date`, `.altar__count`). Let running prose keep proportional figures.
- **Drop cap.** `.dropcap::first-letter` should be Cormorant Garamond 600, about `3.4em`, floated left with `line-height: 0.8` and small right/bottom padding. Do not use Cinzel Decorative for the drop cap; its flourishes become noise at that scale.
- **Real styles only.** All requested weights and italics exist; do not rely on synthetic bold or oblique. If desired, `font-synthesis: none` on custom-font elements; don't fake a heavier Cormorant when 600/700 are available.

---

## 5. Applying the system to the page

A suggested baseline mapping for the existing markup (all classes below are already in `index.html`; implement in `styles.css`). `styles.css` was authored in parallel with this document and is the live authority; it makes a more dramatic choice in a few places — notably a larger hero and section-title scale, Cormorant italic at 400 for ledes, and Pinyon Script for the emphasized word inside section titles. Where the live CSS intentionally differs, follow `styles.css`; the values here remain the baseline for new or revised components.

| Markup | Voice / treatment |
|---|---|
| `.brand__name` | Cinzel Decorative 700, 1.25rem (20 px), 0.06em tracking; 1.125rem (18 px) on mobile. This compact logo lockup is the one deliberate exception to the 24 px display floor. Keep the crest's optical alignment; do not wrap. |
| `.brand__sub` | Cinzel 600, 0.625rem (10 px), 0.16em, uppercase, muted gold. On mobile 9.5 px; hide below 360 px if it crowds the crest. |
| `.hero__title` | Grand display token: Cinzel Decorative 700, `--fs-wordmark`, 0.05em, ivory with a restrained warm gradient or light bloom — not heavy outline/shadow. Each animated letter span should be `inline-block` so tracking and transforms behave. `text-wrap: nowrap`; no wrap on mobile. |
| `.hero__script` | Pinyon Script 400, 44 px / 32 px, warm gold or champagne, `letter-spacing: 0`. Add `padding: 0 0.12em 0.08em` to prevent swash clipping; allow it to overlap the title's air, not the title's letters. |
| `.hero__subtitle` | Cormorant Garamond italic 500, 1.25rem (20 px) / 1.125rem (18 px), 1.45 leading, 0.005em; ivory at 85–90% opacity. |
| `.hero__lead` | Editorial prose token (`--font-prose`, 500, 20 px / 18 px, 1.65). Cap at 54–58ch; on photo, ensure scrim contrast. |
| `.eyebrow` | Manrope 700, 12 px / 11 px, 0.22em → 0.18em, uppercase, gold. Keep the thin rule; `align-items: center`. |
| `.button` (gold and ghost) | Manrope 700, 13 px / 1.2, 0.08em, uppercase; minimum height 44 px; icon inherits currentColor. Do not letterspace the icon. |
| `.nav-link` | Manrope 600, 13 px, 0.08em, uppercase, ivory at 80%; active/hover to full ivory with a thin gold underline or fleur tick. 44 px hit area. |
| `.icon-button`, `.sound-toggle__label`, `.menu-toggle` | Manrope 600; label 11 px uppercase 0.12em; icon buttons 44 px square. |
| `.filter-btn` | Manrope 600, 12 px, 0.06em, uppercase; keep count in Manrope 600 11 px tabular; don't style count in Cinzel. Active state uses gold fill or underline, not bold faux weight. |
| `.kicker` | Eyebrow token: `.kicker__label` Manrope 700, 12 px / 11 px, 0.18em → 0.15em, uppercase, gold. `.kicker__num` Cinzel 600, 13 px / 12 px, 0.08em, gold/ivory; a small gap (`0.55em`) separates number from label. |
| `.section-title` | Section-heading token: Cormorant Garamond 600, 44 px / 30 px, 1.10 / 1.15, 0.01em → 0.015em, ivory. Style `<em>` as Cormorant italic 500, same size, slightly gold or champagne. `text-wrap: balance`; cap around 20ch. |
| `.section-lede` | Editorial prose, Cormorant 500, 20 px / 18 px, 1.65, max 52–56ch. On dark/photo variants (`.section-lede--ink`), use 600 if contrast is weak. |
| `.apostle__text p` | Editorial prose, Cormorant 500, 20 px / 18 px, 1.65, 0.005em, max 58ch; paragraph rhythm 1.15–1.25em. `.dropcap` as described above. `<em>` italic 500 (not synthetic). |
| `.pullquote p` | Italic quote token: Cormorant italic 500, 30 px / 22 px, 1.35 / 1.4, max 28–30ch; `text-wrap: balance`. `.pullquote cite` in Manrope 600, 10.5 px, 0.14em uppercase, non-italic, 1.5 leading; drop the default browser italic on `<cite>`. |
| `.vow p` | Cormorant italic 500, 26 px / 20 px; `.vow--featured p` 32 px / 24 px, 1.35; max 30–32ch. `.vow__mark` Cormorant 400 at ~5em, gold at 20–30% opacity, `aria-hidden`. `.vow cite` Manrope 600 10.5 px uppercase 0.12em; `.vow__source` Manrope 500 10 px, 0.12em, muted. |
| `.tenets h3` | Cinzel 600, 17 px / 15 px, uppercase, 0.12em → 0.10em, ivory. `.tenets__num` Cinzel 600, 13 px / 12 px, 0.08em, gold. `.tenets p` Manrope 400, 15 px / 14 px, 1.6. |
| `.facts__title` | Cormorant 600, 1.625rem (26 px) / 1.375rem (22 px), 1.2, 0.005em. |
| `.facts dt` | Manrope 600, 10 px, 0.16em, uppercase, muted gold/ivory 60%. `.facts dd` Manrope 400, 15 px / 14 px, 1.6, max 34ch per cell. `.facts__note` Manrope 500, 11 px, 0.02em, muted. |
| `.timeline__date` | Cormorant 600 for the day (or "Anno"), with Manrope 700 10 px uppercase 0.16em for month/year and Manrope 500 11 px for the year; `tabular-nums`. |
| `.timeline h3` | Cormorant 600, 1.5rem (24 px) / 1.25rem (20 px), 1.2, 0.005em. `.timeline__body p` Manrope 400, 15 px / 14 px, 1.65. |
| `.sources__title` | Cormorant 600, 1.75rem (28 px) / 1.5rem (24 px), 1.2. `.sources__label` Manrope 600, 14 px; `.sources__desc` Manrope 400, 13 px, 1.55; `.sources__note` Manrope 400, 12 px, 1.55. |
| `.altar__count` | Cormorant 600, 4rem (64 px) / 3.25rem (52 px), 1.0, `tabular-nums`; `.altar__of` Cormorant 400, 1.25rem, muted. `.altar__blessing` Cormorant italic 500, 1.25rem (20 px), gold, small fleurs around. `.altar__status` body token, 15 px / 14 px. |
| `.footer__script` | Pinyon Script 400, 2.25rem (36 px) / 1.875rem (30 px), 1.15, 0 tracking, gold. `.footer__tagline` Cormorant italic 400, 1.125rem (18 px), 1.5, ivory 75%. `.footer__nav a` UI token, 12 px, 0.08em. `.footer__legal` caption token, 13 px / 12 px, 1.55, max 70ch. `.footer__sig` Cinzel 600, 10 px, 0.16em, uppercase, gold; `.footer__made` Manrope 500, 11 px, 0.02em. |
| `.mobile-menu__link` | Cormorant 600, 1.5rem (24 px) / 1.375rem (22 px), 1.25, 0.005em; `.mobile-menu__num` Cinzel 600, 12 px, 0.08em, gold. `.mobile-menu__foot p` Cormorant italic 400, 1.125rem, ivory 80%. |
| `.lightbox__title` | Cormorant 600, 1.75rem (28 px) / 1.5rem (24 px), 1.2. `.lightbox__desc` Manrope 400, 14 px / 13 px, 1.65. `.lightbox__category`, `.lightbox__count` Manrope 600, 10 px, 0.16em, uppercase. `.lightbox__artist` Manrope 600, 13 px. `.lightbox__link` Manrope 600, 12 px, 0.08em, uppercase. `.lightbox__hint` Manrope 500, 11 px, 0.04em. |
| `.gallery-credit`, `.gallery-bar__note`, `.portrait__caption-label` | Caption token. `.portrait__caption-label` uppercase, 10 px, 0.14em; `.portrait__caption-title` Cormorant italic 500, 1.25rem (20 px), 1.35 — or keep the title in Cormorant 600 if legibility over a busy photo requires it. |

`--font-ui` and `--font-eyebrow` intentionally resolve to the same Manrope stack; keeping separate tokens lets the labels diverge later (for example, adding a tabular-figure OpenType feature or switching eyebrow to Cinzel 600) without touching component rules.

---

## 6. Pairing rationale

**Cinzel Decorative + Cinzel: one family, two volumes.** Both are inscriptional Roman designs with the same skeleton; Cinzel's capitals have the gravity of a carved dedication, while Cinzel Decorative adds flourishes to the terminals. Using the plain Cinzel for subheads and numerals ties those elements to the wordmark without making every heading ornate. This is the classic "display + text" relationship inside a single stylistic idea, so the fifth family reads as part of the wordmark rather than as a new voice.

**Cinzel + Cormorant Garamond: carved vs. written.** The strongest pairing in the set is not serif-vs-sans but *lapidary vs. manuscript*. Cinzel is monumental, wide, and formal; Cormorant is calligraphic, high-contrast, and intimate. That contrast is historically coherent — Roman inscription above, Renaissance French book hand below — and it maps neatly onto the page's two emotional poles: the apostle's public office and her private devotion. The shared serif category keeps the page from feeling like a sampler; the difference in texture keeps it from feeling monotone.

**Cormorant Garamond's italics are the emotional lead.** Garamond italics are among the most beautiful in typography, and Cormorant's are especially quill-like. Setting the vow quotes at 26–32 px italic with generous leading makes the character's words feel handwritten even though they are type. The true italic 400/500 files were downloaded specifically so the browser never has to synthesize an oblique.

**Manrope is the cool hand on the warm page.** Manrope's low-contrast geometry, open apertures, and slightly quirky terminal cuts keep small UI text modern and legible. It prevents the shrine from becoming a pastiche: the navigation, counters, and captions feel like a well-made contemporary museum site, so the gold and crimson read as a deliberate world rather than a theme. Keep Manrope out of the big display moments; its power is in the 11–17 px range.

**Pinyon Script is a signature, not a typeface.** It is a looped roundhand that suggests a handwritten dedication: *L'Apôtre de la Grâce* under the wordmark, *Praise the Apostle.* in the footer, and — in the live stylesheet — the single emphasized word in each section title (`em` at 1.16em, gold gradient, line-height 0.85), plus the oversized vow mark. A one-word accent keeps the script disciplined even across several sections; the rule remains: never a sentence, never small, never tracked, and never in cards or navigation. Repeated as a phrase or as UI text it becomes a wedding invitation.

**System CJK serif instead of a webfont.** The page contains only three CJK names, each wrapped in `.cjk`. A full Noto Serif SC/JP download would add hundreds of kilobytes for a handful of glyphs. The requested Song/Mincho stack matches Cormorant's serif warmth and lets the names read as part of the editorial world on systems that have Chinese or Japanese fonts installed. No CJK files are self-hosted.

---

## 7. What to avoid

- **Do not use Cinzel Decorative for body copy, buttons, navigation, or long headings.** Below ~22–24 px (apart from the compact `.brand__name` lockup) its decorative terminals and tight counters blur; above a few words its flourish becomes oppressive. Reserve it for the wordmark, a hero moment, and possibly one large section opener at 400.
- **Do not use Pinyon Script for long phrases, all-caps, navigation, buttons, or anything letter-spaced.** Tracking breaks its joins, and its x-height and swashes make small text illegible. No synthetic bold or italic. If the phrase is longer than about four words, switch to Cormorant italic.
- **Do not set Cormorant Garamond at 400/16 px on dark backgrounds.** Its hairlines vanish. Use 500 for prose, 600 for section titles, 600–700 for small print; keep editorial serif at ≥18 px. Never use faux bold to compensate for a low weight.
- **Do not use letterspacing on lowercase or italic serif.** The only tracked text should be short uppercase labels. A 0.08em tracking on a paragraph of Cormorant or on a Pinyon phrase is an instant amateur tell.
- **Do not add a blackletter face.** The "gothic" cliché would fight Cinzel Decorative, hurt small-size legibility, and push the page from liturgical to costume.
- **Do not add a second script, a second display serif, a futuristic/tech sans, or a rounded/cutesy face.** Pinyon Script + Cinzel Decorative + a decorative blackletter or a tech sans is more than the page can carry. A single additional family would make the system read as a font sampler.
- **Do not center long copy or justify text.** Center only short display lines, ledes, and the altar blessing. Justified serif columns on the web create rivers and uneven word spacing; rag-right is the premium choice.
- **Do not use gold body text, text gradients, outlines, or heavy glow on paragraphs.** Gold belongs to kickers, numerals, small ornaments, and short script accents. Keep body copy in warm ivory on near-black, and put a scrim under any type on photography.
- **Do not set all-caps paragraphs or sentence-case buttons inconsistently.** Choose a rule — uppercase tracked labels/buttons/nav, title-case editorial headings, sentence-case body — and apply it everywhere.
- **Do not use synthetic bold, synthetic italic, or a fake oblique.** Real 400/500/600/700 and true italics are all present. Disable synthesis on custom-font elements if the browser is tempted.
- **Do not rely on the Latin subset for extended Latin or CJK.** Names with `ł`, `ř`, `ā`, etc. fall back; CJK must go through `.cjk` and the system stack. Do not put `弗兰德尔` in Cormorant or Pinyon.
- **Do not use `font-display: block`, invisible text, or late-loading-only typography.** `swap` is intentional: the page must stay readable offline and on slow connections; the fallback stacks are chosen to look respectable during the swap.
- **Do not preload every font.** Seven files are small, but preloading all seven delays images. Preload only above-the-fold faces, if any (see §9).

---

## 8. CJK and mixed-script details

- The page has exactly three CJK runs, all inline names in the facts list: `弗兰德尔` (Simplified Chinese, `lang="zh-Hans"`), `フランドル` (Japanese, `lang="ja"`), and `守屋亨香` (Japanese, `lang="ja"`). They are already wrapped in `.cjk`; keep that wrapper on any new CJK.
- No CJK font is self-hosted. The canonical stack is:

  ```css
  font-family: 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', 'Yu Mincho', 'MS Mincho', serif;
  ```

- Set `.cjk` to `0.95em`, `font-weight: 500`, `letter-spacing: 0.02em`, and `white-space: nowrap`. Do not let CJK inherit Pinyon Script or Cinzel; those files have no CJK glyphs and will fall through inconsistently.
- For Japanese names, the optional `:lang(ja)` refinement in §3 puts `Yu Mincho`/`MS Mincho` first. This is a glyph-variant improvement, not a requirement; the canonical stack still works.
- Latin and CJK punctuation can differ (full-width vs. half-width). Keep Latin body punctuation around Latin text and avoid inserting a space between a Latin name and its CJK transliteration inside `.cjk`; the markup's existing spaces are fine.
- On systems without any CJK font installed, the browser's final `serif`/system fallback applies. That is a platform limitation of the zero-byte CJK approach; the Latin set remains fully offline.

---

## 9. Performance, offline behavior and loading

**Offline profile.** After the first load, every Latin face comes from `assets/fonts/`; no Google Fonts request is made at runtime. The page works from a local static server; relative URLs resolve against the stylesheet. Keep `fonts.css` and the seven `.woff2` files in the same directory; if the directory moves, update the `<link>` in `index.html`. Opening via `file://` also resolves the paths, though some browsers apply stricter font/CORS rules to file origins, so a local static server is the safer offline preview.

**Download behavior.** Browsers fetch a WOFF2 only when a face is actually used. A typical first viewport that shows the wordmark, nav/hero lead, and script accent will fetch a subset of the files, and each shared variable file is fetched once regardless of how many declared weights are used. Worst case is all seven files: **196,284 bytes** (~191.7 KiB) of font data, plus 8.1 KiB of CSS. No base64, no external font CDN, no CJK bloat.

**Per-face cost.** If payload needs to shrink further, Cinzel is the only optional family: removing its two faces and `cinzel-var.woff2` saves 25,904 bytes (~25.3 KiB), leaving 170,380 bytes (166.4 KiB). Removing Pinyon Script would save 39,044 bytes but would cost the handwritten voice; keeping it is recommended. Do not drop Cormorant normal/italic or Manrope, which carry the page.

**Suggested optional preload (requires editing `index.html`, outside this task's file scope).** Only preload faces visible above the fold; `crossorigin` is required on font preloads even for same-origin files:

```html
<link rel="preload" href="assets/fonts/cinzel-decorative-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/cormorant-garamond-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/manrope-var.woff2" as="font" type="font/woff2" crossorigin>
```

Do not preload Pinyon Script or the italic variable file unless they are visible in the first viewport; their `swap` behavior is acceptable. Since `fonts.css` already sets `font-display: swap`, the page paints fallback text immediately and upgrades when each face arrives.

**Fallback behavior if a file is missing or Google Fonts had failed.** `fonts.css` stacks degrade gracefully: Cinzel Decorative → Cinzel → Cormorant → Georgia/Times → CJK serif; Cormorant → Georgia/Times → CJK serif; Manrope → Segoe UI/system-ui → sans-serif; Pinyon → Cormorant italic → cursive; CJK → system Song/Mincho. In this delivery the upstream API returned HTTP 200 on the first request and all seven files validated, so no system fallback was needed. If the repo is rebuilt offline, the existing files are sufficient; if Google Fonts is unreachable during a future re-fetch, keep the current files rather than switching to remote URLs, which would break the offline guarantee.

**License and credit.** All five families are published on Google Fonts under the SIL Open Font License 1.1. Keep the OFL notices with any redistribution; the upstream project pages are linked in §11. The fonts are self-hosted unmodified (no subsetting beyond Google's Latin subset, no renaming, no glyph edits).

---

## 10. How to link

The stylesheet is already linked from `index.html:33`. The required tag is:

```html
<link rel="stylesheet" href="assets/fonts/fonts.css">
```

Place it in `<head>` before `styles.css` so the `@font-face` rules are registered before component styles reference the families. The `href` is relative to the page; the `url('./…woff2')` paths inside `fonts.css` are relative to the stylesheet, so no base path or build step is needed. If the page is served from a subdirectory, keep `assets/fonts/` alongside it or update the single link path.

---

## 11. Reproducibility and verification

**Fetch method.** Node 24 `fetch` was used (not `Invoke-WebRequest`/`curl`), with a modern Chrome User-Agent so Google Fonts returns WOFF2 and the Latin subset. The exact request was:

```text
https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Cinzel:wght@600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Manrope:wght@400;500;600;700&family=Pinyon+Script&display=swap
```

`User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36`

Each latin block's URL was downloaded once, validated, and written with its stable filename; `fonts.css` was generated from the same upstream blocks (family, style, weight, `font-display`, `unicode-range` preserved; only the `src` URL rewritten to `./filename.woff2`). Upstream fallback URLs were not kept in the CSS.

**Face inventory (15 expected, 15 verified).**

| Family | Style | Weights | File |
|---|---|---|---|
| Cinzel Decorative | normal | 400, 700 | `cinzel-decorative-400.woff2`, `cinzel-decorative-700.woff2` |
| Cinzel | normal | 600, 700 | `cinzel-var.woff2` |
| Cormorant Garamond | normal | 400, 500, 600, 700 | `cormorant-garamond-var.woff2` |
| Cormorant Garamond | italic | 400, 500 | `cormorant-garamond-italic-var.woff2` |
| Manrope | normal | 400, 500, 600, 700 | `manrope-var.woff2` |
| Pinyon Script | normal | 400 | `pinyon-script-400.woff2` |

**Integrity and magic bytes.** Every file begins with the four bytes `77 4F 46 32` (`wOF2`), is 14–39 KB (non-trivial), and its WOFF2 header `length` field matches the actual file size. All seven decompressed successfully; static vs. variable tables and `fvar` axes were checked as listed in §2.

| File | Bytes | SHA-256 |
|---|---:|---|
| `cinzel-decorative-400.woff2` | 14,416 | `97d28bf5a628c4f0305a6f837e85d5ae7dbf44485f04d2a4cada8d7810c9bb03` |
| `cinzel-decorative-700.woff2` | 15,488 | `0826d61da654ac987a9f0046cdc6bcb95eba7f8d2d20f93531d51d008fedea14` |
| `cinzel-var.woff2` | 25,904 | `09941fb1c169c38fd414536b37690057fc01b3117a5c63dd6571186540c8f370` |
| `cormorant-garamond-var.woff2` | 37,640 | `d80df8ff5aecd299a61549f9e29ab1ed0b9b05f4ea71d50fe978e07d5240b235` |
| `cormorant-garamond-italic-var.woff2` | 39,260 | `6f2f5c3b1abc3d0bb035a927f66a90ca873f94fc31c4966c8d024142c2036e55` |
| `manrope-var.woff2` | 24,532 | `8c2def024c1bf31aacf3624ae3c4d701269b4ec3dc765c04830839f0d36b2d9e` |
| `pinyon-script-400.woff2` | 39,044 | `3e1f69a201572cad4aabea7ccf720f093a7dbc005380b2a1b89e0b94476d3e42` |

**CSS checks.** `fonts.css` contains 15 `@font-face` blocks; each has `font-family`, `font-style`, `font-weight`, `font-display: swap`, a relative `./*.woff2` URL with `format('woff2')`, and a Latin `unicode-range`. No `http(s)` URL appears in `fonts.css`; all seven referenced files exist and no unreferenced WOFF2 remains. Both `fonts.css` and this document are UTF-8 without BOM.

**Source URLs.**

- Google Fonts CSS2 API: <https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Cinzel:wght@600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Manrope:wght@400;500;600;700&family=Pinyon+Script&display=swap>
- [Cinzel Decorative](https://fonts.google.com/specimen/Cinzel+Decorative) · [Cinzel](https://fonts.google.com/specimen/Cinzel) · [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) · [Manrope](https://fonts.google.com/specimen/Manrope) · [Pinyon Script](https://fonts.google.com/specimen/Pinyon+Script)
- [Google Fonts CSS2 API guide](https://developers.google.com/fonts/docs/css2) · [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/)

---

*The type should feel like a missal left open in a candlelit room: someone has clearly taken pains over it, and the room is better for the quiet.*
