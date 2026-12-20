# FLANDRE — Sanctuaire de l'Apôtre

## Site copy deck (English, final strings)

**Prepared:** 20 December 2026  
**For:** single-page fan shrine, one page, black / ivory / gold, Gothic-ecclesiastical + naval, gallery as centrepiece.  
**Companion dossier:** [`research/lore.md`](lore.md) — every fact, quote, and attribution below is verified there.  
**Status:** all quoted strings are ready to paste. Text in *italics* inside prose is intended as emphasis; labels in `code` are UI strings. Do not rewrite the official quotations.

---

## 1. Voice, in one breath

**Luminous, ceremonial, a little playful — never cringe, never leering.** The shrine treats Flandre with the gravity she would give a sacred duty and the affection she would give a small, earnest friend. It is a fan shrine, not a church: the ritual is real to the visitors, but nobody is asked to sign a creed.

**Guardrails**

- **Address the visitor as "pilgrim"** — once or twice, never in every sentence. The visitor is *not* the Commander; Flandre's Commander is the player's role in the game. Speak *about* the Commander, not *as* the Commander.
- **Never sexualise her.** No "waifu", "loli", "pet", "touch", "lewd", "body", "innocent flesh", "servant girl" innuendo, or jokes about being punished. The maid skin is a spill, a broom, and a tearful apology, not a fetish.
- **Let her be young without infantilising her.** "Young apostle" is the official phrase. Avoid "little girl", "baby", "child", "brat". The playfulness comes from her literal-minded seriousness, not from baby talk.
- **Hold the sacred and the comic together.** "Solemnity survives the spill" is the tone: reverence with a straight face and a small smile. Avoid ironic detachment, meme-speak, or "uwu" cadence.
- **Capitalise the Commander only inside quotations.** Official English dialogue capitalises **You/Your** when Flandre addresses the Commander. Preserve it exactly in quoted lines; use lowercase outside.
- **She is an apostle, not a saint and not a goddess.** "Shrine", "sanctuary", "candles", "blessing", "Praise the Apostle" are the shrine's affectionate framing, not canon. Do not call her "Saint Flandre" or imply worship is owed to her.
- **Use "Apostle" as a title, "apostle" as a description.** "The Apostle", "our Apostle", "Praise the Apostle"; "a young apostle", "the young apostle of Vichya". French: **Apôtre**, **Sanctuaire de l'Apôtre**.
- **Official names and spellings:** **NAMYO** (one word); **Vichya Dominion**; **Priority** rarity / **PR6** series; **"If Love is a Sin, Thou Art Forgiven"** (lowercase **is**); **Kyoka Moriya**; **13 July 2023**; **22 December 2023**; **28 December 2023**. Use "Kansen" or "shipgirl" sparingly; "battleship" is the plain word.
- **French accents matter:** Sanctuaire, Apôtre, Église, vitrail, cierge. Do not strip them for "brand" reasons.
- **No fourth-wall apology, no "we're just a fan site" hand-wringing.** One clear disclaimer in the footer; everywhere else, behave as though the shrine is real. "Unofficial" appears in the eyebrow and footer so nobody is misled.

---

## 2. Meta, title, and social

| Field | Final copy | Length / note |
|---|---|---|
| `<title>` | FLANDRE — Sanctuaire de l'Apôtre \| Azur Lane Fan Shrine | 55 characters |
| Meta description | An unofficial fan shrine to Flandre, Azur Lane's young apostle of Vichya: gallery, vows, and a candlelit sanctuary. Come leave a light. | 135 characters (≤160) |
| OG title | FLANDRE — Sanctuaire de l'Apôtre \| Azur Lane Fan Shrine | 55 characters |
| OG description | A candlelit fan shrine to Flandre, Azur Lane's young apostle of Vichya. View the gallery, read her vows, and leave a light for her. | 131 characters |
| OG image alt | Flandre sits hugging her knees in a dark, tilted illustration, her white coat, hat, and red bow catching the light. | Use with the hero / OG image |
| Twitter card | `summary_large_image` | Optional; use OG title + description above |
| Site name (OG) | FLANDRE — Sanctuaire de l'Apôtre | — |

**Note on the title separator:** the em dash between FLANDRE and Sanctuaire is part of the site name; the pipe separates the page title from the descriptor. Use an em dash (—), not a hyphen. If a platform dislikes the length, drop "| Azur Lane Fan Shrine" and keep "FLANDRE — Sanctuaire de l'Apôtre" (33 characters).

**Page language:** `en` for the page; mark the French title/subtitle `fr` and the Japanese/Chinese name line `ja`/`zh` if the build supports language tags. The copy is English with French and Japanese/Chinese ornamental lines.

**Canonical URL / theme colour:** use the deployed shrine URL. Suggested theme colour: the ivory-gold `#d8b56a` or the near-black `#0b0b0d` — design's call.

---

## 3. Global navigation and controls

### 3.1 Brand

| Element | Copy |
|---|---|
| Wordmark | **FLANDRE** |
| Subtitle under wordmark | **Sanctuaire de l'Apôtre** |
| Accessible name (brand link) | `FLANDRE — Sanctuaire de l'Apôtre, back to top` |
| Brand link target | `#top` |

### 3.2 Primary navigation (4 items)

| Visible label | Target | Aria-label (optional; the visible label is enough) |
|---|---|---|
| The Apostle | `#apostle` | `Go to The Apostle` |
| Gallery | `#gallery` | `Go to the gallery` |
| Vows | `#vows` | `Go to the vows` |
| Sanctuary | `#sanctuary` | `Go to the sanctuary` |

Nav landmark label: `Primary`.  
Optional fifth item if the header feels visually light: **Colophon** → `#credits`; if added, change the nav landmark to `Primary` and keep the footer's "Credits & Sources" link too. Four is the default.

### 3.3 Music / ambient sound toggle

| Item | Copy |
|---|---|
| Visible label | **Sanctum Sound** |
| Short label (mobile, if space is tight) | **Sound** |
| Aria-label, off | `Turn ambient sound on` |
| Aria-label, on | `Turn ambient sound off` |
| Aria-label, unavailable | `Ambient sound unavailable` |
| State label, on | `Sound on` |
| State label, off | `Sound off` |
| State label, unavailable | `Sound unavailable` |
| Helper / first-visit nudge (only if sound starts on tap) | `Sound begins when you ask. Tap Sanctum Sound to listen.` |
| Loading (if the audio is slow) | `Finding the choir…` |

Use a pressed-state control (`aria-pressed`) or a switch role; the visible label can remain "Sanctum Sound" while the aria-label changes between on/off. Never autoplay with volume; if you attempt autoplay at all, make it opt-in and reflect the blocked state with the helper line.

### 3.4 Mobile menu

| Element | Copy |
|---|---|
| Open button, visible | **Menu** |
| Open button, aria-label | `Open menu` |
| Close button, visible | **Close** |
| Close button, aria-label | `Close menu` |
| Menu heading (optional) | **Navigate the shrine** |
| Menu items | The Apostle · Gallery · Vows · Sanctuary (same labels/targets as desktop) |
| Menu footer link | **Return to top** → `#top` |
| Menu backdrop aria-label | `Close menu` |
| Menu open state announcement | `Menu open.` |
| Menu close state announcement | `Menu closed.` |

### 3.5 Skip links

| Visible label (focus-only) | Aria-label | Target |
|---|---|---|
| Skip to content | `Skip to main content` | `#main` |
| Skip to gallery | `Skip to the gallery` | `#gallery` |

### 3.6 Back to top

| Position | Copy |
|---|---|
| Footer / end of page | **Return to the top** |
| Aria-label | `Return to the top of the page` |
| Floating button (if used) | **Top** with aria-label `Return to the top of the page` |

---

## 4. Hero

**Layout intent:** a full-bleed, dark, tilted hero image (Flandre at rest) under a black-to-transparent scrim; ivory display typography; one thin gold rule; candle-warm glow at the lower edge. The wordmark should feel like the title page of a missal, not a game logo.

### 4.1 Eyebrow / kicker

> **An unofficial fan shrine · Vichya Dominion · PR6**

### 4.2 Wordmark treatment

> **FLANDRE**
>
> *Sanctuaire de l'Apôtre*
>
> `MNF Flandre · フランドル · 弗兰德尔`

**Art direction for the wordmark:** FLANDRE in wide-tracked, high-contrast display capitals (Cinzel or the chosen display serif), ivory with a faint gold inner edge; set it large enough to be a title page, not a logo. Beneath it, a hairline gold rule with a small diamond or cross at centre, then "Sanctuaire de l'Apôtre" in italic or spaced small caps, gold; "Apôtre" may carry a very subtle halo/glow, but do not add an icon that competes with the lettering. The multilingual line sits below in small, widely tracked, muted ivory/gold, treated as a rubric rather than a caption. The line should remain readable at 11–12 px; do not use it as decoration that disappears on mobile. The em dash in the site name is part of the identity; no extra tagline needs to sit inside the wordmark itself.

### 4.3 Subtitle

> **A candlelit shrine for the young apostle of Vichya.**

### 4.4 Lead (2 sentences)

> Flandre is Vichya's young apostle—a battleship with wings of steel and a heart that treats even play as a sacred duty. Come in, pilgrim: her gallery is open, her vows are kept, and twelve candles wait to be lit.

### 4.5 Calls to action

| Role | Visible label | Target | Aria-label |
|---|---|---|---|
| Primary | **Meet the Apostle** | `#apostle` | `Meet the Apostle` |
| Secondary | **Light a Candle** | `#sanctuary` | `Light a candle in the sanctuary` |

**Optional scroll cue** (small, under the CTAs, not a button): **Enter, pilgrim** with a slim downward rule or chevron; aria-hidden on the ornament, with an accessible label `Scroll to The Apostle` if it is a link.

### 4.6 Small stat strip (4 values)

| Label | Value |
|---|---|
| Faction | **Vichya Dominion** |
| Hull | **Battleship** |
| Rarity | **Priority** |
| Debut | **13 July 2023** |

**Treatment:** four short columns separated by hairlines or tiny gold diamonds; labels in small caps, values in ivory. Do not animate the numbers; this is a fact strip, not a counter. On mobile, 2×2.

### 4.7 Hero microcopy

| State | Copy |
|---|---|
| Image loading (optional) | `Lighting the shrine…` |
| Image failed (hero) | `The hero image could not be loaded. The words are still here.` |
| Scroll cue aria-label | `Scroll to The Apostle` |

---

## 5. The Apostle

**Section ID:** `#apostle`  
**Kicker:** **I · The Apostle**  
**Heading:** **The Young Apostle of Vichya**

### 5.1 Body copy (3 paragraphs)

> Flandre arrived on 13 July 2023 with the sixth series of Priority Research, and she has been treating the dock like a chapel ever since. She is a battleship of the Vichya Dominion, classified as an Alsace-class Plan 1, and her name belongs to Flanders—the old borderland of cathedrals and poppies. The official Japanese introduction calls her a young apostle: one who reveres the Commander, serves with her whole heart, and would not hesitate to give her life.
>
> She is drawn like a small cathedral that learned to salute: a bishop's mitre crossed with a bicorne, a ribbon patterned after a rose window, a white coat over a white leotard, black thighhighs, and a halo from which four sword-shaped doves descend. Behind her, wings of steel carry her guns—three pairs in all. The design reads as a catechism of signs—six wings for a seraph, a quiet gesture of blessing, a Gothic nave at her back—and yet she never looks forbidding. She looks like a young apostle trying very hard to be a monument, and succeeding only because she means it.
>
> What makes her more than a handsome design is the earnestness underneath it. Flandre takes everything seriously—orders, service, sin, and even play, which she files under sacred duty and approaches with the gravity of a sortie. Her lines are full of disarmingly practical questions: What is a friend? What does it mean to be free? If she is a bird, why does she want to stay in the cage? Her skills are named like prayers—*Apotheosis: Flourishing Assault* and *Apotheosis: Lightplume Vestments*—as if the game itself could not decide whether she was a weapon or a blessing. Then there is the maid skin: a spill, a broom, a tearful apology, and a café shift treated as a matter of eternal consequence. Her solemnity survives the spill; her dignity is only slightly dented.

**Optional story aside** — place after paragraph 1 as a small gold-rule inset, or omit if the section feels long:

> In the story of *The Fool's Scales*, the Tribunal counts her as a plan ship and a hidden ace. The shrine keeps her as an apostle.

*(This is official story material, not a fan invention; see lore §1.8. Keep it as a single line; do not recap the plot.)*

### 5.2 Pull quote

> “My body, and the power hidden within it, serve no other purpose than to fulfill my sacred duties.”
>
> — **Flandre**, official English self-introduction

**Treatment:** large ivory italic serif, gold quotation mark or thin gold rule above, attribution in small caps; no quotation marks around the attribution. Do not shorten the sentence. This is the only place on the page where the official English self-introduction appears; the Vow card uses the Chinese-to-English translation instead, so the two texts do not duplicate each other.

### 5.3 Profile / stats: "A Small Catechism"

**Component heading:** **A Small Catechism**  
**Subline:** *The facts, set down plainly.*  
**Aria-label for the group:** `Flandre's profile`

| Label | Value |
|---|---|
| **Faction** | Vichya Dominion (MNF) |
| **Class** | Alsace-class battleship, Plan 1 |
| **Rarity** | Priority (PR) |
| **Artist** | NAMYO |
| **CV** | Kyoka Moriya (守屋亨香) |
| **Debut** | 13 July 2023 · Priority Research Series 6 |
| **Skin** | If Love is a Sin, Thou Art Forgiven · December 2023 |

**Microcopy under the table:** `Sources and translations for every line are kept in the shrine's research dossier.` Link: `Read the research dossier` → `research/lore.md` (optional if the file is served; otherwise keep as plain text).

**Do not** write "NAM YO" with a space, "Super Rare", "DR", "July 13", or "If Love **Is** a Sin" in this table. The official English skin title lowercases **is**.

### 5.4 Featured skin image and caption

**Eyebrow / overlay label:** **Featured skin**  
**Caption:**

> A little penance, a spill, a broom, and a tearful apology: Flandre in "If Love is a Sin, Thou Art Forgiven," December 2023. Art by NAMYO; © Azur Lane / Manjuu, Yongshi, Yostar.

**Alt text:** `Official skin artwork of Flandre in a black frilled maid dress and white apron, fallen on a café floor with a broom and a spill, tears in her eyes.`

**Caption microcopy / link (optional):** `View the full skin announcement` → the official EN tweet; aria-label `View the official skin announcement on X (opens in a new tab)`.

**Do not** call the image "the maid outfit" without naming the skin; the title is part of the artifact. Do not write "penance" as though it were an official subtitle; it is the shrine's reading of the title and lines.

---

## 6. Gallery

**Section ID:** `#gallery`  
**Kicker:** **II · The Gallery**  
**Heading:** **A Gallery of Small Windows**

### 6.1 Intro

> A shrine is made of windows: some are stained glass, some are fan-made, and all of them are ways of looking at her. Here are official art, the maid skin, and fan works by artists who love her—take your time; the light is best when you linger.

### 6.2 Filter bar

**Group label / aria-label:** `Filter the gallery`  
**Counts below are current for `research/asset-plan.json` (20 items).** Generate them from the data so they never drift; the visible counts may be styled as small numerals.

| Visible label | Count | Aria-label |
|---|---|---|
| **All** | 20 | `Show all 20 artworks` |
| **Official** | 6 | `Show 6 official artworks` |
| **Skin** | 3 | `Show 3 skin artworks` |
| **Fan Art** | 11 | `Show 11 fan artworks` |

**Results status (aria-live polite):**

> Showing 20 artworks.
>
> Showing 6 official artworks.
>
> Showing 3 skin artworks.
>
> Showing 11 fan artworks.

**Empty state:**

> No windows in this light yet. Try another filter.

**Filter fallback label (if counts are hidden):** `Artwork filters`

### 6.3 Gallery cards

Use the `title`, `artist`, `sourceLabel`, and `caption` fields from `research/asset-plan.json` for each card; the captions there are already in voice. The card credit pattern is:

> Art by {artist} · {sourceLabel}

**Open-button labels:**

| Context | Visible | Aria-label |
|---|---|---|
| Card open button | `View` (or the title itself, if the whole card is clickable) | `View {title} in the lightbox` |
| Card image | — | `{alt}` (from the asset plan or the suggestions in §11) |
| Card source link (if shown on card) | `Source` | `View the source for {title} (opens in a new tab)` |

**Counts note for the builder:** do not hard-code the counts in multiple places; render them from the filtered collection. If the collection changes, update this table's numbers or replace them with placeholders.

### 6.4 Lightbox UI labels

| Element | Visible copy | Aria-label / note |
|---|---|---|
| Dialog | — | `Artwork viewer` |
| Dialog title (SR-only or visual) | `Artwork viewer` | Or `Artwork viewer: {title}` |
| Close | **Close** | `Close artwork viewer` |
| Previous | **Previous** (or a chevron) | `Previous artwork` |
| Next | **Next** (or a chevron) | `Next artwork` |
| View source | **View source** | `View source and artist (opens in a new tab)` |
| Original post (fan art, when `postUrl` exists) | **Original post** | `View the original post (opens in a new tab)` |
| Counter | `Image {x} of {y}` | Also announce as `Artwork {x} of {y}: {title}` if the dialog uses a live region |
| Keyboard hint | `Esc to close` | Optional second clause: `← → to browse` |
| Credit line | `Art by {artist} · {sourceLabel}` | Keep it visible, not just in alt text |
| Caption | `{caption}` | From asset plan; trim only if the visual layout demands it, never change the artist's credit |
| Loading (image pending) | `Opening this window…` | `aria-live="polite"` if the lightbox is open |
| Image failed | `This window has gone dark. Try loading it again, or view the original at the source.` | Buttons: **Retry** / **View source** |
| Image alt fallback (if alt missing) | `Artwork: {title}, by {artist}.` | Used only if no alt is supplied |
| Close hint for screen readers | `Press Escape to close the artwork viewer.` | Include in the dialog description |
| Swipe hint (mobile, optional) | `Swipe to browse` | Show once, subtle; aria-hidden if redundant with buttons |

**Lightbox behaviour notes (not copy):** wrap focus inside the dialog; return focus to the card's open button on close; support Escape, Left/Right, and a close/backdrop click; make "View source" and "Original post" external links with `rel="noopener noreferrer"`; the counter should be visually quiet but programmatically readable. If previous/next do not wrap, disable the relevant button at the ends and label it `Previous artwork` / `Next artwork`.

### 6.5 Credits and artists note (below the gallery)

**Microheading:** **A note on the icons**

> Official art is © Azur Lane / Manjuu, Yongshi, Yostar, reproduced here for non-commercial fan use. Fan works remain © their artists and are linked to their original posts. If your art appears here and you would like it credited differently—or removed—please get in touch; we will answer with the same care Flandre would.

**Link line (optional):** `See full credits & sources` → `#credits`; aria-label `See full credits and sources`.

**Credit principles for the builder:**

- Every fan work needs artist name + source label + source link + original post link where available.
- Official art needs "Art by NAMYO" where the artist is credited (default, maid skin, concept, expressions, key visuals); NAMYO is the credited artist for all official Flandre art in this set.
- Do not add "©" to fan artists' names unless the artist does so themselves; "Art by" + link is the baseline. The note above covers the collective.
- Keep the source label exact: `Pixiv`, `X (Twitter)`, `Azur Lane / Bilibili Wiki`, `Azur Lane Official (X)`, `NAM YO (X)` → correct to **`NAMYO (X)`**.

---

## 7. Vows

**Section ID:** `#vows`  
**Kicker:** **III · Vows**  
**Heading:** **Words She Kept**

### 7.1 Intro

> Four lines from the game and its announcements, set here like inscriptions. Where a line is translated, we say so; where it is official English, we keep the capitalised You and Your exactly as written.

### 7.2 Quote cards

**Quote 1**

> “Your will be done, Commander. I am battleship Flandre, Your ship, Your subordinate, Your servant. Bestow upon me Your orders.”
>
> — **Official English debut message** · July 2023

**Quote 2**

> “An Alsace-class battleship? You say... that is Flandre's origin? I do not understand... The ship, the power—both are Flandre's responsibility. You are my only Commander; whatever you believe Flandre to be, that is what Flandre is.”
>
> — **Character profile** · translated from Chinese
>
> Original: 阿尔萨斯级战列舰？你说……那是弗兰德尔的身世？我不明白……舰船也好，力量也好，都是弗兰德尔的责任。您是我唯一的指挥官，您认为我是什么，弗兰德尔便是什么。

**Quote 3**

> “Do you still like me... even though I can't perform my sacred mission...?”
>
> — **Official skin release message** · 22 December 2023
>
> *Announced 22 December 2023; released 28 December 2023. Also the skin's headpat line.*

**Quote 4**

> “I do not wish to leave Your side, Commander. If possible, I want to be with You forever...”
>
> — **Oath line (excerpt)** · official English

### 7.3 Attribution and typography notes

- Attribution style: start with an em dash; source in small caps; date and translation note in lighter weight after a middle dot. Keep the attribution attached to its card and readable at small sizes.
- **Quote 1** is verbatim official English. The "maiden voyage" sentence from the same post is not included; do not add it as if it were part of the in-game line.
- **Quote 2** is the shrine's translation of the Chinese self-introduction. The official English self-introduction is different (and appears as the pull quote in The Apostle). Never label Quote 2 "official English"; the attribution "translated from Chinese" is mandatory. The Chinese original is optional but recommended as a small "Original" line; if the chosen CJK font cannot render it at small sizes, set it in a slightly larger size or omit it rather than showing tofu.
- **Quote 3** is verbatim official English, used as the lead line of the official skin announcement; it is also the skin's headpat line. Keep the note, or use the shorter attribution "Official skin release message · 22 December 2023" if the note crowds the card.
- **Quote 4** is an excerpt of the official English oath/pledge line; the ellipsis marks the omitted beginning/end. The full line is in the dossier. Keep "Oath line" even if the game UI uses "Pledge"; the glossary explains the equivalence.
- Do not change "Your/You" to lowercase, do not "fix" "to who" (not in this excerpt), and do not substitute "thee/thou" for "You".
- **End note under the cards:**

> Verbatim quotations; the Chinese profile line is the shrine's translation, marked as such. Original-language texts and full citations live in the research dossier.

**Optional small link:** `Read the citations` → `research/lore.md`.

---

## 8. Sanctuary

**Section ID:** `#sanctuary`  
**Kicker:** **IV · Sanctuary**  
**Heading:** **Leave a Light**

### 8.1 Intro and instructions

> Twelve candles stand before the altar. Light one for Flandre—for a safe voyage, a small hope, or simply because she would call it a sacred duty. Your candles stay on this device, so the next time you visit, the altar will remember.
>
> No account, no offering plate; just a small light.

**Instructional aria-label for the candle group:** `Twelve candles for Flandre`  
**Aria-describedby target:** the intro paragraph above.  
**Candle group label (visible, optional):** **The Twelve** or **Candles for the Apostle**; use `Candles for the Apostle`.

### 8.2 Candle buttons and accessible labels

**Design:** twelve candle slots arranged like a small altar or grid, each with a flame/glow state. The candle itself is the primary pointer target. Visible ornament can use Roman numerals I–XII if the design wants the liturgical look; the accessible names use Arabic numerals to keep counting simple.

| State | Accessible name | Notes |
|---|---|---|
| Unlit candle | `Candle {n}, unlit. Light this candle.` | `aria-pressed="false"` |
| Lit candle | `Candle {n}, lit. Blow out this candle.` | `aria-pressed="true"` |
| All candles lit | Same per-candle names; primary button disabled | Candidates can still be blown out individually |

**Visual numerals:** optional `I`–`XII` on the holders; if used, the aria-label can say `Candle III` instead of `Candle 3`, but pick one system and keep it consistent. Keep the labels screen-reader friendly; Roman numerals are not a problem when spelled as words.

### 8.3 Control buttons

| State | Primary button (visible) | Primary aria-label | Secondary button (visible) | Secondary aria-label | Tertiary |
|---|---|---|---|---|---|
| Empty (0 of 12) | **Light the First Candle** | `Light the first candle` | hidden | — | hidden |
| Partial (1–11) | **Light Another Candle** | `Light another candle` | **Blow Out a Candle** | `Blow out the most recently lit candle` | **Blow Out All** (show at 2+; aria-label `Blow out all candles`) |
| All lit (12 of 12) | **All 12 Candles Lit** (disabled) | `All twelve candles are lit` | **Blow Out a Candle** | `Blow out the most recently lit candle` | **Blow Out All** (`Blow out all candles`) |

**Behaviour notes:**

- Primary lights the next unlit candle; "Blow Out a Candle" extinguishes the most recently lit; "Blow Out All" clears all and resets local state; clicking an individual candle toggles it.
- At 12, keep the candle buttons operable so a visitor can blow one out and continue; disable only the primary.
- Do not show "Blow Out All" when zero; do not show "Blow Out a Candle" when zero.
- The primary button label may be kept stable as **Light a Candle** if tests or translations prefer it; the state-dependent labels above are the intended poetry. If you keep it stable, use `Light a candle` as the aria-label in every state except full, and `All twelve candles are lit` when disabled.
- "Light Another Candle" is the primary CTA everywhere else on the site; the hero's **Light a Candle** button should land on this section, not auto-light a candle.

### 8.4 Count and visible state copy

**Count format:** `{count} of 12 candles lit` — e.g. `0 of 12 candles lit`, `1 of 12 candles lit`, `12 of 12 candles lit`. Use the numeral, not a spelled-out number, and keep the count visually separate from the status line. The count is not a live region by itself.

**State line (single visible aria-live="polite" region recommended):**

| State | Visible state line |
|---|---|
| Empty | The altar is dark. Light the first candle. |
| 1 lit | One candle is lit. May its light find her. |
| 2–11 lit | {count} candles are lit. May their light find her. |
| All 12 lit | The altar is full of light. Twelve small prayers, all for her. |

**Status field for "all lit":** `All 12 candles are lit.` (If the design shows a separate "all lit" eyebrow, use this exact string.)

**Restored on return (small note under the count, not the live region):**

> Welcome back. {count} of your candles are still burning.

Use only when `count > 0` and the value was restored from storage. For 12: `Welcome back. All twelve of your candles are still burning.`

**Storage-unavailable note:**

> The altar cannot remember your candles on this device, but your light still counts.

Show only when local storage is unavailable or throws; keep the interaction working in memory.

### 8.5 Accessible live announcements

Use **one** `aria-live="polite"` region to avoid double speech. Recommended pattern: the visible state line is the live region, OR the visible state line is ordinary text and an SR-only announcer carries the action + count lines below. If both are live, make one `aria-live="off"`.

**Recommended SR-only action announcements (if using a separate announcer):**

| Event | Announcement |
|---|---|
| Candle lit | `Candle {n} lit. {count} of 12 candles lit.` |
| Candle blown out | `Candle {n} blown out. {count} of 12 candles lit.` |
| All lit | `All 12 candles are lit. The altar is full of light.` |
| All blown out | `All candles are blown out. The altar is dark again.` |
| First load with restored candles | `Welcome back. {count} of your candles are still burning.` (optional; polite) |
| Storage unavailable | `Candles cannot be saved on this device.` (paired with visible note) |

Do not announce on hover, focus, or initial page load unless candles are restored; do not use assertive live regions for candle changes.

### 8.6 Persistence note

**Visible note, below the controls:**

> Candles are kept on this device only—no account, no offering plate, and no one counting but the altar.

**Technical note:** persist an integer 0–12 (or a 12-bit mask) locally; on load, restore the count and state; provide "Blow Out All" to reset; never send candle data anywhere. If local state is corrupted, treat it as 0 and fail quietly. If storage is blocked, keep an in-memory count and show the storage-unavailable note.

### 8.7 Reduced-motion note

Show only when `prefers-reduced-motion: reduce`:

> Reduced motion is on: the flames hold still, and the light remains.

Also suppress flicker, floating embers, auto-advancing gallery, and parallax; replace flame animation with a static glow. The candle interaction must remain fully usable.

### 8.8 Blessing line

**Label:** **Benediction**  
**Line:**

> May her wings stay bright, her heart stay gentle, and her Commander always leave a light on.

**Treatment:** a quiet display line below the altar, gold or ivory italic; always visible, brightening subtly when all twelve are lit. This is the shrine's blessing, not an official quotation; set it apart from the Vow cards (no quotation marks, no attribution). If the all-lit state needs a second line, use the state line above; do not stack more than one extra blessing.

### 8.9 Candle section microcopy

| State | Copy |
|---|---|
| Loading (if candles restore slowly) | `Waking the altar…` |
| Empty | `The altar is dark. Light the first candle.` |
| One lit | `One candle is lit. May its light find her.` |
| Partial | `{count} candles are lit. May their light find her.` |
| All lit | `The altar is full of light. Twelve small prayers, all for her.` |
| All blown out | `The altar is dark again.` (status line; secondary to the empty state) |
| Storage unavailable | `The altar cannot remember your candles on this device, but your light still counts.` |
| Restored | `Welcome back. {count} of your candles are still burning.` |
| Max reached (helper under disabled primary) | `Twelve candles, all lit. Blow one out to make room for another.` |
| Reduced motion | `Reduced motion is on: the flames hold still, and the light remains.` |

---

## 9. Footer and credits

### 9.1 Sign-off

> **Praise the Apostle.**
>
> *And may her light never go out.*

**Treatment:** large, liturgical, centred or left-aligned; gold rule above; the second line italic and smaller. This is the final note of the page. Do not add a joke after it.

### 9.2 Fan-project disclaimer

> FLANDRE — Sanctuaire de l'Apôtre is an unofficial, non-commercial fan project. It is not affiliated with, sponsored by, or endorsed by Azur Lane, Manjuu, Yongshi, Yostar, or Wargaming. Azur Lane and its characters are © Shanghai Manjuu / Xiamen Yongshi / Shanghai Yostar. World of Warships and Wargaming.net are trademarks of Wargaming. Official art is reproduced for non-commercial fan use; fan works remain © their artists.

### 9.3 Copyright / credit line

> Site design, copy, and original ornaments © 2026 the Sanctuaire fan project. Flandre's official art is by NAMYO; her voice is Kyoka Moriya. Built with reverence, a little mischief, and rather a lot of candlelight.

**Optional technical/type credit line (add only if the design team wants it):**

> Set in [display serif] and [text serif]; original ornaments drawn for this shrine. See Credits & Sources for image and research credits.

*(Fill the bracketed typefaces once the design lead locks them; do not leave brackets visible.)*

### 9.4 Footer links

| Visible label | URL | Aria-label |
|---|---|---|
| Azur Lane — Official Site | `https://azurlane.yo-star.com/` | `Azur Lane official site (opens in a new tab)` |
| Azur Lane Wiki — Flandre | `https://azurlane.koumakan.jp/wiki/Flandre` | `Azur Lane Wiki page for Flandre (opens in a new tab)` |
| Bilibili Wiki — 弗兰德尔 | `https://wiki.biligame.com/blhx/%E5%BC%97%E5%85%B0%E5%BE%B7%E5%B0%94` | `Bilibili Wiki page for Flandre (opens in a new tab)` |
| Official X — @AzurLane_EN | `https://x.com/AzurLane_EN` | `Azur Lane official X account (opens in a new tab)` |
| Credits & Sources | `#credits` | `See credits and sources` |
| Research dossier (optional) | `research/lore.md` | `Read the research dossier` |

**External-link treatment:** a small ↗ or "opens in a new tab" is announced via aria-label; do not rely on an icon alone. Use `rel="noopener noreferrer"` and `target="_blank"` for external links.

### 9.5 Credits & Sources anchor (`#credits`)

**Heading:** **Credits & Sources**  
**Kicker (optional):** **Colophon**

> Flandre's official art is by NAMYO; her voice is Kyoka Moriya. Official art and character rights belong to Azur Lane / Manjuu, Yongshi, Yostar; fan works belong to the artists credited on each card.
>
> This shrine's fact sheet draws on official Azur Lane announcements, the Bilibili and Azur Lane wikis, Safebooru's character notes, and the artists' own posts. Full citations live in the research dossier.
>
> With thanks to every archivist, translator, and artist who keeps Flandre's light on. If you are an artist and would like your work re-credited or removed, please get in touch.

**Optional link:** `Read the research dossier` → `research/lore.md`.  
**Optional quote:** no more than one line from the Vow section; do not repeat the pull quote here.

### 9.6 Final footer line

> Sanctuaire de l'Apôtre · MMXXVI

**Note:** MMXXVI = 2026. If the site is published in a different year, update the Roman numeral or use "2026" to avoid confusion. The copyright line can stay "© 2026" or become "© 2026–[year]" if substantially updated.

---

## 10. Microcopy and states

### 10.1 Loading

| Context | Copy | Notes |
|---|---|---|
| Page load / fonts / hero | `Lighting the shrine…` | Use only if there is a real loading state; do not flash it for a fast load. |
| Gallery initial load | `Opening the windows…` | `role="status"` |
| Image lazy-loading | `Opening this window…` | Per-image placeholder; `aria-hidden` if alt is already announced once loaded |
| Audio buffering | `Finding the choir…` | Show in the toggle's helper area if loading takes more than a moment. |
| Candle restoration | `Waking the altar…` | Only if restoration is async; local storage is usually instant, so this may never appear. |

### 10.2 Errors and fallbacks

| Context | Copy | Actions / notes |
|---|---|---|
| Gallery image failed | `This window has gone dark. Try loading it again, or view the original at the source.` | **Retry** · **View source** |
| Lightbox image failed | `This image could not be loaded. Try again, or open the source.` | **Retry** · **View source**; keep caption/credit visible |
| Audio unsupported | `Your browser cannot play the ambient sound. The silence is sacred too.` | Set toggle to `Sound unavailable`; do not block page |
| Audio failed to load | `The sound could not be loaded. The shrine is still open in silence.` | Toggle off; retry on next click |
| Audio autoplay blocked | `Sound begins when you ask. Tap Sanctum Sound to listen.` | Only if an autoplay attempt fails; optional |
| Local storage unavailable | `The altar cannot remember your candles on this device, but your light still counts.` | Keep in-memory interaction; no error styling |
| Gallery empty (filter) | `No windows in this light yet. Try another filter.` | Offer "Show all" link/button |
| Gallery completely empty (data error) | `The gallery is dark tonight. Please return in a moment.` | Only for an actual data failure; log to console |
| Image alt missing | `Artwork: {title}, by {artist}.` | Fallback alt; do not leave empty |
| Scripts unavailable (noscript) | `The lightbox and candles need JavaScript; the words and pictures are still here.` | Visible noscript note; keep images and text accessible without JS |

### 10.3 Reduced motion

| Context | Copy |
|---|---|
| Candle section | `Reduced motion is on: the flames hold still, and the light remains.` |
| Gallery / page (optional global note) | `Reduced motion is on; the page settles without flourish.` |
| Hover/focus helper (only if needed) | `Motion is reduced. Hover and focus still work.` |

**Builder note:** show the candle note persistently (not a dismissible toast) when reduced motion is active; keep all content and interactions available. Slow or remove flicker, embers, parallax, image zooms, and auto-advance. The gallery lightbox may still fade briefly or switch instantly; no motion is required for meaning.

### 10.4 Other UI labels

| Element | Copy |
|---|---|
| Gallery results status | `Showing {count} artworks.` / `Showing {count} official artworks.` etc. |
| Lightbox status | `Artwork {x} of {y}: {title}` |
| External link | Small `↗` or `opens in a new tab` via aria-label |
| Back to top | `Return to the top` |
| Close menu | `Close menu` |
| Open menu | `Open menu` |
| Music off default | `Sound off` |
| Music on | `Sound on` |
| Copy link (if added) | `Copy link` → `Link copied` |
| Copy failure (if added) | `Could not copy the link. You can copy it from the address bar.` |

---

## 11. Alt-text suggestions beyond `research/asset-plan.json`

The asset plan already has alt text for all 20 items. The suggestions below **replace weak or vague descriptions** and add alt text for images the plan does not cover (`hero`, `featured-skin`, OG). They are based on official art tags and the archive's image tags; where an image was not directly inspected, the note says so. Keep alt text descriptive, not interpretive; save the poetry for captions.

### 11.1 Missing or weak alt text — recommended replacements

| Image / slug | Suggested alt text | Why / note |
|---|---|---|
| `hero` (also used for OG; not in asset-plan alt) | Flandre sits hugging her knees in a dark, tilted illustration, her white coat, hat, and red bow catching the light. | Covers the pose, the angle, and the key colours; names her. |
| `featured-skin` (not in asset-plan alt) | Official skin artwork of Flandre in a black frilled maid dress and white apron, fallen on a café floor with a broom and a spill, tears in her eyes. | Adds the official-skin context and the actual scene; "café floor" is supported by art tags. |
| `official-base` | Official full-body artwork of Flandre: silver-white low twintails, white coat and hat, white high-leg leotard, black thighhighs with garters, black boots, and wing-like rigging behind her. | More specific than "white coat, white leotard, and black thighhighs"; includes hair and rigging. |
| `official-rigging` | Official ship-introduction visual of Flandre in her white coat and hat, her winged battleship rigging behind her. | Replaces "winged battleship rigging" with the character and framing. |
| `official-debut-square` | Square official portrait of Flandre standing in her white coat and hat, smiling slightly, with her rigging behind her. | The existing alt only says "square official debut visual"; this describes what is visible. |
| `official-keyvisual` | Wide official debut key visual of Flandre in her white coat and hat, her winged rigging framing the scene. | The existing alt only says "wide official debut key visual"; add Flandre + rigging. |
| `official-expressions` | Official expression sheet: Flandre's face in a range of moods, from a bright open smile and a blush to closed eyes and a furrowed brow. | Describes the range; no need to list every panel. |
| `official-concept` | NAMYO's official concept sheet: Flandre floats against a white background in a long white coat over a white leotard, black thighhighs, and garter straps. | Corrects "NAM YO" to "NAMYO"; describes the reference-sheet composition. |
| `skin-forgiven` | Official skin artwork of Flandre in a black frilled maid dress and white apron, fallen on a café floor with a broom and a spill, tears in her eyes. | Same as featured; add "black bows and a white maid headdress" only if the crop shows them. |
| `skin-promo-one` | Official promotional visual for Flandre's maid skin, If Love is a Sin, Thou Art Forgiven: Flandre in her black-and-white maid dress, tearful and flustered. | "Verify against image": if this promo is the full café scene, use the fuller alt above; if it is a close-up, say "close-up". |
| `skin-promo-two` | Official promotional visual for Flandre's maid skin, If Love is a Sin, Thou Art Forgiven: Flandre in her maid headdress, blushing and tearful. | "Verify against image": differentiate from promo one; avoid two identical alts if the crops differ. |

### 11.2 Fan-art alts — small improvements

| Slug | Suggested alt text | Why |
|---|---|---|
| `apostle-at-rest` | Flandre sits hugging her knees in a dark, tilted fan illustration, her white coat and hat catching the light, a red bow in her hair. | Adds the red bow and the tilt; matches the hero. |
| `prayer-before-dust` | In a maid dress and white tights, Flandre sits on the floor holding the hem of her skirt, a red ribbon in her braid, smiling gently. | Adds the braid/ribbon and white tights; "gentle smile" already there. |
| `spilled-light` | Seen from the side, Flandre in her maid dress sits on the floor beside a sparkling spill, tears welling in her eyes. | Adds the side view and tears; keeps the light motif. |
| `sisters-in-repose` | Flandre and Marco Polo sit close together on a bed in a playful, teasing moment; Marco Polo leans in with a wink. | "Recline" overstates the pose; tags show sitting, playful expressions. |
| `beneath-cloudless-sky` | Flandre, Anchorage, and Unicorn gather under a bright blue sky, petals drifting around them; Unicorn holds a winged unicorn plush. | Adds the plush and the exact trio; "stand" is not guaranteed. |
| `golden-hour-spun` | Flandre stands at a DJ turntable with sunglasses and one hand raised, a little chick beside her under party lights. | Clarifies the turntable and chick; matches the title's "golden hour" without inventing a sunset. |
| `commanders-hands` | The Commander pinches a blushing Flandre's cheek; she raises both hands, eyes wide and cheeks flushed. | Keeps the comedy; adds her raised hands. |
| `earnest-offering` | Flandre in her maid headdress lifts the hem of her apron with a shy blush, lips parted. | More precise than "lifting her apron". |
| `bucket-of-sorrows` | In a maid dress, Flandre holds a wooden bucket and looks up with brimming eyes and a light blush. | Adds the blush; keeps the bucket and tears. |
| `commanders-table` | Flandre shares a table of ice cream and sweets with Dunkerque, Prinz Rupprecht, and the Commander; doughnuts and sparkles crowd the table. | Adds the sweets/doughnuts and the group; existing alt is fine but can be richer. |
| `not-yet-worthy` | Flandre, dressed as a maid, sits on the floor with a tearful, wobbly smile, white tights and a red bow. | Replaces "wobbling expression"; adds stable visual identifiers. |

### 11.3 Alt-text rules for this site

- **Name her:** begin with "Flandre" unless the surrounding caption already identifies her and the alt would become repetitive. Screen-reader users hear alt out of context.
- **Say "official" or "fan illustration":** "Official full-body artwork…" vs "Fan illustration of Flandre…"; this matters for credit and trust.
- **Artist is in the caption**, not usually the alt; include the artist only if the image is a concept/reference sheet where authorship is the point (e.g., NAMYO's concept sheet).
- **Do not say "image of" or "picture of"**; the screen reader announces the image role.
- **Decorative ornaments:** empty alt (`alt=""`) and `aria-hidden="true"` for SVG flourishes, rules, halos, corner ornaments, embers, and candle glow; the button's accessible name carries the meaning. Never put "gold ornament" in alt unless it encodes information.
- **Wordmark:** if rendered as text, no alt; if an SVG/PNG wordmark, give it a name: `FLANDRE — Sanctuaire de l'Apôtre`; if a decorative halo sits behind it, hide the halo.
- **Audio toggle:** icon is decorative; the button's accessible name is "Turn ambient sound on/off". Do not use alt "music note".
- **Candle buttons:** the button name includes "Candle {n}, unlit/lit…"; the flame glyph is decorative. Do not give the flame its own alt or label.
- **Thumbnails and lightbox:** use the same alt for thumbnail and full image; do not append "thumbnail". If the lightbox shows a crop, describe the full artwork once, not the crop geometry.
- **Keep it under ~140 characters when possible;** two short sentences are fine for a complex scene. Do not include prices, filenames, or dimensions.
- **Eye colour:** sources disagree (grey / blue-grey / grey-violet). Avoid making eye colour the sole identifier; "silver-white hair and black-and-white maid dress" are stable.
- **Correct metadata everywhere:** `NAM YO` → `NAMYO`; `If Love Is a Sin` → `If Love is a Sin, Thou Art Forgiven`; `Azur Lane Official (X)` artist credits should read `NAMYO`. If `asset-plan.json` keeps a separate display title in Title Case, keep the official lowercase `is` in the caption/alt/quotes or apply Title Case consistently; do not mix within one card.
- **Sensitive content:** all 20 images in the current plan are rated G/clean; keep alt text non-sexualised. The maid works are "maid café" scenes, not pin-up descriptions.

---

## 12. Copy inventory and build notes

### 12.1 Required fields checklist

- [x] `<title>` + meta description ≤160 chars + OG title/description
- [x] Nav labels (4) + music toggle + mobile menu labels
- [x] Hero: eyebrow, wordmark treatment, subtitle, lead, two CTAs, four-value stat strip
- [x] The Apostle: heading, kicker, three paragraphs, pull quote, profile labels/values, featured skin caption
- [x] Gallery: heading, kicker, intro, filters, counts, lightbox labels, artist/credits note
- [x] Vows: heading, kicker, four quotes with precise attributions
- [x] Sanctuary: heading, kicker, instructions, buttons, empty/lit/all-lit states, aria-live, blessing
- [x] Footer: disclaimer, copyright/credit, links, sign-off, credits anchor
- [x] Microcopy: loading, image failure, audio unsupported/failure, reduced motion, storage, empty states
- [x] Alt-text suggestions beyond `asset-plan.json`

### 12.2 Consistency lock

| Thing | Use | Do not use |
|---|---|---|
| Artist | **NAMYO** | NAM YO, Namyo (except when quoting a source) |
| Skin title | **If Love is a Sin, Thou Art Forgiven** | If Love Is a Sin… (unless a deliberate Title Case display; then be consistent) |
| Faction | **Vichya Dominion** | Vichya Church, Vichya Holy See (unless quoting story terminology) |
| Rarity | **Priority** (PR) | Super Rare, SSR, DR |
| Series | **PR6**, **Priority Research Series 6** | "sixth research program" as a proper name |
| Debut | **13 July 2023** | July 13, 2023 (in running copy; fine in metadata if needed) |
| Skin date | **December 2023** / **28 December 2023** (release) / **22 December 2023** (announcement) | "Dec 2023" in polished copy; "January 2024" as release |
| CV | **Kyoka Moriya (守屋亨香)** | Moriya Kyoka (unless a source uses it) |
| French | **Sanctuaire de l'Apôtre**, **Apôtre** | Sanctuaire de l'Apotre, Apotre |
| Commander in quotes | **You / Your** capitalised | you / your inside verbatim quotes |
| "Apostle" | Title: **the Apostle**, **Praise the Apostle**; description: **a young apostle** | Saint Flandre, the goddess |
| Visitor | **pilgrim** (sparingly), **you** | "my child", "little one", "master", "Commander" (unless quoting/imagining) |
| Quotes | Verbatim; translated lines marked | "fixed" grammar, lowercased You, merged lines |

### 12.3 What not to add

- No invented official titles, no "Saint Flandre", no fictional feast day, no made-up Bible verses, no fake developer quotes.
- No claims about the artist's intent beyond the readings marked in the dossier; phrase design readings as "reads as", "evokes", "the design suggests" when in doubt.
- No date for the candle ritual, no "real" church, no donation or "offering" system; the sanctuary is a fan metaphor.
- No sexualised copy, no "punishment" jokes, no "she's actually a child" jokes; her youth is treated with dignity.
- No extra lore dumps in the hero; the story aside is optional and stays one line.
- No emoji, no hashtags, no memes, no "uwu", no "best girl" ranking language. The closest permitted jest is the earnest-comic register ("her dignity is only slightly dented", "the game itself could not decide").

### 12.4 If the site needs one extra line

- **For the gallery as centrepiece:** "The windows are open. Stay as long as the light does."
- **For a loading state:** "Lighting the shrine…"
- **For a returning visitor with candles:** "Welcome back. {count} of your candles are still burning."
- **For an all-lit altar:** "Twelve small prayers, all for her."
- **For a footer sign-off:** "Praise the Apostle. And may her light never go out."

---

*End of copy deck. Prepared 20 December 2026 for the FLANDRE — Sanctuaire de l'Apôtre fan project. All official quotations remain the property of their respective rights holders; the shrine's original copy is offered with reverence, a little mischief, and rather a lot of candlelight.*
