# DESIGN.md — Farid Ardila Portfolio

> This describes the earlier design, now at `/anterior/`. The main page is the paper street in `src/ciudad/`, with its pictures in `public/ciudad/`.

A semantic design system document capturing the visual identity, tokens, component rules, layout philosophy, and editorial taste of Farid Ardila's portfolio (`https://faridardila.github.io/portfolio/`). Ready to import or reference directly inside **Google Stitch**.

---

## 1. Visual Theme & Atmosphere

Warm, playful, **editorial paper craft** — like a modern indie design magazine mixed with a personal sketchbook.
- **Mood:** Approachable, confident, tactile, uncluttered, human. Never sterile corporate SaaS, never dark neon cyberpunk.
- **Canvas:** Warm cream paper (`#f1efe8`) dominates every page and slide-up dossier, anchored by bold near-black ink (`#141414`) and punctuated with deliberate hits of crimson (`#c52929`), teal (`#3aa89c`), and sun yellow (`#ffd84d`).
- **Editorial Signature:** Tight geometric display type (`Rethink Sans`) paired with sparingly used handwritten marker notes (`Reenie Beanie`) for personality and warmth, plus clean UI cards and framed interface previews with crisp solid offset shadows.
- **Restraint:** Prefer open space directly on the paper canvas over boxes inside boxes. Every decorative element, tag, or border must earn its spot.

---

## 2. Color Palette & Roles

| Role | Token | Hex / Value | Usage Rules |
| --- | --- | --- | --- |
| **Paper Canvas** | `--color-bg` | `#f1efe8` | Primary page background, dossier sheet background, light pill text on dark/teal cards. |
| **Surface (Card)** | `--color-surface` | `#ffffff` | White bento cards, KPI baseline cards, preview window frames, modal imagery. |
| **Soft Surface** | `--color-surface-soft` | `#efece4` | Language switcher track, topbar utility pills, `More experiments` strip, figure captions. |
| **Warm Accent** | `--color-card-accent` | `#e9e7db` | Subtle neutral placeholder or media backing. |
| **Primary Crimson** | `--color-primary` | `#c52929` | Brand accent, hero arch, active language pill, section kickers, Aquanova tile, contact banner, reading progress bar, handwritten `Hello!`. |
| **Complementary Teal** | `--color-complement` | `#3aa89c` | Ventanilla Social featured tile, hero collage accent circle & stroke, offset shadow on dark `PosYa!` preview, positive KPI block. |
| **Sun Yellow Highlight** | `--color-highlight` | `#ffd84d` | `2nd` achievement card, hero collage accent circle, `no login wall!` sticker, before→after KPI block, high-contrast button accents. |
| **Primary Ink** | `--color-ink` | `#141414` | Headlines, body emphasis, `PosYa!` tile, solid pill CTAs, crisp 1–2px structural borders, hard offset shadows. |
| **Body Secondary** | *(prose ink)* | `#3f3c37` / `#46433e` | Long-form paragraphs inside hero and case studies (softer than pure black while keeping high legibility). |
| **Muted Ink** | `--color-muted` | `#6f6a62` | Inactive nav/switcher controls, metadata labels, captions, footer copy. |
| **Hairline Border** | `--color-line` | `rgba(20, 20, 20, 0.14)` | Floating pill topbar, soft buttons, default cards, internal dividers. |

### Semantic Status Colors *(inside case-study demos & data states)*
- **Pass / Positive:** Text `#1e7a3d` on `#e7f4ec` (`border: rgba(30, 122, 61, 0.3)`).
- **Fail / Error:** Text `#b42318` on `#fdecea` (`border: rgba(180, 35, 24, 0.35)`).
- **Alert / Warning:** Text `#8a5a00` on `#fff4d6` (`border: #8a5a00`).

### Contrast Guardrails (WCAG AA)
- **On Teal (`#3aa89c`):** Always use **dark ink (`#141414`)** — `6.3:1` contrast. **Never** use white text on `#3aa89c`.
- **On Sun Yellow (`#ffd84d`):** Always use **dark ink (`#141414`)** (or crimson `#c52929` only on very large display numbers like `96px`).
- **On Crimson (`#c52929`):** Use pure white (`#ffffff`) — `5.6:1` contrast.
- **On Ink (`#141414`):** Use `#ffffff` or `#f1efe8` paper.
- **Focus Ring:** Visible `:focus-visible` outline of `2px solid #c52929` with `3px` offset (`border-radius: 4px`).

---

## 3. Typography Rules

All fonts loaded from **Google Fonts**.

| Role | Family | Weights | Typical Sizes & Tracking |
| --- | --- | --- | --- |
| **Display & Headings** | `Rethink Sans` | `700`, `800` | Hero `clamp(44px, 5.8vw, 84px)/1`, section titles `clamp(36px, 4.4vw, 60px)/1`, card titles `26–44px/1.05`, tracking `-0.02em` to `-0.04em`. |
| **Handwritten Accent** | `Reenie Beanie` | `400` | Hero greeting (`Hello!`, `clamp(56px, 6vw, 88px)/0.8`, crimson), tilted sticker notes (`no login wall!`, `22–26px`, rotated `6°`). Use **sparingly** (max 1–2 spots per view). |
| **Body & UI Copy** | `Plus Jakarta Sans` | `400`, `500`, `700` | Hero lead `17px/1.65`, case-study prose `15.5px/1.65`, buttons `13.5–14px/1`, card summaries `13.5–15.5px/1.5`. Max line length `46–68ch`. |
| **Micro Labels & Meta** | `Inter` | `400`, `500`, `600` | Uppercase kickers `10.5–11px` (`letter-spacing: 0.08–0.10em`), switcher buttons `11.5–12px`, contrast badges `12px`. |

### Microcopy Style Rules
- **Separators:** Prefer **em-dash (`—`)** over middot (`·`) for breadcrumbs and inline badge pairs (e.g., `Case study — Ventanilla Social`, `2.2:1 — Fail`, `14.8:1 — AA+`).
- **Section Kickers:** Plain, short, unnumbered uppercase labels (e.g., `THE PROBLEM`, `ACCESSIBILITY & HIERARCHY` — **no** `01 ·`, `02 ·` prefixes).
- **Concise Metadata:** Keep role/context/scope terse (`UX/UI + prototype`, `Academic`, `Main page`).
- **No Unnecessary Tags:** Avoid stacking redundant domain badges or status pills above card titles when the card's color and preview already communicate context.

---

## 4. Layout Principles & Grid

- **Container:** `max-width: 1100px` centered; dossier inner reading column `max-width: 880px`.
- **Responsive Horizontal Padding:** `clamp(20px, 4vw, 56px)`.
- **Section Vertical Rhythm:** `72px` vertical padding between homepage sections; `clamp(36px, 5vw, 56px)` vertical gap between case-study sections.
- **Border Radius Scale:**
  - Floating pills, nav, language switch, buttons: `999px`
  - Paper Dossier top corners: `30px 30px 0 0` (`22px` on mobile)
  - Contact banner: `40px`
  - Bento & project cards: `28px` (`--radius`)
  - Inner figures, KPI cards, outcome columns: `20px`
  - Framed preview windows: `16–18px`
- **Homepage `Selected work` Bento Grid (3 columns, `18px` gap):**
  1. **Row 1 (3 cols, horizontal):** Featured case study (*Ventanilla Social*, teal `#3aa89c`, copy left + preview right).
  2. **Rows 2–3:** Left **2×2** (*Senselife*, white `#ffffff`, vertical stack: preview top + copy bottom). Right **1×1 stacked pair** (*Aquanova* crimson `#c52929` top, *PosYa!* ink `#141414` bottom — preview top + copy bottom).
  3. **Row 4 (3 cols, horizontal strip):** *More experiments* (`#efece4` soft surface, circular crimson arrow on the right).
- **Case-Study Gallery Layout:** 2-column **CSS multi-column masonry** (`column-count: 2`, `column-gap: 14px`, `margin-bottom: 14px`) so images pack tightly with uniform vertical spacing and captions wrap strictly to their own text height (never stretched empty boxes).
- **Case-Study Outcomes Row:** 3 equal columns, clean white cards with **heading + bullet list only** (no colored pill tags).
- **Case-Study KPI Row:** 4 equal cards reading left → right without `BEFORE` / `AFTER` tags: **2 white baseline cards** first, followed by **2 colored comparison cards** (yellow `#ffd84d` and teal `#3aa89c`) showing `old → new`.
- **Two-Column Problem Split:** Left column holds eyebrow + `h2` + prose together so the top of the right-column visual aligns **0px flush** with the top of the eyebrow.

---

## 5. Component Stylings

### Floating Topbar Navigation
- Sticky pill bar (`top: 14px`, `border-radius: 999px`, `background: rgba(255, 255, 255, 0.75)`, `backdrop-filter: blur(14px)`, `border: 1px solid rgba(20, 20, 20, 0.14)`, soft shadow `0 8px 30px rgba(0, 0, 0, 0.06)`).
- Contains logo mark, main anchor links (`Work`, `Wins`, `Contact`), and 5-language pill switcher (`EN / ES / IT / FR / TR`) inside a `#efece4` track with active crimson pill.

### Hero Portrait Geometric Collage
- Never use blobby duplicated organic outlines.
- Compose behind the transparent cutout portrait:
  - **Crimson arch** (`#c52929`, `2px solid #141414`, rounded top semicircle `180px`, bottom corners matching `--radius: 28px`) cropping the portrait flush at the bottom while the head rises freely above.
  - **Teal circle** (`#3aa89c`, `2px solid #141414`) peeking from bottom-right behind the arch.
  - **Sun-yellow circle** (`#ffd84d`, `2px solid #141414`) overlapping upper-left edge.
  - **Minimal curved teal stroke** with tiny crimson pin dot (`2px` black outline) floating upper-right.

### Buttons & Pills
- **Primary solid pill:** `#141414` bg, `#fff` / `#f1efe8` text, `border-radius: 999px`, `padding: 13px 22px`, hover shifts to `#c52929` with `translateY(-2px) rotate(-1deg)`.
- **Contextual project CTAs:**
  - *Read case study →* (internal dossier trigger) — arrow `→`
  - *View on GitHub ↗* (external link) — diagonal arrow `↗`
  - On crimson card: white pill with crimson text. On ink card: `#f1efe8` pill with dark ink text. On teal/white cards: `#141414` pill with light text.
- **Dossier utility pills (`← Close`, `Copy link`):** Soft neutral pill matching `#efece4` surface with `1px solid rgba(20, 20, 20, 0.14)` border — never harsh heavy black outlines against the cream header. Separate `←` arrow and label with `gap: 8px`.

### Framed Interface Previews (`.mini-browser`)
- Rounded `16–18px` white window, `1.5px solid #141414`, **solid hard offset shadow** (`7px 7px 0 rgba(20, 20, 20, 0.88)` on light/teal/crimson tiles; `5px 5px 0 #3aa89c` on dark ink tile).
- **Important:** Previews must stay **still inside their card** on hover (let only the outer bento card lift slightly — no independent window wobble or rotation).
- Keep previews faithful to the actual product UI (e.g., miniature `GOV.CO` header, accessibility strip, real screenshot, or clean custom vector map).

### Slide-Up "Paper Dossier" Sheet (`#case/<slug>`)
- Deep-linkable modal sheet sliding up over a blurred dark scrim (`rgba(20, 20, 20, 0.56)` + `blur(8px)`).
- Surface `#f1efe8`, `max-width: 1040px`, top radius `30px`, `1px solid #141414`.
- Sticky translucent cream header with `← Close`, `Case study — Project Name`, `Copy link`, `EN | ES` toggle, and a `3px` crimson scroll-progress line along the bottom border.
- Content sits **directly on the paper canvas** — metadata has **no box/background**, side-by-side diagrams have **no outer demo wrapper or tabs**, standalone interactive simulators float directly centered on the paper without nested cards.
- Every image figure opens a full-size dark zoom **lightbox** (`Escape` closes lightbox first, then dossier).

### Figures & Lightbox Cards
- Clean image top (`#ffffff`) + soft beige caption strip (`#efece4`) separated by a `1px` hairline border.
- Bottom-right `Zoom ↗` dark translucent pill hint (`rgba(20, 20, 20, 0.78)`).
- Lightbox backdrop `rgba(14, 14, 14, 0.88)` + blur, white image frame, centered readable caption.

---

## 6. Depth, Elevation & Motion

- **Flat + Tactile Offset:** Avoid diffuse muddy drop shadows on cards. Use crisp `1px` borders for structure, soft elevation only on the floating topbar and hover states, and **solid crisp offset shadows** (`5–7px`, zero blur) exclusively on framed preview windows and stickers.
- **Playful Spring Easing:** Card hovers and buttons use `cubic-bezier(0.34, 1.56, 0.64, 1)` for a gentle lift (`-6px`) and micro-tilt (`-0.35deg` to `-1deg`).
- **Dossier Entrance:** Smooth decelerating slide (`cubic-bezier(0.22, 1, 0.36, 1)`, `0.42s`).
- **Smooth Scroll:** Lenis inertia scrolling on main page; locked (`lenis.stop()` + `data-lenis-prevent`) when dossier is open.
- **Reduced Motion:** Always respect `@media (prefers-reduced-motion: reduce)` by disabling transitions and animations.

---

## 7. Do's & Don'ts

**Do**
- Put content, metadata, sitemaps, and standalone interactive demos directly on `#f1efe8` paper whenever possible.
- Keep **1 clear CTA** per project card (`Read case study →` vs `View on GitHub ↗`).
- Use dark ink (`#141414`) on `#3aa89c` teal and `#ffd84d` yellow surfaces.
- Use `—` (em-dash) for separators in breadcrumbs, eyebrows, and status badges.
- Keep interactive toolbars (e.g., `A+`, `A−`, `High contrast`) borderless and right-aligned above their preview.
- Keep case-study galleries tightly packed in vertical masonry columns.

**Don't**
- Don't nest bordered cards inside bordered cards inside bordered cards (max 1 framed surface around an image or widget).
- Don't add decorative dots next to demo titles or numbered prefixes (`01 ·`) on section kickers.
- Don't add floating eyebrow/domain badges inside project cards if the card already speaks clearly.
- Don't use white text on `#3aa89c` teal or `#ffd84d` yellow.
- Don't stretch short image captions to match a taller sibling card's height.
- Don't wobble preview windows independently on hover.
- Don't add a heavy closing CTA banner at the bottom of case-study dossiers unless explicitly requested.

---

## 8. Responsive Behavior

- **Desktop (`> 820px`):** 2-column hero, 3-column bento (`3` full-width → `2×2` + stacked `1×1`/`1×1` → `3` full-width), 4-column metadata & KPIs, 3-column outcomes, 2-column masonry gallery, 2-column problem split & IA compare.
- **Tablet / Mobile (`≤ 820px`):** All grids collapse cleanly to `1` column; gallery switches to `column-count: 1`; dossier metadata & KPIs flow `2×2`; topbar nav links hide on `≤ 768px` keeping logo + language pill; dossier breadcrumb hides on `≤ 560px`.
- **No horizontal overflow:** `overflow-x: clip` on `body` and flexible widths everywhere.

---

## 9. Agent Prompt Guide (for Google Stitch)

Copy-paste this block when starting a new screen or exploration in **Stitch**:

> Design a responsive screen matching Farid Ardila's portfolio system (`DESIGN.md`): warm cream paper canvas (`#f1efe8`), near-black ink (`#141414`), primary crimson (`#c52929`), complementary teal (`#3aa89c`, always paired with dark `#141414` text), and sun-yellow highlight (`#ffd84d`). Use `Rethink Sans` ExtraBold for tight display headings, `Plus Jakarta Sans` for friendly readable body copy, `Inter` for uppercase micro-labels, and `Reenie Beanie` sparingly for handwritten margin notes or tilted yellow stickers. Keep layouts open and editorial — avoid nested card boxes, use rounded `28px` bento cards with `1px` borders, crisp solid offset shadows (`7px 7px 0 #141414`) on miniature product preview windows, pill-shaped `999px` buttons, and em-dash (`—`) separators instead of middots (`·`). Ensure WCAG AA contrast everywhere and calm, tactile editorial warmth.
