# Ornaments — Sanctuaire de l’Apôtre

*A bespoke, self-contained SVG ornament kit for the Flandre fan shrine: eight original gothic-ecclesiastical / Vichya-naval pieces in ink, ivory and antique gold — 65,276 bytes (63.75 KiB) total, zero external references.*

**Prepared:** 20 December 2026 · **Ornament artist:** ornament-artist
**Production files:** [`assets/ornaments/`](../assets/ornaments/) — eight standalone SVGs
**Site files edited:** none. `index.html`, `styles.css` and `app.js` were read for context and wiring only.
**Design companions:** [`research/design.md`](design.md) (art direction, §5.4 halo/rose/motes, §7 altar, §12.4 asset checklist), [`research/typography.md`](typography.md), [`assets/fonts/fonts.css`](../assets/fonts/fonts.css)

---

## 1. The ornament idea

The shrine is a candlelit reliquary: black stone, ivory paper, hairlines of antique gold, a little French baroque, and a naval/ecclesiastical spine. The ornament should feel **ceremonial, not costumed** — the kind of gold that is engraved and gilded rather than sprayed on. The design brief (`research/design.md`, §0 and §12) asks for bespoke SVG line ornaments instead of emoji/dingbats, with gold used as **scarcity, not confetti**.

The kit therefore behaves like a small set of liturgical objects made by one hand:

- **Architecture:** rose window, halo, shield, lozenge and cross carry the ecclesiastical structure; the fleur-de-lis and the stylised **F** name Flandre and the Vichya Dominion without borrowing an Azur Lane logo.
- **Rhythm:** a 12-fold rose, a 12/8-fold halo, mirrored scrollwork and a single upright emblem. The repeating pieces are built from shared `<use>` modules so they stay light and mathematically exact.
- **Material:** gold is modelled with a small number of gradients — pale gold → antique gold → deep gold — plus low-opacity ink “glass” in the rose and an ink shield field behind the crest. The candle is the one warm, orange-gold exception, because flame must be flame.
- **Line weight:** scaled to each canvas. At the 1000-unit reference, structural strokes sit at 1.4–2.6 units and fine accents at 0.8–1.2; the 64–192-unit ornaments use the equivalent visual weight in their own units (roughly 0.4–1.0 for fine accents, 1.4–3.4 for structure) so they read at their intended display sizes. The rose’s ink-glass fills and the crest’s ink channel carry the mass that the lines alone would not.
- **Restraint:** the kit is meant to be layered behind content and used at low opacity. Only the crest and favicon are foreground marks; only the candle flame is saturated.

All artwork was drawn from scratch as SVG paths, circles, gradients and groups. The fleur-de-lis is the generic heraldic form; the F-cross is an original monogram; no official Azur Lane mark, emblem, character art, typeface or wordmark is embedded.

---

## 2. Quick reference

| File | viewBox / intrinsic size | Bytes | Elements (paths · circles · uses) | Symmetry | Colour | Role | Currently referenced in site |
|---|---|---:|---|---|---|---|---|
| [`rose-window.svg`](../assets/ornaments/rose-window.svg) | `0 0 1000 1000` · 1000×1000 | 17,672 | 218 (46 · 50 · 72) | 12-fold | Fixed gold + ink glass | Large atmospheric rose window / watermark | Yes — hero, mobile menu, section roses, footer |
| [`halo-ring.svg`](../assets/ornaments/halo-ring.svg) | `0 0 1000 1000` · 1000×1000 | 6,855 | 87 (7 · 29 · 36) | 12-fold outer, 8-fold inner | Fixed gold | Halo behind hero monogram / portraits | Yes — `.hero__halo`, `.portrait__halo` |
| [`divider-flourish.svg`](../assets/ornaments/divider-flourish.svg) | `0 0 1200 80` · 1200×80 | 9,831 | 112 (53 · 18 · 4) | Mirrored left/right | Fixed gold + ink lozenge | Horizontal flourish between sections | No — drop-in ready |
| [`crest.svg`](../assets/ornaments/crest.svg) | `0 0 600 700` · 600×700 | 13,664 | 140 (64 · 22 · 2) | Mirrored emblem + F-cross | Fixed gold on ink shield | Brand crest, nav mark, footer mark | Yes — `.brand__crest`, `.footer__crest` |
| [`favicon.svg`](../assets/ornaments/favicon.svg) | `0 0 128 128` · 128×128 | 4,773 | 50 (15 · 10 · 2) | Mirrored emblem | Fixed gold on dark disc | Favicon / small icon | Yes — `<link rel="icon">` |
| [`candle.svg`](../assets/ornaments/candle.svg) | `0 0 80 160` · 80×160 | 6,908 | 70 (21 · 13 · 0) | Mirrored holder; natural flame | Fixed gold/wax + warm flame tints | Votive / altar candle illustration | No — altar candles are currently CSS-drawn |
| [`star-burst.svg`](../assets/ornaments/star-burst.svg) | `0 0 64 64` · 64×64 | 2,213 | 25 (3 · 7 · 0) | 8-fold | Fixed gold + ivory core | Particle, marquee star, accent | No — `.mote` is currently a CSS dot |
| [`fleur.svg`](../assets/ornaments/fleur.svg) | `0 0 128 192` · 128×192 | 3,360 | 40 (18 · 5 · 0) | Mirrored | Fixed gold | List bullet, altar corner, accent | Yes — bullets, altar corners, footer, small icons |
| **Total** | — | **65,276** | **742 elements** | — | — | — | — |

The rose window is **218 elements**, inside the requested `< 250` target. The whole kit is lighter than a single mid-sized JPEG, has no external assets, and adds no network requests beyond the eight local files.

---

## 3. Palette and colour model

### Core palette (fixed, not `currentColor`)

| Name | Hex | Used for |
|---|---|---|
| Antique gold | `#c9a45c` | Main strokes, wings, band metal, star body |
| Light gold | `#e9d8a6` | Highlights, fine inlay, stars, tick marks, candle jewellery |
| Deep gold | `#8a6a2f` | Shadow strokes, wing shade, joints, plinth |
| Ink | `#0b0c0f` | Glass fills in the rose, crest shield, ink channels, favicon field |
| Ivory | `#f5f0e6` | Candle highlight, pale cores, star glints, halo bead accents |

Gradient stops interpolate within this family (`#f7eccb`, `#e2c681`, `#d7b971`, `#96753a`, `#5f4822`, etc.) to give the metal five or six values without introducing new hues. The candle adds a deliberately warm flame group: `#f7c062`, `#f4a747`, `#e98f3a`, `#d6742c` for the flame body and `#fff0c2` → `#ffd680` → `#f8b258` for the inner flame, with a low-opacity `#ffc46e` aura. Those are the only non-gold hues in the kit; they are what make the altar feel lit.

The kit’s `#e9d8a6` light gold sits between the live site tokens `--gold-light: #f0dfb2` and `--gold: #c9a45c`; `#8a6a2f` is exactly `--gold-deep`. No CSS variables are embedded inside the SVGs, so the files work in `<img>`, CSS `background-image`, inline HTML, or standalone.

### Fixed colour, not `currentColor`

**No file uses `currentColor`.** That is intentional:

- These assets are consumed as `<img src>` in the live page. An SVG loaded through `<img>` has no inherited `color`, so `currentColor` would resolve to black and turn the ornaments into dark silhouettes.
- Fixed palette values make each file a complete, portable object — favicon, Open Graph/social preview, or a standalone download.
- If a recolour is ever wanted, use CSS `filter` on the `<img>` (e.g. `hue-rotate`, `brightness`) or, for inline SVG, an alpha `mask`/`background-color` treatment. The transparent field and opaque linework make the kit mask-friendly.

If inline tinting is added later, do it through CSS rather than editing the palette inside the files; the eight files should stay coherent.

### Ink glass and the light/dark switch

The rose window and crest deliberately carry ink fills:

- **Rose:** outer lancets `fill-opacity .20`; petal bodies `.17`; quatrefoil centres `.38–.40`; the central medallion uses a radial ink gradient from `.86` at centre to `.08` at the rim. On ink sections these fills read as dark glass and make the gold tracery glow; on parchment under `mix-blend-mode: multiply` (the live `.section-rose--relics` rule) they become a warm, smoky watermark.
- **Crest:** the shield is an ink radial field (`.97`) so the gold halo, wings and F-cross read identically on dark or parchment; a faint lozenge aureole sits outside it.
- **Favicon:** dark disc (`#24201a` → `#050608`) with a gold rim — self-contained, legible on any browser chrome.

If the rose is ever used on a busy photograph without a blend mode, the thin gold lines can get lost. Give it a radial dark wash or `mix-blend-mode: screen` on dark imagery, or use the `.section-rose` placement (cropped far off-canvas) rather than centring it over faces.

---

## 4. File-by-file design notes

### 4.1 `rose-window.svg` — Gothic rose window

**ViewBox** `0 0 1000 1000` · 1000×1000 · transparent field, transparent beyond the outer rim · centre `(500, 500)`.

**Composition (outside → inside):**

1. **Outer rim** — hairlines at r 496/488/480, a 60-tick jewelled tick band at r 471 (14 units wide), a 60-bead course at r 460, and rings at r 452/444.
2. **Arcade band (r 348–441)** — twelve gothic lancet bays, each with a clipped inner arch, a quatrefoil medallion (four lobes and a central boss), two slim glass leaves, a small Latin cross in the arch head, a base lozenge and an apex jewel. Twelve slim mullions with diamonds and beads sit at 15° offsets between the bays.
3. **Separator rings (r 331–345)** — a triple rule that separates arcade from petals.
4. **Petal band (r 165–330)** — twelve great pointed petals with a double outline. Each petal carries a beaded aureole around a quatrefoil oculus, a small cross in the outer third, a three-leaf lily bud below, and a base lozenge. Twelve spandrel stars, diamonds and dots fill the gaps at 15° offsets, tied by a hairline rib.
5. **Inner band (r 107–162)** — separator rings and a bead course; twelve cross roundels (a Latin cross inside a double roundel, with trefoil tips) alternating with twelve four-point sparks.
6. **Centre (r ≤ 104)** — rail rings, a 48-ray tick halo, a soft ink-glass medallion (r 78) with an eight-point sun-star behind a full gold fleur-de-lis, four diagonal sparkles and four cardinal pearl dots.

**Why it reads as a rose window:** twelvefold radial repetition, three tracery scales (arcade / petal / roundel), a clear ring hierarchy, and a single bright fleur focal point. The arcade and petal bands echo each other without repeating the same shape, so it stays intricate at 640–1000 px and still resolves to a circular lace at 300 px.

**By design, the geometry is 12-fold and centred in the viewBox**, so CSS `rotate` around `50% 50%` loops invisibly. The file is 218 elements and 17,672 bytes.

**Intended use:** behind dark sections, hero (far left/right and cropped), section watermarks, mobile menu, footer, and altar backdrop. Existing site CSS already places it; see §5.

**Suggested CSS (illustrative only; current rules already cover most placements):**

```css
/* Dark room: a window behind the content, not a sticker on top */
.ornament-rose {
  width: min(56vw, 820px);
  height: auto;
  opacity: 0.14;                 /* keep in the 0.06–0.18 range */
  mix-blend-mode: screen;        /* luminous gold on ink */
  pointer-events: none;
  transform-origin: 50% 50%;
  animation: ornament-spin 210s linear infinite;
  filter: drop-shadow(0 0 40px rgba(201, 164, 92, 0.08));
}

/* Parchment room: smoky watermark, not a bright screen */
.ornament-rose--light {
  opacity: 0.12;
  mix-blend-mode: multiply;
}

@media (prefers-reduced-motion: reduce) {
  .ornament-rose { animation: none; }
}
```

Keep it behind content (`z-index: 0`), never over body text. A 360° rotation on a 12-fold figure is seamless, so very slow speeds (170–230 s) are ideal; the live hero also runs a 170 s reverse spin and the section roses run at 190–230 s. If performance is tight on low-end phones, stop the spin on the largest instance or lower the mobile opacity to `.06`; the design already does this.

---

### 4.2 `halo-ring.svg` — Halo of rings, ticks, crosses and stars

**ViewBox** `0 0 1000 1000` · 1000×1000 · fully transparent centre and background · centre `(500, 500)`.

**Composition (outside → inside):**

1. **Outer tick crown** — r 497 hairline, 48 fine ticks at r 491 (9 units deep), rings at r 484/478, 60 beads at r 470, rings at r 462/454.
2. **Cross ring** — twelve tiny Latin crosses in slender roundels at r 438, alternating with twelve four-point sparks; each cross has trefoil tip dots.
3. **Main tick rail** — rings at r 424/417, 72 long radial ticks at r 401 (26 units deep), rings at r 382/375.
4. **Inner star ring** — eight eight-point stars at r 350, each with a tiny ivory core and satellite beads.
5. **Innermost rails** — rings at r 326/319, 48 beads at r 308, rings at r 299/291, and four cardinal rays with lozenge heads and hairline tips reaching inward to r ≈ 280. The centre is clear to roughly **r 280–290** (r 280 only at the four cardinal tips), so a portrait, monogram or haloed head remains unobstructed.

**Design notes:** this is the most delicate file — 87 elements, only 7 `<path>`s, mostly circles and `<use>` modules. It has no filled disc, per the design brief. The 12-fold outer rhythm and 8-fold inner rhythm give the eye two speeds; the tick bands read as a nimbus or astrolabe rather than a generic “tech HUD”. The four inward rays subtly mark a cross without closing the centre.

**Intended use:** behind the hero monogram, behind portraits (`.portrait__halo`), optionally as a footer/section halo. The live CSS already sets a 110 s spin on `.hero__halo` and 120 s on `.portrait__halo` with a soft `drop-shadow`.

**Suggested CSS:**

```css
.ornament-halo {
  width: clamp(320px, 44vw, 680px);
  height: auto;
  opacity: 0.42;                 /* 0.30–0.55 is the sweet spot */
  mix-blend-mode: screen;
  filter: drop-shadow(0 0 26px rgba(201, 164, 92, 0.24));
  transform-origin: 50% 50%;
  animation: ornament-spin 150s linear infinite;
  pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  .ornament-halo { animation: none; }
}
```

For portraits, keep the halo slightly bigger than the image (`width: 140%`) and centre it behind the head/shoulder axis; if the crosses collide with the face, shift `left` by a few percent or reduce opacity to `.4`. Because the centre is transparent, the image is never veiled.

---

### 4.3 `divider-flourish.svg` — Cross, fleur and acanthus divider

**ViewBox** `0 0 1200 80` · 1200×80 · `preserveAspectRatio="xMidYMid meet"` · exact centre `(600, 40)` · transparent field.

**Composition:**

- **Centre:** an open lozenge (points at `(600,6)` / `(600,74)`), double-outlined and filled with low-opacity ink; a haloed Latin cross with diamond finials and a small nimbus ring at its heart; two small upright fleurs-de-lis flanking the lozenge; and two crescent halo arcs opening outward.
- **Arms (mirrored):** a tapering gold ribbon with an axis hairline; a large acanthus scroll pair (C-volute with a leaf blade and echo line); a small central lozenge; a second smaller scroll pair; then a long tapered rule with a large four-point star at the inner third, three graduated lozenges, paired pearl dots, and a four-point star at the tip.
- **Rhythm:** the central lozenge + fleurs occupy roughly x 530–670; the scrolls occupy x 670–885; the taper and stars occupy x 885–1172. All elements are mirrored about x = 600, so the composition is exactly centred.

**Design notes:** the divider is intentionally **not** full-bleed-heavy: its edges dissolve into a star and a hairline, so it “centres cleanly on the page” without a hard box. It is 112 elements, 9,831 bytes. It is not currently wired into the live page; the design spec calls for ornamental rules between sections and two fleurs on the altar, so this is a drop-in candidate.

**Suggested CSS (new class; do not alter existing CSS unless integrating):**

```css
.ornament-divider {
  display: block;
  width: min(100%, 1200px);
  height: auto;                  /* never fix height; keep 15:1 ratio */
  margin-inline: auto;
  opacity: 0.82;                 /* 0.65–0.9 on dark; 1.0 if it carries a section break */
  mix-blend-mode: screen;
  pointer-events: none;
  filter: drop-shadow(0 0 14px rgba(201, 164, 92, 0.14));
}

/* Optional thin rule beneath, if a section break needs more weight */
.ornament-divider + .rule {
  height: 1px;
  margin: 0.5rem auto 0;
  width: min(72%, 860px);
  background: linear-gradient(90deg, transparent, rgba(201, 164, 92, 0.5), transparent);
}

@media (max-width: 640px) {
  .ornament-divider { width: min(100%, 560px); opacity: 0.7; }
}
```

Place it as a block-level `<img>` between sections, inside a centred container: `<img class="ornament-divider" src="assets/ornaments/divider-flourish.svg" alt="" aria-hidden="true" width="1200" height="80" />`. Because the design is mathematically centred, no `transform: translateX()` nudges are needed; if the parent is a flex/grid item without `justify-items: center`, add `justify-self: center` / `margin-inline: auto`. The divider is static by design; no animation is recommended. On parchment, switch `mix-blend-mode` to `multiply` and opacity to `.9`.

---

### 4.4 `crest.svg` — Haloed winged F-cross crest

**ViewBox** `0 0 600 700` · 600×700 · 6:7 aspect · centred on x = 300 · transparent outside the shield/lozenge.

**Composition (back → front):**

1. **Faint lozenge aureole** — two thin nested lozenges whose tips carry a crown star and a pendant star. Most of the lozenge is hidden behind the shield, so it reads as a subtle diamond halo rather than a second frame.
2. **Shield** — a pointed French gothic shield (ink radial field) with a 3.4-unit gold rim and an inner 1-unit light-gold rule, plus four tiny corner sparkles and a bottom diamond.
3. **Halo** — an ink-backed nimbus centred at `(300, 300)`: outer hairlines, a 2.4-unit gold ring, a bead course, a tick ring, an inner ring, and two concentric sunburst tick rings. It is deliberately stronger than the crest’s wings so the eye reads “haloed” first.
4. **Wings** — a pair of mirrored heraldic wings swept up and out, spanning x ≈ 116–484 and y ≈ 179–379. They are filled with a **deeper** gold than the monogram, with deep-gold feather divisions and light-gold edge highlights. A dark ink channel is cut around the F-cross so the monogram never merges into the wings or halo.
5. **Finial fleur-de-lis** — a gold fleur above the cross stem, its tail tucked behind the stem.
6. **F-cross monogram** — the focal mark:
   - a tall gothic stem with a flared foot and plinth;
   - a broad top bar with pointed/flared ends and diamond finials (read as a crossbar);
   - a shorter right-hand middle arm with a diamond finial (this asymmetric bar is what makes it an **F**, not only a cross);
   - an inlaid light-gold spine/bar centreline, a lozenge boss at the intersection, and a small ivory-centred jewel.
7. **Pendant** — a second, smaller fleur-de-lis below the plinth between two sparkles, echoing the finial and balancing the lower shield.

**Why it works at 32 px:** the silhouette is a dark pointed shield with a bright central stem, a horizontal crossbar, an asymmetric right arm, two swept wings and a halo arc. The tiny filigree falls away gracefully; the stain-glass-like shield field and the ink channel keep the gold forms separated. Tested at 30–34 px (the live nav width is 30–38 px) and at 40 px.

**Readings:** shield + halo + wings + cross = the shrine; the top bar + right middle arm = **F** for Flandre; fleurs = Vichya/French baroque; the small pendant/finial fleurs echo the standalone `fleur.svg`. It is not an Azur Lane logo.

**Suggested CSS:**

```css
.ornament-crest {
  width: clamp(34px, 4vw, 64px);
  height: auto;
  filter: drop-shadow(0 0 18px rgba(201, 164, 92, 0.32));
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}
.ornament-crest:hover { transform: rotate(-6deg) scale(1.05); }

@media (prefers-reduced-motion: reduce) {
  .ornament-crest { transition: none; }
  .ornament-crest:hover { transform: none; }
}
```

Give it real alt text when it is a standalone brand mark (`alt="Flandre shrine crest"`), and `alt=""` when the adjacent wordmark already names the shrine. Use `loading="eager"` in the header; the file is 13.7 KB. Below ~28 px, prefer `favicon.svg` or a simplified mark, because the inner shield filigree and fleur details compress.

---

### 4.5 `favicon.svg` — Simplified crest for 16–32 px

**ViewBox** `0 0 128 128` · 128×128 · dark circular field (r 60) with transparent corners.

**Composition:** a dark radial disc with a 2.6-unit gold rim and thin inner rule; a bead ring; a halo of two gold rings plus a 24-tick crown; two small swept wings (same wing geometry as the crest, scaled down and darkened); an ink channel; a bright gold F-cross with a bold stem, top bar (left arm shorter than right) and right middle arm; a light inlay line; a small star finial; a base diamond and pearl. The palette and motif language are identical to the crest, so the icon and nav mark feel related.

**Readability:** designed for 16, 32 and 48 px. At 16 px the rim, halo arcs, wings, stem, top bar and middle arm remain visible; the fine bead/tick rings become texture. At 32 px the wings and halo read clearly. The dark disc makes it work on light browser chrome, dark tabs and extension surfaces without an outer background. It supersedes the crest as the small-size source, exactly as requested; it is not a pixel-for-pixel shrink of the crest.

**Suggested HTML / CSS (existing markup already links it):**

```html
<link rel="icon" type="image/svg+xml" sizes="any" href="assets/ornaments/favicon.svg" />
```

No CSS is required. Do **not** add a border-radius: the dark field is already circular and the transparent corners let the browser chrome show through. If a PNG fallback is ever needed for older Safari or an `apple-touch-icon`, export 180×180 from the SVG at build time and add a separate link; keep `favicon.svg` as the primary icon. At 16 px it is best not to shrink below 16 CSS px (or scale below `0.125` of the native canvas) or the F-cross starts to blur.

---

### 4.6 `candle.svg` — Slender altar candle

**ViewBox** `0 0 80 160` · 80×160 · transparent field · centred on x = 40, base sits at y ≈ 158.

**Composition (back → front):**

- a soft warm aura (`#ffc46e` at 48% fading to transparent) around the flame;
- a slender ivory wax column with a horizontal gold/wax gradient, a hot highlight on the left, a shadow line on the right, and a melted top lip;
- three wax drips (two long side drips and a short face drip), each outlined in deep gold;
- a fine antique-gold band with a central lozenge and pearl dots;
- a dark wick with a glowing ember;
- a layered flame: outer amber-gold teardrop, inner gold flame, ivory core, plus four tiny sparks in the air;
- a brass drip dish with a scalloped rim, two scrolled side handles with pearl finials, a baluster stem with a knop, a base ellipse and two pearl feet; the dish carries a tiny engraved lozenge and pearl dots.

**Altar-grid behaviour:** the drawing has a consistent bottom alignment (`y ≈ 158`, with ~1.5 units of viewBox margin below the base for anti-aliasing), x-centre 40, and no background rectangle, so repeated columns align on a rail. The warm aura reaches x ≈ 12–68 and y ≈ 10–66; in a tight 12-column grid the auras will overlap softly, which is desirable. At 42–52 px wide the flame and dish read; at 80 px the drips and band show.

**Unlit / lit note:** this SVG is a **lit** candle by nature (flame, embers, glow). The live altar builds its candles in CSS with separate `.candle__glow`, `.candle__flame`, `.candle__body`, `.candle__wick`, `.candle__holder` spans and a JS-driven `.is-lit` state. `candle.svg` is therefore best used for: the `<noscript>` altar or static fallback; a decorative single votive beside the sanctuary heading; a “lit” illustration in editorial copy; or as a source for embers. If the altar is ever refactored to image-based candles, wrap the flame paths in an inline `<g class="flame">` and toggle it via CSS, or use two files; this SVG intentionally keeps the flame in the same image.

**Suggested CSS:**

```css
.ornament-candle {
  width: clamp(42px, 4vw, 64px);
  height: auto;
  display: block;
  opacity: 0.96;
  filter: drop-shadow(0 0 12px rgba(255, 176, 84, 0.22));
  animation: ornament-breathe 5.2s ease-in-out infinite;
}

/* If using in a repeating no-JS rail */
.ornament-altar-rail {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: clamp(8px, 1.4vw, 20px);
  align-items: end;
  justify-items: center;
}
.ornament-altar-rail > .ornament-candle { --delay: 0s; animation-delay: var(--delay); }

@keyframes ornament-breathe {
  0%, 100% { filter: drop-shadow(0 0 10px rgba(255, 176, 84, 0.2)); }
  50%      { filter: drop-shadow(0 0 17px rgba(255, 190, 100, 0.36)); }
}

@media (prefers-reduced-motion: reduce) {
  .ornament-candle { animation: none; }
}
```

For variation, set `animation-delay: calc(var(--i, 0) * -0.7s)` per candle, and optionally deterministic width/offset jitter via `--h`/`--dx` as described in `research/design.md` §7. Avoid animating `filter` on all twelve at once if low-end performance suffers; animate only opacity on a wrapper or drop the animation. On parchment sections a candle is usually too theatrical; keep it on ink, ideally with the sanctuary’s warm radial pool.

---

### 4.7 `star-burst.svg` — Eight-point gold sparkle

**ViewBox** `0 0 64 64` · 64×64 · transparent field · centred on `(32, 32)`.

**Composition:** a soft radial glow (r 31); an eight-point star with four long cardinal rays and four shorter diagonal rays, built with concave quadratic edges (`star8` geometry); a filled radial gold gradient from pale centre to deep tips; a thin inner eight-point star outline; a small nimbus ring; an ivory four-point sparkle at the centre; and four pearl dots at the diagonals.

**Design notes:** eight points rather than four give it a faintly ecclesiastical / compass-rose reading while staying legible at 12–16 px. The glow and multiple layers keep it from looking like a flat clip-art star. It is 25 elements, 2.2 KB, and the lightest file in the kit.

**Suggested CSS:**

```css
.ornament-star {
  width: var(--size, 18px);
  height: auto;
  opacity: 0.72;
  mix-blend-mode: screen;
  filter: drop-shadow(0 0 5px rgba(233, 216, 166, 0.45));
  animation: ornament-twinkle var(--twinkle, 6s) ease-in-out infinite;
  animation-delay: var(--delay, 0s);
  pointer-events: none;
}

@keyframes ornament-twinkle {
  0%, 100% { opacity: 0.34; transform: scale(0.82) rotate(0deg); }
  50%      { opacity: 0.92; transform: scale(1.08) rotate(12deg); }
}

@media (prefers-reduced-motion: reduce) {
  .ornament-star { animation: none; opacity: 0.7; transform: none; }
}
```

The design direction says “no sparkle icons” in the hero beyond motes and the marquee’s existing `✦`; use this star as the **replacement for that dingbat** and as a handful of floating particles, not as a confetti system. Suggested limits: 4–10 stars in a hero, 12–20 max in the altar completion embers, sizes 10–24 px, staggered negative delays. Keep them `aria-hidden="true"` and `alt=""` when decorative.

---

### 4.8 `fleur.svg` — Standalone fleur-de-lis

**ViewBox** `0 0 128 192` · 128×192 · 2:3 aspect · transparent field · vertical axis x = 64.

**Composition:** three gold petals (a tall central lance and two curled side petals), a single central tail with two side curls, a curved band with an inlaid highlight, a central lozenge jewel with a pearl, a deep-gold outline, fine light-gold inner veins and tail lines, and three tiny celestial sparkles plus two lower pearls around the silhouette. The gradient runs light at the crown to deep at the foot.

**Design notes:** this is both an ornament and the kit’s botanical signature. At 12–24 px (the live bullets and footer diamonds) the filled gold silhouette and the band/jewel are what read; at 38 px+ (altar corners) the inner veins, curls and sparkles appear. The band is deliberately the widest, darkest part so it reads at tiny sizes. `transform: rotate(180deg)` on the altar’s right-hand corner, as the live CSS does, still looks correct because the tail curls are balanced. The file is 40 elements, 3.3 KB.

**Suggested CSS:**

```css
/* Bullet / inline accent */
.ornament-fleur {
  width: 1em;
  height: auto;
  display: inline-block;
  vertical-align: -0.18em;
  opacity: 0.9;
}

/* Quiet corner watermark */
.ornament-fleur--watermark {
  width: clamp(26px, 3vw, 40px);
  opacity: 0.16;                 /* live altar corners use ~0.12–0.16 */
  filter: drop-shadow(0 0 10px rgba(201, 164, 92, 0.18));
}
.ornament-fleur--watermark.is-flipped { transform: rotate(180deg); }

/* Optional tint, only if a crimson mark is ever needed */
.ornament-fleur--crimson {
  filter: sepia(1) saturate(2.4) hue-rotate(-28deg) brightness(0.72);
}
```

For genuine free recolouring, use the SVG as a CSS mask (the transparent field and opaque shapes make this work):

```css
.ornament-fleur-mask {
  width: 24px; aspect-ratio: 2 / 3;
  background: var(--crimson);
  -webkit-mask: url("../assets/ornaments/fleur.svg") center / contain no-repeat;
  mask: url("../assets/ornaments/fleur.svg") center / contain no-repeat;
}
```

Because the file uses fixed gold and a gradient, `mask` gives a flat silhouette (fine for bullets); the normal `<img>` keeps the gold modelling. Do not use `currentColor` to tint it; it would break as an `<img>`.

---

## 5. How the kit meets the live site

At the time of writing, the following references already exist. **No site files were edited by the ornament artist**; these are observations for the integrator.

| Hook / reference | File used | Current observed behaviour | Ornament note |
|---|---|---|---|
| `index.html` `<link rel="icon">` | `favicon.svg` | SVG favicon linked | Designed for 16–32 px; dark disc, no CSS needed |
| `.brand__crest` (`<img width="38" height="44">`) | `crest.svg` | 30–38 px wide; drop-shadow; hover rotates −6° / scales 1.05 | Readable at 30–34 px; F-cross and wings survive downscale |
| `.footer__crest` | `crest.svg` | ~58 px wide; soft gold drop-shadow | Richer detail at this size; fine on footer ink |
| `.hero__halo` | `halo-ring.svg` | 110 s spin, opacity .42, screen blend, top/right placement | Transparent centre suits the hero monogram/head; 12/8-fold rotation is seamless |
| `.hero__rose` | `rose-window.svg` | 170 s reverse spin, opacity .13, left placement | 12-fold geometry spins seamlessly; ink fills read as glass |
| `.section-rose--apostle`, `--vow`, `--sanctuary` | `rose-window.svg` | 180–230 s spin, low opacity | Works best cropped off-canvas; these already do so |
| `.section-rose--relics` | `rose-window.svg` | Opacity .13, `mix-blend-mode: multiply` on parchment | The ink glass fills make this a warm watermark; gold lines darken into bronze |
| `.mobile-menu__rose` | `rose-window.svg` | 150 s spin, opacity .11, bottom-right crop | Fine at mobile widths; the arcade is legible even at ~0.3 scale |
| `.site-footer__rose` | `rose-window.svg` | 210 s spin, opacity .055 | Very quiet; no change needed |
| `.portrait__halo` | `halo-ring.svg` | 142% width, 120 s spin, `.55` opacity, gold drop-shadow | The open centre keeps the portrait clean; 12 crosses frame the head |
| `.altar__fleur` | `fleur.svg` | 38 px (26 px mobile), opacity .16, right one rotated 180° | Silhouette reads; rotate is safe |
| Inline fleur bullets/pearls | `fleur.svg` | 12–18 px | Silhouette + band read; details soften gracefully |
| `.mote` | CSS radial dots | Small glowing points | Candidate replacement/augmentation with `star-burst.svg` (keep count restrained) |
| `.candle__*` | CSS-built candles | Separate glow/flame/body/wick/holder spans, JS `.is-lit` | `candle.svg` is the static lit illustration for no-JS fallback, editorial or rails |
| Divider | — | Not currently referenced | Drop-in between sections; see §4.3 |
| Marquee `✦` | — | Text dingbat | `star-burst.svg` can replace it for consistent rendering |

**Integration guardrails**

- Do not add a second full-opacity rose or halo to a section that already has one; the design intentionally keeps the halo as the hero’s rotating ornament and the rose as a low, cropped window. If both are present, keep the rose at `.06–.14` and the halo at `.3–.55`.
- Keep the crest at **opacity 1** when it is the brand mark; its shield is already dark and its gold rim needs contrast. Reduce opacity only when making a watermark.
- The divider is the one new element that will need a layout slot; give it its own block-level row, width cap and `height: auto`. Its native ratio is 15:1, so even at 1200 px it is only 80 px tall.
- If the kit is inlined rather than loaded via `<img>`, prefer the existing classes; all IDs are namespaced (below) so different ornaments can coexist in one document. Inlining the *same* ornament twice will duplicate IDs; use `<img>` for repeats or suffix IDs.
- Use `aria-hidden="true"` and empty `alt=""` for decorative ornaments (the live markup already does this). Give `crest.svg` a real alt only when it is the sole brand label. For inline SVG, the built-in `<title>`/`<desc>` remain available; for `<img>`, the `alt` attribute is what assistive tech reads.

---

## 6. Proposed motion and layering recipes

These are suggestions only; **no site CSS was edited**. Existing rules already implement the hero/section spins; the new pieces (divider, star, candle) can reuse the same `spin` keyframes or the snippets below.

### Shared keyframes

```css
@keyframes ornament-spin {
  to { transform: rotate(360deg); }
}

@keyframes ornament-twinkle {
  0%, 100% { opacity: 0.34; transform: scale(0.82) rotate(0deg); }
  50%      { opacity: 0.92; transform: scale(1.08) rotate(12deg); }
}

@keyframes ornament-breathe {
  0%, 100% { filter: drop-shadow(0 0 10px rgba(255, 176, 84, 0.2)); }
  50%      { filter: drop-shadow(0 0 17px rgba(255, 190, 100, 0.36)); }
}

@media (prefers-reduced-motion: reduce) {
  .ornament-rose,
  .ornament-halo,
  .ornament-star,
  .ornament-candle {
    animation: none !important;
  }
}
```

- **Rotate:** only the halo (always) and the rose (optional; the live page currently spins it). Animate `transform`, not `left/top/width`; add `will-change: transform` only if profiling shows a need; `transform-origin: 50% 50%`.
- **Blend:** `screen`/`lighten` for gold over ink and over photos; `multiply` for gold/ink over parchment; normal for the crest, candle and favicon. Avoid `overlay`/`difference` for anything carrying legibility.
- **Opacity ladder:** rose 0.06–0.18 · halo 0.30–0.55 · divider 0.65–0.9 · crest/favicon 1.0 · candle 0.9–1.0 · star 0.35–0.9 · fleur watermark 0.12–0.35 / bullets 0.8–1.0.
- **Motion budget:** one slow rotation per viewport region is enough. Star twinkles should be non-synchronous (negative delays) and limited; candle glow should breathe at 4–6 s, not flicker faster than 3 Hz (photosensitivity). Do not animate blur/box-shadow across many nodes; prefer opacity on a pseudo-element or static drop-shadow.
- **Stacking:** ornaments should stay behind content (`pointer-events: none`, `z-index: 0`/`1`) and under text overlays; use `isolation: isolate` on the containing section when blend modes might leak. The rose’s ink fills and the crest’s shield are intended to sit under content, never above captions.
- **Print:** hide the ghost rose/halo/star layers in print; keep crest and fleur as gold-ink marks. Suggested: `@media print { .hero__rose, .section-rose, .hero__halo, .ornament-star { display: none !important; } }`.

---

## 7. Technical construction and validation

### File format

- UTF-8 **without BOM**, LF line endings, XML declaration at the top, `xmlns="http://www.w3.org/2000/svg"`, explicit `viewBox`, `width` and `height`, `preserveAspectRatio="xMidYMid meet"` where relevant, `role="img"`, and `<title>`/`<desc>`.
- Pure SVG: `<path>`, `<circle>`, `<ellipse>`, `<use>`, `<g>`, `<defs>`, linear/radial gradients, one `clipPath` in the rose. **No** `<script>`, `<style>`, `<font>`, `<text>`, `<image>`, `<foreignObject>`, `data:` URIs, external URLs, filters, masks, or embedded fonts.
- No CSS is embedded except presentational attributes; the files inherit nothing from the page, so they behave identically as `<img>`, favicon, standalone file, or inline.
- IDs are namespaced per file to avoid collisions when several ornaments are inlined in one document:

| File | ID prefix / examples |
|---|---|
| `rose-window.svg` | `rw-` (`rw-gold`, `rw-bay`, `rw-petal`, `rw-bay-clip`) |
| `halo-ring.svg` | `hr-` (`hr-cross`, `hr-spark`, `hr-star`, `hr-ray`) |
| `divider-flourish.svg` | `dv-` (`dv-arm`, `dv-scroll-upper`, `dv-gold`) |
| `crest.svg` | `cr-` (`cr-wing`, `cr-rim`, `cr-gold`) |
| `favicon.svg` | `fv-` (`fv-wing`, `fv-ink`, `fv-gold`) |
| `candle.svg` | `cd-` (`cd-glow`, `cd-wax`, `cd-flame`) |
| `star-burst.svg` | `sb-` (`sb-glow`, `sb-gold`) |
| `fleur.svg` | `fl-` (`fl-gold`) |

`<use href="#...">` (SVG 2) is used for the 12-fold and mirrored modules; `href` is supported by current Chrome, Firefox and Safari. If the build ever needs to support a legacy renderer that only understands `xlink:href`, add `xmlns:xlink` and duplicate the attribute — modern browsers and the validation renderer are happy with `href`.

### Validation performed

1. **XML well-formedness and structure** — parsed every file with Python 3.11 + `lxml` 6.1.3 (`validate.py`): SVG namespace/root, viewBox and intrinsic dimensions, UTF-8/no BOM/no CR, unique IDs, all `href` and `url(#…)` references resolve locally, no script/image/text/style/font/foreignObject, no event handlers or `style` attributes, no external URLs or data URIs, no `currentColor`, no invalid numeric tokens (`NaN`, `undefined`, `Infinity`), no empty paths, rose element count under 250. **All checks passed.**
2. **Render check** — rendered all eight files with **librsvg + cairo** (the librsvg/cairo DLLs bundled with GIMP 2.10 on this machine) to PNG at native/near-native sizes: rose 1000×1000, halo 900×900, divider 1200×80, crest 600×700, favicon 256×256, candle 240×480, star 256×256, fleur 256×384. Also rendered crest at 32×37 and favicon at 32×32 and 16×16. All returned success. Alpha bounding boxes were measured to confirm non-empty, centred content and safe margins — e.g. rose alpha bbox 3–997 of 1000, halo 2–898 of 900, crest 25–575 × 10–691 of 600 × 700, divider 27–1173 × 1–79 of 1200 × 80, favicon 5–251 of 256, candle ends at y ≈ 159 of 160, fleur 12–244 × 4–358 of 256 × 384 — and small renders of crest/favicon/fleur were checked at 16–40 px. Downsampled luminance previews were inspected for symmetry, central alignment, and low-resolution readability.
3. **Why not Chrome headless?** Chrome/Edge headless in this subagent’s sandbox failed to launch its Mojo channel (`platform_channel.cc: access denied`), so the XML check plus librsvg renderer was used; the site’s existing CSS was read to verify placement and sizes. A final browser pass is recommended for blend modes and real font/layout context, since librsvg does not exercise CSS.
4. **Size/element counts** — see §2; all eight are non-trivial in size (2.2–17.7 KB), the kit totals 65,276 bytes, and the rose is 218 elements (< 250).

**Things a browser pass should confirm:** (a) blend modes and opacity as rendered by Chrome/Firefox against the actual hero image; (b) one or two real mobile widths for the section roses; (c) that the fallback/no-JS `<noscript>` candle rail, if added, aligns with the existing CSS rail; (d) that no overlaid text loses contrast where the ink glass of the rose passes behind it.

---

## 8. Design guardrails for future edits

- **Keep the palette closed.** New stops should stay within the gold/ivory/ink family; reserve orange-gold for flame, and crimson/violet only for site UI accents (ribbon, eyes), not these ornaments.
- **Keep line weights in the 1–3 unit band** at the native viewBox (2–4 only for structural strokes: rose arch outlines, crest border, F-cross). If an ornament is used below 200 px, prefer the crest/favicon or a dedicated small variant over thickening lines.
- **Do not add more variants inside the rose** unless the element count stays below 250; its restraint is part of why it can sit at low opacity without muddying the hero. Twelvefold repetition and clear ring spacing do the work.
- **Keep the crest a monogram, not a scene.** The F-cross + wings + halo + shield silhouette is the recognisable core; if the crest is ever simplified for 24 px, drop the pendant fleur and the shield inner sparkles first, not the F arm or the wings.
- **Respect the flame exception.** The candle's warm orange-gold is the one place where the otherwise monochrome-gold kit gets saturated; don't add that saturation to the rose, halo or crest.
- **Keep ornaments scarce.** As `research/design.md` puts it, the kit should read as a reliquary, not ornament soup. Use the halo as the hero's single rotating ornament, the rose as a low cropped window, the divider once per section transition at most, and the fleur as punctuation.

---

## 9. Provenance

Original artwork created for this fan shrine project on 20 December 2026 by ornament-artist, drawn from scratch as SVG geometry. The fleur-de-lis, rose-window tracery, Latin cross, acanthus scroll and heraldic shield are traditional forms; the specific compositions, the F-cross monogram, the wing silhouette, the quatrefoil bays and the lighting are original to this kit. No official Azur Lane logo, emblem, sprite, typeface or artwork is traced, embedded or imitated. Flandre (Azur Lane) is the property of Manjuu / Yongshi / Azur Lane; this is a non-commercial fan shrine.
