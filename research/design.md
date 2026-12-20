# FLANDRE — Sanctuaire de l’Apôtre
## Art Direction & UX Specification

**Status:** v1.0, build-ready · 20 December 2026  
**Owner:** Art Director / Design Lead  
**Builder:** Lead developer (plain HTML / CSS / JS, static site in `D:\deepseek\flandre`)  
**Companion files:** `research/asset-plan.json` (canonical image/source metadata), `index.html` (current DOM skeleton), `assets/fonts/fonts.css` (current self-hosted fonts)

---

### Sources reviewed for this spec

| Source | What it gave us |
|---|---|
| `research/asset-plan.json` | Hero, featured portrait, **20 gallery items** (official 6 / skin 3 / fanart 11), titles, artists, source URLs, alt text, captions, category mapping. |
| `assets/images/raw/*` | Actual delivered assets and dimensions. Probed focal mass, luminance, saturation, alpha. All PNGs are fully opaque. |
| `research/download-results.json` | Original download provenance and byte sizes. |
| `research/lore.md` | **Not present at time of review.** Lore and copy guardrails below are drawn from the asset-plan captions and official character copy; verify against the lead’s final copy pass. |
| `index.html` (current build) | Existing section order, IDs, hooks, copy, mobile menu, lightbox DOM, candle hooks, credits shell. This spec is written to slot into that structure. |
| `assets/fonts/` + `fonts.css` | 7 self-hosted WOFF2 files (191.7 KiB), SIL OFL families: Cinzel Decorative, Cinzel, Cormorant Garamond, Manrope, Pinyon Script. |
| Build state | The builder worked concurrently. First exploration found only raw images; by the final copy of this spec, `index.html` (~84.8 KB, 20 baked `.art-card` figures + 20 credit rows), `styles.css` (~78 KB), `app.js` (~35 KB), hero/featured/OG images, 20 thumbs, 20 full JPGs and 8 ornament SVGs had been delivered. A reconciliation table follows. |

> **Naming note:** the site is *Flandre (Azur Lane)* — the Vichya Dominion’s young apostle and PR6 battleship. Do not slip into Touhou’s “Flandre Scarlet.” The `fonts.css` header now correctly says “Flandre (Azur Lane)”; keep it that way.

### Build snapshot and reconciliation (read this before changing code)

This spec was written while the builder was implementing, so a few names and weights differ from what is already on disk. **The direction, palette, typography, hierarchy, and UX rules are the spec; the mappings below tell you how to apply them to the current files without unnecessary churn.**

| Area | In the current build | What this spec says / what to do |
|---|---|---|
| Gallery markup | 20 static `<figure class="art-card">` with `.art-card__btn`, `.art-card__frame`, `.art-card__img`, `.art-card__cap`; buttons are data-carrying triggers, not links. | **Keep static cards.** Where this spec says `.relic` / `.relic__frame` / `.relic__link`, read `.art-card` / `.art-card__frame` / `.art-card__btn`. Keep the baked markup; don't move to JS rendering. |
| Gallery layout | `styles.css` currently uses CSS-columns masonry (`columns: 3 / 2 / 1`), native aspect ratios, badge pills and hover overlay. | §6.1 recommends the **framed salon grid** (3-up, 4:5 frames, five wide 16:10 panels, labels below) for rhythm, predictable filter reflow, and controlled face crops. If the lead adopts it, regenerate cropped thumbs/full as needed. **If keeping masonry**, apply the “keep masonry” checklist at the end of §6.1: remove overlay badges/text-on-image, use consistent matte + placard labels, make filter reflow quiet, and accept visual/DOM order differences. Pick one; don't mix. |
| Image formats & weights | All derivatives are `.jpg`: hero 328 KB, hero-mobile 111 KB, featured 257 KB, OG 112 KB; 20 thumbs total ≈ 1.4 MB; 20 full total ≈ 4.85 MB. | Current weights are workable with lazy loading, but hero (328 KB vs ≤220 KB target) and featured (257 KB vs ≤200 KB) are over budget. Prefer WebP or retuned JPEG for hero/featured first; keep full images on-demand. If you migrate to WebP, update `src`, `data-full`, lightbox and preload paths together. §12.4 stands as the target pipeline. |
| Candle key | `localStorage` key **`flandre-sanctuary-candles-v2`**, storing a sorted JSON array of lit indices (`0–11`). | **Keep the current key and format** (the spec text below has been aligned to it). It matches the “validate and fall back” rules; no migration needed from the earlier draft's `flandre.candles.v1`. |
| Audio | Web Audio–synthesized “Hymn” with no audio file; lazy on click; `aria-pressed`; code already handles suspend/resume when hidden and failure. | **Valid implementation of §9.5.** Keep it; no file required. Ensure default off, fade, failure label/hide, and optional altar chime only when already on. |
| A11y plumbing | `app.js` already has menu/lightbox focus traps, `inert`, focus return, touch swipe, lightbox preload, reveal IO, skip link and labels. | **Verify, don't rebuild.** Remaining known gaps are in §12.6 (CTA label, quote attributions, Latin `lang`, no-JS rules, credits/licences, `aria-current`/aria-live checks). Re-test every behavior after edits. |
| Palette & fonts | Current tokens: `--ink #07080a`, `--ivory #f4eee1`, `--gold #c9a45c`, `--crimson #8a2c3a`, `--violet #9b8bb6` (close to, not identical to §2). Fonts match, 7 WOFF2. | Use §2 as canonical for any color retune; if keeping current tokens, re-check contrast (especially light-room gold and muted text) and still apply the two-tone focus, selection, grain, and light-room surface rules. Fonts are already correct and self-hosted. |
| Ornaments | 8 SVGs delivered: crest, rose-window, halo-ring, fleur, star-burst, divider-flourish, candle, favicon. | Matches the §12.7 kit (star-burst/divider/candle are welcome additions). Keep strokes consistent, opacity low, and alt empty; no emoji ornaments. |

---

## 0. Directorial summary

**North star:** *A candlelit reliquary built for one saint — the hush of a cathedral, the weight of a warship, and a single warm flame for Flandre.*

The site should feel like walking into a small, private side-chapel that has been kept for one person: black stone, ivory paper, thin antique gold, a red ribbon still warm from being tied, and a row of votive candles. It should be **reverent, precise, and a little melancholy** — never a generic anime fan page, never a kawaii character wiki, never a gilded casino.

**Recommended direction:** **“Reliquary of the Apostle”** — gothic-ecclesiastical + naval sacristy, built on near-black ink, ivory parchment, antique gold hairlines, and restrained crimson/violet accents. Take the **cool periwinkle light of the hero illustration** as the underlight and the **warm umber/cream of the official maid attire** as the candlelit counterpoint. Put the page in five rooms: *arrival, witness, beholding, listening, offering, remembering.*

**One-line experience:** *“A quiet, expensive devotional object that happens to contain twenty artworks and an altar you can actually light.”*

**Five non-negotiables**

1. **The art is the relic.** Images are framed, credited, and left recognizable; no heavy filters that erase the artists’ colors.
2. **Gold is a line, not a flood.** Hairlines, small caps, numerals, brackets, one foil wordmark. Never gold backgrounds behind body copy.
3. **One light source per section.** Hero = periwinkle window; Relics = daylight; Vow = violet dusk; Sanctuary = candle flame; Chronicle = embers. Don’t light every section like a Christmas tree.
4. **The dark rooms are dark.** The Relics are the single bright room (parchment); the contrast makes the gallery feel like entering a lit gallery from a chapel, and makes the candle altar feel like nightfall again.
5. **Motion serves arrival and touch, never waiting.** No preloader, no auto-carousel, no auto-playing sound. Content is readable within the first second; animation is under 1s and transform/opacity only.

---

## 1. Concept & mood

### 1.1 Three directions considered

| | **A. Reliquary of the Apostle** *(recommended)* | **B. Winter Vigil / White Fleet** | **C. Crimson Vow / Baroque Theatre** |
|---|---|---|---|
| **Thesis** | A private gothic chapel-sacristy: black stone, ivory altar cards, antique gold, crimson ribbon; periwinkle window light from the hero. | High-key editorial in ice white, periwinkle, and silver: the bright hero as the whole site, clean type, lots of air. | Oxblood velvet, heavy gold, theatrical drapery, ornate serif capitals, incense and drama. |
| **Palette** | Ink, ivory/parchment, antique gold, muted crimson, violet shadow. | Ivory, periwinkle, silver, pale blue, soft charcoal text. | Oxblood, burgundy, burnt gold, black, wine. |
| **Type** | Cinzel Decorative wordmark; Cormorant display/quotes; Manrope UI; Pinyon accents. | Cormorant + Manrope, almost no display capitals; more fashion-editorial. | Large Pinyon/Cormorant display, gold ornaments everywhere, more serif capitals. |
| **Strengths** | Matches Flandre’s white/black/red design and Vichya’s sacred-naval framing; gives the candle altar real darkness to glow against; existing French liturgical naming fits; high contrast, accessible. | Honors the hero’s actual brightness; feels fresh and modern. | Instantly emotional and memorable; strongest “shrine” theatre. |
| **Risks** | Can drift into generic luxury-dark if gold is overused; needs disciplined hierarchy and strong image curation. | Loses the “shrine” feeling; gold/ivory can look washed out; candle glow has no night to cut through; risks fashion lookbook. | Easy to tip into cringe/cosplay/ornament soup; fights the bright periwinkle hero; heavy assets. |
| **Verdict** | **Lead direction.** | Use its **periwinkle/blue-violet** as shadow and atmosphere; keep the Relics bright like a winter gallery. | Use its **crimson** only: ribbons, eyes, selection, one Vow glow; never full velvet. |

**Recommendation:** Build **A**, with **B’s cool periwinkle** as the hero’s shadow tint and the Relics’ pale daylight, and **C’s antique crimson** for ribbons, eyes, small marks, and the Vow’s shadow. This gives us a distinctive axis: **cold blue-violet architecture warmed by candlelight and a red ribbon** — not the generic “purple gradient anime shrine.”

Why A wins:

- The hero raw is a bright, cool, blue-violet scene (mean RGB ≈ 178, 179, 194; dominant clusters `#7E81A2`, `#65647E`, `#474252`, `#ECF0F8`). Grading it into **ink with a periwinkle underlight** preserves what is actually in the art instead of burying it under flat black.
- The official maid skin is warm umber/cream (`#A48C7D`, `#5F4F48`, `#F8F4ED`, `#3A302D`). That warm/cool contrast is the visual argument of the whole site: **the cold apostle and the warm act of service**.
- Flandre’s own palette is white hair/coat, black/ivory outfit, red bow/eyes. Gold is the shrine’s accent, not her costume; crimson and violet are *hers*.
- It gives the Candle Altar a real theatrical payoff: the page gets darker and quieter as you descend toward the altar.
- It is implementable without canvas, WebGL, or a build system.

### 1.2 What we are selling (and not selling)

We are selling **devotion with taste**. The emotional register is the moment before a votive candle is lit: quiet, deliberate, slightly too earnest. It is devotional fan love, not romantic fan service. Do not leer, do not infantilize, do not wink.

**Mood words:** candlelit · marble · ivory · antique gold · red ribbon · periwinkle dusk · bells · vigil · quiet · exact · a little dangerous.

**The “five-room descent”**

| Room | Section | What the visitor feels | What the design does |
|---|---|---|---|
| I. Threshold | Hero + marquee | Awe, arrival | Full-bleed art, huge wordmark, one clear invitation, music optional. |
| II. Witness | The Apostle | Curiosity, tenderness | Editorial portrait + scripture-like prose + cardinal facts. |
| III. Beholding | The Relics | Delight, discovery | The one bright room: 20 framed works, quiet museum labels, full-screen viewer. |
| IV. Listening | The Vow | Intimacy, ache | Four voices in a litany; huge type, no carousel, no noise. |
| V. Offering | The Sanctuary | Participation, calm | Twelve candles, warm light, a small ritual with a real payoff. |
| VI. Remembering | The Chronicle + Footer | Trust, closure | Timeline, sources, credits, legal; a proper end, not a dribble. |

### 1.3 What to avoid

- **Generic “anime fan page” purple/blue gradient backgrounds**, glowing cyan rings, floating sakura petals, and glass cards.
- **Neon, RGB glows, HDR gold, glitter particles**; our light is candle/lamp, not LED.
- **Too many fonts.** Four families, strict roles: Cinzel Decorative (wordmark only), Cormorant Garamond (display + quotes + lore), Manrope (UI/body/captions), Pinyon Script (short script accents only). CJK is a system stack, not a fifth brand font.
- **Pinyon everywhere.** It is a spice. Maximum four appearances on the whole page (hero script, footer “Praise the Apostle.”, optional Vow flourish, optional altar benediction).
- **Emoji or dingbats as ornament.** Use the bespoke 1px SVG ornament kit (`crest`, `rose-window`, `halo-ring`, `fleur`, `star`) and real typographic punctuation. The current `✦` in the marquee should become a small SVG diamond/star for consistent rendering.
- **Gold flooding.** No gold body text on parchment, no gold panels, no gold gradient buttons stacked three deep. Gold must be earned by scale: hairlines, rules, numerals, small caps, one wordmark, one primary button.
- **Clutter and card-itis.** No stats dashboard, no badges, no tag clouds, no floating share buttons, no cookie banner, no chat bubble, no “back to top” chyron, no countdown.
- **Cringe copy.** No “she’s so cute,” “best girl,” “step on me,” “uwu,” exclamation marks, or internet slang. No fake canonical quotes. Keep the slight ache; let the official words do the work.
- **Cute mascots or chibi.** Even the screen’s smallest ornament is adult and liturgical.
- **Tilted sticker collages, tape, Polaroids, washi tape, tape-corner photos.** The frames are reliquary brackets, not scrapbook.
- **Auto-playing audio, auto-advancing quotes, auto-opening modals, scroll-jacking, custom cursors that replace the system cursor.** The cursor glow is a whisper, not a replacement.
- **Hiding content until JS reveals it.** If JS fails, the site is still readable, the gallery still shows all 20 works, the credits still open.
- **Lightbox that traps focus incorrectly or doesn’t return it.** This is the single most common accessibility failure in gallery sites.
- **Touhou “Flandre Scarlet” contamination** (including in font file comments or alt text).
- **Wavy SVG dividers, blob shapes, glassmorphism everywhere, pill buttons as the default.** Geometry is gothic: rectangles, hairlines, arc fractions, sharp brackets, 2px corners at most.

### 1.4 Tone of voice

- **Liturgical, but readable.** Short declaratives. “Keep the vigil.” “Praise the Apostle.” “She would not hesitate.” Let longer official quotes carry the lyricism.
- **Second person, addressed to the Commander**, sparingly. The visitor is a pilgrim, not the Commander; copy can say “the Commander” in lore, and address the visitor only in invitations (“Light one, and leave a small prayer in the dark.”).
- **No exclamation marks. No emoji.** One idea per sentence. Avoid adjective piles.
- **Always credit.** Every artwork has artist + source link. Official art is © Manjuu / Yongshi / Yostar; fan works belong to their artists; this is non-commercial.
- **Distinguish canon from shrine.** “Apostle” is official; “Sanctuaire de l’Apôtre,” “L’Apôtre de la Grâce,” “hagiography,” and “Ora pro nobis” are the shrine’s editorial framing. Don’t attribute site-invented lines to the game.
- **Typography of language:** “Ora pro nobis” and “Anno 2026” are **Latin** (`lang="la"`), not French. “Sanctuaire de l’Apôtre” and “L’Apôtre de la Grâce” are **French** (`lang="fr"`). Character names: `lang="zh-Hans"` for 弗兰德尔, `lang="ja"` for フランドル/守屋亨香. The current footer marks “Ora pro nobis” and “Anno 2026” as `lang="fr"` — fix both.

---

## 2. Palette

### 2.1 Core tokens

The palette is intentionally small: four families (ink, ivory/parchment, gold, crimson/violet) plus state colors. All values are sRGB. Use the CSS custom properties in §12.1; never hard-code a hex in a component.

#### Ink (dark surfaces)

| Token | Hex | Role |
|---|---|---|
| `--ink-1000` | `#07080A` | Deepest page; hero base; Sanctuary; footer. Also update `<meta name="theme-color">` to this. |
| `--ink-950` | `#0B0B11` | Standard dark section background; lightbox overlay base. |
| `--ink-900` | `#101018` | Alternate dark section; Vow base; text containers. |
| `--ink-850` | `#16151E` | Raised surface: fact cards, quote cards, candle plinth, nav glass fallback. |
| `--ink-800` | `#1D1B27` | Hover surface; input-like chips; lightbox stage. |
| `--ink-700` | `#2A2635` | Strong hairline/border on dark; dividers. |
| `--ink-600` | `#3B3648` | Disabled fills; rarely used borders. |

#### Ivory / parchment (text and one light room)

| Token | Hex | Role |
|---|---|---|
| `--ivory-50` | `#FBF6EC` | Highest-emphasis text on dark; primary light ink. |
| `--ivory-100` | `#F4EBDD` | Default light body text; high-contrast labels. |
| `--ivory-200` | `#E7D9C4` | Long-form body text on dark; warm secondary. |
| `--ivory-300` | `#D2C1A8` | Muted body, captions, nav inactive, quote citations. |
| `--ivory-400` | `#B3A38A` | Secondary meta, placeholders, disabled labels (still AA). |
| `--ivory-500` | `#93856F` | Lowest-emphasis dark text; separators; only for small meta ≥4.5:1. |
| `--parchment-50` | `#FBF7EF` | Gallery frame matte, card surface (light room). |
| `--parchment-100` | `#F4EEE2` | **The Relics section background.** Warm, never pure white. |
| `--parchment-200` | `#E9E0CF` | Light surface hover / filter rest state. |
| `--parchment-300` | `#D9CDB8` | Light hairline/border, disabled. |
| `--umber-900` | `#221D1A` | Primary ink on parchment (headings, body). |
| `--umber-800` | `#332B25` | Strong secondary ink; card titles. |
| `--umber-700` | `#4A3F36` | Body copy on parchment; filter labels. |
| `--umber-600` | `#625447` | Muted captions/meta on parchment. |
| `--umber-500` | `#7A6A5A` | Lowest-emphasis light text; exactly 4.50:1 — only for small meta, not long text. |

#### Gold (the shrine’s metal)

| Token | Hex | Role |
|---|---|---|
| `--gold-100` | `#F9EDCE` | Foil highlight; active candle core; selection text if needed. |
| `--gold-200` | `#F1DDAE` | Hero script; gold button highlight; focus ring; labels on dark. |
| `--gold-300` | `#E4C583` | Primary gold text on dark; active nav/filter accent; foil midtone. |
| `--gold-400` | `#D2AA63` | Hairlines, brackets, icons, borders, gold button base. |
| `--gold-500` | `#B58B49` | Muted gold text on dark; button gradient bottom; hairline strong. |
| `--gold-600` | `#8D682F` | Gold on light surfaces for **large/decorative** only; scrollbar thumb; borders on parchment. |
| `--gold-700` | `#63481F` | Gold text on parchment (AA 7.34:1); kickers on light; active filter text. |

#### Crimson ribbon & violet shadow (Flandre accents)

| Token | Hex | Role |
|---|---|---|
| `--crimson-200` | `#F2B9BC` | Soft ribbon highlight; error hover on dark. |
| `--crimson-300` | `#E28D94` | Crimson text/icons on dark; candle completion accent (use sparingly). |
| `--crimson-400` | `#C9626E` | Ribbon, eye glint, active selection accents; 5.21:1 on ink-1000. |
| `--crimson-500` | `#A8414F` | Ribbon body; hover; large decorative marks on dark. |
| `--crimson-600` | `#7F2D3B` | Selection background; error text on parchment; Vow glow; 8.33:1 with ivory-50. |
| `--crimson-700` | `#561D28` | Deep ribbon shadow; inset gradients; rarely. |
| `--violet-200` | `#D6D4EC` | Periwinkle highlight; halo specular; small link accents. |
| `--violet-300` | `#B8B5D8` | Cool text accent on dark; atmospheric labels; 10.15:1. |
| `--violet-400` | `#8E8AB8` | Hero glow; Vow ambient; muted violet text. |
| `--violet-500` | `#696592` | Shadow tint; gradient stop. |
| `--violet-600` | `#48436D` | Vow radial glow; deep atmospheric shadow. |
| `--violet-700` | `#2F2A4C` | Vow background wash; hero image underlight. |
| `--violet-800` | `#1C1933` | Deepest cool shadow; image multiply layer. |

#### State, focus, selection

| Token | Hex | Role |
|---|---|---|
| `--success-300` | `#A9D3B0` | Success text/icon on dark (12.05:1). Rare: audio ready, lightbox load confirmations. |
| `--success-600` | `#2F5E3A` | Success text/icon on parchment (6.53:1). |
| `--error-300` | `#F2A6A0` | Error text/icon on dark (10.24:1); lightbox error, image fallback. |
| `--error-400` | `#E07C78` | Error hover/emphasis on dark (6.99:1). |
| `--error-600` | `#7F2D3B` | Error text/icon on parchment (7.76:1); alias of crimson-600. |
| `--focus-ring` | `#FFE7A8` | Focus outline on all surfaces (16.46:1 on ink-1000). |
| `--focus-edge` | `#07080A` | Inner contrast ring so focus is visible on parchment too. |
| `--selection-bg` | `#7F2D3B` | `::selection` background (crimson-600). |
| `--selection-fg` | `#FBF6EC` | `::selection` text; 8.33:1. |

### 2.2 Surface map and color ratio

| Section | Surface | Dominant accent | Notes |
|---|---|---|---|
| Header (over hero → scrolled) | transparent → `rgba(7,8,10,.82)` + blur | gold hairline | Never opaque over the hero at rest; becomes glass after scroll. |
| Hero | image + ink + violet shadow | periwinkle light, gold foil, crimson bow in art | Art is graded down; title gold foil; scrims per §5.3. |
| Marquee | `--ink-1000` with gold hairlines | gold-300 text | 48–56px tall; quiet. |
| The Apostle | `--ink-950` → `--ink-900` | ivory, gold kicker, warm portrait | Warmest dark section; the portrait is the light. |
| The Relics | `--parchment-100` | umber ink, gold-700 kickers, ink-950 active pills | **The one bright room.** Gallery frames matte `--parchment-50`. |
| The Vow | `--ink-950` with `--violet-700/800` radial | ivory, gold quote mark, crimson-600 glow | Dark, violet-cold at edges; quotes are the only warm thing. |
| The Sanctuary | `--ink-1000` with warm radial glow | candle amber (`gold-200/300`), rose window | Darkest room; flames are the only saturated warm light. |
| The Chronicle | `--ink-900` → `--ink-950` | gold timeline, ivory text, umber source rows | Reads as an archive, not a second gallery. |
| Footer | `--ink-1000` | gold crest, ivory links, muted legal | Rose watermark at <6% opacity; no new imagery. |

**Proportion:** roughly 65–70% dark neutrals, 20% ivory/parchment, 7–8% gold (mostly 1px lines), 3–5% crimson + violet combined. If a screenshot looks “gold” or “purple,” you have overshot.

### 2.3 Contrast audit (WCAG 2.2 AA)

All normal text must reach **4.5:1**; large text (≥24px regular or ≥18.66px bold) and meaningful UI/graphics must reach **3:1**. Measured values:

**On dark surfaces**

| Pair | Ratio | Verdict |
|---|---|---|
| `--ivory-50` on `--ink-1000` | 18.60:1 | AAA |
| `--ivory-100` on `--ink-1000` | 16.96:1 | AAA |
| `--ivory-200` on `--ink-1000` | 14.43:1 | AAA |
| `--ivory-300` on `--ink-1000` | 11.39:1 | AAA |
| `--ivory-400` on `--ink-1000` | 8.13:1 | AAA |
| `--ivory-500` on `--ink-800` | 4.70:1 | AA — lowest emphasis only |
| `--gold-300` on `--ink-1000` | 12.03:1 | AAA |
| `--gold-400` on `--ink-1000` | 9.23:1 | AAA |
| `--gold-500` on `--ink-850` | 5.82:1 | AA — muted gold labels on raised cards |
| `--gold-600` on `--ink-1000` | 3.96:1 | Large/decorative only; **not** normal body text |
| `--crimson-300` on `--ink-1000` | 8.08:1 | AAA |
| `--crimson-400` on `--ink-900` | 4.92:1 | AA — ribbon/label text |
| `--violet-300` on `--ink-1000` | 10.15:1 | AAA |
| `--error-300` on `--ink-1000` | 10.24:1 | AAA |
| `--success-300` on `--ink-1000` | 12.05:1 | AAA |
| Gold button: `--ink-950` on `--gold-300` | 11.79:1 | AAA |
| Gold button: `--ink-950` on `--gold-400` | 9.04:1 | AAA |
| Crimson button: `--ivory-50` on `--crimson-600` | 8.33:1 | AAA |

**On parchment (The Relics)**

| Pair | Ratio | Verdict |
|---|---|---|
| `--umber-900` on `--parchment-100` | 14.44:1 | AAA |
| `--umber-700` on `--parchment-100` | 8.84:1 | AAA |
| `--umber-600` on `--parchment-100` | 6.31:1 | AA — muted captions |
| `--umber-500` on `--parchment-100` | 4.50:1 | AA exact — small meta only |
| `--gold-700` on `--parchment-100` | 7.34:1 | AAA — kickers/labels on light |
| `--gold-600` on `--parchment-100` | 4.38:1 | **Fails AA normal text**; large/decorative only |
| `--crimson-600` on `--parchment-100` | 7.76:1 | AAA — errors, active accent |
| `--crimson-500` on `--parchment-100` | 5.14:1 | AA — labels/links |
| `--error-600` on `--parchment-100` | 7.76:1 | AAA |
| `--success-600` on `--parchment-100` | 6.53:1 | AA |

**Focus indicator:** one gold ring is not enough on parchment (`#FFE7A8` on `#F4EEE2` ≈ 1.05:1). Use the **two-tone focus treatment** everywhere:

```css
:where(a, button, summary, input, [tabindex]):focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 4px;
  box-shadow: 0 0 0 2px var(--focus-edge);
  border-radius: 2px; /* or inherit */
}
```

The dark inner ring reads on parchment; the gold outer ring reads on ink. Never use `outline: none` without a replacement. Test against image backgrounds, the gold primary button, candle buttons, gallery frames, and lightbox controls.

**Practical rules**

- Never put `--ivory-*` text on `--parchment-*` (1.01–1.46:1) or `--umber-*` text on `--ink-*` (near-invisible). Scope light-room tokens on `.section--relics` instead of swapping globally.
- Never put gold body text on parchment; use `--gold-700` for labels and `--umber-900` for copy.
- On the hero, assume the brightest image pixel is under every text block until proven otherwise: the scrims in §5.3 bring the left text field below luminance ~0.02, giving ivory >12:1.
- Gallery titles over the image are **not** used; labels sit on the parchment matte below the image (see §6.3), so no scrim contrast gamble.
- Error/success are never the only signal: pair with text and an icon or rule.

### 2.4 Gold, foil, glow, selection, scrollbar

**Gold foil (wordmark and large numerals only):**

```css
--foil: linear-gradient(
  180deg,
  #FBF0D6 0%,
  #F1DDAE 22%,
  #E4C583 44%,
  #C69A52 63%,
  #F2DDAF 82%,
  #A97936 100%
);
```

Use `background: var(--foil); -webkit-background-clip: text; background-clip: text; color: transparent;` with a fallback `color: var(--gold-200)` for non-supporting browsers/forced-colors. Add a restrained `text-shadow: 0 2px 28px rgba(0,0,0,.55)` on the hero wordmark only. Do not apply foil to section headings or body; those are ivory/umber.

**Gold primary button:**

```css
background: linear-gradient(180deg, #F1DDAE 0%, #D2AA63 58%, #B58B49 100%);
color: var(--ink-950);
border: 1px solid rgba(255, 240, 208, .65);
box-shadow: inset 0 1px 0 rgba(255, 250, 235, .55), 0 8px 24px rgba(0, 0, 0, .35);
```

Hover: lighten to `#F9EDCE → #E4C583 → #C69A52`, add a soft warm bloom `0 10px 32px rgba(210, 170, 99, .22)`; active: translateY(1px) and reduce shadow. Focus must remain visible over the gradient (the dark focus-edge ring + gold outer outline works).

**Hairlines:**

- Standard: `linear-gradient(90deg, transparent, rgba(210, 170, 99, .45) 18%, rgba(210, 170, 99, .72) 50%, rgba(210, 170, 99, .45) 82%, transparent)`, 1px tall.
- Strong/framing: `1px solid rgba(210, 170, 99, .42)`; hover `.75`.
- On parchment: `rgba(99, 72, 31, .35)` or `--parchment-300`.
- Never use a pure gold 1px line at full opacity for large areas; it reads as yellow.

**Glow tokens (radial only, low opacity):**

```css
--glow-warm: radial-gradient(closest-side, rgba(241, 221, 174, .38), rgba(210, 170, 99, .14) 42%, transparent 72%);
--glow-candle: radial-gradient(closest-side, rgba(255, 231, 168, .55), rgba(210, 170, 99, .18) 38%, transparent 70%);
--glow-violet: radial-gradient(closest-side, rgba(72, 67, 109, .55), rgba(28, 25, 51, .25) 48%, transparent 75%);
--glow-crimson: radial-gradient(closest-side, rgba(127, 45, 59, .32), transparent 70%);
```

Use `opacity` on a pseudo-element rather than animating the gradient; use `mix-blend-mode: screen` on dark, `soft-light` for atmosphere. Never animate `filter: blur()` on large layers.

**Selection:**

```css
::selection { background: var(--selection-bg); color: var(--selection-fg); text-shadow: none; }
```

**Scrollbar (WebKit + standard):**

```css
html { scrollbar-color: var(--gold-600) var(--ink-1000); scrollbar-width: thin; }
```

Optional `::-webkit-scrollbar` 8px track transparent, thumb `--gold-600` with a 2px border of the track; hover `--gold-500`. No custom scrollbars on inner lightbox captions unless necessary.

**Image grade:** use one shared grade on all photographs/illustrations so the gallery feels curated rather than scraped: `filter: saturate(.94) contrast(1.02)` on gallery images at rest, `1` on hover (subtle life); hero `brightness(.72) contrast(1.07) saturate(.82) hue-rotate(-5deg)` plus overlays. Do not sepia, do not grayscale, do not crush skin tones. The official art should remain warm and true; the fan art can vary in temperature — the matte frame and paper room unify them.

---

## 3. Typography

### 3.1 Families, roles, and limits

| Family | Files available | Role | Rules |
|---|---|---|---|
| **Cinzel Decorative** (400/700) | `cinzel-decorative-400.woff2`, `cinzel-decorative-700.woff2` | **Hero wordmark `FLANDRE` only** (and optionally the 14–18px footer logotype if it reads cleanly). | 700 weight; uppercase; very generous tracking; no body, no buttons, no section headings. Never use 400 for the hero. |
| **Cormorant Garamond** (variable, + italic) | `cormorant-garamond-var.woff2`, `cormorant-garamond-italic-var.woff2` | Section headings, hero script-adjacent subtitle, ledes, quotes, lore body, dropcaps, card titles, numerals, pull quotes, timeline dates. | 400–600; italic 400/500 for quotes and emphasis; don’t set UI labels in it. At small sizes use 500/600 for legibility. |
| **Manrope** (variable) | `manrope-var.woff2` | Eyebrows/kickers, nav, buttons, body copy, captions, card labels, stats labels, counts, legal, UI hints. | 400–700; uppercase only for labels/nav/buttons/eyebrows with tracking; body copy 400 at 15–17px. |
| **Pinyon Script** (400) | `pinyon-script-400.woff2` | Hero script line, footer “Praise the Apostle.”, and at most one other ornament (Vow/altar benediction). | Never uppercase; never a sentence >5 words; no letter-spacing; keep ≥28px on desktop / ≥24px mobile for legibility; gold-200/300 only. |
| **CJK serif stack** | System (no download) | Verified Chinese/Japanese names only (弗兰德尔, フランドル, 守屋亨香) and any bilingual epigraph. | Never use Cormorant/Manrope for CJK; explicit stack in §3.5; `lang` attributes; ~0.9em relative size; line-height 1.8. |
| Cinzel (non-decorative) | `cinzel-var.woff2` | Optional: Roman numerals I–V and liturgical markers if you want a more lapidary cut. | If used, only for numerals/markers; not a fifth text family. If you don’t use it, don’t add it to critical CSS. |

> Four brand families is the limit. The CJK stack and an optional Cinzel numeral cut are functional, not stylistic. Resist adding a fifth “pretty” serif.

### 3.2 Type scale (desktop and mobile)

All sizes are `rem` with fluid `clamp()`; base 16px. Values below are computed at **375px** and **1440px** for sanity. A 320px viewport must not overflow; line lengths are capped in `ch`.

| Token | Role | Family / weight | CSS | 375px | 1440px | Tracking / case / line-height |
|---|---|---|---|---|---|---|
| `--fs-wordmark` | Hero wordmark | Cinzel Decorative 700 | `clamp(2.75rem, 12.4vw, 9.25rem)` | 46.5px | 148px | `0.045em`; uppercase; `lh 0.9`; `white-space: nowrap` |
| `--fs-script` | Hero script accent | Pinyon Script 400 | `clamp(1.75rem, 3.2vw, 2.75rem)` | 28px | 44px | `0`; sentence case; `lh 1.1`; slight `-2deg` rotate |
| `--fs-hero-sub` | Hero subtitle | Cormorant Garamond italic 400 | `clamp(1.25rem, 2.1vw, 2rem)` | 20px | 30.2px | `0.005em`; sentence case; `lh 1.3` |
| `--fs-h2` | Section title | Cormorant Garamond 500/600 | `clamp(2.25rem, 4.6vw, 4.5rem)` | 36px | 66.2px | `0.012em`; Title Case; `lh 0.98`; one `<em>` gold/ivory italic |
| `--fs-h3` | Subheading / card title | Cormorant Garamond 600 | `clamp(1.35rem, 2vw, 1.9rem)` | 21.6px | 28.8px | `0.006em`; Title Case; `lh 1.12` |
| `--fs-quote` | Featured quote | Cormorant Garamond italic 400/500 | `clamp(1.625rem, 3.2vw, 3.25rem)` | 26px | 46.1px | `0.002em`; sentence case; `lh 1.18`; max 28ch |
| `--fs-quote-sm` | Stacked quotes | Cormorant Garamond italic 400 | `clamp(1.25rem, 1.8vw, 1.625rem)` | 20px | 25.9px | `0.003em`; sentence case; `lh 1.3`; max 44ch |
| `--fs-lede` | Section lede | Cormorant Garamond 400/500 | `clamp(1.125rem, 1.6vw, 1.5rem)` | 18px | 23px | `0.003em`; sentence case; `lh 1.5`; max 54ch |
| `--fs-lore` | Long-form lore | Cormorant Garamond 400/500 | `clamp(1.125rem, 1.4vw, 1.375rem)` | 18px | 20.2px | `0.002em`; sentence case; `lh 1.65`; max 66ch |
| `--fs-body` | UI & general body | Manrope 400 | `clamp(0.9375rem, 0.35vw + 0.8rem, 1.0625rem)` | 15px | 17px | `0`; sentence case; `lh 1.7`; max 68ch |
| `--fs-caption` | Captions, meta, legal | Manrope 400/500 | `clamp(0.75rem, 0.35vw + 0.62rem, 0.8125rem)` | 12px | 13px | `0.005em`; sentence case; `lh 1.55` |
| `--fs-eyebrow` | Kicker/eyebrow | Manrope 700 | `clamp(0.6875rem, 0.45vw + 0.5rem, 0.75rem)` | 11px | 12px | `0.22em`; UPPERCASE; `lh 1.2` |
| `--fs-nav` | Nav links | Manrope 600 | `clamp(0.6875rem, 0.45vw + 0.5rem, 0.75rem)` | 11px | 12px | `0.16em`; UPPERCASE; `lh 1.2` |
| `--fs-btn` | Buttons | Manrope 700 | `0.75rem` | 12px | 12px | `0.15em`; UPPERCASE; `lh 1` |
| `--fs-label` | Stat labels, field labels | Manrope 700 | `0.625rem` | 10px | 10px | `0.18em`; UPPERCASE; `lh 1.3` |
| `--fs-stat` | Stat values | Cormorant Garamond 500 | `clamp(1rem, 1.2vw, 1.125rem)` | 16px | 17.3px | `0.01em`; sentence case; `lh 1.25` |
| `--fs-numeral` | Kickers I–V, timeline day | Cormorant Garamond 600 | `clamp(1.75rem, 2.6vw, 2.75rem)` | 28px | 37.4px | `0.02em`; lining numerals; `lh 1` |
| `--fs-cjk` | CJK names | CJK serif stack | `0.9em` of surrounding | — | — | `0.06em`; `lh 1.8` |

**Useful line-length caps:** lore `66ch`; body `68ch`; lede `54ch`; hero lead `46ch`; quote feature `28ch`; quote stack `44ch`; section heading maybe 16–20ch for a deliberate ragged block; card title 24ch. Set `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs and quotes. Avoid widows in the featured quotes; use `<br>` only if absolutely necessary (prefer `max-width` + balance).

### 3.3 Role recipes

**Hero wordmark:** uppercase `FLANDRE`, Cinzel Decorative 700, gold foil, one line, `letter-spacing: .045em`, `line-height: .9`. Letter widths are wide; don’t add extra spaces. At 320px, the `clamp` min 2.75rem keeps it inside a 20px gutter. Test at 320, 360, 375, 390; if it exceeds the content box, lower the min to `2.6rem` rather than wrapping.

**Hero script:** `L’Apôtre de la Grâce` (French, `lang="fr"`), Pinyon Script, `--gold-200`, rotated `-2deg` around its left edge, with a small `text-shadow: 0 2px 18px rgba(0,0,0,.45)`. Keep it on one line at ≥360px; allow wrap at 320px. It is a signature, not a headline.

**Section titles:** Title Case, Cormorant 500/600, ivory on dark / umber on light. One italic `<em>` phrase in `--gold-300` (dark) or `--gold-700` + umber (light) — never the whole heading. Example: `A Faith That <em>Wears Wings</em>`. Do not end headings with periods. Keep them under ~7 words. Each section has a small kicker above: Roman numeral `I` + label (`THE APOSTLE`), Manrope 700 10–12px, `0.22em`, `--gold-400`/`--gold-500`; numeral can be Cormorant italic or a thin Cinzel cut.

**Quotes:** Cormorant italic, sentence case, typographic quotes `“ ”`, hanging opening quote where feasible (`hanging-punctuation: first`; fallback negative text-indent). Use the oversized opening mark only as a decorative `aria-hidden` element, not as part of the accessible quote text. Citations: Manrope 500–600, 11–12px uppercase/small-caps with `0.14em`, `--ivory-400`; source detail on a second line or after a middot; no fake link styling. Never italicize the entire citation.

**Lore/body:** Cormorant Garamond 400/500 at `--fs-lore`, `--ivory-200`; first paragraph gets a gold dropcap: `::first-letter` 4.4em, float left, Cormorant 500, `line-height: .78`, `padding: .08em .12em 0 0`, color `--gold-300`. Make sure the dropped letter does not break the first line at 320px; test. Tenets and fact cards use Manrope labels + Cormorant values.

**Cards and labels:** Card title Cormorant 600, 22–26px, umber-900; artist Manrope 600 11–12px uppercase `0.14em` umber-600; category Manrope 700 10px uppercase 0.18em gold-700; number Cormorant tabular `01`. Card label always visible, not hover-only.

**Nav/UI:** Manrope 600–700, uppercase, 11–13px, `0.16em`; active link has gold dot/underline and `aria-current="location"` (JS), not just color. Buttons Manrope 700, 12px, uppercase, 0.15em. Interactive labels never italic.

**Pinyon rule:** hero script; footer “Praise the Apostle.”; optionally one line in the altar blessing or Vow closing; nothing else. If a sentence is longer than five words, it belongs in Cormorant italic. Don’t use Pinyon for the wordmark; Cinzel Decorative owns that.

### 3.4 Loading, fallbacks, licenses

The font pack is already self-hosted: 7 WOFF2 files, **191.7 KiB**, OFL, `font-display: swap`. Keep it local (no Google Fonts CDN request), and include the OFL license text in `assets/fonts/` or credits.

- **Preload at most two faces:** `cinzel-decorative-700.woff2` (hero wordmark/LCP text) and either `manrope-var.woff2` (nav/eyebrow/body above the fold) or `cormorant-garamond-italic-var.woff2` (hero subtitle/quotes). Over-preloading fonts competes with the hero image for LCP; two is the ceiling, three only if Lighthouse shows no regression.
- Add `crossorigin` to font preloads; preload after the hero image preload in the head or before CSS as appropriate. Verify no unused faces download on first paint.
- Fallback stacks: `Cinzel Decorative → Cinzel, "Trajan Pro", "Times New Roman", serif`; `Cormorant Garamond → "EB Garamond", Georgia, "Times New Roman", serif`; `Manrope → "Avenir Next", "Segoe UI", system-ui, sans-serif`; `Pinyon Script → "Snell Roundhand", "Edwardian Script ITC", cursive`. Use `font-synthesis-weight: none` only if it doesn’t cause missing bold; better leave `font-synthesis: none` off and rely on real weights.
- Set `font-kerning: normal`; `text-rendering: optimizeLegibility` on headings only. Use `font-variant-numeric: tabular-nums` for counters, dates, stats, and candle tally; `proportional-nums` for prose.
- Use `font-display: swap`; accept brief FOUT over invisible text. Consider `size-adjust` fallback metrics for Cormorant/Manrope if CLS > 0.05; don’t over-engineer before measuring.
- **Header comment** in `fonts.css` is now corrected to “Flandre (Azur Lane)”; keep it that way (no Touhou “Flandre Scarlet”).
- Current font files include Cinzel Decorative 400 and Cinzel 600/700; if 400 isn’t used, drop it from the critical payload (it won’t download unless used, but trim CSS declarations if simplifying). Keep `fonts.css` and the files together; paths are relative.

### 3.5 CJK + multilingual stack

```css
.cjk {
  font-family: "Noto Serif SC", "Noto Serif JP", "Songti SC", "STSong", "SimSun",
               "Yu Mincho", "Hiragino Mincho ProN", "Source Han Serif SC", serif;
  font-size: .9em;
  letter-spacing: .06em;
  line-height: 1.8;
  font-weight: 500;
  color: var(--ivory-300);
}
```

- Use CJK only where verified: `MNF Flandre 弗兰德尔 フランドル` in the facts; `守屋亨香` beside the voice actor. Don’t decorate headings with random kanji.
- Wrap each in `lang="zh-Hans"` or `lang="ja"`. If a CJK glyph is missing from the system stack, fallback is serif; do not load a 5MB CJK webfont for three words.
- French/Latin: set `lang="fr"` on “Sanctuaire de l’Apôtre” and “L’Apôtre de la Grâce”; `lang="la"` on “Ora pro nobis” and “Anno 2026” (currently incorrectly marked `lang="fr"` in the footer). Use curly apostrophes `’` in visible French/English copy; straight apostrophes only in code/URLs. Normalize `...` to `…` in quotes and UI.
- Keep translations honest: mark translated quotes “translated from Japanese/Chinese”; do not label a translated acquisition line as an “Official (EN) debut message” unless it is the actual English text.

---

## 4. Page architecture

### 4.1 Exact section order, purpose, and surface

| # | Section / hook | ID | Surface | Purpose | Key content | Primary action |
|---|---|---|---|---|---|---|
| 0 | Skip link | — | — | Keyboard escape hatch | “Skip to content” → `#main` | Focus main |
| 0b | Header / fixed nav | `#site-header` | transparent → ink glass | Orientation, persistent access, sound | Crest + FLANDRE wordmark; 5 section links; Hymn toggle; menu toggle | Navigate / open menu |
| 0c | Mobile menu | `#mobile-menu` | ink-1000, rose watermark | Full-screen navigation below 1024px | 5 numbered links; footer benediction | Navigate / close |
| 1 | Hero | `#top` | full-bleed art, ink scrims | Arrival and emotional set; LCP | Eyebrow; FLANDRE wordmark; script; subtitle; lead; 2 CTAs; 4 stats; art credit; scroll cue | **Enter the Relics** → `#relics`; **Meet the Apostle** → `#apostle` |
| 2 | Marquee / ribbon | — | ink-1000 + hairlines | Rhythmic transition; litany of epithets | Praise the Apostle · MNF Flandre · Vichya Dominion · PR6 · skin title · Ora pro nobis | Decorative (aria-hidden) |
| 3 | **The Apostle** | `#apostle` | ink-950 → ink-900 | Identity, lore, featured portrait, facts; earns investment | Header; framed featured portrait; dropcap lore; pullquote; three tenets; 8 fact cards | Read → The Relics |
| 4 | **The Relics** | `#relics` | **parchment-100 (the bright room)** | Art gallery; curation; credit; the visual heart | Header; filters (All 20 / Official 6 / Skin 3 / Fan Art 11); 20 framed works; credit line | Filter / open lightbox |
| 5 | **The Vow** | `#vow` | ink-950 + violet/crimson glow | Voices; the emotional thesis; intimacy | Header; 1 featured quote + 3 stacked quotes; citations; translation note | Read / continue to altar |
| 6 | **The Sanctuary** | `#sanctuary` | ink-1000 + candle glow | Participation; offering; ritual; the conversion moment | Header; 12-candle rail; tally; live status; Light next / Reset; blessing; completion payoff | Light candles / reset |
| 7 | **The Chronicle** | `#chronicle` | ink-900 → ink-950 | Provenance, timeline, credibility | Header; 4-item timeline; sources/further reading aside | Visit sources |
| 8 | Footer | `#credits` | ink-1000 | Closure, nav, credits, legal | Crest + script; nav; Artwork Credits `<details>`; legal; bottom row; back to top | Credits / return to summit |
| 9 | Overlays | `#lightbox`, `#to-top` | ink-950 overlay | Deep viewing; return to top | Lightbox dialog + strip; to-top button | Close / browse |
| 10 | Ambient layers | — | fixed | Texture, progress, subtle cursor light | Grain; scroll progress bar; cursor glow | Non-interactive |

**Order rationale:** Hero → Apostle → Relics → Vow → Sanctuary → Chronicle is the exact order in the current `index.html`; keep it. Art first (hero), then the person (Apostle), then her images (Relics), then her words (Vow), then the visitor’s act (Sanctuary), then the record (Chronicle). No extra top-level sections (no “News,” no “Merch,” no “Follow,” no “Guestbook”). The marquee is a ribbon, not a section. The lightbox and audio are layers, not destinations.

**Naming (locked):**

- Use **The Apostle**, **The Relics**, **The Vow**, **The Sanctuary**, **The Chronicle** in nav, mobile menu, footer, and section kickers. Roman numerals I–V correspond to the five numbered sections; hero and marquee are unnumbered.
- Use **“Enter the Relics”** for the hero primary CTA (fix the current mismatch: “Enter the Sanctuary” currently points to `#relics`). **“Meet the Apostle”** is the secondary.
- Candle CTA: **“Light the next candle”**; reset: **“Reset altar”**; status headings consistent. Use **“Fan Art”** in visible UI while data category remains `fanart`.
- **“Priority Ship · PR6”** (or “PR6 · Priority Ship”) consistently; don’t alternate “Priority Ship VI,” “PR6,” and “Priority” without reason.
- **“Ora pro nobis”** is Latin; keep it as the closing stamp. **“Anno 2026”** is Latin; “Sanctuaire de l’Apôtre” is French.

### 4.2 Desktop wireframe — full page (≥1200px, 12-col, container 1200px)

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ ◈ FLANDRE       The Apostle   The Relics   The Vow   The Sanctuary   The Chronicle   Hymn  [≡] │  fixed 76px
├──────────────────────────────────────────────────────────────────────────────────┤
│ HERO · 100svh · full-bleed art; subject right-of-center; title left             │
│  ── VICHYA DOMINION · PRIORITY SHIP PR6                                         │
│  F L A N D R E                              [ halo ring · rose window · motes ] │
│  L’Apôtre de la Grâce (script)              [ artwork, graded into ink/violet ] │
│  The little apostle of Vichya — her ship, her servant, her prayer.              │
│  Lead (max 46ch)                                                                 │
│  [ Enter the Relics → ]  [ Meet the Apostle ]                                    │
│  FACTION / HULL / RARITY / ARTIST        Artwork: yu_hydra ↗     ↓ Descend     │
├──────────────────────────────────────────────────────────────────────────────────┤
│ ✦ PRAISE THE APOSTLE ✦ MNF FLANDRE ✦ VICHYA DOMINION ✦ PR6 ✦ ... (slow marquee)│ 48–56px
├──────────────────────────────────────────────────────────────────────────────────┤
│ I · THE APOSTLE — ink-950 → ink-900                                             │
│  A Faith That Wears Wings                                                       │
│  ┌────────────────┐   ┌──────────────────────────────────────────────┐           │
│  │ featured       │   │ dropcap lore · 3 short paragraphs            │           │
│  │ portrait 4:5   │   │ pullquote                                     │           │
│  │ halo + matte   │   │ I Praise   II Serve   III Offer              │           │
│  │ caption        │   └──────────────────────────────────────────────┘           │
│  └────────────────┘                                                              │
│  THE RECORD   [ Name ] [ Faction ] [ Hull ] [ Rarity ]                         │
│               [ Artist ] [ Voice ] [ Debut ] [ Attire ]                        │
├──────────────────────────────────────────────────────────────────────────────────┤
│ II · THE RELICS — parchment-100 (the bright room)                               │
│  Icons of the Apostle                      All 20   Official 6   Skin 3   Fan Art 11 │
│  ┌──────────┐ ┌───────────────────────┐                                         │
│  │ 4:5      │ │ wide 16:10            │                                         │
│  └──────────┘ └───────────────────────┘                                         │
│  ... 20 framed works; labels below each frame; 3-up with wide spans ...         │
├──────────────────────────────────────────────────────────────────────────────────┤
│ III · THE VOW — ink-950 / violet dusk                                           │
│  Words She Carries Like Relics                                                   │
│  ┌────────────────────────────┐   ┌────────────────────────┐                    │
│  │ featured quote (28ch)       │   │ stacked quote           │                    │
│  │ citation                    │   │ stacked quote           │                    │
│  │                             │   │ stacked quote           │                    │
│  └────────────────────────────┘   └────────────────────────┘                    │
├──────────────────────────────────────────────────────────────────────────────────┤
│ IV · THE SANCTUARY — ink-1000, candle glow, rose window                        │
│  Keep the Vigil                                                                  │
│  ┌──────────────────────────────────────────────────────────────────────────┐     │
│  │  ✦  [12 votive candles on a brass rail — one horizontal row]  ✦          │     │
│  │  03 / 12     “Three candles are burning. Nine remain.”                    │     │
│  │  [ Light the next candle → ]   [ Reset altar ]                            │     │
│  └──────────────────────────────────────────────────────────────────────────┘     │
├──────────────────────────────────────────────────────────────────────────────────┤
│ V · THE CHRONICLE — ink-900 → ink-950                                           │
│  A Short Hagiography                                                            │
│  ┌──────────────────────────────┐   ┌─────────────────────────────┐              │
│  │ 08 JUL 2023 ── announced     │   │ Sources & Further Reading   │              │
│  │ 13 JUL 2023 ── joins the dock│   │ 6 link rows                 │              │
│  │ DEC 2023    ── maid attire   │   │                             │              │
│  │ 2026        ── shrine raised │   │                             │              │
│  └──────────────────────────────┘   └─────────────────────────────┘              │
├──────────────────────────────────────────────────────────────────────────────────┤
│ FOOTER — ink-1000, rose watermark, crest + Praise the Apostle + nav + credits    │
│  [Artwork Credits ▸ 20 works · official art & fan artists]                      │
│  legal · fonts/images/audio credits · Ora pro nobis (la) · Back to the summit ↑ │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 4.3 Mobile wireframe — full page (<720px, single column)

```
┌─────────────────────────────────┐
│ ◈ FLANDRE        [♫]     [≡]    │  fixed 64px; menu opens full-screen
├─────────────────────────────────┤
│ HERO · min-height 100svh       │
│  eyebrow                        │
│  F L A N D R E                  │
│  L’Apôtre de la Grâce          │
│  subtitle (2 lines)            │
│  lead (3–4 lines)               │
│  [ Enter the Relics → ]        │
│  [ Meet the Apostle ]          │
│  Faction | Hull                 │
│  Rarity  | Artist               │
│  Artwork: yu_hydra ↗   ↓        │
├─────────────────────────────────┤
│ slow marquee ribbon             │
├─────────────────────────────────┤
│ I · THE APOSTLE                │
│  heading + lede                 │
│  [ featured portrait 4:5 ]      │
│  dropcap lore                   │
│  pullquote                      │
│  I / II / III tenets (stack)   │
│  facts (2-col ledger)           │
├─────────────────────────────────┤
│ II · THE RELICS (parchment)    │
│  heading + lede                 │
│  filters (horizontal scroll)    │
│  [ 4:5 card ]                   │
│  [ 4:5 card ]                   │
│  [ wide 16:10 card ]            │
│  ... 20 works in one column ... │
├─────────────────────────────────┤
│ III · THE VOW                   │
│  featured quote                 │
│  stacked quotes                 │
├─────────────────────────────────┤
│ IV · THE SANCTUARY             │
│  heading + lede                 │
│  [c] [c] [c] [c]                │
│  [c] [c] [c] [c]                │
│  [c] [c] [c] [c]                │
│  03 / 12 · live status          │
│  [ Light the next candle ]      │
│  [ Reset altar ]                │
│  blessing                       │
├─────────────────────────────────┤
│ V · THE CHRONICLE               │
│  timeline (date above body)     │
│  sources (stack)                │
├─────────────────────────────────┤
│ FOOTER stack; credits; legal    │
└─────────────────────────────────┘
```

### 4.4 Layout grid, containers, spacing rhythm

- **Desktop ≥1200px:** 12 columns, 24px gutter, content max **1200px**, section horizontal padding `clamp(1.25rem, 4vw, 4rem)`. At 1440px the content sits 120px from each edge; at 1920px it sits 360px from each edge. Asymmetry comes from column spans, not from pushing content off-grid.
- **Tablet 720–1199px:** 8 columns conceptually; content full width; gallery 2-up; Apostle stacks at <960px; Vow stacks at <960px; Chronicle stacks at <960px.
- **Mobile <720px:** single column; 20px gutters (24px at ≥480px); gallery 1-up; altar 4×3; facts 2-col; footer stacks.
- **Content measures:** main container 1200; altar stage 1040; hero inner 1200; prose/lore 66ch; lede 54ch; quotes 28ch/44ch. Do not make the whole site narrower than 1200 on desktop; the gallery needs room for 3 columns.
- **Section vertical rhythm:** `--section-y: clamp(5.5rem, 10vw, 10rem)` (88px at 375, 144px at 1440); tighter for the marquee (48–56px), and `--block-gap: clamp(2.5rem, 5vw, 5rem)` between header and content. The gallery gets extra bottom padding for the credit line; the altar gets extra top/bottom breathing room (the “quietest” section). Avoid a uniform 64px everywhere; vary by room: Apostle ~90–140, Relics ~80–120, Vow ~100–150, Sanctuary ~100–160, Chronicle ~80–120.
- **Scroll offset:** `html { scroll-padding-top: calc(var(--nav-h) + 1.5rem); }`; `section[id] { scroll-margin-top: calc(var(--nav-h) + 1.5rem); }`. Sticky header must never cover a section kicker after nav jump. On mobile, use the 64px nav height.
- **Breakpoint tokens:** `480px`, `720px`, `960px`, `1024px`, `1200px`, `1440px`. Primary nav switches to mobile menu below **1024px**; gallery 3-up at ≥1200px, 2-up at 720–1199px, 1-up below 720px; Apostle/Vow/Chronicle 2-column at ≥960px; hero content/meta composition switches at 960px and mobile crop below 720px.

---

## 5. Hero composition

### 5.1 Intent

The hero is the **threshold**: a single cinematic frame that establishes the shrine’s world and makes the visitor want to walk in. It should feel like standing in a dark chapel doorway looking at a luminous window: the artwork is not a background to hide, it is the first relic. The wordmark sits like a gilded inscription on the left; the apostle remains visible on the right; gold halo lines and a few slow motes give the air some sanctity. No carousel, no video, no scroll-jacking.

**Source facts:** `fan-yu_hydra.jpg` is **4096×2304** (16:9), 794 KB, bright and high-key (mean RGB ≈ 178/179/194; periwinkle/white clusters; figure mass around the center/right, quiet left field). The user brief places the subject right-of-center. Start with `object-position: 64% 44%` on desktop and verify the face/head stays right of the title at 1440px and 1024px; adjust `--hero-focus-x`/`--hero-focus-y` per breakpoint if needed. The left 42% of the viewport is the **title-safe zone**; the right 36% is the **face-safe zone**.

**Priority:** the hero image is the LCP element. It must be optimized, preloaded, and visible quickly; the type choreography must not affect LCP.

### 5.2 Desktop blueprint (≥960px)

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ [top scrim: rgba(7,8,10,.78) → transparent, 180px]                               │
│  nav: crest FLANDRE        The Apostle … The Chronicle       Hymn   (no menu)    │
│                                                                                  │
│  ┌─ left 42–48%: title-safe ─┐        ┌─ right 36%: face-safe ─┐                 │
│  │ eyebrow ── VICHYA …      │        │                        │                 │
│  │                          │        │   [ halo ring, 1px gold, │                 │
│  │ F L A N D R E            │        │     behind/in front of    │                 │
│  │ (Cinzel Decorative 700, │        │     subject; slow rotate] │                 │
│  │  gold foil, one line)   │        │                           │                 │
│  │                          │        │   [ rose window SVG,      │                 │
│  │ L’Apôtre de la Grâce    │        │     far right, opacity    │                 │
│  │ (Pinyon, -2deg)          │        │     .18–.25, cropped]     │                 │
│  │ subtitle (Cormorant)    │        │                           │                 │
│  │ lead (Manrope, 46ch)    │        │   [ subject right-of-      │                 │
│  │ [Enter the Relics →]    │        │     center, bright hair/   │                 │
│  │ [Meet the Apostle]      │        │     coat, red ribbon ]     │                 │
│  └──────────────────────────┘        └───────────────────────────┘                 │
│  [motes: 22 gold specks, 2–5px, drifting up, behind copy]                         │
│  ── bottom-left scrim ──────────────────────────────────────────────────────────  │
│  FACTION          HULL             RARITY           ARTIST       Art: yu_hydra ↗  │
│  Vichya Dominion  Alsace-class     PR6 · Priority   NAM YO       ↓ Descend       │
└──────────────────────────────────────────────────────────────────────────────────┘
```

**Layer stack (back → front):**

| z | Layer | Treatment |
|---|---|---|
| 0 | `.hero__media img` | `object-fit: cover`, `object-position: var(--hero-focus, 64% 44%)`, grade per §5.3, `transform: scale(1.04)` base (parallax wrapper separate). |
| 1 | `.hero__veil` | Multi-layer gradient scrims per §5.3; `pointer-events: none`. |
| 2 | `.hero__glow--one/--two` | Violet/below-right bloom + warm faint glow behind title at 8–14% opacity; static or 18s drift. |
| 2 | `.hero__halo`, `.hero__rose` | Gold line ornaments, low opacity, screen blend; halo slow-rotates; rose cropped at right. |
| 3 | `.hero__vignette` | Radial darkening at edges + bottom fade to `--ink-1000`; not over text. |
| 4 | `.hero__motes` | 22 CSS particle dots; `aria-hidden`; behind content; pause offscreen. |
| 5 | `.hero__inner` | Eyebrow, title, script, subtitle, lead, actions; meta row (stats, art credit, scroll cue). |
| 100 | `.site-header` | Fixed nav; transparent over hero with top scrim; becomes glass after scroll. |
| 300 | Global grain | 5–6% over everything; pointer-events none. |

**Geometry:** `.hero` is `position: relative; min-height: 100svh; min-height: max(680px, 100svh); display: grid; align-items: stretch; overflow: hidden; isolation: isolate;` (use `100svh` with `100vh` fallback; test mobile browser chrome). `.hero__inner` is a 1200px container with top padding `calc(var(--nav-h) + clamp(3rem, 8vh, 6rem))` and bottom padding `clamp(1.5rem, 4vh, 3rem)`; content max-width `min(56%, 720px)` on desktop; meta row at the bottom, spread between stats (left) and scroll cue (right), with the art credit as a small quiet line above or beside the stats. Ensure content never runs under the fixed header.

### 5.3 Scrims, grade, and the light

The raw hero is bright; do not just put 70% black over it. Grade it toward cool dusk, then use directional scrims so the left text field is dark and the right subject remains luminous.

```css
.hero__img {
  width: 100%; height: 100%; object-fit: cover;
  object-position: var(--hero-focus, 64% 44%);
  filter: brightness(.70) contrast(1.08) saturate(.82) hue-rotate(-5deg);
  transform: scale(1.04);
  transform-origin: 64% 44%;
}

/* desktop scrims, layered as background on .hero__veil */
background:
  radial-gradient(120% 90% at 68% 42%, transparent 34%, rgba(7,8,10,.18) 62%, rgba(7,8,10,.78) 100%),
  linear-gradient(90deg, rgba(7,8,10,.96) 0%, rgba(7,8,10,.88) 22%, rgba(7,8,10,.60) 44%, rgba(7,8,10,.18) 63%, rgba(7,8,10,.34) 100%),
  linear-gradient(180deg, rgba(7,8,10,.68) 0%, rgba(7,8,10,.10) 20%, transparent 58%, rgba(7,8,10,.72) 86%, #07080A 100%);
```

Add one indigo wash to bind the cool image to the ink world: `.hero__veil::after { background: linear-gradient(180deg, rgba(28,25,51,.20), rgba(28,25,51,.34)); mix-blend-mode: multiply; }` (keep subtle; if it muddies the whites, drop to 10–15%). Optionally a faint warm rim behind the title: radial at 26% 42%, `rgba(241,221,174,.10)`.

**Check before shipping:** at 1440×900 and 1024×768, inspect the brightest part of the scrim under the lead/buttons. Target scrim luminance ≤ 0.03 there (ivory-100 gives >11:1). The title foil’s darkest stop (#A97936) is decorative/large; still keep the scrim dark. Never put the subtitle directly over the red bow or a white face without the dark left scrim.

**Mobile scrims (<720px):**

```css
background:
  linear-gradient(180deg, rgba(7,8,10,.78) 0%, rgba(7,8,10,.38) 24%, rgba(7,8,10,.18) 44%, rgba(7,8,10,.72) 66%, rgba(7,8,10,.95) 82%, #07080A 100%),
  linear-gradient(90deg, rgba(7,8,10,.55) 0%, rgba(7,8,10,.10) 55%, rgba(7,8,10,.28) 100%);
```

On mobile the image sits behind content in the top ~65% and fades into `--ink-1000` under the copy; the subject is framed in the upper-right. Use `object-position: var(--hero-focus-mobile, 64% 34%)`. If using a portrait crop (1200×1500) for `hero-mobile.jpg`, the subject should be centered in that crop around x≈62–68%; check that the face is not hidden behind the wordmark or script. Keep the top nav legible with the top scrim.

### 5.4 Halo, rose window, motes

- **Halo ring:** the provided `assets/ornaments/halo-ring.svg` should be a fine, broken double ring with 8 tiny diamond/ray nodes (1px stroke, `--gold-400`), no filled disc. Position: `left: 50%; top: 39%; width: clamp(320px, 44vw, 680px); aspect-ratio: 1; transform: translate(-50%, -50%); opacity: .42; mix-blend-mode: screen; z-index: 2; animation: haloRotate 160s linear infinite;` Centered behind the subject’s head/shoulder area; if it lands on the face, shift with `left: 56%`. On mobile: `left: 64%; top: 24%; width: 82vw; opacity: .30;`.
- **Rose window:** `rose-window.svg` (12-petal tracery). Place far right, partially cropped: `right: -12vw; top: 6vh; width: min(52vw, 760px); opacity: .18;`; screen blend; static (no spin — the halo is the only rotating ornament). On mobile, `right: -28vw; top: 4vh; width: 86vw; opacity: .14;`. It reads as the chapel’s window behind the art, not a sticker on top.
- **Motes:** JS injects 22 spans (12 mobile) into `#hero-motes`, each with deterministic `--x`, `--y`, `--size` (2–5px), `--delay` (0–14s), `--duration` (16–30s), `--drift` (±30px), `--opacity` (.12–.55). Use `background: radial-gradient(circle, rgba(249,237,206,.9), rgba(210,170,99,.2) 50%, transparent 70%)`; animate `transform: translate3d()` + `opacity` only; position within hero; a few larger 5px bokeh dots at low opacity. Pause/hide when hero is offscreen (IntersectionObserver) and on `document.hidden`. No canvas, no per-frame JS. `aria-hidden="true"` on container.
- **No lens flares, no light rays, no sparkle icons.** The only “effects” are graded light, a slow halo, a low rose window, and motes.

### 5.5 Copy, CTAs, stats, credit, scroll cue

| Element | Recommended content | Treatment |
|---|---|---|
| Eyebrow | `Vichya Dominion · Priority Ship PR6` | Manrope 700, 10–12px, `0.22em`, gold-300; short gold rule (28px) before it; dot separators in gold-500. |
| Wordmark | `FLANDRE` | Cinzel Decorative 700, foil, `--fs-wordmark`; letters individually wrapped (`<span style="--i:0">`) for stagger; `aria-hidden` letters + `aria-label="FLANDRE"` on the `<h1>` (current markup already does this). |
| Script | `L’Apôtre de la Grâce` (`lang="fr"`) | Pinyon Script, `--fs-script`, `--gold-200`; one line; -2deg; subtle shadow; sits 6–10px below wordmark. |
| Subtitle | `The little apostle of Vichya — her ship, her servant, her prayer.` | Cormorant italic, `--fs-hero-sub`, `--ivory-100`, max 34ch. |
| Lead | `She praises you, serves you, and would not hesitate to offer her life. Even play she treats as sacred duty — yet deep in her heart, another feeling is already stirring.` | Manrope 400, 15–16px, `--ivory-300`, max 46ch, `lh 1.7`; this is the official character premise, translated; keep it. |
| Primary CTA | **Enter the Relics** `→` (`#relics`) | Gold fill, ink text, hairline highlight, arrow nudges 3px on hover; 52px tall, 2px radius; full-width on <480px. |
| Secondary CTA | **Meet the Apostle** (`#apostle`) | Ghost: 1px gold hairline, transparent/ink-25 fill, ivory text; 52px; arrow optional; full-width on <480px. |
| **Stat chips** | Faction: Vichya Dominion · Hull: Alsace-class · Rarity: PR6 · Priority · Artist: NAM YO | Four compact **stat chips** (2×2 grid on mobile, 4-across on desktop), not rounded pills: 1px top hairline, 10px Manrope label `0.18em` gold-500, 16–18px Cormorant value ivory-100, 12–16px padding; optional translucent `rgba(7,8,10,.38)` backing with 1px gold-18% border (no blur needed). Keep them quiet and secondary to the wordmark; values wrap only if necessary. |
| Artwork credit | `Artwork: yu_hydra ↗` → `https://www.pixiv.net/artworks/146873472` | Small Manrope 500 12px, ivory-300, underlined on hover; 44px touch target; opens in new tab, `rel="noopener noreferrer"`; title attr or accessible label “The Apostle at Rest by yu_hydra on Pixiv.” Place after stats or under the buttons; do not bury in footer only. |
| Scroll cue | `↓ Descend` → `#apostle` | Thin 1px vertical line (28px) with a slow gold pulse + Manrope 700 10px `0.2em` uppercase; bottom-right desktop, centered below stats on mobile; `aria-label="Scroll to The Apostle"`; animate line only (transform/opacity), static under reduced motion. |

Buttons: no pill radius; `border-radius: 2px`; inner highlight; letter-spacing `0.15em`; icon 16px 1.4px stroke. Hover on primary adds warm bloom and lightens gradient; hover on ghost fills `rgba(210,170,99,.08)` and brightens border. Active: `translateY(1px)`. Focus two-tone ring. Disabled: none in hero.

**Mobile hero behavior (<720px):** single column. Image full-bleed behind; content starts below the nav with `padding-top: clamp(7.5rem, 24svh, 13rem)`; wordmark at `--fs-wordmark`; script 28px; subtitle 20px; lead 15px; CTAs stack full-width; stats 2×2; art credit left, scroll cue centered or hidden text with a 44px icon + “Descend”; content bottom-padded. Motes 12; halo opacity .30; rose .14. At 320px, reduce lead max-width and ensure buttons wrap; test no horizontal scroll. On short landscape phones, the hero may grow beyond 100svh; allow it.

**Minimal copy notes:** “Enter the Relics” (not “Enter the Sanctuary”); use curly apostrophes; “L’Apôtre de la Grâce” is editorial French, not canon. Keep the lead as one short paragraph; do not add a second paragraph to the hero.

### 5.6 Hero load choreography (CSS-first)

| Time | Element | Motion |
|---|---|---|
| 0–180ms | Grain, hero image | Image fades `0 → 1` while scaling `1.08 → 1.04`; 900ms `cubic-bezier(.22,.61,.36,1)`. Nav fades in. |
| 80–300ms | Eyebrow, top scrim | Fade + 8px rise. |
| 160ms+ | Wordmark letters | Each letter `opacity 0→1`, `translateY(.35em→0)`; 55ms stagger, 750ms each, `cubic-bezier(.16,1,.3,1)`. No blur animation. |
| 420ms | Script | Fade + rise 10px, 600ms. |
| 480ms | Subtitle, lead | Fade + rise 10px, 550ms; lead delayed 60ms. |
| 600ms | CTAs | Fade + rise 8px; primary then secondary 60ms apart. |
| 700ms | Stats, credit, scroll cue, halo/rose | Fade in 500ms; halo begins slow rotation; motes begin. |
| ≤1000ms | All | Content fully visible. No blocking loader. |

Implement with CSS animations gated on `@media (prefers-reduced-motion: no-preference)` and `html.js` only where needed; default (no JS / no animation support) must be fully visible, not `opacity: 0`. Avoid animating hero `filter` (expensive); animate opacity and transform on the wrapper/image. The image’s base transform should be `scale(1.04)` so parallax can translate without exposing edges; do not combine `animation` and inline parallax transform on the same element — put scale on the image and parallax on `.hero__media` wrapper (or vice versa).

**Parallax:** translate the media wrapper by up to `-32px` (desktop) / `-16px` (mobile) across the hero’s scroll travel using `requestAnimationFrame`, only if `matchMedia('(prefers-reduced-motion: no-preference)')` and viewport width ≥960px; stop the rAF when the hero is out of view. Do not use `background-attachment: fixed`. Max 60fps, no layout reads inside the loop (cache dimensions; update only transform on scroll). Rotate the halo slowly via CSS; no JS needed. See §9.

---

## 6. The Relics — gallery

### 6.1 Recommendation: a framed “salon grid,” not masonry

**Use a uniform 4:5 portrait frame with five deliberate wide 16:10 “reliquary panels.”** Do not use CSS-columns masonry, JS masonry, or a free-form mosaic.

Why:

- The 20 assets range from 0.67 portrait to 2.49 panorama. True masonry would show every native ratio, but it produces ragged columns, unstable filter reflow, and a scrapbook feel that fights the reliquary concept.
- A uniform 4:5 frame gives the gallery a calm, museum-wall rhythm; the matte + label makes even disparate fan art feel curated. Faces stay large.
- Five landscape works are allowed to break the frame at **16:10**, two columns wide on desktop, so the composition still breathes and the key visual/concept art/cloudless-sky pieces are not decapitated. All 20 images are shown uncropped in the lightbox.
- The asset order in `asset-plan.json` was curated to fill the 3-column grid naturally with these five wide panels: no holes appear at desktop, and only the final row is short. `grid-auto-flow: dense` is safe at 2-up (it backfills holes; DOM/keyboard order is unchanged) and has no effect at 3-up.
- No JS layout, no image-load-dependent reflow, no CLS, trivial filtering. This is the expensive-looking choice that is also the cheap-to-build choice.

**Builder note — the current build uses CSS-columns masonry.** `styles.css` already lays the 20 cards out with `columns: 3 / 2 / 1` and native aspect ratios. That is a legitimate alternative and preserves every close-up; it is not what this spec recommends. Decide once:

- **Adopt the salon grid (recommended):** change `.gallery-grid` to CSS Grid with the 4:5 / 16:10 frames and the five wide spans in the table below; generate the cropped `-480/-800` thumbs and keep native-aspect full images for the lightbox. This is the most art-directed and gives predictable filter reflow and keyboard/visual order.
- **Keep the existing masonry (acceptable if time is short):** (1) remove the top-left category **pill badge** and the bottom “View” pill from over the art — they add UI noise and cover images; the placard below already names the category; (2) remove the dark gradient veil over the image, or keep it at ≤10% only; (3) keep the matte frame and label below, and make the label typography match §6.2 (number + category, Cormorant title, Manrope artist); (4) set CSS `column-fill: balance` and verify filtering doesn’t leave a giant gap; (5) accept that visual order is top-to-bottom per column while lightbox next/prev follows DOM order — if that feels wrong, rebuild as the salon grid rather than hacking JS order; (6) on mobile, cap card width ~560px and center, as the current CSS already does. Don’t keep both systems.

**Grid specification**

| Breakpoint | Columns | Gap | Standard card | Wide card (`--wide`) | Labels |
|---|---|---|---|---|---|
| ≥1200px | 3 | 24px | span 1, `aspect-ratio: 4/5` | span 2, `aspect-ratio: 16/10` | Below frame, museum placard |
| 720–1199px | 2 | 20px | span 1, 4:5 | span 2 (full width), 16:10 | Below frame |
| <720px | 1 | 28px | span 1, 4:5 | span 1, 16:10 | Below frame |

Container: 1200px. Frame matte: `8px` parchment-50 on desktop, `6px` mobile, with a 1px warm border (`rgba(74,63,54,.24)`), 2px outer radius, and soft contact shadow `0 18px 44px rgba(60,45,30,.10), 0 2px 6px rgba(60,45,30,.08)`. On hover/focus-within, the matte border warms to `rgba(141,104,47,.65)`, the image scales to 1.03 inside the clipped frame, and a small “View artwork ↗” chip appears at the top-right. No tilt, no rotation, no sticker tape.

**The 20-work inventory and art direction** (source, alt, caption, artist, links: take verbatim from `research/asset-plan.json`; do not drop or invent source links):

| # | Slug | Title | Cat | Artist | Native | Frame | Focal `object-position` |
|---|---|---|---|---|---|---|---|
| 01 | `official-base` | MNF Flandre — Default | Official | NAM YO | 0.82 | 4:5 | `50% 36%` |
| 02 | `official-rigging` | The Apostle’s Rigging | Official | NAM YO | 1.54 | **wide** | `50% 48%` |
| 03 | `official-debut-square` | Debut Portrait | Official | NAM YO | 1.00 | 4:5 | `50% 38%` |
| 04 | `official-keyvisual` | Maiden Voyage | Official | NAM YO | 1.91 | **wide** | `58% 46%` |
| 05 | `official-expressions` | Expressions of Devotion | Official | NAM YO | 0.68 | 4:5 | `50% 40%` |
| 06 | `official-concept` | Design of the Apostle | Official | NAM YO | 2.49 | **wide** | `50% 48%` |
| 07 | `skin-forgiven` | If Love Is a Sin, Thou Art Forgiven | Skin | NAM YO | 0.67 | 4:5 | `50% 30%` |
| 08 | `skin-promo-one` | The Forgiven | Skin | NAM YO | 0.75 | 4:5 | `50% 34%` |
| 09 | `skin-promo-two` | A Small Penance | Skin | NAM YO | 0.75 | 4:5 | `50% 34%` |
| 10 | `apostle-at-rest` | The Apostle at Rest | Fan Art | yu_hydra | 1.78 | **wide** | `64% 44%` |
| 11 | `prayer-before-dust` | A Prayer Before the Dust Settles | Fan Art | nayqws | 0.68 | 4:5 | `50% 36%` |
| 12 | `not-yet-worthy` | Not Yet Worthy | Fan Art | tsuri_pi | 0.71 | 4:5 | `50% 40%` |
| 13 | `spilled-light` | Spilled Light | Fan Art | lump_saury | 1.20 | 4:5 | `54% 45%` |
| 14 | `bucket-of-sorrows` | The Bucket of Small Sorrows | Fan Art | tokeitaku | 1.00 | 4:5 | `44% 40%` |
| 15 | `commanders-hands` | Commander’s Hands | Fan Art | zzo (chorizzzzo) | 0.72 | 4:5 | `50% 36%` |
| 16 | `sisters-in-repose` | Sisters in Repose | Fan Art | shishiria | 0.68 | 4:5 | `52% 38%` |
| 17 | `beneath-cloudless-sky` | Beneath a Cloudless Sky | Fan Art | uguhei | 1.40 | **wide** | `52% 42%` |
| 18 | `golden-hour-spun` | Golden Hour, Spun Anew | Fan Art | negiunko_sarada | 1.00 | 4:5 | `50% 42%` |
| 19 | `commanders-table` | The Commander’s Table | Fan Art | winterfall (artenh) | 0.69 | 4:5 | `50% 45%` |
| 20 | `earnest-offering` | An Earnest Offering | Fan Art | busaikusu (boosykes) | 0.82 | 4:5 | `48% 36%` |

**Focal notes:** these are **starting points**, verified by crop QA at 1440px and 375px. `official-keyvisual` and `beneath-cloudless-sky` have figures right of center; `bucket-of-sorrows` and `earnest-offering` sit slightly left; adjust if a face clips at the 4:5 frame. Item 10 is intentionally the hero artwork appearing again; in the viewer it can be seen uncropped in its native landscape, which is the reward for descending. Add a subtle note in its caption/credit (“Hero artwork for this shrine”) rather than a badge.

**Counts:** All 20 · Official 6 · Skin 3 · Fan Art 11. Filter labels must match these counts exactly. Do not deduplicate the hero; the gallery is the complete 20.

### 6.2 Card anatomy

```
┌───────────────────────────────┐
│ ┌───────────────────────────┐ │  .relic__frame (matte + hairline)
│ │                           │ │
│ │      artwork 4:5         │ │  <img> object-fit: cover; focal point
│ │      (or 16:10 wide)     │ │  hover: scale(1.03); chip “View ↗”
│ │                        ↗  │ │
│ └───────────────────────────┘ │
│  01 · FAN ART                 │  Manrope 700 10px / 0.18em gold-700
│  The Apostle at Rest         │  Cormorant 600 22–26px umber-900
│  yu_hydra                     │  Manrope 600 11px / 0.14em umber-600
└───────────────────────────────┘
```

- Use an `<article class="relic">` wrapper with a single `<a class="relic__link">` covering frame + label. The anchor is the click target; no nested interactive elements. Accessible name = alt + title + artist or an explicit `aria-label`; keep the visible label as the primary text so it’s not redundant. Suggested markup:

```html
<article class="relic" data-category="fanart">
  <a class="relic__link" href="assets/images/full/apostle-at-rest.webp"
     data-slug="apostle-at-rest" target="_blank" rel="noopener">
    <figure class="relic__frame" style="--focal: 64% 44%">
      <img src="assets/images/thumbs/apostle-at-rest-800.webp"
           srcset="assets/images/thumbs/apostle-at-rest-480.webp 480w,
                   assets/images/thumbs/apostle-at-rest-800.webp 800w"
           sizes="(min-width: 1200px) 62vw, (min-width: 720px) 92vw, 92vw"
           width="800" height="500" loading="lazy" decoding="async"
           alt="Flandre sits hugging her knees in a sunlit, blue-violet hall, her white coat and red ribbon catching the light." />
      <span class="relic__view" aria-hidden="true">View artwork ↗</span>
    </figure>
    <div class="relic__label">
      <p class="relic__meta"><span class="relic__no">10</span><span class="relic__cat">Fan Art</span></p>
      <h3 class="relic__title">The Apostle at Rest</h3>
      <p class="relic__artist">yu_hydra</p>
    </div>
  </a>
</article>
```

- Without JS, `href` opens the full-resolution artwork directly (in a new tab). With JS, `preventDefault()` opens the lightbox; the href stays as a meaningful fallback.
- **No text over the image**; the placard below uses umber ink on parchment. This avoids contrast failures and lets the art be the art. The category/number line uses gold-700; title umber-900; artist umber-600.
- Hover (only `@media (hover:hover) and (pointer:fine)`): image scale 1.03; frame border `--gold-600`; chip fades/slides in; shadow deepens; label title shifts to `--gold-700`. Transition 450ms `cubic-bezier(.22,.61,.36,1)` on transform, 250ms colors. Focus-visible mirrors hover plus the two-tone focus ring on the link; do not remove label text on focus.
- Touch: no hover-only information; the whole card is tappable; labels always present.
- Wide cards: `.relic--wide { grid-column: span 2; } .relic--wide .relic__frame { aspect-ratio: 16/10; }`; on <720px set `grid-column: span 1` and keep 16:10. Use `--focal` for wide images too (item 10 needs right-of-center focus).
- Order: DOM order = asset-plan order (Official 01–06, Skin 07–09, Fan Art 10–20). No sort control; curation is the point.

**Aspect-ratio / CLS:** the `.relic__frame` owns the aspect ratio; `<img>` fills it absolutely or with `width:100%; height:100%; object-fit:cover`. Always include `width`/`height` attributes on `<img>` matching the derivative dimensions; the frame ratio prevents reflow even if attributes are off. Lazy-load all gallery images (`loading="lazy"`); the hero is the only eager image. Use `decoding="async"`; optionally `fetchpriority="low"` on lower rows.

**Image failures:** add an error class on the card (e.g., `img.addEventListener('error', ...)`), hide the broken image, show a quiet fallback panel inside the matte: small crest + “Image unavailable — view at source ↗” linking to `sourceUrl`. Do not show a browser broken-image icon. Keep the label and link; never remove the card (counts stay 20).

### 6.3 Filters

- Use the existing `role="group" aria-label="Filter artworks by category"` with **toggle buttons** (`aria-pressed`), not tabs. Buttons: All 20 · Official 6 · Skin 3 · Fan Art 11. Counts in `<span class="filter-btn__count">`; use tabular numerals.
- Rest state on parchment: transparent/linen pill? Choose a **rectangular 2px-radius chip** (not full pill), 40–44px tall, border `1px solid rgba(74,63,54,.28)`, label umber-800; hover border gold-600 + background parchment-50. Active: `background: var(--umber-900); color: var(--parchment-50); border-color: var(--umber-900);` with a small gold dot or a 2px gold bottom rule; count color gold-300. Active must not be color-only: also add a leading 4px gold bar or dot, plus `aria-pressed="true"`. On mobile, the filter row scrolls horizontally (`overflow-x:auto; scrollbar-width:none; -webkit-overflow-scrolling:touch`) with 44px targets and scroll snapping optional; do not wrap into a tall stack. Add `mask-image` fade on the right edge if overflowing.
- On click: update `aria-pressed`; hide non-matching `.relic`s with the `hidden` attribute (not `display:none` inline); keep the grid's DOM order; update `#gallery-status` live text: “Showing all 20 artworks.” / “Showing 6 official artworks.” / “Showing 3 skin artworks.” / “Showing 11 fan artworks.”; keep focus on the pressed button; do not scroll-jump. Animate card entry with a 180ms opacity/translateY stagger **only** for newly shown cards, max 6 items, transform/opacity only; under reduced motion, instant. Avoid a full grid re-layout animation (no FLIP needed).
- Counts are static in the markup (20/6/3/11) and should be updated from the rendered cards if the dataset changes; do not hard-code conflicting numbers in JS and HTML.
- If a filter yields 0 (future-proofing), display a centered empty state: small fleur, “No relics in this drawer — yet.”, and a “Show all 20” button; announce via `#gallery-status`. With the locked 20-item set, this is a guard, not an expected screen.
- No search box (20 items), no sort menu, no tag cloud. The four filters are enough.
- Filter bar placeholder below: `.filters` should be hidden under `.no-js` (all 20 works are visible); show a static note “All 20 works shown.” instead.

### 6.4 Lightbox — the illuminated viewer

Keep the existing `#lightbox` dialog structure (`role="dialog" aria-modal="true" aria-labelledby="lightbox-title"`), close/prev/next, figure, caption, strip, hint. It should feel like a dark viewing room, not a generic web modal.

**Open / close**

- Trigger: any `.relic__link` click/Enter/Space. JS records `document.activeElement` as the return target; reads current visible set (in DOM order) and current index; sets content; removes `hidden`; adds `.is-open`; locks scroll (`body.is-locked { overflow: hidden }`, preserve scrollbar width with `padding-right` compensation to avoid layout shift); sets `inert` on header, main, footer, and to-top (the lightbox sits outside main; verify inert doesn’t trap the dialog itself); focuses `#lightbox-close` (or the dialog container if you prefer; close is predictable). Add `aria-hidden` handling only if not using `inert`; do not put `aria-hidden` on an ancestor of the focused element.
- Close on: close button, backdrop click (outside the image/caption/stage; guard against drag/swipe start), Esc. Restore focus to the originating card (not the filter button) after closing; if the user navigated to another item, still return to the original trigger, or the current item’s card if it is visible — spec: return to the trigger that opened the dialog. Remove `inert`, unlock scroll.
- `Escape` closes even when a link inside the caption has focus. Do not close when the user is mid-swipe.
- Optional: close on vertical swipe-down >100px on mobile; not required.

**Framing & content**

- Overlay: `background: rgba(7,8,10,.94); backdrop-filter: blur(10px) saturate(110%);` with a fallback solid `rgba(7,8,10,.97)`. A faint radial gold/violet glow behind the stage; grain still applies globally.
- Close: 48px circular/2px-radius button, fixed top-right within safe area, gold hairline, icon 20px; `aria-label="Close artwork viewer"`.
- Prev/Next: 48px buttons at the left/right middle on desktop (inside safe margins, over the overlay/stage edge); on mobile they can sit at the bottom corners of the image or be replaced by swipe + 44px buttons; always present and labelled `Previous artwork` / `Next artwork`. Wrap around at the ends; disabled is not needed. Hide visually on very narrow screens if they overlap the image, but keep swipe and ensure accessible buttons remain (or position below the image).
- Image: uncropped, `object-fit: contain`, `max-height: min(68svh, 760px)` desktop; `max-width: min(92vw, 1200px)`; add a 1px gold-20% frame and four corner ticks; no matte (the art is the object here). On mobile: `max-height: 52svh`, full width minus 20px gutters. Show a quiet loader (thin gold arc or three dots) only after 150ms; fade image in 180ms; `decoding="async"`; alt = the work’s alt; title doubles as `aria-labelledby`.
- Caption below: count `03 / 20` (current visible set count) + category kicker on the left; title Cormorant 600 28–36px ivory-50; caption text Manrope 14px ivory-300 max 64ch; byline artist + source links. Links: “View original ↗” (`sourceUrl`) and, if present, “Safebooru post ↗” (`postUrl`), external, `target="_blank" rel="noopener noreferrer"`. Do not hide source links on mobile. Keep caption area scrollable if it overflows; max-height ~24svh desktop, auto on mobile; style scrollbar thin gold.
- Strip: horizontal row of 4:5 miniatures (40–56px wide) for the current visible set, enough to browse quickly; active has a 2px gold outline and `aria-current="true"`; click jumps; ensure the active thumb scrolls into view (`scrollIntoView({ inline: 'center', block: 'nearest' })`; use behavior `auto` under reduced motion). Each is a button with an accessible name (“View artwork 3: The Apostle’s Rigging”). Hide strip if space constrained? Keep it; on mobile it scrolls horizontally above/below caption.
- Hint: desktop `← → to navigate · Esc to close`; mobile `Swipe to browse`; hide keyboard hint on coarse pointers. Use `<span aria-hidden="true">` for the key glyphs; the buttons already have labels. Keep hint low contrast but ≥4.5:1 (ivory-400).
- Live region: a visually hidden `aria-live="polite"` node inside the dialog announces image changes, e.g. “Artwork 3 of 20: The Apostle’s Rigging, by NAM YO, Official.” Don’t make the whole caption live. Counter is also visible.
- Focus trap: on Tab from the last focusable element in the dialog, wrap to close; Shift+Tab from close wraps to last. Include close, prev, next, source/post links, strip buttons, and any caption links. Make sure hidden elements (e.g., post link when absent) are not in the trap. If the lightbox has no open content (error), trap still works.
- Keyboard: Esc close; ArrowLeft/ArrowRight previous/next when focus is not in a text field (none here; still allow even on links/buttons — avoid if modifier keys); Home/End first/last; Enter/Space activate the focused control. Arrow key navigation should not fire if focus is in an input (none); handle `event.preventDefault()` to avoid page scroll. Do not bind letters that conflict with screen readers (e.g., avoid single-letter shortcuts).
- Swipe: pointer events on the image stage; start on pointerdown (primary pointer, touch/pen; optionally mouse drag); track dx/dy; ignore if `|dy| > |dx|` (vertical scroll) or movement <10px; horizontal threshold 48px; on release, navigate; `touch-action: pan-y` on the image so vertical scroll still works; do not block pinch-zoom (leave `user-select:none` only on the stage; allow browser zoom). Guard against pointercancel. Do not swipe when starting on buttons/links. Under reduced motion, snap without slide animation. Provide prev/next buttons as the accessible equivalent.
- Preloading: after showing item N, preload N−1 and N+1 full images (`new Image()`), and optionally N+2; cache by slug; abort/ignore stale loads with a request token; `img.decode()` before swapping when available. Loader only after 150ms. On error: hide loader, show “This artwork could not be loaded.” + source link; keep alt text and caption/counter functional; don’t blank the gallery.
- Reduced motion: no zoom/scale on open; fade ≤120ms or instant; no sliding image transitions; strip uses `behavior:'auto'`; swipe snaps; loader can be static.
- No-JS: `.lightbox` hidden; card links open full image directly. Hide `.lightbox` under `.no-js` to avoid an empty overlay being reachable.
- Do not allow background scroll chaining: `overscroll-behavior: contain` on dialog/caption; body locked; restore scroll position after close. Scrollbar compensation avoids the page jumping.
- Deep link optional: support `?relic=<slug>` to open the lightbox on load and update hash/history on navigation (`history.replaceState`); restore on close. Nice but P2; if added, ensure `aria-live` doesn’t announce twice and no-JS still works.

**Lightbox wireframe**

```
┌────────────────────────────────────────────────────────────────────┐
│  close ✕ (48px)                                        03 / 20     │
│                                                                    │
│         ◀      ┌────────────────────────────────┐      ▶          │
│                │                                │                  │
│                │      full artwork, contain     │                  │
│                │      (uncropped, native ratio) │                  │
│                │                                │                  │
│                └────────────────────────────────┘                  │
│  FAN ART · THE APOSTLE AT REST                                    │
│  yu_hydra                                                          │
│  Between prayers, a rare stillness…                               │
│  View original ↗   Safebooru post ↗                                │
│  [thumb][thumb][thumb][thumb][thumb][thumb] → scrollable strip    │
│  ← → to navigate · Esc to close                  Swipe to browse    │
└────────────────────────────────────────────────────────────────────┘
```

### 6.5 Loading, empty, error, no-JS

- **Static-first.** Bake all 20 cards into `index.html` (or generate them into the HTML at build time). JS only filters and opens the viewer. This guarantees gallery visibility with JS disabled, better LCP/SEO, and stable layout. The current `<!-- GALLERY_CARDS -->` placeholder should be replaced with real markup, not populated after first paint. If the builder keeps JS rendering, include a `<noscript>` fallback containing at least the 20 thumbnails + titles + source links, reserve the grid height, and accept a slower first meaningful gallery; static-first is strongly preferred.
- **No-JS behavior with static cards:** `.no-js .filters { display:none }`, `.no-js .gallery-bar__note { display:none }` (replace with a static note “All 20 works shown.”), `.no-js .lightbox { display:none }`, `.no-js .relic__view { display:none }`; cards’ `href` opens full image in a new tab. The `#gallery-status` text initially says “Showing all 20 artworks.” (it already does). Ensure `.no-js` class survives if JS fails before executing; current inline script removes it immediately, so additionally add a CSS fallback if app.js fails? A JS error after class removal leaves cards static and filters visible but nonfunctional; acceptable; consider adding `.js` behaviors only after init and a `data-enhanced` flag on the grid. Best: keep filters hidden by default and reveal them only when JS initializes (`html.js .filters` controlled by a class added on init, fallback hidden). But no-JS filter buttons that do nothing are bad; design: hide `.filters` unless `html.is-enhanced`; JS adds `is-enhanced` after wiring. Then JS-error = static all-20 view. This is more robust than the current `no-js` removal only. (No-JS fallback for nav below.)
- **Empty state:** as §6.3; centered within grid: fleur, heading “No relics in this drawer — yet.”, body “Try another category.”, button “Show all 20”. On parchment. `aria-live` announces.
- **Error state (card):** fallback matte block with crest + “Image unavailable” + “View at source ↗”; label still visible. **Error state (lightbox):** in-frame message, then caption remains; retain source link; `aria-live` polite or `role="alert"` for the error (one-time).
- **Missing asset:** no broken `src=""`; the first image request should use the real path; if `hero.jpg`/thumbs are missing at build, fail the build/QA checklist rather than shipping broken images.

### 6.6 Gallery performance

- Thumb derivatives: 4:5 at **480×600** and **800×1000** WebP (quality ~78–82; target 25–55 KB and 55–110 KB); wide at **800×500** and **1200×750** WebP. `srcset` + `sizes` per markup above; 1x/2x via 480/800. Lazy-load all; `decoding="async"`. Full derivatives for lightbox: long edge **1800–2000px**, native aspect, WebP q80–84 (target 150–450 KB); don’t serve 12 MB originals. Keep JPEG fallback only if needed; all modern browsers support WebP. Hero and featured remain `.jpg` because current markup/preload points there (or switch both to WebP/AVIF and update preloads — keep one consistent pipeline).
- Preload the hero; do not preload gallery images. The gallery is below the fold; browser lazy loading will fetch near-viewport items. Avoid loading all 20 full-size images when the lightbox opens; preload only neighbors.
- Do not use `content-visibility: auto` on individual cards that are targets of IntersectionObserver reveal or where anchors need precise scroll; if used on the gallery section, verify anchor jumping and images. Reserve aspect ratios; no layout shift.
- Total gallery thumbnail payload when fully scrolled should be ≤ ~1.2 MB; full images load on demand. Add `decoding="async"`; avoid `loading="lazy"` on the lightbox img (it should load immediately when opened; set src dynamically).
- Strip thumbnails reuse the 480×600 thumbs (or 96px variants), not full images.
- QA at 1440 and 375: first paint, filter reflow, lightbox open/close, keyboard, swipe, next/prev preload, image failure (block a URL in DevTools), no-JS, reduced motion.

---

## 7. The Sanctuary — candle altar

### 7.1 Intent

The Sanctuary is the page’s **ritual and its emotional peak**. After the words, the visitor gets to *do* something: light one of twelve votive candles and leave a small prayer in the dark. It must feel quiet, tactile, and real — wax, brass, a living flame — and the final state (all twelve lit) should feel like the chapel answering back, not like a confetti win.

Keep the existing hooks: `#altar`, `#candle-grid`, `#candle-count`, `#altar-status`, `#light-next`, `#reset-altar`, `.altar__blessing`, `<noscript>`.

**Layout**

```
DESKTOP (≥1100px) — 1040px altar stage, centered
                 ✦  KEEP THE VIGIL  ✦
      ┌────────────────────────────────────────────────────────────┐
      │             rose window (behind, opacity .10)              │
      │  fleur    [c1][c2][c3][c4][c5][c6][c7][c8][c9][c10][c11][c12]   fleur │
      │  ═════════════════ brass rail / votive step ═══════════════ │
      │              03 / 12   ·   “Three candles are burning…”    │
      │         [ Light the next candle → ]   [ Reset altar ]       │
      │                  ✦  Praise the Apostle.  ✦                   │
      └────────────────────────────────────────────────────────────┘

TABLET (720–1099px)                 MOBILE (<720px)
  [c1][c2][c3][c4][c5][c6]              [c1][c2][c3][c4]
  [c7][c8][c9][c10][c11][c12]          [c5][c6][c7][c8]
  tally + status + actions              [c9][c10][c11][c12]
                                          tally + status + actions
```

- All 12 candles in **one horizontal row** on desktop (≥1100px; 12 evenly spaced, align-end to the rail); 6×2 at 720–1099px; 4×3 on mobile (<720px). `.altar__candles { display:grid; grid-template-columns: repeat(12, minmax(0,1fr)); gap: clamp(8px, 1.4vw, 20px); align-items: end; justify-items: center; }`; breakpoints to 6 and 4. Each candle button min 44×44px hit target; desktop candle visual ~42–52px wide × 120–150px tall, mobile ~44–52px × 110–130px. Use slight deterministic height jitter (`--h: 0.92–1.06`) and small horizontal offset (`--dx: -2–2px`) for a hand-placed votive feel; no random layout shifts on re-render.
- The stage sits on a low **brass/stone rail**: a 1px gold gradient line with a soft warm pool beneath, plus a subtle step gradient (`linear-gradient(180deg, transparent, rgba(210,170,99,.05) 60%, transparent)`). Fleur SVGs at left/right, opacity .35, hidden below 720px if they crowd the row. Rose window behind center at opacity .10; when complete, opacity .55 with warm bloom. Keep the altar slightly wider than the candles (`max-width: 1040px`) so the light can pool.
- Header centered (`section-head--center`), with the kicker, title “Keep the Vigil” (italic “Vigil”), and lede: “Twelve candles for the Apostle. Light one, and leave a small prayer in the dark. The flames will remember your visit on this device.” Add a tiny privacy honesty line? The lede already says “on this device”; enough.
- Tally: `03 / 12` in Cormorant tabular numerals, 36–52px, gold-300; `/ 12` smaller ivory-400; `aria-hidden="true"` because the live status conveys the count. Do not animate the number slot like a slot machine. On completion, tally turns gold-100.
- Buttons: primary “Light the next candle” (gold) + ghost “Reset altar” (small); use aria-disabled/disabled properly: reset disabled at 0; light-next disabled when 12 lit (label can become “All twelve are burning” or remain with disabled; spec: change label to “All twelve are burning” and disabled, reset becomes primary? Keep gold light-next disabled with reduced opacity and reset ghost still available; focus stays on light-next after the 12th click; the disabled button retaining focus is acceptable, but avoid losing focus: if a focused button becomes disabled, browsers may drop focus; Better: when 12th is lit, keep light-next enabled but clicking it does nothing? No — disabled + programmatically move focus to the blessing/completion? Simpler: keep light-next enabled with label “All twelve are burning” and `aria-disabled="true"` (not `disabled`) so focus stays; on click, announce completion and do nothing. Or disable and move focus to reset; spec: use `aria-disabled="true"` with `disabled` removed for the all-lit state, handle click as no-op; style as disabled. For 0-lit, reset is disabled; focus never starts on reset at load, but if user resets with focus on reset (0 state), reset becoming disabled could drop focus; keep reset enabled but no-op at 0? Better: reset uses `aria-disabled` when 0, stays focusable, no-op; avoids focus loss. Use `aria-disabled` for both and JS guards. Candle buttons always enabled. This is a subtle a11y win. If you prefer native `disabled`, move focus to the altar heading/status after state change; pick one and test.)
- Status live region below tally, centered, Manrope 14px ivory-300, max 52ch; initial copy from markup; updates per §7.3. Keep min-height so text changes don't shift buttons (e.g., `min-height: 2.8em` mobile, 1.8em desktop). Tally + status + actions stack with generous spacing; buttons centered, stack full-width under 480px.
- Blessing: `.altar__blessing` with two fleurs + “Praise the Apostle.”; hidden/dim until complete (`opacity: .0; transform: translateY(6px)` default; `.is-complete` → opacity 1, translate 0, gold-200). Keep it in DOM so screen readers can encounter it after completion; its reveal + live status covers announcement. Under reduced motion, show without translate; transition ≤300ms.
- `noscript`: keep `<noscript><p>Lighting the candles requires JavaScript.</p></noscript>`; bake 12 unlit candle `<button>`/spans into HTML or render decorative unlit candles so the altar isn’t an empty box without JS. Without JS, buttons don’t work; maybe render as non-interactive `.candle` elements; with JS replace/enhance. Simpler: static 12 `<button disabled>`? Disabled buttons convey unavailable; but disabled buttons can’t receive focus; okay with noscript message. Design: static 12 unlit candles (divs with `.candle` visuals, `aria-hidden` on candle stack) inside `.altar__candles`; JS builds real buttons or attaches behavior. If JS is on, buttons replace spans quickly; avoid flicker. Spec: JS hydrates 12 buttons; the initial HTML includes 12 decorative `.candle` spans + noscript note. Fine.

### 7.2 Candle anatomy and states

Each candle button contains (all decorative spans `aria-hidden="true"`):

```
   .candle__halo     warm radial glow behind flame (opacity 0 → 1 when lit)
   .candle__flame    two-layer teardrop: outer amber #E9B96E→#D98A35, core #FFF3D0;
                     border-radius 50% 50% 50% 50% / 62% 62% 38% 38%; rotate slight
   .candle__wick     dark 1px × 8px line, visible when unlit
   .candle__wax      ivory cylinder: horizontal gradients for roundness, melted lip,
                     slight taper, uneven top; unlit slightly desaturated/dimmer
   .candle__dish     brass holder: 1px rim + soft elliptical shadow
   + shared warm light pool on the rail (one layer per candle or a single stage glow)
```

- **Unlit:** no flame/halo; wick visible; wax ivory but quiet (`filter: saturate(.85) brightness(.82)`); small contact shadow. Candle still looks touchable.
- **Hover (fine pointer):** wax warms, dish rim catches gold; show a faint ember hint (`halo` at .18) but no flame — so hover doesn’t read as “lit.” Cursor pointer.
- **Focus-visible:** two-tone focus ring around the candle button; ensure the ring is visible against ink-1000 and the warm glow; don’t rely on flame. The button’s hit box is the full candle + dish, min 44×44px, ideally ~56×136px.
- **Lit (`aria-pressed="true"`):** flame visible + animated; halo on; warm light pool grows; wick glows; wax `brightness(1)` and slightly warmer rim; dish rim gold. Flame animation: 3–4s gentle sway/scale, 2.2–3.4s opacity flicker (<3 Hz), different delays per candle; transform/opacity only. Use `transform-origin: 50% 100%`. No heavy blur; a `box-shadow` on flame is okay if not animated; animate a separate halo layer’s opacity/scale instead.
- **Extinguished:** flame/halo fade out ~220ms; wax dims; no layout shift. Status announces.
- **Complete (all 12 lit):** `.altar.is-complete`: stage glow intensifies, rose window brightens, rail warms, blessing appears, optional 12–16 embers drift up once, tally gold, small “The vigil is complete.” line. See §7.5.
- **Reduced motion:** no flame sway/flicker animation; flame still visibly present as static teardrop; halo static; no embers; short opacity transitions only (≤120ms) or instant; completion still shows full glow/rose/blessing.
- **Contrast:** candle/flame is decorative; state is conveyed by flame presence + `aria-pressed` + tally + status. Ensure the button focus ring and dish rim have ≥3:1 against the dark stage where they are the control affordance. Unlit wax should still be visible (ivory on ink) — don’t make unlit candles nearly black.
- **No hover-only text**; no tooltip needed. If adding a candle number, keep it visually hidden or tiny below the dish; not required; the pressed/label conveys number.

### 7.3 Interaction, copy, and state

| State | User action | Visual | Tally | Status (`aria-live="polite"`) |
|---|---|---|---|---|
| Initial, none lit | load, no storage | 12 unlit; quiet altar; blessing hidden; reset disabled (`aria-disabled`) | `00 / 12` | “No candles are burning yet. Light one, and leave a small prayer in the dark.” |
| Lit N of 12 (1–10) | click a candle or “Light the next candle” | flame + halo + wax warm; glow grows with count; `.altar` gets `data-lit="N"` | `NN / 12` | “Candle N is lit. X candles remain.” (singular “1 candle remains.”) |
| 11 lit | — | warm glow almost full | `11 / 12` | “Candle 11 is lit. One candle remains.” |
| All 12 lit | 12th candle / light-next | `.is-complete`; rose ignites; blessing; optional embers; light-next labeled “All twelve are burning” + aria-disabled | `12 / 12` | “All twelve candles are burning. The vigil is complete.” |
| Extinguish one | click a lit candle | flame/halo out; glow steps down; `.is-complete` removed | `NN / 12` | “Candle N is out. X candles are burning.” (singular) |
| Reset (from any >0) | click Reset altar | all flames out; stage quiet; storage cleared; focus stays on reset | `00 / 12` | “The altar is dark again. Twelve candles wait to be lit.” |
| Restored complete | load, storage has 12 lit | complete state rendered immediately; no embers/chime replay; blessing visible | `12 / 12` | “All twelve candles are burning. The vigil is complete.” |
| Storage unavailable | any | works in-memory; copy still says “on this device” (acceptable; optionally add “for this visit”) | works | same; no error shown |

- **“Light the next candle”** lights the lowest-numbered unlit candle (1→12). It should skip lit candles if the user mixed manual clicks. If all are lit, it is a no-op with `aria-disabled="true"`; label switches to “All twelve are burning.” On click, keep focus on the button. Update `data-lit` on the altar for optional CSS count-driven glow (or compute via class thresholds `lit-1`…`lit-12`).
- **Candle click** toggles that candle; label constant “Candle N of 12”; `aria-pressed` true/false; live status as above. If a user rapidly clicks, state remains consistent; no debounce needed but avoid double-firing pointer + click.
- **Reset** clears all 12; only enabled when >0. Confirm? No modal; immediate reset with clear status is fine. After reset, storage key cleared or zeros written.
- **All-lit payoff** (must feel earned, not noisy): warm radial glow expands from the rail (`opacity .4 → 1`), rose window rises to ~.55 opacity, halo ring behind stage becomes visible and rotates once slowly (60s), blessing fades up, tally gold, optional 14–18 tiny embers rise over 6–8s and fade; optional single soft chime **only if the Hymn toggle is currently on** (never start audio automatically). No confetti, no modal, no page flash, no loud sound. The completed state persists on reload (without replaying embers).
- **Copy:** keep “Keep the Vigil”, “Light the next candle”, “Reset altar”, “Praise the Apostle.”; status wording above. Use numerals `03 / 12` visually; ensure aria-live spells counts in words. Don’t call it a “game” or “combo”; no “You did it!”—use reverent completion.

### 7.4 Persistence

- Key: **`flandre-sanctuary-candles-v2`** (what the current `app.js` already uses). Store a sorted JSON array of lit candle indices (`[0,3,7]`, values 0–11) — this is compact and survives adding/removing candle visuals better than twelve booleans; the current code already does this. Validate: parse in `try/catch`, ensure `Array.isArray`, keep only integers 0–11, dedupe, sort; if invalid, treat as all dark and overwrite only after the next change (don’t throw). (An earlier draft used `flandre.candles.v1` with 12 booleans; there is no need to migrate if the current key is already shipped.)
- On load: read state, set classes/aria, update tally/status, add `.is-complete` if 12; do not run the all-lit celebration animation on restore (use `.is-restoring` for one frame or skip embers when `restored === true`). Honor reduced motion.
- On toggle/reset: write immediately in `try/catch`; quota/security errors are silent; in-memory state still works. Storage is optional; no cookies, no accounts, no prayer text, no tracking. Do not store names or any personal data. Lede says “The flames will remember your visit on this device.”
- Cross-tab sync (nice, cheap): listen for `storage` events for the key; update UI/status without animating embers. Guard against loops.
- Do not expire state; a returning visitor sees their vigil. A “Reset altar” is the explicit clear.
- Test: private mode where localStorage throws; storage disabled; corrupted JSON (`"oops"`, non-array, non-integer/out-of-range entries, duplicates); empty array; all 12 indices; rapid toggles; reload mid-state; cross-tab; all-lit restored.

### 7.5 Accessibility & reduced motion

- `.altar__candles` is `role="group" aria-label="Twelve candles of the altar"` (already in markup); each candle is `<button type="button" aria-pressed="false" aria-label="Candle 1 of 12">`. Do not use `role="switch"`; pressed toggle is clearer for independent candles.
- `#altar-status` is the single `aria-live="polite"` region (already in markup); `#candle-count` is `aria-hidden="true"`. Avoid duplicate announcements from tally and button labels. Keep the live region present at load (not injected) so changes are announced reliably; don’t set `aria-live` on the whole altar (would read the whole copy).
- Keyboard: Tab to each candle (12 stops) and to Light next / Reset. Yes, 12 stops is acceptable; if you want fewer stops, add arrow-key roving tabindex, but independent toggle buttons with 12 Tab stops are simpler and predictable. Space/Enter toggles. Focus ring visible. Keep focus on the activated control; when Light-next reaches 12, use `aria-disabled` (focusable) as described; when Reset becomes disabled at 0, use `aria-disabled` to keep focus if it was there (or move focus to the next candle / light-next; test).
- Touch: candle hit area ≥44×44px; 4×3 grid has enough width at 320px? 4 candles × 44px + 3 gaps × 8px = 200px, fits 280px content; yes. Buttons Light-next/Reset ≥48px tall, full-width under 480px.
- Color/visual: lit state not color-only (flame + pressed + tally + status). Hover is never the only state indicator. Focus ring is two-tone and visible on wax/glow.
- Reduced motion: CSS `@media (prefers-reduced-motion: reduce)` disables flame flicker/sway and embers, makes transitions ≤120ms opacity; JS skips embers, uses no smooth scroll. The all-lit payoff remains: warm glow opacity, rose window opacity, blessing visible, status. Do not remove the flame itself (it is the state); make it static.
- Performance: 12 flames = CSS gradients/pseudo-elements; animate only `transform`/`opacity`; one shared `.altar__glow` opacity layer; avoid blur filters animating; pause embers when offscreen; no timers running constantly except CSS animations (they pause when offscreen? CSS animations continue; use `content-visibility`/IntersectionObserver to pause heavy layers if needed; 12 small flames are cheap).
- Screen reader order: header → tally/status → candles → buttons (matches DOM). The tally (aria-hidden) comes before candles; status after candles. Focus order: header → candles → Light next → Reset. Wait: visually tally/status are after candles; DOM currently `.altar__candles` then tally then status then actions; good. Focus order candles → light-next → reset; status announced when changed. If you add “Light next” before candles visually, keep DOM consistent; don’t.
- `noscript` visible; no-JS static candles decorative, buttons don’t render/are hidden, message shown; grid still looks composed.

### 7.6 No-JS / failure behavior

- With JS off: 12 decorative unlit candle elements render (or a static SVG/illustration of the rail), `#altar-status` shows “Lighting the candles requires JavaScript.”? The markup has a `<noscript>` paragraph; keep it unobtrusive under the rail. Hide the action buttons and tally? The tally could show `00 / 12`; action buttons without JS would be dead — hide `.altar__actions` under `.no-js`; hide the real `<noscript>` message? Keep the `<noscript>` note and hide dead controls. Blessed state impossible without JS; fine.
- If JS throws before init: static altar with message; don’t show 12 empty buttons; ensure initial HTML is composed.
- Storage failure does not break candle interaction.
- Optional audio chime: guard `audio && !audio.paused`; never start audio from the altar.

---

## 8. The Apostle, The Vow, The Chronicle, Footer, and the ribbon

### 8.0 The Apostle — the warm dark room

**Purpose:** after the threshold, the visitor meets the person. This is the only section where the artwork is a **portrait on an altar** rather than a gallery object, and the prose should feel like a short, carefully edited life of a saint — specific, restrained, and a little tender. It must not read like a wiki entry or a fan gush.

**Layout (≥960px):** a 5/7 split inside the 1200px container. Left: the framed featured portrait (`featured-skin.jpg`, official maid attire) at ~440–480px wide, 4:5, with a halo ring offset behind it, four 1px gold corner brackets, a warm lamp glow behind the upper right, and a caption plaque below (not over the image). Right: kicker + section title + lede (or header spans full width above the grid; either works, but keep the portrait aligned to the first paragraph, not to the kicker). Under the grid: the fact ledger at full width (8 facts, 4×2). On <960px: header → portrait (max-width 420px, centered or left) → lore → pullquote → tenets (stacked or 3-col if ≥600) → facts (2-col; 1-col at 320px if labels wrap awkwardly).

**Portrait treatment:** the featured artwork is the official skin “If Love Is a Sin, Thou Art Forgiven” — warm umber/cream, black maid dress, white apron. It is the warmest image in the site and the counterweight to the cool hero. Frame it like a reliquary panel: `--parchment-50` matte 10px, 1px `rgba(210,170,99,.45)` border, 2px radius, corner brackets at 18px, a soft `0 30px 80px rgba(0,0,0,.5)` shadow, and a very low warm radial behind it (`--glow-warm`, opacity .5) so it looks lit by a lamp. The halo ring sits behind/offset (not on the face): `width: 118%; left: -9%; top: -8%; opacity: .32;` static (no hero-style spin; this room is still). Keep the image uncropped in composition: `object-position: 50% 28%` in a 4:5 frame. No hover zoom on the portrait; it is not a gallery card. Caption plaque below: small `The Forgiven Attire` eyebrow (Manrope 700, 10px, gold-500), title “If Love Is a Sin, Thou Art Forgiven” (Cormorant italic 22–26px, ivory-100), artist line “NAM YO · Azur Lane / Bilibili Wiki ↗” (Manrope 12px, ivory-400; link to source; 44px target). This is also where the official art gets its visible credit outside the gallery.

**Lore block:** three short paragraphs max (current copy is close; edit lightly). First paragraph gets the gold dropcap (`::first-letter`, ~4.4em, Cormorant 500, float left, line-height .78, padding right .12em). Body `--fs-lore`, `--ivory-200`, max 66ch, `text-wrap: pretty`. Keep the facts accurate and humble: Vichya Dominion special-plan ship; a young apostle who reveres the Commander; she praises, serves, and would offer her life; even play is sacred duty; another feeling stirs beneath. Do not invent backstory, ship history, or dialogue. Use one italic emphasis per paragraph at most; keep the official “Even play…” phrasing either here as a short pull quote or in The Vow, not verbatim in both places. If both appear, paraphrase one. The small print “translated from Japanese” belongs in the pull-quote citation.

**Pull quote** (inside the text column, after paragraph 2 or 3): 1px gold left rule, Cormorant italic 26–32px, ivory-100, max 34ch, quote mark optional; citation Manrope 600 10–11px uppercase ivory-400. Example: “Even play she treats as sacred duty — yet deep in her heart, another feeling is already stirring.” — Official character introduction, translated from Japanese. No boxed card; let it breathe with 32–48px vertical margin.

**Tenets:** three columns under the text (or after the lore on mobile), numbered with Cormorant roman numerals in gold, hairline top rule, title Cormorant 600 24–28px, one-line Manrope description. Use the existing three: **I Praise** — “She praises you.”; **II Serve** — “She serves you.”; **III Offer** — “She would not hesitate to offer her life.” These are an editorial distillation of the official character setting; label the group “The three vows of the apostle” for screen readers (`aria-label` already present) and keep the copy short. Hairlines between columns on desktop; stack with hairline separators on mobile; no filled cards.

**Fact ledger (The Record):** 8 `<dt>/<dd>` pairs in a 4×2 grid (2-col mobile): Name (MNF Flandre · 弗兰德尔 · フランドル), Faction (Vichya Dominion), Hull (Alsace-class battleship · Plan 1), Rarity (Priority Ship · PR6), Artist (NAM YO), Voice (Kyoka Moriya · 守屋亨香), Debut (13 July 2023), Attire (“If Love Is a Sin, Thou Art Forgiven” · Dec 2023). Style as a dark ledger, not e-commerce spec cards: transparent or `--ink-850` at 55%, 1px top rule gold-25%, generous padding 20–24px, `dt` Manrope 700 10px uppercase 0.18em gold-500, `dd` Cormorant 500 19–22px ivory-100 with 1.35 line-height; CJK inline at .9em in the CJK stack (ivory-300), `lang` attributes, never bolded heavily. Optional tiny gold corner tick top-left on each cell. Hover: none (static). On mobile, 2 columns; allow the Attire value to wrap rather than clip; at 320px, consider 1 column if Name/Attire wrap ugly. Add a small end mark (fleur) after the ledger or a hairline closing the section. No progress bars, rarity stars, or game-stat numbers unless verified (skip displacement/speed unless the lead wants a ship-spec footnote; don’t fake precision).

**Section surface:** `--ink-950` with a subtle `--ink-900` radial top-left, warm `--glow-warm` behind the portrait at ~10–15% opacity, rose window at top-right at opacity .06–.10, grain. Kicker `I · THE APOSTLE`; title “A Faith That Wears Wings” (italic “Wears Wings” in gold-300); lede 1–2 lines, ivory-300, max 54ch. Keep the section’s light warm and low; the bright room comes next.

**Mobile:** portrait first after the header, with margin; caption; lore; pull quote; tenets stacked; facts 2-col. Dropcap must not orphan the first line at 320px; test and reduce dropcap to 3.6em if needed. Portrait image `loading="lazy"` (below fold) and dimensions 1000×1500; ensure no CLS from the halo/ornament. The halo and brackets are `aria-hidden`; the portrait alt is the asset-plan alt.

**Copy check for this section:** current lore says “She came to the dock in July 2023 as a battleship of the sixth Priority Ship program… haloed rigging… saint.” Keep “special-plan ship,” “apostle,” “PR6,” “July 2023,” “Alsace-class”; “saint” is shrine framing and okay once, but don’t call her canonically a saint. “Her white coat and haloed rigging” is supported by the official art. Avoid “she was built” for a paper design; “came to the dock” is fine in-game language.

### 8.1 The Vow — a litany, not a carousel

```
DESKTOP                                         MOBILE
┌───────────────────────────────┐  ┌──────────┐  ┌──────────────────────┐
│ “                             │  │ “        │  │ “                    │
│  MNF Flandre is preparing    │  │  Do you  │  │  featured quote      │
│  her maiden voyage …          │  │  still…  │  │  attribution         │
│  — Azur Lane Official (EN)    │  │  — Dec   │  │  quote 2             │
│    8 July 2023                │  │  2023    │  │  quote 3             │
│                               │  │  quote 3 │  │  quote 4             │
└───────────────────────────────┘  └──────────┘  └──────────────────────┘
```

- **No carousel, no auto-advance, no tabs.** Four quotes shown as a **litany**: one monumental featured quote on the left (7 columns), three smaller quotes stacked on the right (5 columns), all visible. On <960px, they stack in order (featured first). Static = no-JS safe, no focus management, no disappearing content, and the section reads like a page from a missal.
- If the approved quote set changes (see table below), update the section lede to match: the current “a debut, a confession, a small penance, and a promise” will no longer describe the four voices literally. Suggested lede: “Four lines from the official record — a welcome, a penance, a commission, and the heart beneath them.” Keep “English translations are marked where the original is Japanese or Chinese.”
- Background: `--ink-950` with a large violet radial at top-right (`--violet-700` at 40–55% opacity), a faint crimson-600 glow at bottom-left (~20%), and a huge rose-window watermark at right (`opacity: .08`). Optional 1px gold hairline across the section behind the quotes. No card borders or boxes; quotes sit directly on the dark field, separated by hairlines and air. Use generous vertical padding (120–160px desktop).
- Quote mark: Cormorant `“` at 120–160px, `--gold-400`, opacity .55, positioned top-left, `aria-hidden="true"`; text starts below/next to it. Featured quote Cormorant italic 46px desktop / 26px mobile, ivory-50, max 28ch, `text-wrap: balance`; stacked quotes 26px desktop / 20px mobile, ivory-200, max 44ch. Citations: Manrope 600 11–12px uppercase `0.14em`, ivory-400, with a 24px gold hairline above; source detail (e.g., “Azur Lane Official (EN) · 8 July 2023”) on a second line in Manrope 500 11px, ivory-400. If the quote is a translation, say so in the citation (e.g., “translated from Japanese; translation ours”); add one small note at the bottom of the section: “Translations are our own unless noted.” No “share” buttons.
- Hover on a quote: no gimmick (maybe the quote mark warms from gold-400 to gold-300); quotes are not links. Keep the section quiet.
- **Copy integrity** — use this approved set (or let the lead substitute verified copy):

| Slot | Text | Attribution | Notes |
|---|---|---|---|
| Featured | “MNF Flandre is preparing her maiden voyage and she will grace your dock in the near future, Commander.” | Azur Lane Official (EN) · 8 July 2023 | Exact official EN key-visual line; source link in `asset-plan.json` (`official-keyvisual`). **Recommended replacement for the current featured quote.** |
| Stack 1 — The Penance | “Do you still like me… even though I can’t perform my sacred mission…?” | Azur Lane Official (EN) · December 2023 | Exact EN skin release line (normalize `...` to `…`). Don’t shorten the ache. |
| Stack 2 — The Commission | “Battleship Flandre, at your service. Flandre is your ship, your subordinate, your servant. Please give Flandre your orders.” | In-game acquisition line · translated from Japanese; translation ours | The current “Your will be done, Commander…” is a paraphrase/translation, **not** a verified official EN debut line. Either relabel it as a translation or use this line. |
| Stack 3 — The Character | “She praises you, serves you, and would not hesitate to offer her life. Even play she treats as sacred duty — yet deep in her heart, another feeling is already stirring.” | Official character introduction · translated from Japanese; translation ours | This is the thematic thesis; it can also be paraphrased in The Apostle’s lore, but avoid printing it verbatim twice on the same page. |

- The mobile menu’s “Your will be done, Commander.” is unverified; replace it with **“Praise the Apostle.”** or **“Ora pro nobis.”** (`lang="la"`). “L’Apôtre de la Grâce,” “Sanctuaire de l’Apôtre,” “hagiography,” “Sanctuaire,” “Ora pro nobis” are shrine framing, not official quotes.
- Avoid exclamation marks and emoji in quotes; preserve the official text’s punctuation aside from typographic ellipsis/apostrophe normalization. If the lead has exact official EN wording, it wins over this table; mark translations honestly.
- ARIA: if a tabbed quote selector is ever introduced (against recommendation), use a proper `role="tablist"` with roving tabindex, ArrowLeft/Right/Home/End, `aria-selected`, `aria-controls`, `role="tabpanel"` and `aria-labelledby`; hide panels with `hidden`; don’t use tabs merely for styling. The current static litany needs none of this.

### 8.2 The Chronicle

```
DESKTOP                                          MOBILE
┌───────────────────────────────┐  ┌────────────┐  ┌─────────────────────┐
│ 08 JUL 2023 ── The Apostle  │  │ Sources &  │  │ 08 JUL 2023          │
│   Is Announced                │  │ Further    │  │ The Apostle Is       │
│ 13 JUL 2023 ── Joins the Dock│  │ Reading    │  │ Announced            │
│ DEC 2023    ── Maid attire   │  │ ── link    │  │ 13 JUL 2023          │
│ 2026        ── Shrine raised │  │ ── link    │  │ ...                  │
│                               │  │ ── link    │  │ Sources (stack)      │
└───────────────────────────────┘  └────────────┘  └─────────────────────┘
```

- **Timeline** (left 7 cols; horizontal on desktop, single column): vertical 1px gold hairline with small diamond/fleur nodes; date block in Cormorant 600 (`08`, `JUL`, `2023`; “Anno” in small Manrope above `2026`) at 36–48px, gold-300; body title Cormorant 600 24–28px ivory-100; copy Manrope 14–15px ivory-300 max 52ch; hairline separators between items, not cards. Keep 4 items:
  1. **08 July 2023** — The Apostle Is Announced (official ship introduction; young apostle, winged rigging, even play as sacred duty).
  2. **13 July 2023** — MNF Flandre Joins the Dock (PR6 opens; Alsace-class battleship; the Commander’s ship, subordinate, servant).
  3. **December 2023** — “If Love Is a Sin, Thou Art Forgiven” (maid attire; the “Do you still like me…” line). Use “December 2023” unless the lead confirms 28 December from the official maintenance notice; month precision is safer and matches the asset plan.
  4. **2026** — This Shrine Is Raised (20 relics, 11 fan artists, one apostle, 12 candles). “Anno 2026” in Latin as a decorative stamp.
  - `<time datetime="2023-07-08">`, `2023-07-13`, `2023-12`, `2026`; never mark up vague dates as exact. No invented dates/events.
- **Sources aside** (right 5 cols, sticky at ≥1100px with `top: calc(var(--nav-h) + 2rem)`): 6 rows from current markup: Azur Lane Official Site; Azur Lane Wiki (Bilibili); Moegirlpedia; Azur Lane Official (X); Azur Lane Official (EN); Safebooru Character Wiki. Each row: label Cormorant 20–22px ivory-100, description Manrope 12px ivory-400, arrow; 1px top border rgba gold .16; hover border gold, arrow nudges 3px, background ink-850; min-height 56px, full row link, external `target="_blank" rel="noopener noreferrer"`. No sticky on mobile.
- Background: `--ink-900 → --ink-950`; faint rose window watermark at left or center; no new imagery. Keep the section compact (~80–120px padding) so it reads as the archive after the vigil.
- Copy note: “Hagiography” is editorial framing; fine in the title. Sources note: quotes reproduced for commentary; translations marked and ours unless noted. Avoid asserting a “canon” beyond the official profile.
- If the timeline is ever given a horizontal scroll on mobile, ensure all items are reachable without hover; default to stacked.

### 8.3 Footer and credits

- **Surface:** `--ink-1000`, thin gold hairline at top, giant rose-window SVG watermark bottom-right at 4–6% opacity, no imagery. Generous bottom padding; safe area inset for mobile.
- **Top row:** brand block left (crest 64px, script “Praise the Apostle.” in Pinyon gold-200, tagline Manrope 13px ivory-400) and footer nav right (5 section links + “Return to the Summit”; two columns on desktop, one on mobile; min 44px rows; hover gold; `aria-current` not needed). On mobile, stack brand → nav grid → credits → legal → bottom.
- **Artwork Credits `<details>`** (`#artwork-credits`): keep native `<details>` for no-JS. Summary row: “Artwork Credits” Cormorant 22px ivory-100; meta “20 works · official art & fan artists” Manrope 12px ivory-400; plus/minus indicator rotates; summary min-height 56px, full row, focus ring; hover background ink-850. When open, render **all 20** rows in two columns (one on mobile): `01 · Title — Artist · Source ↗`; official works grouped first with their source labels; fan works with artist names and source/post links exactly from `asset-plan.json`; no dead links. Include hero credit (`fan-yu_hydra.jpg`, yu_hydra, Pixiv) and featured portrait credit (NAM YO / Bilibili Wiki). Optional small “Fonts: Cinzel Decorative, Cormorant Garamond, Manrope, Pinyon Script (SIL OFL)” and “Ornaments: original SVG; audio: [source/license]” lines. If audio is generated via Web Audio, note “Ambient hymn synthesized in-browser.”
- **Legal copy:** fan-made, non-commercial; *Sanctuaire de l’Apôtre* is unofficial; Azur Lane and its characters © Manjuu, Yongshi, Yostar; MNF Flandre design by NAM YO; fan artworks belong to their artists, shown with credit and source links for fan appreciation; no affiliation/endorsement; quotes reproduced for commentary, translations marked and ours where noted; artists may request credit adjustment/removal via the source link. Keep 2 paragraphs max, Manrope 12px/1.65 ivory-400, max 80ch, no walls of all-caps.
- **Bottom row:** “Built with devotion · Anno 2026” (`lang="la"` on Anno? mark “Anno 2026” `lang="la"`), “Ora pro nobis” (`lang="la"`; fix current `lang="fr"`) with fleur marks, “Back to the summit ↑” link. Hairline above; flex wrap; on mobile stack with 12px gaps. The to-top floating button appears after ~600px scroll, 44px, gold hairline, hidden under reduced motion? It can remain; no bounce.
- **Credits are not a dumping ground:** they are part of the experience. Style them with the same care as the gallery; a visitor who loves an image should be able to find the artist in one click from both the lightbox and the credit list.

### 8.4 The marquee / ribbon

- A single 48–56px band between hero and Apostle: ink-1000, 1px gold hairlines top and bottom, content duplicated twice for a seamless loop; Manrope 600–700 11–12px uppercase `0.2em`, gold-300, items separated by 6px gold diamond/fleur SVG (not `✦` emoji-dependent dingbat; if keeping the character, give it a `.marquee__star` font-size/opacity treatment and verify it doesn’t render as emoji).
- Content: “Praise the Apostle” · “MNF Flandre” · “Vichya Dominion” · “Priority Ship PR6” · “If Love Is a Sin, Thou Art Forgiven” · “Ora pro nobis” (`lang="la"`). Keep it to these six; no new claims.
- Animation: `translateX(0 → -50%)` over 60–80s linear infinite; duplicate group is `aria-hidden="true"`; add the existing `.sr-only` one-line summary outside. Pause on hover/focus? It’s non-interactive and aria-hidden; pausing on hover is optional and can feel nice (`animation-play-state: paused`), but don’t make it a link. Pause when offscreen (`IntersectionObserver` toggles `.is-paused`) to save paint. Reduced motion: no animation; show one static group centered or left-aligned, wrap if needed; hide duplicate group; keep sr-only summary.
- This ribbon is the only place where repetition is decorative; keep it quiet and thin. No glowing border, no gradient rainbow, no ticker-news vibe.

---

## 9. Motion

### 9.1 Principles

Motion should feel like **candlelight and heavy doors**, not a product demo: slow ease-outs, short distances, low opacity, no bounce, no rubber-band, no spin, no scroll-jacking. Motion is for arrival (hero), revelation (sections), touch (hover/focus/candle), and a single earned celebration (all twelve lit). Everything else is still.

- Animate **transform and opacity only** (plus color/border-color for hovers). Do not animate `width`, `height`, `top`, `left`, `box-shadow`, `filter: blur()`, or large `background` gradients. Use pseudo-elements/opacity layers for glows.
- Durations: micro 180–250ms; reveals 550–700ms; hero entrance 750–900ms; ambient loops 16–160s. No easing longer than 900ms except the halo (160s) and marquee (60–80s).
- Easing tokens: `--ease-out: cubic-bezier(.22,.61,.36,1)`; `--ease-lux: cubic-bezier(.16,1,.3,1)`; `--ease-in-out: cubic-bezier(.65,0,.35,1)`; no `cubic-bezier` overshoot/bounce.
- Max 5–6 staggered items per reveal group; 55ms per letter only for the wordmark; 60ms per card max.
- CSS-first; JS only for pointer/scroll/state. All non-essential motion disabled under `prefers-reduced-motion: reduce`.
- Content is never hidden waiting for animation: default state without JS or reduced motion is **visible and final**.
- No preloader, no intro curtain, no “enter site” click, no audio gate, no horizontal scroll. No auto-advancing anything.
- Respect `prefers-reduced-transparency` where supported: solid header/overlay fallback; `backdrop-filter` is sugar.

### 9.2 Page-load choreography

The hero sequence is specified in §5.6. Page-level rules:

1. **No loader.** HTML and CSS should paint text and image immediately; fonts swap. The hero image is preloaded and `fetchpriority="high"`; the wordmark is the only large text animation.
2. **Above-the-fold content never waits for JS.** The hero entrance is pure CSS (gated on `prefers-reduced-motion: no-preference`); wordmark letters, script, subtitle, lead, buttons, stats, scroll cue animate in ≤1s; if the image is slow, the graded background (`--ink-1000` + violet radial) still looks intentional behind the text.
3. **Header** fades in over ~250ms; at top it is transparent with a top scrim; after ~32–40px of scroll it transitions to glass (`background: rgba(7,8,10,.82)`, `backdrop-filter: blur(14px) saturate(125%)`, 1px bottom hairline). Do not auto-hide it on scroll down; no jumpy show/hide.
4. **Reveals start only as sections enter**; no global stagger that delays below-fold content.
5. **Ambient layers** (grain, halo, motes) begin after first paint and pause offscreen; they never block interaction.
6. **First visit vs return:** no differing load animations; don’t replay all-lit embers on reload (see §7.4).
7. **Set `window.__flandreReady = true`** when init completes for a failsafe; if init fails, remove the `js`/`is-enhanced` classes within ~1.8s so content and gallery remain visible (see §10.7).

### 9.3 Scroll reveals

Current markup already uses `data-reveal` on section heads, portrait, facts, quote blocks, altar, etc. Use it intentionally.

- CSS initial state (scoped so JS failure cannot hide content): `html.is-enhanced [data-reveal] { opacity: 0; transform: translate3d(0, 18px, 0); }` and `.is-visible { opacity: 1; transform: none; transition: opacity 650ms var(--ease-out), transform 650ms var(--ease-out); }`. Add `transition-delay: calc(var(--reveal-i, 0) * 55ms)` for grouped items, capped at 4.
- JS: add `is-enhanced` once IO is wired; create one `IntersectionObserver` with `threshold: 0.12–0.18` and `rootMargin: "0px 0px -8% 0px"`. On intersect, add `.is-visible`, unobserve. Any element already in the initial viewport on load should reveal immediately (do not wait for scroll); however, avoid animating the hero (no `data-reveal` on hero content) so LCP text is stable.
- Do not wrap the whole page in reveal containers; reveal text blocks, figures, facts, quote cards, altar, timeline items (stagger), sources; not the lightbox, not footer legal (keep footer visible). Max 5 items per group.
- If IO is unsupported, show everything immediately. If reduced motion, reveal immediately (CSS override or JS check).
- Anchors: clicking a nav link to a section whose content hasn’t been revealed should still scroll to the right place; `scroll-margin-top` + reveal on intersect. Do not use `display:none` for hidden reveal states.
- Do not reveal opacity on the gallery cards after filtering with the same mechanism; filters use their own quick fade. Keep initial cards visible on load if JS hasn't marked them; if cards are below fold, a subtle reveal is optional. Simpler: no scroll-reveal on gallery cards (they’re the content; let them appear).
- No scroll-triggered pinning, horizontal scroll, or scrubbers. If using `content-visibility: auto`, verify IO still fires and anchor positions remain correct; test before keeping.

### 9.4 Parallax, ambient motion, hover micro-interactions

| Effect | Where | Spec | Off when |
|---|---|---|---|
| Hero image parallax | `.hero__media` wrapper | Up to `-32px` desktop / `-16px` mobile across hero travel; `rAF`; only transform; cache hero height; stop when hero out of view; no `background-attachment: fixed`. | `prefers-reduced-motion`, width <960px (or keep tiny 10px mobile), touch? keep desktop only. |
| Halo rotation | Hero `.hero__halo` | 160s linear infinite rotate; no JS. | Reduced motion: static. |
| Rose window | Hero/section watermarks | Static; opacity only; no spin. | — |
| Motes | `#hero-motes` | 22 desktop / 12 mobile CSS spans; drift 16–30s; opacity .12–.55; pause/hide when offscreen or `document.hidden`; `aria-hidden`. | Reduced motion; offscreen. |
| Hero glows | `.hero__glow` | Optional 18s opacity/scale drift; low opacity; avoid filter blur animation; can be static. | Reduced motion. |
| Cursor glow | `#cursor-glow` | 420px radial gold at ~6–8%; follows pointer with lerp via rAF; only `(hover:hover) and (pointer:fine)`; hide on light Relics section, when pointer leaves, and after 2.5s idle; pointer-events none; no custom cursor image. | Touch, reduced motion, light section. |
| Scroll progress | `#scroll-progress-bar` | 2px gold gradient at very top; `transform: scaleX(progress)`; rAF; aria-hidden; no layout read from DOM each frame (use `documentElement.scrollHeight` cached & updated on resize). | Reduced motion: keep progress but no smoothing; JS failure: hidden. |
| Nav scrolled state | header | Toggle `.is-scrolled` after 32–40px; background/hairline/blur; no height jump >4px (or keep height constant). | — |
| Active nav | nav links | IO on sections; set `aria-current="location"` and gold underline/dot; no hover-only; update after scroll settles. | — |
| Nav link hover | links | 1px gold underline draws from left (`scaleX 0→1`, 200ms); arrow nudge 3px. | Touch (no hover). |
| Button hover | buttons | Primary lightens gradient + warm bloom + arrow nudge; ghost fills 8% gold; active translateY(1px); focus ring. | Touch. |
| Gallery card hover | `.relic` | Image scale 1.03, matte border warms, chip fades in, shadow deepens, title gold; 350–450ms; no tilt. | Touch; reduced motion: color/opacity only (no scale), or instant. |
| Candle hover | `.candle` | Wax warms; faint ember halo (no flame until lit); cursor. | Touch; reduced motion static. |
| Candle flame | `.candle[aria-pressed="true"]` | 2.2–3.4s opacity/scale sway, staggered delays; transform-origin bottom; <3Hz. | Reduced motion: static flame. |
| All-lit embers | `.altar.is-complete` | 14–18 tiny embers rise/fade once over 6–8s; then stop; optional chime if Hymn on. | Reduced motion: none; on reload: none. |
| Quote/card entrance | Vow | Simple reveal; no hover motion on quotes. | Reduced. |
| Lightbox | dialog | Backdrop fade 180ms; image fade 180ms from .96 scale; caption fade; swipe slide 180ms. | Reduced: instant/≤100ms, no scale/slide. |
| Mobile menu | overlay | Fade backdrop 220ms; links stagger 35ms; panel clip/slide optional (≤300ms); no bounce. | Reduced: instant. |
| Filter change | gallery | New cards fade/translate 8px, 180ms, stagger ≤60ms, max 6. | Reduced: instant. |
| To-top | button | Fade/translate 6px after 600px; smooth scroll with reduced-motion guard. | Reduced: instant scroll. |
| Marquee | ribbon | 60–80s linear loop; pause offscreen/hover; no interaction. | Reduced: static. |

**Hover media query:** wrap all hover-only transforms in `@media (hover:hover) and (pointer:fine)`. Touch devices still get focus/active states and labels; never hide information behind hover. Do not disable `:focus-visible` on touch.

**Micro-copy feedback:** focus ring + arrow nudges are the feedback; avoid toast notifications, ripples, or particle bursts on buttons. The only “celebration” is the completed altar.

### 9.5 Ambient audio (“Hymn”) toggle

The header already has a sound toggle with on/off icons and a label “Hymn.” **The current build synthesizes the hymn with Web Audio (no audio file); that is a valid, zero-asset implementation and should be kept unless it sounds thin.** Keep it optional and honest.

- **Content:** a restrained 30–48s-feeling loop — low organ/pad drone with one distant bell or chime, no vocals/lyrics, no melody that announces its loop, no thunder/rain cliché. The current synth uses a pad plus sparse chime notes; if it sounds too bright or busy, lower the upper partials, slow the LFO, and let the chime ring out. If you prefer a file: 30–48s seamless loop, −24 to −20 LUFS, ≤350 KB MP3/OGG. Do not hotlink. Credit the source/license in footer credits if external; if synthesized, note “Ambient hymn synthesized in-browser.”
- **Default:** off. Never autoplay. Do not restore “playing” on page load (autoplay policies + surprise); always start off, even if the user played last visit.
- **Lazy:** do not fetch/instantiate audio until first click. `<audio loop preload="none" src="assets/audio/hymn.mp3">` or lazy `new Audio()` / AudioContext on click.
- **Toggle behavior:** click → fade volume from 0 to ~0.16 over 1.2s (ramp, not a jump), start; set `aria-pressed="true"`, update `aria-label` to “Hymn playing. Pause ambient hymn.”, toggle icon state, label text remains “Hymn” (or change to “Hymn on” if space; not required). Second click → fade to 0 over 1.0s, pause, `aria-pressed="false"`, label “Hymn off. Play ambient hymn.” Do not reset currentTime to 0 on pause; resume where it left off. Use `audio.play()` promise `.catch()`; handle failure by reverting pressed state and showing a quiet disabled/hidden control.
- **Interaction with altar:** if audio is playing when all 12 candles are lit, play one soft chime (optional, ≤1.5s); if audio is off, do not start it. Fade any chime under the hymn.
- **Visibility:** optionally reduce volume slightly when the tab is hidden (`visibilitychange`), or keep playing; do not auto-pause/resume in a surprising way. If pausing on hidden, resume only if it was playing and the page is visible again; guard autoplay rejection.
- **Failure fallback:** if the audio fails to load or `play()` rejects, revert to off, set label “Hymn unavailable” and `aria-disabled="true"` or hide the button (`hidden`) so there is no dead control. Since the control exists in DOM from the start, hiding shifts the header actions; acceptable.
- **Accessibility:** real `<button type="button" aria-pressed>`, label starts “Hymn off. Play ambient hymn.”; icons `aria-hidden`; 44px target; visible focus ring; no hover-only label; state not conveyed by icon alone. The label “Hymn” is visible; the full action is in the accessible name. Keep it out of the tab order? No — it’s a real control; keep it focusable. Screen reader announces pressed state.
- **Reduced motion:** audio behavior is unchanged (audio is not motion), but no visualizer; if you add level bars, keep them static under reduced motion.
- **If no audio is delivered:** hide the toggle before paint (`.sound-toggle[hidden]` or class) rather than shipping a dead button; update header layout accordingly. This is acceptable for v1.

### 9.6 Performance budgets

Measure on a mid-tier phone / throttled Lighthouse (Slow 4G, 4× CPU), and on the actual built site.

| Budget | Target |
|---|---|
| LCP (p75, mobile) | ≤ 2.5s (hero image + headline) |
| CLS | ≤ 0.05 (ideally ≤ 0.02) |
| INP | ≤ 200ms |
| TBT | ≤ 200ms |
| Initial transfer (HTML + critical CSS + JS + fonts + hero, no lazy gallery) | ≤ 700–850 KB |
| Hero image | ≤ 220 KB desktop (2400×1350), ≤ 160 KB mobile (1200×1500); preloaded with media, `fetchpriority="high"` |
| Fonts | 191.7 KiB total available; preload ≤ 2 faces; don’t load unused weights |
| CSS | ≤ 35 KB gzipped (one file, no framework) |
| JS | ≤ 25 KB minified + gzipped (vanilla, no libraries; 0 dependencies) |
| Gallery thumbnails (all 20, lazy) | Target ≤ ~1.2 MB total (current JPG set ≈1.4 MB, acceptable); each 25–120 KB; full images only on open |
| Lightbox full image | 150–450 KB; preload only ±1 |
| Requests above fold | HTML, fonts.css+2 fonts, styles.css, app.js, hero, ornaments (inline or few), favicon — avoid dozens of small images |
| Frame rate | 60fps during scroll/hover; no long tasks >50ms on load; animations compositor-friendly |

**Techniques**

- One CSS file, one deferred JS file; no frameworks, no polyfills, no icon fonts, no analytics unless requested. Inline only the tiny `no-js` toggle + failsafe.
- Preload hero with media; add `imagesrcset`/`imagesizes` only if using srcset; if you switch hero to WebP/AVIF, update preload `type` and href; don’t preload both formats. Preload at most two fonts; add `crossorigin`.
- `<img>`: `srcset`/`sizes` for gallery; `loading="lazy"` + `decoding="async"` below fold; `fetchpriority="low"` on low rows if desired; never lazy-load the hero. Dimensions/aspect-ratio reserve space.
- Use WebP q78–84 for gallery/full; progressive JPEG for hero (or AVIF/WebP with fallback). Strip EXIF/metadata; sRGB; no upscaling.
- `content-visibility: auto` + `contain-intrinsic-size` on below-fold sections (Apostle, Relics, Vow, Chronicle) can cut initial layout cost, but test anchor jumps, lightbox, IO reveals, and search/find; if anything misbehaves, drop it. Never on the hero.
- `contain: layout paint` on cards/candles; `isolation: isolate` on sections with blend modes; avoid global `* { will-change }`; apply `will-change: transform` only to elements actively animating (or not at all; modern browsers handle transform layers).
- Animate transform/opacity; avoid `backdrop-filter` on large scrolling areas (header only, and only once scrolled; lightbox overlay once); provide solid fallbacks for browsers without it.
- Motes: CSS-only spans, max 22 desktop/12 mobile; pause offscreen via IO; no timers per particle.
- Parallax: one passive scroll listener + rAF, no layout reads; cache hero rect (resize/scroll), update one transform; cancel rAF when offscreen.
- Audio: lazy; fade via `requestAnimationFrame` or `AudioParam` ramps; don’t create AudioContext until click (autoplay policy / CPU).
- Event delegation for 20 cards and 12 candles; no per-card scroll listeners; one IO for reveals, one for nav, one for hero pause.
- Use `passive: true` for scroll/touch listeners; debounce resize with rAF; avoid forced synchronous layout in handlers.
- Cache: static assets with long `Cache-Control` if hosting allows; immutable filenames optional. Keep local assets local; no external fonts/CDNs/trackers.
- Test with CPU/network throttling, low-end Android/iPhone; check Safari (backdrop-filter, 100svh, sticky, `<details>`), Firefox (scrollbar-color, accent), Chrome; ensure 60fps on hero scroll.

### 9.7 `prefers-reduced-motion` matrix

Implement both CSS and JS checks; do not rely on CSS alone for JS-generated animation.

| Feature | Reduced-motion behavior |
|---|---|
| Hero wordmark/letter/CTAs entrance | Visible immediately; no translate/fade (or a single ≤120ms opacity fade). |
| Hero image scale | Static, no scale animation. |
| Halo rotation, glows, rose | Static. |
| Motes | Not generated (JS checks matchMedia) or hidden via CSS. |
| Marquee | No scroll; static single group, centered/left; duplicate hidden. |
| Scroll reveals | All content visible immediately; `[data-reveal]` opacity 1/transform none; JS adds visible without transition. |
| Parallax | Disabled (no transform beyond base). |
| Cursor glow | Disabled/not created. |
| Scroll progress | Still shown (information), updated without smoothing. |
| Nav/scroll | `scroll-behavior: auto`; no smooth scroll for anchors/to-top. |
| Card hover/scale | No scale/lift; color/border changes only (≤120ms) or instant. |
| Filter reflow | Instant; no stagger. |
| Lightbox | Instant open/close or ≤100ms opacity; no scale/slide; swipe snaps; strip scroll auto. |
| Mobile menu | Instant show/hide; no stagger/translate. |
| Candle flames | Static flame/halo; no flicker/sway. |
| All-lit payoff | Static warm glow/rose/blessing; no embers, no ignition scale; status still announced; optional chime unchanged. |
| Audio | Unaffected (no visualizer). |
| To-top | Instant scroll. |

Also honor **`prefers-reduced-transparency: reduce`** (solid header/overlay, no blur) where supported, and **`prefers-contrast: more`** (stronger hairlines, remove grain or reduce to .02, darker scrims). **Forced colors:** ensure text/borders/focus survive; gradient-clipped wordmark must fall back to `color: CanvasText` or `--gold-200`; SVG stroke should use `currentColor` where possible; add `@media (forced-colors: active) { .button, .filter-btn, .candle, .relic__frame { border: 1px solid ButtonText; } .hero__title { color: CanvasText; background: none; } }`.

---

## 10. Responsive & accessibility

### 10.1 Breakpoints and responsive behavior

| Width | Name | Nav | Hero | Gallery | Altar | Apostle / Vow / Chronicle |
|---|---|---|---|---|---|---|
| 320–479 | Small mobile | Brand + Hymn + Menu (64px header); menu full-screen | Title 44px; buttons stacked full-width; stats 2×2; lead 15px | 1 col, 4:5; wide 16:10; labels below; gaps 24–28 | 4×3; controls stacked; 44px targets | Single column; facts 1–2 col (use 2 col ≥360 if comfortable; 1 col at 320); timeline date above body |
| 480–719 | Large mobile | Same | Title 46–60px; buttons can sit side-by-side if ≥520; stats 2×2 | 1 col; gaps 28 | 4×3; buttons side-by-side if fit | Single column; facts 2 col |
| 720–959 | Tablet | Still mobile menu (≤1023) | Title ~95px; content max ~56%; stats 4-across if ≥840, else 2×2 | 2 cols, 4:5; wide full-width 16:10; dense fill | 6×2 | Stacked; facts 2–4 col; timeline stacked; sources below |
| 960–1023 | Small laptop | Mobile menu (≤1023) | Desktop composition; title 112–120px; stats 4-across | 2 cols | 12×1 may be tight at 960; use 6×2 until 1100, or 12 with gap 8 if fits | Two-column Apostle/Vow/Chronicle at ≥960 (check measure); sources aside below until 1100 |
| 1024–1199 | Laptop | Full nav (verify fit at 1024; if cramped, switch nav at 1100) | Desktop | 2 cols | 12×1 from ~1100 or 6×2 | Two-column; sticky sources at ≥1100 |
| 1200–1439 | Desktop | Full nav | Desktop | 3 cols; wide span 2 | 12×1 | Two-column, 7/5; sticky sources |
| ≥1440 | Large desktop | Full nav | Title capped 148px; content 1200px centered | 3 cols, container 1200 | 12×1, stage capped 1040 | 1200 container, generous margins; no expansion of measure |

- Test **320, 360, 375, 390, 414, 480, 600, 720, 768, 834, 960, 1024, 1180, 1200, 1366, 1440, 1920** widths; portrait and landscape phones; 200% browser zoom; text spacing override (WCAG 1.4.12): no clipped/overlapping text if letter/line/word/paragraph spacing is increased.
- **Mobile-first CSS**; fluid type `clamp()`; avoid fixed heights on text containers; `min-width: 0` on grid/flex children; `overflow-wrap: anywhere` for long URLs/credit labels where needed (not body copy); `img, svg { max-width: 100%; height: auto; }` except explicitly sized ornaments.
- **Hero safe area:** use `env(safe-area-inset-top/bottom)` for header/menu/lightbox; `100svh` with `100vh` fallback; avoid `100dvh` jitter; allow hero to grow on short landscape screens.
- **Sticky sources** only ≥1100px; no sticky inside transform/animation containers.
- **Reduced motion / no-JS** behaviors can change layout; test both at 375 and 1440.

### 10.2 Mobile navigation pattern

- Breakpoint: primary nav visible ≥1024px (or 1100px if 1024 crowds; test all links + Hymn toggle). Below that: brand + Hymn toggle + menu toggle in a 64px fixed header; nav links hidden.
- **Pattern:** full-screen overlay menu (`#mobile-menu`) sliding/fading over the page, with a deep ink field, faint rose-window watermark, oversized numbered links (I–V), fine gold hairlines, and a closing benediction (“Praise the Apostle.” / “Ora pro nobis” — verify `lang="la"`). Keep the header visible above the menu so the brand and the same menu toggle (now an X) remain available.
- **Behavior:** click toggle → set `aria-expanded="true"`, `aria-controls="mobile-menu"`, update `aria-label` to “Close menu”, remove `hidden` on menu, add `.is-open`; set `inert` on `main`, footer, to-top, lightbox; lock body scroll with scrollbar compensation; move focus to the first menu link (or keep focus on the toggle? Better: move focus into the menu — first link — while keeping the toggle as the close control; focus trap must include header brand/toggle + menu). Trap focus within `[header, menu]`; Escape closes; clicking a link closes (restore focus to toggle, then let hash scroll; optionally focus target heading with `tabindex="-1"`), clicking backdrop? The overlay fills the screen; close button/toggle and Escape are enough. Restore focus to the menu toggle on close. Body scroll restored; no scroll behind.
- **Visual:** links Cormorant 600 34–44px, ivory-100, numbered in gold Cormorant 20px, 1px hairline between rows, min-height 64px, hover/focus gold; stagger 35ms on open; no parallax/scroll-jacking; menu fits 320×568 (allow scroll if needed; `overflow-y:auto`; `padding-bottom: env(safe-area-inset-bottom)` + benediction). Menu z-index below header (header 100, menu 90) so the toggle is visible; overlay covers content below.
- **Current DOM:** `#menu-toggle` already has `aria-expanded`/`aria-controls`/`aria-label`; `#mobile-menu` is `hidden` and has nav + footnote. Add `role="dialog" aria-modal="true" aria-label="Site menu"` (or use `aria-label` on the nav; if adding dialog, make sure the header remains reachable — or treat header+menu as one dialog; simpler to use a `<div>` with `role="dialog"` and include the toggle in the trap; test with a screen reader). Hide `#mobile-menu` under `.no-js`.
- **No-JS fallback:** `.no-js .menu-toggle { display: none; }`, `.no-js .sound-toggle { display: none; }`; at <1024px show the primary nav as a wrapping row under the brand inside the header (header height auto, position sticky/fixed with solid ink background); ensure links are reachable and the skip link works. The footer nav is an additional fallback. Add this rule set early; don’t leave mobile no-JS users with no nav.
- **Active section:** same IO/aria-current logic as desktop; menu links close on click; don’t leave `aria-current` on a hidden nav.
- **Hymn toggle on mobile:** keep it accessible in the header (label may be visually hidden below 480px, but accessible name must include “Hymn” and state; 44px target). If audio isn’t delivered, hide it.

### 10.3 Touch targets, focus, and reading order

- Target sizes: minimum **44×44px** for all interactive controls; aim 48px for primary buttons/lightbox controls/filters/candles; 8px minimum spacing between adjacent targets (candles may be closer visually but their hit boxes must not overlap; use the full button box). Inline text links are exempt but keep them identifiable (underline on hover/focus; do not rely on color alone).
- Candle buttons: full candle + dish = hit area; 12 in a row with gap ≥8px; on mobile 4×3, each column ~70px, hit box ≥48px. Light-next/Reset ≥48px tall; full-width under 480px.
- Gallery cards: entire card is a link; target far exceeds 44px; labels clickable as part of the link. Filter chips 44px tall. Strip thumbs 44px+. Footer links min 44px rows; nav links in header 44px hit area; footer credit rows 48px.
- **Focus order:** skip link → header brand → nav links → Hymn → menu toggle (or brand → Hymn → menu on mobile) → hero CTAs → art credit → scroll cue → main sections in visual/DOM order → footer → to-top → lightbox only when open. DOM order must match visual order; avoid CSS `order` reordering of focusable elements (if you use `order` for the meta row, verify tab order). No positive `tabindex`. Add `tabindex="-1"` to `<main id="main">` for the skip link target.
- **Skip link:** first focusable element in body; visible on focus (top-left, gold fill/ink text, 44px, z-index above header); href `#main`; focus moves to main; no layout shift (position fixed/absolute off-screen until focus). Keep its label “Skip to content.”
- **Headings:** one `h1` (hero FLANDRE; `<h1 aria-label="FLANDRE">` with letters `aria-hidden` is fine). `h2` per section (Apostle, Relics, Vow, Sanctuary, Chronicle; footer credits can use h2/h3 if desired). `h3` for tenets, facts title, card titles, timeline items, sources title, lightbox title. Don’t skip levels; don’t use headings just for size. The lightbox `h2` is inside the dialog and labelled by `aria-labelledby`; fine.
- **Landmarks:** `<header>`, `<nav aria-label="Primary">`, `<main>`, `<section aria-labelledby>`, `<footer>`, `<aside aria-labelledby="sources-title">`; only one `main`; skip link targets it. Mobile menu nav has `aria-label="Mobile"`; footer nav `aria-label="Footer"`. Use `aria-label` on the lightbox dialog. Do not put `role="banner"` on a div; use semantic elements.
- **Scroll & focus:** clicking a hero CTA or nav link scrolls; after hash navigation, the target section should be reachable by keyboard; focus isn’t automatically moved by anchors, but tab order continues from the target. For skip link, focus main. Do not steal focus on scroll or reveal. When closing the lightbox/menu, return focus to the trigger. After reset/all-lit, keep focus on the control; don’t move focus to a non-interactive status.
- **Zoom/reflow:** 200% zoom at 1280px must reflow to roughly tablet/mobile behavior without horizontal scroll (except the intentional mobile gallery filter scroll); text spacing overrides must not clip; no fixed heights on quote/lede/status containers except min-height for stability.
- **Images:** `max-width:100%`; hero `<img>` decorative (`aria-hidden` on media, alt="") because the same work appears in the gallery with a full alt; see §10.5.

### 10.4 ARIA patterns

**Dialog (lightbox)**

- Keep `role="dialog" aria-modal="true" aria-labelledby="lightbox-title"` (already present). Add `aria-describedby` pointing to a concise description or omit (caption is long); ensure the title is populated before focus moves.
- Use `inert` on `header`, `main`, `footer`, `#to-top` while open (or `aria-hidden="true"` only if not containing focus and not the dialog; `inert` is better because it also removes from tab order). Do not set `aria-hidden` on an ancestor of the focused element.
- Focus trap as §6.4; `Escape` closes; focus returns to trigger; background scroll locked. If using native `<dialog>` with `showModal()`, the browser handles trap/Esc/backdrop/inert semantics; adapt CSS/JS accordingly, but keep the same focus-return behavior. (Current custom dialog is fine; no need to rewrite.)
- Ensure the dialog is not `hidden` when an element inside is focused; when closed, `hidden` removes it from the tab order.
- Backdrop click closes; clicks inside caption/stage do not; guard drag.
- `aria-live="polite"` on a dedicated status node for image changes; counter visible. Error text can be `role="alert"` (one-time) or live.
- Prev/next have `aria-label`; strip buttons have labels; “View original”/“Safebooru post” have discernible names and external-link arrow aria-hidden.

**Filters**

- `role="group" aria-label="Filter artworks by category"`; toggle buttons with `aria-pressed="true|false"`. Do not use `role="tab"` unless you implement tablist/panel semantics; these are filters, not tabs.
- Counts are part of the button name (“Fan Art 11”); active state is `aria-pressed` + styling (fill/dot), not color alone.
- `#gallery-status` is `role="status" aria-live="polite"`; update with “Showing 11 fan artworks.”; don’t update on every card. Keep count text stable; hidden cards use `hidden` so they leave the accessibility tree. Filter animations don’t hide cards from AT after the animation.
- Focus remains on the filter button after click; keyboard Tab reaches filters; no roving tabindex needed for toggle buttons.

**Tabs (conditional)**

- The Vow is a static litany; no tabs. If the lead later adds a tabbed selector, use the WAI-ARIA Tabs pattern: `role="tablist"` with `aria-orientation`; each `role="tab"` has `aria-selected`, `aria-controls`, `id`, and roving `tabindex` (0 on active, -1 on others); each panel `role="tabpanel"` with `aria-labelledby` and `tabindex="0"` when it contains no focusable elements; ArrowLeft/Right (or Up/Down for vertical), Home/End move selection; activation on focus (automatic) is fine; panels hidden with `hidden`. Don’t use tabs for filters; don’t leave `role="tab"` without a tabpanel.
- Mobile menu uses disclosure (`aria-expanded`, `aria-controls`) + dialog semantics, not tabs. Artwork Credits is a native `<details>` disclosure; no custom ARIA needed; don’t override its keyboard behavior. To-top is a button with `aria-label="Back to top"`.

**Live regions**

- Three polite regions max: `#gallery-status`, `#altar-status`, lightbox announcement. Keep them in DOM at load, visually hidden where appropriate; update only with relevant text. Audio toggle state is conveyed via `aria-pressed` and name; no live region required. Don’t make `#hero-motes`, marquee, or decorative ornaments announced (aria-hidden).
- Candle tally `aria-hidden`; counts in status words. Gallery counts in button names + status. Lightbox count visible and announced on change.

**Other**

- Hymn button: `aria-pressed`, full action label, icon hidden; error state disabled/hidden. Sound-toggle icons use `aria-hidden`.
- Scroll progress, cursor glow, grain, halo, rose, motes: `aria-hidden="true"`; grain decorative; don’t make them focusable.
- Menu toggle: `aria-expanded`, `aria-controls="mobile-menu"`, label `Open menu`/`Close menu`; icon bars aria-hidden; 44px.
- `#to-top`: `hidden` until threshold; 44px; label; not part of the dialog trap.
- Art credit link: accessible name includes artwork title + artist + “on Pixiv” + opens new tab; arrow `aria-hidden`. On cards, alt + visible label; avoid redundant aria-label hiding text.

### 10.5 Image ALT policy

- **All content images have meaningful alt text.** Use the alt strings from `research/asset-plan.json` for the 20 works (both thumbnails and lightbox use the same alt; full and thumb alt can match). The alt describes the artwork, not the artist (artist is in the visible label/caption). Captions are separate; don’t stuff keywords or “image of.”
- **Exception to review:** `apostle-at-rest` in the asset plan says “dark, dramatically angled fan illustration”; the raw asset is actually high-key bright periwinkle. After visual QA, revise to something accurate such as: “Fan illustration of Flandre sitting with her knees drawn up in a sunlit blue-violet hall, her white coat and red ribbon catching the light.” Keep the caption and title as-is. This alt is used for gallery item 10 and lightbox.
- **Hero:** the current markup marks `.hero__media` `aria-hidden="true"` and the `img` `alt=""`. This is acceptable and recommended **because the same artwork appears in The Relics as item 10 with a full alt and caption**, and the hero copy carries the subject. Keep alt="" and aria-hidden to avoid a duplicate long announcement at the top; the hero credit link names the artwork and artist. If you prefer the hero to be informative, remove `aria-hidden` from the media and set the full alt (and accept duplication); don’t leave a meaningful image with empty alt and unhidden.
- **Featured portrait:** alt from asset-plan for `skin-forgiven` (“Official skin artwork of Flandre in a black maid dress and white apron.”), with caption “If Love Is a Sin, Thou Art Forgiven”; decorative halo/corner brackets are `aria-hidden`.
- **Decorative images:** ornaments (`crest.svg`, `rose-window.svg`, `halo-ring.svg`, `fleur.svg`), icon SVGs, marquee stars, arrow icons → `alt=""` + `aria-hidden="true"` (or inline SVG with `aria-hidden`). Empty alt only for decorative; never for the 20 works or featured portrait.
- **Cards:** `<img alt="...">` + visible title/artist. If you add `aria-label` to the link, it must include title + artist (or don’t add one; let the content name it). Avoid double “Image:” announcements.
- **Lightbox:** `#lightbox-img` gets `alt` from the item before/when the image loads; error state retains the alt/caption while showing the error text and source link; clear src/alt when closing? Not required; avoid stale content flash by setting alt synchronously with title/caption.
- **Background/decorative art:** section rose watermarks are CSS/SVG decorative, aria-hidden; don’t describe them. Marquee has an sr-only summary.
- **Social:** `og:image:alt` = “Flandre, the little apostle of the Vichya Dominion.”; ensure `og.jpg` is the hero crop 1200×630, with the subject and wordmark if possible; keep text legible; don’t use a mismatched image.
- **Artists’ names:** visible labels; source links with accessible names like “View The Apostle at Rest by yu_hydra on Pixiv (opens in a new tab).”

### 10.6 Contrast, color, focus, zoom, forced colors

- Follow §2.3 strictly. Recheck: gold-600 on parchment (4.38) is not normal text; gold-600 on ink (3.96) not normal body; crimson-500 on ink (3.37) not text; umber-500 only meta; ivory-400 minimum for dark meta; no ivory on parchment; no umber on ink.
- Check over images: only hero text sits over art, with the left/bottom scrims in §5.3; verify against the brightest pixel under each text block at 1440, 1024, 768, 390. Lightbox caption is on overlay/ink, not on art.
- Don’t rely on color alone: active filter (fill + dot + aria-pressed), lit candle (flame + pressed + count), error (text + icon), links (underline on hover/focus; in body copy use a subtle underline or gold color + underline), focus (two-tone ring).
- Focus visible everywhere; never remove the outline without the two-tone replacement. Focus ring may be clipped by `overflow:hidden` on cards/candles; ensure offset fits or set `overflow: visible` / add padding. Test keyboard Tab through entire page.
- Text resize: 200% zoom, 320px reflow, WCAG 1.4.12 spacing (line-height 1.5×, letter-spacing .12em, word-spacing .16em, paragraph spacing 2× font size) — no loss of content/function; status min-height may grow; allow it.
- High contrast / forced colors: see §9.7; add borders, fallback text colors for gradient text, ensure icons/focus visible; consider `forced-color-adjust: none` only on decorative gold hairlines (or let them auto-adjust; test). `prefers-contrast: more`: stronger hairlines, reduce grain, darker scrims.
- Color-scheme: site is dark-only (`<meta name="color-scheme" content="dark">`); the Relics parchment is a surface, not a light theme. Keep form controls/scrollbars dark-aware; no auto dark-mode invert.
- Links: avoid removing underlines from inline body links; in prose, use a 1px gold underline with offset and thicker on hover/focus. Button-like links are exempt if styled clearly. External links use `target="_blank" rel="noopener noreferrer"` and an aria-hidden ↗ icon plus accessible text.
- Selection/focus colors are specified; verify in forced-colors mode.

### 10.7 No-JS and resilience

- **Static-first gallery and credits:** 20 cards + credit list baked into HTML; all visible with JS off; `.no-js` hides filters, lightbox, to-top, cursor glow, scroll progress, sound toggle, menu toggle; cards open full images; gallery status says “Showing all 20 artworks.”; static note replaces filter bar. If JS rendering is retained, add `<noscript>` fallback with all 20 links/thumbs.
- **Navigation:** `.no-js` mobile nav fallback (wrapping primary nav under brand); footer nav always available; skip link works.
- **Candle altar:** static unlit candles + `<noscript>` message; hide dead controls/tally if needed; the section still reads as a composed altar. No-JS visitors can’t light candles; acceptable and explained.
- **Hero:** CSS-only intro; no hidden content when JS is off; if animations are gated on `.js`, ensure default visible. Since inline script adds `.js`, prefer gating hero entrances on `@media (prefers-reduced-motion: no-preference)` only, with final state as base CSS (`opacity:1; transform:none`) and animations layered on; if `.js` is missing, animations may still play (fine) or be disabled — content must remain visible.
- **Reveals:** only hide `[data-reveal]` under `html.is-enhanced`; app.js adds `is-enhanced` on successful init. If app.js fails, add a failsafe that removes `js`/`is-enhanced` and unhides; verify no-JS and JS-error states.
- **Credits:** native `<details>`; no JS. Footer nav works. External links work.
- **Audio:** hidden/disabled without JS; never a dead button.
- **JavaScript errors:** wrap init sections in try/catch (gallery, lightbox, altar, audio, nav); a failure in audio must not break the candles; a failure in parallax must not break lightbox; one missing image must not break filters. Use a global `window.__flandreReady` after init; log errors quietly in dev.
- **Local storage:** try/catch everywhere; corrupted data resets gracefully; no uncaught errors. Storage unavailable still allows candle toggles.
- **Offline/asset failure:** fonts fallback; images have fallback; missing audio hides toggle; missing ornament should degrade without broken icons (set width/height and alt=""); missing hero should leave a styled ink/violet hero, not a white gap (background on `.hero`).
- **Prefers-reduced-motion / contrast / transparency:** covered in §9.7; test with OS settings and DevTools emulation.

### 10.8 QA checklist

- [ ] **Content/story:** section order, nav labels, numbering, “Enter the Relics” fix, quote attributions verified, translations marked, “Ora pro nobis”/“Anno 2026” `lang="la"`, CJK names `lang` correct, “Flandre Scarlet” header fixed, all 20 images with correct titles/artists/categories/counts, credits list has 20 entries and source links match asset-plan.
- [ ] **Visual:** hero subject visible and face-safe at 1440/1180/1024/768/390/320; title doesn’t collide; scrims readable; gold not flooding; gallery rows fill; labels aligned; candle rail centered; all-lit state beautiful; Vow typography not clipped; no accidental pure white or neon.
- [ ] **Contrast:** sample text pairs with a contrast checker; hero text over image; light room; focus ring on every surface; error/success; active filters; disabled states; placeholder/meta.
- [ ] **Keyboard:** Tab through entire page; skip link; menu trap/escape/restore; filter buttons; lightbox open/Esc/arrows/Home/End/Tab trap/close/restore; candle toggles; Light-next; Reset; audio; credits; back-to-top. No focus loss when state changes.
- [ ] **Screen reader (NVDA/VoiceOver):** headings/landmarks; image alts; card labels; filters status; lightbox announcement/counter/alt; candle pressed states/status/tally not duplicated; credits; external links; `lang` changes.
- [ ] **Mobile/touch:** no horizontal scroll (except filter strip); menu usable 320×568; lightbox swipe + buttons; candles ≥44px; buttons full-width; safe areas; orientation.
- [ ] **Reduced motion:** emulate; verify hero, marquee, reveals, parallax, motes, cursor glow, lightbox, flames, embers, scroll behavior; content visible immediately; all-lit payoff still works.
- [ ] **No-JS:** disable JS; hero readable; mobile nav fallback; all 20 cards visible + open full images; filters hidden; credits open; altar message; no dead buttons.
- [ ] **JS failure:** block app.js; or throw an init error; content visible, filters hidden, no stuck opacity-0; failsafe works.
- [ ] **Storage:** private mode/denied; corrupted key; all lit persisted; reload; reset; cross-tab; no errors.
- [ ] **Image failure:** block a thumb, a full image, hero, featured; fallbacks; no broken icons; counts/labels intact.
- [ ] **Performance:** Lighthouse mobile (LCP/CLS/INP/TBT), transfer sizes, fonts count, no long tasks, 60fps scroll/hover/candle, lightbox open, no layout shift from reveal/filter/strip.
- [ ] **Links:** every source/post/credit link correct; external rel; no 404 assets; favicon/og; no console errors; HTML validity; heading order; unique IDs.
- [ ] **Zoom:** 200% at 1280; text spacing override; 320 reflow; large text; forced colors.

---

## 11. What makes it feel expensive — 10 cheap, high-impact details

1. **The hairline liturgy.** Replace every default border with a 1px warm rule: `linear-gradient(90deg, transparent, rgba(210,170,99,.55), transparent)` or a 1px `rgba(210,170,99,.38)` border. Use a double rule (1px gold + 8px gap + 1px at 25%) under section headers, a tiny centered diamond/fleur break in the middle, and matching hairlines on fact cards, candle rail, timeline, and footer. Cost: CSS. Payoff: immediately reads as *drawn by hand*, not “card UI.” Never use pure `#FFD700`; the warmth and falloff are the luxury.

2. **Grain and paper tooth.** Add one fixed, non-animated grain layer (`pointer-events:none; z-index: var(--z-grain); opacity: .055; mix-blend-mode: overlay`) using a 160×160 SVG feTurbulence data-URI tile; on parchment sections use `opacity:.035; mix-blend-mode: multiply` or keep global soft-light. It kills digital flatness, makes the dark feel like stone/paper, and unifies mismatched fan-art temperatures. No animated grain, no big image. Cost: one data-URI + 4 lines of CSS.

3. **Custom selection, focus, and scrollbar.** `::selection { background: #7F2D3B; color: #FBF6EC; }`; two-tone focus ring (`#FFE7A8` + `#07080A`); thin gold scrollbar (`scrollbar-color: var(--gold-600) var(--ink-1000)`). These are the tiny moments users touch without noticing — and they signal the site was art-directed down to the cursor. Cost: ~10 lines.

4. **Reliquary frames and corner brackets.** Every key image (featured portrait, gallery frames, lightbox image, hero card if any) sits in a 1px hairline frame with 4 short gold L-brackets (12–18px, 1px) at the corners and a soft warm matte; brackets appear on hover/focus for cards and stay on the portrait/altar. Use pseudo-elements or a shared `.frame-corner` pattern (already in markup). Offset the halo ring 12–20px out of register on the portrait. Cost: CSS; payoff: museum object, not thumbnail.

5. **Liturgical numbering and small caps.** Roman numerals I–V as kickers, repeated in the mobile menu and footer; two-digit `01–20` on relics; `03 / 12` tally; uppercase Manrope labels at 10–12px with 0.18–0.22em tracking, paired with Cormorant titles in Title Case. Use real small-caps (`font-variant-caps: all-small-caps` or letter-spaced uppercase only for short labels), never all-caps paragraphs. Tabular numerals for counts and dates (`font-variant-numeric: tabular-nums`). Cost: type styles; payoff: a coherent order, like a breviary.

6. **Asymmetric editorial composition and negative space.** Use 5/7 portrait/text splits, a 7/5 Vow, a 7/5 Chronicle, an off-grid kicker hanging into the left gutter on desktop, one intentional short row in the gallery, and generous 120–160px section padding. Don’t center every heading; don’t fill every gap. Let the Sanctuary breathe (empty dark around 12 small flames). Cost: grid choices; payoff: confidence and calm.

7. **Drop caps, hanging quotes, smart punctuation.** A gold Cormorant drop cap on the first lore paragraph; oversized decorative quote marks with hanging punctuation where supported; curly apostrophes and quotes (`’ “ ”`), real em dashes (`—`), ellipses (`…`), non-breaking spaces in `MNF Flandre`, `NAM YO`, `PR6`; `text-wrap: balance` on headings and `pretty` on paragraphs; no widows in the featured quote. Include correct `lang` attributes (fr/la/ja/zh). Cost: content discipline; payoff: editorial sophistication readers feel but can’t name.

8. **One light source per room.** Give each section a single motivated light: hero periwinkle window (cool); Apostle warm portrait glow; Relics daylight (the only bright room); Vow violet/crimson dusk; Sanctuary candle pool; Chronicle ember. Use one or two low-opacity radials per section, a faint rose watermark (opacity .06–.14), and graded images — not glows on every card. When all 12 candles are lit, the light *changes*: rose window brighter, rail warm, blessing gold. Cost: 2–4 gradients per section; payoff: cinema and meaning.

9. **A bespoke 1px SVG ornament kit.** `crest.svg` (monogram F + halo/crown), `rose-window.svg` (12-petal tracery), `halo-ring.svg` (broken double ring + 8 nodes), `fleur.svg` (simple Vichya/French fleur), `star.svg`/diamond for the marquee, `favicon.svg` (simplified crest on ink). All use 1–1.25px `--gold-400` strokes (or currentColor), no fills except tiny diamonds; consistent geometry; `aria-hidden`. This is what separates a designed shrine from a font-and-emoji theme. Cost: 5 small SVGs; keep each <6 KB; no raster ornaments.

10. **Restrained tactile motion and considerate scrolling.** 200ms underline draws, 3px arrow nudges, a 1.03 card zoom, a gentle candle flicker, a 1.2s audio fade, and 650ms reveals — nothing bouncy; `scroll-padding-top: calc(nav + 1.5rem)` so anchors never hide under the header; `scroll-margin-top` on sections; focus never hidden by sticky nav; reduced-motion gives an equally composed static site. Add a 2px gold scroll-progress hairline and an optional 420px cursor glow at 6% on fine pointers. Cost: CSS + a little rAF; payoff: the page feels expensive because it never rushes or fights you.

**Bonus micro-details (free if the above is done):** a 14px gold `Artwork: yu_hydra ↗` credit near the hero; a thin 1px inset highlight on the gold button; a tiny “I–V” monogram repeated in the footer; `loading` shimmer replaced by a thin gold arc; the numbers in the timeline set in Cormorant with old-style/tabular alignment; the scroll cue line pulsing once every 2.4s (not bouncing); the candle tally `/ 12` set smaller and lower; the `:focus-visible` ring wrapping a candle in gold with a dark inner edge.

---

## 12. Implementation notes

### 12.1 CSS custom properties (copy-paste ready)

Scope light-room tokens on `.section--relics`; keep focus/selection/global tokens on `:root`. Adjust names to match the builder’s conventions, but keep the values and relationships. Hexes are canonical from §2.

```css
:root {
  color-scheme: dark;

  /* ---- ink surfaces ---- */
  --ink-1000: #07080A;
  --ink-950:  #0B0B11;
  --ink-900:  #101018;
  --ink-850:  #16151E;
  --ink-800:  #1D1B27;
  --ink-700:  #2A2635;
  --ink-600:  #3B3648;

  /* ---- ivory / parchment / umber ---- */
  --ivory-50:  #FBF6EC;
  --ivory-100: #F4EBDD;
  --ivory-200: #E7D9C4;
  --ivory-300: #D2C1A8;
  --ivory-400: #B3A38A;
  --ivory-500: #93856F;
  --parchment-50:  #FBF7EF;
  --parchment-100: #F4EEE2;
  --parchment-200: #E9E0CF;
  --parchment-300: #D9CDB8;
  --umber-900: #221D1A;
  --umber-800: #332B25;
  --umber-700: #4A3F36;
  --umber-600: #625447;
  --umber-500: #7A6A5A;

  /* ---- gold ---- */
  --gold-100: #F9EDCE;
  --gold-200: #F1DDAE;
  --gold-300: #E4C583;
  --gold-400: #D2AA63;
  --gold-500: #B58B49;
  --gold-600: #8D682F;
  --gold-700: #63481F;

  /* ---- crimson / violet ---- */
  --crimson-200: #F2B9BC;
  --crimson-300: #E28D94;
  --crimson-400: #C9626E;
  --crimson-500: #A8414F;
  --crimson-600: #7F2D3B;
  --crimson-700: #561D28;
  --violet-200: #D6D4EC;
  --violet-300: #B8B5D8;
  --violet-400: #8E8AB8;
  --violet-500: #696592;
  --violet-600: #48436D;
  --violet-700: #2F2A4C;
  --violet-800: #1C1933;

  /* ---- state / focus / selection ---- */
  --success-300: #A9D3B0;
  --success-600: #2F5E3A;
  --error-300:   #F2A6A0;
  --error-400:   #E07C78;
  --error-600:   #7F2D3B;
  --focus-ring:  #FFE7A8;
  --focus-edge:  #07080A;
  --selection-bg: #7F2D3B;
  --selection-fg: #FBF6EC;

  /* ---- semantic defaults (dark rooms) ---- */
  --bg-page: var(--ink-1000);
  --bg-section: var(--ink-950);
  --bg-raised: var(--ink-850);
  --text-strong: var(--ivory-50);
  --text-body: var(--ivory-200);
  --text-muted: var(--ivory-400);
  --text-faint: var(--ivory-500);
  --accent: var(--gold-300);
  --accent-muted: var(--gold-500);
  --accent-deep: var(--gold-600);
  --hairline: rgba(210, 170, 99, .34);
  --hairline-strong: rgba(210, 170, 99, .58);
  --rule: linear-gradient(90deg, transparent, rgba(210,170,99,.55) 18%, rgba(210,170,99,.75) 50%, rgba(210,170,99,.55) 82%, transparent);

  /* ---- type ---- */
  --font-display: "Cinzel Decorative", Cinzel, "Trajan Pro", "Times New Roman", serif;
  --font-serif: "Cormorant Garamond", "EB Garamond", Georgia, "Times New Roman", serif;
  --font-sans: "Manrope", "Avenir Next", "Segoe UI", system-ui, sans-serif;
  --font-script: "Pinyon Script", "Snell Roundhand", "Edwardian Script ITC", cursive;
  --font-cjk: "Noto Serif SC", "Noto Serif JP", "Songti SC", "STSong", "SimSun", "Yu Mincho", "Hiragino Mincho ProN", "Source Han Serif SC", serif;

  --fs-wordmark: clamp(2.75rem, 12.4vw, 9.25rem);
  --fs-script: clamp(1.75rem, 3.2vw, 2.75rem);
  --fs-hero-sub: clamp(1.25rem, 2.1vw, 2rem);
  --fs-h2: clamp(2.25rem, 4.6vw, 4.5rem);
  --fs-h3: clamp(1.35rem, 2vw, 1.9rem);
  --fs-quote: clamp(1.625rem, 3.2vw, 3.25rem);
  --fs-quote-sm: clamp(1.25rem, 1.8vw, 1.625rem);
  --fs-lede: clamp(1.125rem, 1.6vw, 1.5rem);
  --fs-lore: clamp(1.125rem, 1.4vw, 1.375rem);
  --fs-body: clamp(0.9375rem, 0.35vw + 0.8rem, 1.0625rem);
  --fs-caption: clamp(0.75rem, 0.35vw + 0.62rem, 0.8125rem);
  --fs-eyebrow: clamp(0.6875rem, 0.45vw + 0.5rem, 0.75rem);
  --fs-nav: clamp(0.6875rem, 0.45vw + 0.5rem, 0.75rem);
  --fs-btn: 0.75rem;
  --fs-label: 0.625rem;
  --fs-stat: clamp(1rem, 1.2vw, 1.125rem);
  --fs-numeral: clamp(1.75rem, 2.6vw, 2.75rem);

  /* ---- layout ---- */
  --container: 1200px;
  --container-narrow: 760px;
  --container-altar: 1040px;
  --gutter: clamp(1.25rem, 4vw, 4rem);
  --gap-grid: 24px;
  --nav-h: 76px;
  --section-y: clamp(5.5rem, 10vw, 10rem);
  --section-y-tight: clamp(4rem, 7vw, 6.5rem);
  --block-gap: clamp(2.5rem, 5vw, 5rem);
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 48px; --space-8: 64px;
  --space-9: 80px; --space-10: 96px; --space-11: 128px; --space-12: 160px;
  --measure-lore: 66ch;
  --measure-lede: 54ch;
  --measure-quote: 28ch;
  --measure-body: 68ch;

  /* ---- shape / shadow ---- */
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-round: 999px;
  --shadow-card: 0 18px 44px rgba(60, 45, 30, .10), 0 2px 6px rgba(60, 45, 30, .08);
  --shadow-lift: 0 26px 64px rgba(20, 14, 8, .18), 0 4px 10px rgba(20, 14, 8, .10);
  --shadow-button: inset 0 1px 0 rgba(255, 250, 235, .55), 0 8px 24px rgba(0, 0, 0, .35);
  --shadow-glow-warm: 0 0 48px rgba(241, 221, 174, .25);
  --shadow-glow-crimson: 0 0 64px rgba(127, 45, 59, .25);

  /* ---- layers ---- */
  --z-hero-decor: 1;
  --z-content: 2;
  --z-hero-content: 5;
  --z-to-top: 60;
  --z-mobile-menu: 90;
  --z-header: 100;
  --z-progress: 110;
  --z-lightbox: 200;
  --z-grain: 300;
  --z-skip: 400;

  /* ---- motion ---- */
  --ease-out: cubic-bezier(.22, .61, .36, 1);
  --ease-lux: cubic-bezier(.16, 1, .3, 1);
  --ease-in-out: cubic-bezier(.65, 0, .35, 1);
  --dur-micro: 180ms;
  --dur-hover: 250ms;
  --dur-reveal: 650ms;
  --dur-hero: 900ms;

  /* ---- hero art direction (verify crop; adjust per breakpoint) ---- */
  --hero-focus: 64% 44%;
  --hero-focus-mobile: 64% 34%;
  --hero-focus-x: 64%;

  /* ---- gradients ---- */
  --foil: linear-gradient(180deg, #FBF0D6 0%, #F1DDAE 22%, #E4C583 44%, #C69A52 63%, #F2DDAF 82%, #A97936 100%);
  --gold-button: linear-gradient(180deg, #F1DDAE 0%, #D2AA63 58%, #B58B49 100%);
  --gold-button-hover: linear-gradient(180deg, #F9EDCE 0%, #E4C583 55%, #C69A52 100%);
  --glow-warm: radial-gradient(closest-side, rgba(241,221,174,.38), rgba(210,170,99,.14) 42%, transparent 72%);
  --glow-candle: radial-gradient(closest-side, rgba(255,231,168,.55), rgba(210,170,99,.18) 38%, transparent 70%);
  --glow-violet: radial-gradient(closest-side, rgba(72,67,109,.55), rgba(28,25,51,.25) 48%, transparent 75%);
  --glow-crimson: radial-gradient(closest-side, rgba(127,45,59,.32), transparent 70%);
}

/* The one bright room: override semantic surface tokens, not the raw palette. */
.section--relics {
  --bg-section: var(--parchment-100);
  --bg-raised: var(--parchment-50);
  --text-strong: var(--umber-900);
  --text-body: var(--umber-700);
  --text-muted: var(--umber-600);
  --text-faint: var(--umber-500);
  --accent: var(--gold-700);
  --accent-muted: var(--gold-600);
  --accent-deep: var(--gold-700);
  --hairline: rgba(74, 63, 54, .24);
  --hairline-strong: rgba(99, 72, 31, .50);
  --rule: linear-gradient(90deg, transparent, rgba(99,72,31,.38), transparent);
  color: var(--umber-900);
  background: var(--parchment-100);
}

@media (max-width: 1023px) { :root { --nav-h: 64px; } }
@media (max-width: 719px)  { :root { --gap-grid: 20px; --section-y: clamp(4.75rem, 14vw, 6rem); } }
```

**Globals:**

```css
html { background: var(--ink-1000); scroll-behavior: smooth; scroll-padding-top: calc(var(--nav-h) + 1.5rem); scrollbar-color: var(--gold-600) var(--ink-1000); scrollbar-width: thin; overscroll-behavior-y: none; }
body { margin: 0; background: var(--ink-1000); color: var(--text-body); font-family: var(--font-sans); font-size: var(--fs-body); line-height: 1.7; -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
body.is-locked { overflow: hidden; }
::selection { background: var(--selection-bg); color: var(--selection-fg); text-shadow: none; }
:where(a, button, summary, [tabindex]):focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 4px; box-shadow: 0 0 0 2px var(--focus-edge); border-radius: var(--radius-xs); }
img, svg { max-width: 100%; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; scroll-behavior: auto !important; }
  /* Keep state animations meaningful; for transforms/opacity, set final state explicitly where needed. */
}
```

Don’t blindly apply `animation-duration:.001ms` to everything if a candle flame or progress bar needs to remain visible; final-state overrides are safer. Prefer targeted reduced-motion rules. Also note `scroll-behavior: smooth` must be disabled under reduced motion (the snippet above does it).

### 12.2 Spacing, containers, and section rhythm

| Token | 375px | 768px | 1440px | Use |
|---|---|---|---|---|
| `--gutter` | 20px | 30.7px | 57.6px | Section side padding; `width: min(100% - 2*var(--gutter), var(--container))`. |
| `--section-y` | 88px | 88px (clamp min) | 144px | Major section padding-block; Sanctuary gets `+ clamp(1rem, 3vw, 2.5rem)`. |
| `--section-y-tight` | 64px | 53.8px → 64 | 104px | Marquee/footer-adjacent or compact rooms. |
| `--block-gap` | 40px | 38.4px → 40 | 72px | Header-to-content gap. |
| `--gap-grid` | 20px | 24px | 24px | Gallery columns; 20px at tablet. |
| `--space-5` | 24px | 24px | 24px | Card label/internal gaps. |
| `--space-6` | 32px | 32px | 32px | Paragraph/tenet gaps. |
| `--space-8` | 64px | 64px | 64px | Large internal breaks. |

- Content widths: default `--container: 1200px`; altar stage `--container-altar: 1040px`; narrow prose `--container-narrow: 760px` (inside lore columns, not the whole section); hero inner 1200; footer 1200. Set `max-width` on `p`/`blockquote` via `ch` measures rather than shrinking the container.
- Section spacing should **vary**: hero full-height; marquee 48–56px; Apostle ~`var(--section-y)` top/bottom; Relics header top `var(--section-y-tight)` and bottom generous; Vow large top/bottom; Sanctuary largest top/bottom (it should feel like entering a dark chapel: `padding-block: clamp(6rem, 12vw, 12rem)`); Chronicle tighter; footer ~`clamp(4rem, 7vw, 6rem)` top / 2–3rem bottom. No uniform “padding: 80px 0” everywhere.
- The marquee sits directly below hero with no gap; sections don’t use rounded “cards” as full-width wrappers. No diagonal/curved section edges; transitions are hairline + color change.
- Scroll offsets: `scroll-padding-top` on html and `scroll-margin-top` on `section[id]`, headings, and cards if deep-linked; test nav jumps at 375 and 1440.

### 12.3 Z-index layers

| Token | Value | Layer |
|---|---|---|
| `--z-hero-decor` | 1 | Halo, rose, glows inside hero (above image, below content). |
| `--z-content` | 2 | Section content; hero content at 5 (`--z-hero-content`) for motes/vignette ordering. |
| `--z-to-top` | 60 | Floating back-to-top; below header/overlays. |
| `--z-mobile-menu` | 90 | Full-screen menu; **below header** so the toggle/brand stay visible. |
| `--z-header` | 100 | Fixed header; above menu, below lightbox. |
| `--z-progress` | 110 | Scroll progress hairline above header. |
| `--z-lightbox` | 200 | Dialog/overlay; above header/menu/to-top. |
| `--z-grain` | 300 | Global grain over everything including lightbox; `pointer-events:none`. |
| `--z-skip` | 400 | Skip link when focused; topmost interactive. |

- Never use arbitrary `z-index: 9999`. Keep the grain below skip link so the skip link stays crisp; grain over lightbox is intentional film texture. Cursor glow sits at `--z-hero-decor`/1 inside hero or behind content globally; keep pointer-events none. To-top must not overlap lightbox controls; it can be hidden when lightbox is open.
- Sections with blend modes (`isolation: isolate`) contain their own stacking contexts; don’t let glows escape over adjacent sections. Grain and cursor glow are outside sections.

### 12.4 Asset production pipeline (must be completed)

**Current state (updated):** the builder has since produced JPG derivatives: hero 328 KB, hero-mobile 111 KB, featured 257 KB, OG 112 KB, 20 thumbs totaling ~1.4 MB, 20 full images totaling ~4.85 MB, plus 8 ornament SVGs and fonts. That covers launch functionality; the table below is the **target** spec (WebP, tighter hero/featured, 4:5 salon-grid crops if adopted). Prioritize hero/featured weight and format; full images are on-demand so total size matters less. Raw sources are far too heavy to ship directly: e.g. `fan-shishiria.png` 12.4 MB (2100×3100), `fan-nayqws.png` 9.2 MB (2894×4277), `fan-tsuri_pi.jpg` 8.8 MB (3307×4677), `fan-lump_saury.png` 7.1 MB (5544×4635), `official-base-hi.jpg` 3.2 MB (3346×4093), `fan-tokeitaku.jpg` 4.5 MB, hero 794 KB (4096×2304).

| Output | Source | Spec | Target |
|---|---|---|---|
| `assets/images/hero.jpg` | `raw/fan-yu_hydra.jpg` | 2400×1350 (16:9), crop/scale with subject right-of-center; sRGB; progressive JPEG q76–80. Current preload expects this path. | ≤ 220 KB |
| `assets/images/hero-mobile.jpg` | same raw | 1200×1500 (4:5) crop focused right-of-center (subject head/ribbon fully in frame); progressive JPEG q72–76. Used by current `<picture>` media max-width 720. | ≤ 160 KB |
| `assets/images/og.jpg` | hero | 1200×630; keep subject/wordmark legible; no tiny text; sRGB JPEG q80; add `og:image:width/height`. | ≤ 160 KB |
| `assets/images/featured-skin.jpg` | `raw/official-skin-bili.jpg` (1000×1500) | 1000×1500 or 1200×1800; progressive JPEG q80–82; current markup width/height 1000×1500 — update if you change dimensions. | ≤ 200 KB |
| `assets/images/thumbs/<slug>-480.webp` | item raw | Standard 480×600 (4:5) or wide 800×500 (16:10); WebP q78–82; apply focal crop; strip metadata. | 25–60 KB |
| `assets/images/thumbs/<slug>-800.webp` | item raw | 800×1000 (4:5) or wide 1200×750 (16:10) for 2x/wide; WebP q78–82. | 55–120 KB |
| `assets/images/full/<slug>.webp` | item raw | Native aspect, long edge 1800–2000px (concept/keyvisual 2000–2200 wide; portraits 1500–2000 tall); WebP q80–84; uncropped for the lightbox. | 150–450 KB |
| JPEG fallback (optional) | — | Only if targeting legacy; WebP is supported by all current browsers. If added, keep `<picture>` sources consistent and preload the right hero type. | — |
| `assets/ornaments/{crest,rose-window,halo-ring,fleur,star,favicon}.svg` | new | Hand-drawn 1–1.25px gold strokes; see §12.7. | each ≤ 6 KB |
| `assets/audio/hymn.(mp3\|ogg)` (optional) | new/licensed | 30–48s loop; −24 to −20 LUFS; ≤ 350 KB; credit/license in footer. If absent, hide Hymn toggle. | ≤ 350 KB |

- **Naming:** use slug mapping from `asset-plan.json` for all 20 items; hero/featured are separate paths because index/preload reference them; source raw files stay untouched. Keep `full/` and `thumbs/` clean of hashes unless cache-busting is needed.
- **Crops:** hero desktop 16:9 from 4096×2304; check the subject: figure mass is central/right; do not center-crop blindly. Hero mobile 4:5: include head, red ribbon, coat and knees if possible; verify at 390×844. For gallery, apply focal crop; if a face is clipped, adjust the focal point in the table/markup, not the whole image. Full images uncropped.
- **Alpha:** all PNGs are fully opaque (verified); flatten to RGB/sRGB; no transparency needed.
- **Formats:** WebP for gallery; JPEG for existing hero/featured/og paths (or migrate all to AVIF/WebP and update markup/preload; don’t mix confused preloads). Use Pillow/Sharp; strip metadata; `method=6`/quality tune; check file sizes and visual quality.
- **Static HTML:** the 20 cards and 20 credit rows are already baked; keep them in sync with `asset-plan.json` (titles, artists, source links, alts). If you adopt the salon grid or new crops, update `data-full`/`src`/`width`/`height` and alt text accordingly. Keep preload hrefs pointing to files that exist.
- **Ornaments:** the 8 SVGs are now present; keep strokes consistent and opacity low. If any ornament is ever missing at first paint, a broken `<img>` icon appears on the hero/portrait; inline the hero halo/rose as SVG for zero requests if you want to remove those requests (optional).
- **OG/meta:** `og:image` now exists; `theme-color` is already `#07080A`; ensure `og:image:alt` matches the hero crop and add `og:image:width/height` (1200×630); favicon exists.
- **Fonts:** keep the self-hosted files; header comment is already corrected; if adding `@font-face` changes, keep `fonts.css` and WOFF2s together. Do not load Cinzel/Cinzel Decorative 400 unless used.
- **Audio:** if not delivered, hide the Hymn toggle (CSS `[hidden]`/JS); don’t ship a silent button. If delivered, add credit/license.

### 12.5 Performance tips (condensed)

- **LCP:** preload hero with media + `fetchpriority="high"`; avoid lazy-loading it; use a compact JPEG/WebP; ensure the hero image is not blocked behind JS; avoid an oversized hero on mobile; test with Slow 4G.
- **CLS:** dimensions/aspect ratios on all images; font stacks/preload; reserve space for tally/status/buttons; avoid revealing content by shifting layout; no injected ornament causing hero layout shift; `min-height` on dynamic text areas.
- **JS:** vanilla, one deferred file, ≤25KB gz; init modules independently with try/catch; use event delegation; `IntersectionObserver`, `requestAnimationFrame`, `matchMedia`; no libraries; no timers for particles; clean up listeners on unload not needed (single page).
- **CSS:** one file; tokens; avoid giant selectors; no unused font faces; use `clamp()`, `aspect-ratio`, `min()`/`max()`; avoid CSS nesting if targeting older Safari (or test); use fallbacks before `backdrop-filter`/`color-mix()`; keep grain data-URI small; don’t import icon fonts.
- **Images:** lazy all below-fold; `srcset`; WebP; dimensions; decoding async; preload only adjacent lightbox images; reuse thumbs for strip; `object-fit: cover` for cards, `contain` for lightbox.
- **Animation:** transform/opacity; no layout thrash; no filter/blur animation on big surfaces; CSS animations for ambient (halo/flame) and IO for reveals; parallax uses cached measurements; pause motes/marquee when offscreen; `content-visibility` optional and tested.
- **Events:** passive scroll/touch; debounce resize with rAF; no scroll listeners on individual cards; one IO for reveals, one for nav, one for hero visibility; lightbox keydown only while open.
- **Audio:** lazy init on click; fade via Web Audio gain or rAF; don’t create AudioContext at load; cleanup on failure.
- **Caching/hosting:** static assets immutable with content hashes if possible; long cache for images/fonts; HTML short cache; no external requests; gzip/brotli on text.

### 12.6 Pitfalls and current-build notes

**Verified against the files on disk at final draft.** The builder moved fast; several earlier gaps are closed. Don’t redo what is already correct.

**Already in place — verify and preserve:**
- 20 static `.art-card` figures and 20 credit rows are baked into `index.html`; gallery is not JS-only.
- Menu and lightbox focus traps, background `inert`, focus return, Escape/Arrow keys, touch swipe, lightbox neighbor preload, error state, lazy/lazy-gallery images, `scroll-padding-top`, reduced-motion guards, skip link, and `aria-live` regions are present in `app.js` / `styles.css`.
- Hymn is a Web Audio synth, initialized on click, with off/on state and failure fallback; no audio file needed.
- Candle altar has 12 buttons, persistence with validation, live status, all-lit state, and a chime; key **`flandre-sanctuary-candles-v2`** is live.
- Ornaments, fonts, hero/featured/OG images, thumbs/full derivatives, styles and script now exist. `fonts.css` header is corrected to “Flandre (Azur Lane)”.

**Fix / decide (actionable):**
1. **CTA label mismatch (still present):** hero primary “Enter the Sanctuary” links to `#relics`. Change to **“Enter the Relics”** (recommended) or point it to `#sanctuary`; keep secondary “Meet the Apostle”.
2. **Quote attribution (still present):** featured “Your will be done, Commander…” is labeled “Official debut message — Azur Lane (EN) · 8 July 2023” but is a translation/paraphrase. The exact EN line in the asset-plan is “MNF Flandre is preparing her maiden voyage and she will grace your dock in the near future, Commander.” Verify/relabel; mark translations. Replace the unverified mobile-menu “Your will be done, Commander.” with “Praise the Apostle.” or “Ora pro nobis.” (`lang="la"`).
3. **Wrong language tags (still present):** footer “Ora pro nobis” and “Anno 2026” are `lang="fr"` → should be `lang="la"`. Keep French on “Sanctuaire de l’Apôtre” / “L’Apôtre de la Grâce”; CJK tags are already correct.
4. **No-JS / JS-failure resilience (still missing):** there is no `.no-js` CSS fallback yet, and reveal styles use `.js [data-reveal] { opacity: 0 … }` while the inline head script adds `js` immediately. If `app.js` fails or JS is off: filters are visible but dead, reveal content can stay invisible, the mobile nav has no fallback, and the lightbox/altar have no graceful state. Implement: scope reveals to `html.is-enhanced` (added on successful init) + a ~1.8s failsafe; hide `.filters` until enhanced (show static “All 20 works shown”); add `.no-js` rules for primary nav, filters, lightbox, to-top, cursor glow, sound/menu buttons; static alt text; static/no-JS altar + existing noscript. See §10.7.
5. **Hero art credit missing:** add `Artwork: yu_hydra ↗` linking to the Pixiv source (44px target, accessible name); it is the only way the hero’s artist is credited above the fold. Gallery/credits already credit it.
6. **Alt text says “dark” for a bright hero image:** `data-alt`/`alt` for `apostle-at-rest` says “dark, dramatically angled…”. The raw is high-key periwinkle/white; revise to match the delivered crop (e.g. “Flandre sits hugging her knees in a sunlit blue-violet hall, her white coat and red ribbon catching the light.”) in the card and `data-alt`.
7. **Credits/licences:** footer legal is present, but add font licence/credit (SIL OFL families), “Hymn synthesized in-browser” note, ornament credit (“original SVG ornaments”), and keep the 20 artwork credits accurate. The current artist string is “NAMYO” in several places while the asset-plan says “NAM YO”; pick one spelling (asset-plan is canonical: NAM YO) and apply everywhere.
8. **Artwork weights:** hero 328 KB vs ≤220 KB target; featured 257 KB vs ≤200 KB; thumbs total ≈1.4 MB lazy (acceptable, trim if easy); full 4.85 MB on demand. Re-encode hero/featured (WebP or lower JPEG quality) first; verify LCP in Lighthouse. Keep full images on-demand, not loaded at open of the gallery.
9. **Gallery direction decision:** current CSS-columns masonry vs the §6.1 salon grid. Decide once and apply the matching checklist; remove the pill badges/gradient veil over art if masonry stays. If salon grid, generate cropped thumbs and verify focal points.
10. **Hero title at 320px:** `clamp` min + `nowrap` should fit, but verify actual Cinzel widths and the CTA wrap; reduce min/tracking if any clipping. Keep the `aria-label="FLANDRE"` + aria-hidden letters pattern.
11. **Quote duplication:** the “Even ‘play’…” sentence appears in both The Apostle and The Vow; keep one verbatim and paraphrase the other (or make Apostle a short paraphrase). Avoid copy-paste walls.
12. **Altar layout stability:** status text length and the “Light the next candle” → “All twelve are burning” label change can shift controls; reserve min-heights/widths; confirm focus doesn’t drop when buttons flip state; check the current all-lit treatment against §7.5 (rose ignition, glow, blessing, no confetti). Verify the current persistence key still honors reload/corrupt-data cases.
13. **Ornament restraint:** `rose-window.svg` is referenced in hero, Apostle, Relics, Vow, Sanctuary and footer; keep opacity low (.06–.14) and mostly cropped/watermark; check mobile that it doesn’t compete with the figure. It should read as architecture, not wallpaper.
14. **Mobile hero crop / mobile nav:** verify face-safe at 360/390/414; ensure the menu toggle/close remains visible above the overlay; header must sit above the menu z-index. Test the hero on a 768–1023 tablet where the desktop image is used.
15. **Meta/preload consistency:** `theme-color` is already `#07080a`; hero/OG files exist; if switching to WebP, update preload, `<picture>`, `data-full` and lightbox paths together. Add `og:image:width/height` (1200×630) if not present. Favicon exists.
16. **Lightbox count:** current JS already computes `${activeIndex+1} / ${activeCards.length}` against the filtered set; verify that and the live announcement after filtering, and confirm source/post links stay reachable at all widths.
17. **Palette/class reconciliation:** see the top “Build snapshot” table. Don’t rename the working `.art-card` classes just to match `.relic`; map them. Treat §2 tokens as canonical if retuning; current `--gold`/`--crimson`/`--violet` differ slightly.
18. **Do not add:** more fonts, a framework, external CDN, carousel library, icon font, canvas particle system, scroll-jacking, music autoplay, cookies/analytics, or an “Enter” intro screen. Keep it one HTML + one CSS + one JS + assets.

**Universal pitfalls**

- Gold on parchment at `--gold-600` fails normal-text AA (4.38); use `--gold-700`. Gold on ink at `--gold-600` is 3.96; use `--gold-500` minimum for labels.
- Ivory on parchment / umber on ink = invisible; scope surface tokens correctly.
- Dark scrims too weak over the hero’s bright left field; verify actual pixels under copy.
- Animating `backdrop-filter`, `box-shadow`, `filter` on scroll/hover; jank and paint cost.
- Hiding content by default without JS/reduced-motion fallback.
- Overusing Pinyon Script or all-caps tracking to the point of illegibility.
- Focus lost when filter hides the focused card (focus stays on filter button; never hide the filter itself) or when lightbox/menu closes.
- `aria-hidden` on a parent of a focusable element; `inert` is safer.
- `target="_blank"` without `rel="noopener noreferrer"`.
- Mobile hover-only labels; captions hidden until hover.
- Swipe handler blocking vertical scroll or pinch zoom.
- Smooth scroll globally without reduced-motion guard.
- Repeated 404s for preloads/ornaments; console errors from missing asset paths.
- localStorage exceptions / corrupted data causing the altar to fail.
- Copying image source URLs incorrectly or omitting artist/source credit; no image hotlinking — all local.
- Auto-playing audio or a dead Hymn button.
- Enormous raw images shipped in `full/` or used directly in `<img>`.

### 12.7 Ornament kit brief

- **`crest.svg`** — monogram F inside a slender shield/arch with a small halo arc or crown; 1–1.25px `--gold-400` stroke, minimal fill (dot/diamond). Used in header (38×44), footer (64×74), favicon source, fallback.
- **`rose-window.svg`** — 12-petal gothic tracery, concentric rings, thin spokes, small quatrefoil center; viewBox square; used as watermark (hero/right, sections, footer), max opacity .55 in completion, typically .06–.18; `aria-hidden`.
- **`halo-ring.svg`** — broken double ring (two arcs) with 8 tiny diamonds/rays; 1px; used behind featured portrait and as hero halo; rotates slowly in hero; optional altar complete ring.
- **`fleur.svg`** — simplified fleur-de-lis, 1.25px stroke or solid gold silhouette for small sizes (13×20), used as divider, altar flank, footer marks, small bullet breaks; don’t overuse (≤8 on page).
- **`star.svg`** — 4-point diamond star for marquee separators and small list breaks; 1px stroke or solid 6px; not emoji.
- **`favicon.svg`** — simplified crest/F on `#07080A`, legible at 16px; add `<link rel="icon" type="image/svg+xml">`; maybe `apple-touch-icon` PNG 180×180 if desired (optional).
- **Style:** all line work in `#D2AA63` or `currentColor`; no gradients inside strokes; no drop shadows; round caps only where soft; keep geometry symmetric and spare; inline where feasible to avoid requests; optimize with SVGO or hand-write. Add `.section-rose` watermarks at very low opacity, `pointer-events:none`, `aria-hidden="true"`.

---

## Top 10 priorities for the builder

*Updated for the current build: the images, static cards, credits, focus traps, Web Audio Hymn and candle persistence already exist. These are the highest-leverage moves from here.*

1. **Decide the gallery direction and lock the image budget.** Choose once between the existing CSS-columns masonry and the §6.1 framed salon grid; apply the matching checklist. Re-encode hero (328 KB → ≤220 KB) and featured (257 KB → ≤200 KB), keep full images on-demand, and confirm the 20 static cards + 20 credits stay baked. Never ship raw originals.
2. **Nail the hero.** Fix **“Enter the Sanctuary” → “Enter the Relics”** (or point it to `#sanctuary`); add the `Artwork: yu_hydra ↗` credit; verify the subject is face-safe at 1440/1180/1024/768/390/320; refine the scrim/grade and halo/rose so the bright periwinkle art feels graded into ink/violet; keep CTAs, stat chips, scroll cue, mobile crop, and LCP preload. Hero is the first impression and the LCP.
3. **Close copy integrity.** Replace/relabel the unverified featured quote; mark translations; replace the mobile-menu “Your will be done, Commander.” with a verified line; fix `lang="la"` on “Ora pro nobis” and “Anno 2026”; standardize **NAM YO**; revise the `apostle-at-rest` alt (it says “dark”; the art is bright). Update the Vow lede if the quote set changes.
4. **Harden no-JS and JS-failure states.** Scope reveal hiding to `is-enhanced`; add a ~1.8s failsafe; hide filters until enhanced; add `.no-js` nav/filters/lightbox/to-top/audio fallbacks; keep static cards and credits working; make the altar’s static state composed. Test with JS disabled and with `app.js` blocked.
5. **Finish The Relics.** If salon grid: 4:5 + five 16:10 panels, focal crops, labels below, wide spans, filter counts, empty/error states. If masonry: remove the pill badges and dark veil over art, consistent matte/labels, quiet filter reflow. Verify the existing lightbox: focus trap/inert, Esc/arrows/Home/End, swipe, neighbor preload, counter within the filtered set, source/post links, error state, focus return, and reduced motion. Add the hero art credit/alt fix.
6. **Polish the candle altar.** 12×1 (≥1100) / 6×2 / 4×3, warm readable flames, pressed states, safe focus when Light-next/Reset flip state, stable status/button widths, `flandre-sanctuary-candles-v2` persistence with corrupt/private-mode handling, and a reverent all-lit payoff (rose ignition, glow, blessing; optional embers/chime only if Hymn is already on) that persists without replaying on reload. Verify reduced-motion and noscript.
7. **Finish the rooms and navigation.** Apostle (framed featured portrait, dropcap, pull quote, tenets, fact ledger), Vow (featured + 3 stacked quotes, no carousel), Chronicle (timeline + sticky sources), footer credits `<details>` + font/audio/ornament licences. Mobile menu: focus trap, `inert`, Esc, return focus, no-JS nav fallback, header above overlay. Verify skip link, active nav `aria-current`, scroll margins.
8. **Motion and budgets.** Keep the Web Audio Hymn lazy, default-off, faded; verify it never starts on candle completion if off. Ensure CSS hero entrance, IO reveals + failsafe, hero-only parallax with rAF, marquee/motes that pause offscreen, hover micro-interactions, cursor glow optional, and a complete reduced-motion matrix. Aim LCP ≤2.5s, CLS ≤0.05, INP ≤200ms; JS ≤25 KB gz, CSS ≤35 KB gz, ≤2 font preloads; no jank.
9. **Run the accessibility and QA matrix on the real build.** Contrast on current tokens (especially light-room gold/muted text), keyboard-only full pass, screen-reader smoke test, 320px + 200% zoom, forced colors, reduced motion, no-JS, JS failure, localStorage failure, image failure, and every source link. Verify lightbox/menu focus restoration and lightbox count announcements.
10. **Do the expensive polish pass.** Grain, warm hairlines, reliquary frames/corner brackets, selection color, focus rings, scrollbar, dropcaps, Roman numerals, small caps, asymmetric rhythm, one light source per room, bespoke ornament kit, and thoughtful scroll offsets. Screenshot 1440, 1180, 1024, 768, 390, 320 and fix whatever reads “designed” instead of “art-directed.”

---

*End of specification. Build to this document; where the implementation must diverge, note the reason in the PR/commit and preserve the north star: **quiet, exact, candlelit, and wholly devoted to Flandre.***



---

## Final build reconciliation (added after QA)

The shipped site keeps the **masonry** gallery and applies the "keep masonry" checklist from §6.1:

- Overlay badge pills and the "View" pill were removed; each work now has a museum placard below the image (`01 · Official` / Cormorant title / `Art by NAMYO`), with no UI over the art.
- The dark veil over the image was removed; hover now only lifts the matte frame and scales the image slightly. Filtering is a quiet opacity fade; `column-fill: balance` is on.
- Hero primary CTA is **"Enter the Relics"**; secondary is **"Meet the Apostle"**. Hero art is credited in the hero (`Artwork: yu_hydra ↗`) and in the credits.
- The hero was re-encoded to **2000×1125, q78, 211,543 bytes** with a 1200×675 mobile fallback; the featured skin was re-encoded to **1000×1500, q78, 195,878 bytes**. `process-images.ps1`, `verify-images.ps1`, `verify-manifest.cjs` and `asset-plan.json` were updated together so `research/build-gallery.ps1` stays green.
- Copy integrity: artist is **NAMYO** everywhere; official skin title uses lowercase **"is"**; `Ora pro nobis` and `Anno 2026` are tagged `lang="la"`; the Vow section now uses the debut, oath, skin and profile (Chinese-original) lines; the Apostle pull quote is the official English self-introduction; the "even play" idea stays in the hero lead and is paraphrased in the body instead of duplicated as a quote.
- No-JS / JS-failure: reveal hiding is scoped to `.js`, an inline 2.6 s failsafe removes `.js` and restores `.no-js` if `window.__flandreReady` is unset, filters are hidden without JS, the mobile nav wraps, the altar shows a static candle, and the gallery/credits remain fully readable.
- The `file://` path is supported by switching to `assets/fonts/fonts-inline.css` (a deduplicated data-URI mirror generated by `scripts/build-inline-fonts.mjs`); HTTP visits keep the seven external WOFF2 files. This removes Chromium's cross-origin font block on `file://` and was verified in QA.
- Candle copy/state follows the deck: "Light the first candle" → "Light another candle" → "All 12 candles lit"; "Blow out all"; the four visible status lines; a restored note, a storage-unavailable note and a reduced-motion note; per-candle labels use Arabic numbers with `aria-pressed`.
- The altar's `--candle-body` custom property now lives on `.candle` so the flame aligns with the wax at both desktop (70 px) and mobile (58 px) sizes.
- Candle persistence remains `flandre-sanctuary-candles-v2`; lightbox gains a polite live announcer, Home/End keys, filtered-set counts and a source/post link pair; hero art credit and `og:image:width/height` were added.
- Decorative SVGs are all wired: rose, halo, crest, favicon, fleur, divider, static candle, and star-burst (hero motes). Web Audio Hymn remains lazy, default-off, and never starts on candle completion unless the visitor already turned it on.
- Final QA evidence: `research/qa/README.md` and `research/qa/report.json` (desktop, tablet, 390, 320, reduced motion, no-JS, JS-failure, file://). Intentional console error only in the aborted-`app.js` test.
