# Art direction

Visual identity for fabianabarca.com: **Swiss modernism meets contemporary editorial design, with the curiosity of an engineer's notebook.** This document records the audit, the directions considered, the system that was chosen, and how to extend it. The editorial side lives in the [content strategy](./content-strategy.md).

## 1. Visual audit

The site started from the Nuxt UI portfolio template. Assessed against the brief:

**What worked and was kept**

- Nuxt, Nuxt UI, Nuxt Content and `@nuxtjs/i18n`: routing, trilingual content, search, colour mode, Studio editing.
- Accessible primitives: the header with its mobile menu, the accordion, buttons, links.
- The content model and the rules that hide unverified records.

**What read as generic**

- A centred hero: circular avatar, headline, paragraph, two buttons.
- One narrow 56rem column with side borders, so every page had the same silhouette.
- Rounded cards for everything: areas of work, projects, questions.
- Pill badges for tags, tabs wrapping a single question, icon-led feature cards with unrelated icons.
- One neutral sans in three weights; no typographic hierarchy beyond size.
- Pure white and neutral grey with default blue: no palette that belongs to anyone.
- "Polaroid" photos and tilted blog thumbnails: decoration without a system behind it.

**What was missing**

- The full name, anywhere prominent.
- A grid, visible or implied.
- Any graphic language of its own.
- An authentic photograph. The configured picture is the geometric **FA** monogram, not a portrait.

## 2. Three directions

### A. Plano — the drawing sheet (selected)

- **Typography:** one grotesque for headlines, interface and text; a serif used only in italics as a counterpoint; a mono for annotations.
- **Colour:** ivory paper, warm near-black ink, cobalt as the single accent.
- **Layout:** a 12-column grid with a 5/7 split; hairline and ink rules; numbered sections; indexes and ledgers instead of cards.
- **Imagery:** original line figures drawn like notebook diagrams, starting with a construction drawing of the FA monogram; authentic photographs in greyscale when available.
- **Graphic language:** folios (01, 02 …), figure captions, coordinates, dimension lines.

### B. Revista — the literary journal

- **Typography:** serif display headlines, serif text, a small sans for navigation.
- **Colour:** cream paper, black ink, vermilion accent.
- **Layout:** centred mastheads, multi-column text, drop caps, pull quotes.
- **Imagery:** large photographs and full-bleed openers.
- **Graphic language:** ornaments, rules, running heads.

Elegant and personal, but it depends on photography and a steady flow of essays, and it says little about engineering.

### C. Laboratorio — the instrument panel

- **Typography:** monospace-led, with a condensed sans for titles.
- **Colour:** dark first, graph-paper lines, a signal colour.
- **Layout:** dense panels, tables, status readouts.
- **Imagery:** charts and live data.
- **Graphic language:** units, timestamps, terminal conventions.

Distinctive, but it slides into a dashboard, narrows the identity to technology, and competes with the SIMOVI and transport projects it should stay separate from.

### Recommendation

**Direction A**, with B's serif italics borrowed for warmth. It matches the selected editorial voice ("the systems builder"): precise, structured, and curious rather than institutional. It is the only direction that stays interesting without photographs, which matters because none exist in the project yet. It is also the easiest to keep distinct from SIMOVI and InfoTP: the accent is a deep cobalt, not the lab's cyan, and the graphic language comes from a personal mark rather than from transport imagery.

## 3. Design system

All tokens live in `app/assets/css/main.css`; component defaults live in `app/app.config.ts`.

### Colour

| Role | Light | Dark |
| --- | --- | --- |
| Background (`bg-default`) | paper `#f6f3eb` | ink-900 `#181715` |
| Raised surface (`bg-elevated`) | ink-50 `#fbf9f5` | ink-800 `#282623` |
| Text (`text-default`) | ink-800 `#282623` | ink-200 `#e3dfd6` |
| Headings (`text-highlighted`) | ink-900 `#181715` | ink-50 `#fbf9f5` |
| Secondary text (`text-muted`) | ink-600 `#5a5651` | ink-400 `#a49f97` |
| Hairline (`border-default`) | ink-300 `#d0ccc2` | ink-700 `#413e3a` |
| Structural rule (`border-inverted`) | ink-900 | paper |
| Accent (`text-primary`) | cobalt-700 `#0733b8` | cobalt-400 `#6c9cff` |
| Invitation band (`--band-bg`) | cobalt-700 with paper text | cobalt-400 with ink-900 text |

Contrast against the page background: body text 13.6:1, secondary text 6.6:1, accent 8.7:1 (light); 13.5:1, 6.8:1, 6.7:1 (dark). The faintest text level, used for separators, is 4.8:1.

Rules:

- Cobalt is the only colour. It marks links on hover, numbering, the active page, the figures, and one full-bleed band per page.
- No gradients, shadows, blur or rounded corners (`--ui-radius: 0`).
- Use the semantic classes (`text-muted`, `border-default` …), never raw palette classes.

### Typography

| Family | Role |
| --- | --- |
| Schibsted Grotesk (400–900) | Headlines, interface, text |
| Instrument Serif italic | Emphasis inside headlines; article titles (regular) |
| Inconsolata | Annotations: labels, folios, captions, metadata |

| Token | Size | Use |
| --- | --- | --- |
| Nameplate | fitted to the container width | Full name on the homepage |
| `text-headline` | 2.5–5.5rem, 700, −0.04em | Page titles |
| `text-statement` | 2–4rem, 600 | Homepage statement |
| `text-title` | 1.75–2.75rem, 600 | Section titles |
| `text-deck` | 1.19–1.5rem, 400 | Introductions |
| Body | 1.0625–1.125rem, line-height 1.65 | Running text, at most 42rem wide |
| `annotation` | 0.75rem mono, uppercase, +0.08em | Labels and metadata |

A phrase wrapped in asterisks in a page `title` is set in serif italic: `"Researching the systems *behind mobility*"`. Use it once per headline, on the phrase that carries the idea.

### Grid and spacing

- Container: 84rem, with 1.25 / 2 / 2.5rem side margins.
- `grid-editorial`: 12 columns (4 below 48rem); gutter 1.25rem, 2rem from 64rem.
- The recurring split is **5 + 7**: headings, labels and years in columns 1–5; text and entries in columns 6–12. The homepage reverses it (7 + 4) for the statement and its figure.
- Sections are separated by `--space-section` (4–8rem). Inside a section, spacing steps are 0.75, 1.5, 2.5 and 3.5rem.
- Ink rules (1px, text colour) open a block; hairlines separate the items inside it.

### Components

| Element | Treatment |
| --- | --- |
| Header | Solid paper, hairline below, monogram and name, text navigation with a cobalt bar under the current page, language codes `ES / EN / PT` |
| Mobile menu | Full-screen numbered index in large type |
| Homepage hero | Mono strip, fitted nameplate, statement, introduction, figure, five-part contents index |
| Page header | Breadcrumb and folio, headline, ink rule, introduction on the 7-column side |
| Long-form text | Numbered side headings on the 5-column side, text on the 7-column side |
| Projects | Numbered index rows: title, description, tags and status, arrow |
| Publications, courses, talks, appointments | Ledger: group heading on the left, entries on the right |
| Notes | Serif titles with mono date and reading time |
| Tags and metadata | Mono uppercase text, no pills |
| Buttons | Square, ink fill; secondary actions are text links with an arrow |
| Empty states | Dashed mono note |
| Footer | Cobalt invitation band, then index, links and colophon |

Nuxt UI is still used where it earns its place: `UApp`, `UHeader`, `UNavigationMenu`, `UContainer`, `UButton`, `ULink`, `UAccordion`, `UContentSearch`, `UContentSurround`, `UError`, `UIcon`. `UPage`, `UPageHero`, `UPageSection`, `UPageCard`, `UPageGrid`, `UBadge`, `UTabs`, `UBlogPost` and `UFooter` were replaced by semantic markup on the grid.

### Figures

- **Fig. 01** (`FigureMonogram`): construction drawing of the FA monogram. The mark is one L-shaped form on a 2u square, repeated and turned 45°; the drawing shows the unit, the dimension lines and the path of the rotation.
- **Fig. 02** (`FigureFeedback`): block diagram of a system with a feedback path.

New figures should follow the same rules: line work in the text colour, one element in cobalt, mono labels, a numbered caption.

### Motion

- One easing curve (`--ease-editorial`) and short durations.
- On load: the hero rises in steps, the rule draws from the left, and the second form of the monogram turns into place.
- On scroll: `.reveal` blocks rise as they enter, only in browsers that can run it off the main thread; elsewhere they are simply visible.
- On hover: links take the accent, arrows move in their direction.
- Between pages: a 180ms fade.
- Everything is disabled under `prefers-reduced-motion`, including the colour-mode wipe.

## 4. Working with the system

- **Add a photograph:** put the file in `public/` and set `global.portrait.src` in `app/app.config.ts`. It replaces Fig. 01 in the hero and opens the About page, in greyscale with a numbered caption.
- **Add a section to a page:** start with `SectionLabel`, place content on `grid-editorial`, and keep to the 5 + 7 split.
- **Add a page:** use `PageHeader` and `EditorialProse`; register the route name in `app/composables/useNavLinks.ts` to give it a folio.
- **Change the accent or paper:** edit the `--color-cobalt-*`, `--color-ink-*` and `--color-paper` tokens. `--ui-primary` and `--band-bg` choose which cobalt shade is the accent (700 in light mode, 400 in dark). The favicon (`public/favicon.svg`) carries its own copy of the accent.

## 5. Open items

- **Photography.** No authentic portrait or project photographs exist in the repository. The design does not depend on them, but a portrait would strengthen the hero and the About page.
- **Location line.** The hero and footer show "San José, Costa Rica · 9.94° N, 84.05° W" (`global.location` in `app/app.config.ts`). Confirm or change it.
- **Social preview image.** The Open Graph image has not been redesigned.
