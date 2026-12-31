# Motion

How fabianabarca.com moves, and why. Motion extends the [art direction](./art-direction.md): it shows structure arriving, it never decorates.

## Principles

- **Emergence.** Text rises a few pixels into place as it becomes relevant.
- **Structure.** Rules draw from the left before the content they organise; diagrams are drawn in the order their parts relate.
- **Movement.** Arrows and bars move in the direction they point.
- **Precision.** One distance, one family of easings, short durations, nothing that overshoots.

The page's main heading never animates. It is there at the first paint and everything else composes around it.

## Specification

| Category | Duration | Easing | Notes |
| --- | --- | --- | --- |
| Micro-interaction (hover, focus) | 200 ms (250 ms for title rules) | `cubic-bezier(0.22, 1, 0.36, 1)` | CSS transitions |
| Reveal on scroll | 450 ms | `outQuint` | rise of 12 px with fade; neighbours 60 ms apart |
| Rule | 800 ms | `inOutCubic` | scales from the left |
| Introduction | 650 ms per element | `outQuint` | text settled within 0.9 s |
| Fig. 01, monogram | about 1.2 s | `inOutCubic` | once per visit |
| Fig. 02, feedback system | about 1.35 s | linear lines, `inOutQuad` nodes | once per page view |
| Page change | 180 ms | — | cross-fade only |

Tokens live in `app/utils/motion.ts` (JavaScript) and the `--motion-*` variables in `app/assets/css/main.css`.

## What moves

| Where | What happens |
| --- | --- |
| Homepage introduction | One timeline: the rule draws under the name, the strip fades, the statement, introduction and links rise, the figure fades in and the monogram is constructed, the contents index rises in sequence |
| Fig. 01 | The second form starts as the twin of the first and turns 45° into place along the drawn arc; the dimension lines and labels follow. It runs with the introduction when the figure is on screen, otherwise when it is reached |
| Fig. 02 | Drawn in signal order: input, summing junction, system, output, then the feedback path back to the junction. Each node appears after the line that reaches it |
| Page headers | The rule draws, then the introduction and its links rise |
| Section labels | Number and label fade, the rule draws |
| Areas of work | The list rule draws; each row reveals its letter, title and description in sequence |
| Project and note rows | Rows rise as they are reached. On hover or focus: a hairline draws under the title, the arrow moves along its diagonal, the number and tags gain contrast one after the other |
| Long-form pages | Side headings rise as they are reached; paragraphs do not move |
| Ledgers | Group title and entries rise as they are reached |
| Footer | The invitation's label, headline and links rise in sequence |
| Navigation | A bar grows under the hovered or focused link; the current page keeps it in the accent. Contents index entries grow an accent bar along their top edge |

## Implementation

Movement is driven by [Anime.js](https://animejs.com) 5, through three composables in `app/composables/useMotion.ts`:

| Composable | Use |
| --- | --- |
| `useIntro(root, id, compose)` | One timeline for what a visitor sees on arrival. Mark elements with `data-intro="name"` and place them with `add(name, kind, at)` |
| `useReveal(root)` | Scroll reveals. Mark a unit with `data-reveal` (`rise` by default, or `fade`, `rule`). Mark its children with `data-reveal-part` to reveal them in sequence instead of the unit. Called once per page and once in the footer |
| `useFigure(svg, build)` | Plays a figure's timeline the first time it is reached |

The figure choreography is in `app/utils/figures.ts`. Every composable creates its animations inside an Anime.js scope and reverts it when the component unmounts. Hover and focus states are CSS, so they also respond to the keyboard and need no script.

## Progressive enhancement

- **Without JavaScript** nothing is hidden: no stylesheet rule hides content on its own.
- **With reduced motion** nothing is initialised and CSS transitions are cut to nothing.
- **Starting states are set by the animation that undoes them.** Scroll-bound elements are only prepared while they are off-screen; anything already visible is left alone.
- **First paint.** The introduction acts on elements that are already on screen, so an inline script marks the document `data-motion="pending"` before the first paint, and CSS holds the `data-intro` elements invisible with an animation that releases them by itself after 1.1 s. If the timeline is ready in time it takes over without a flash; if not, the content simply fades in and the introduction is skipped.
- **Printing** shows everything, whatever its animation state.
- Only `opacity` and `transform` change, so nothing shifts layout.

## Adding motion

Ask first whether the movement explains something. If it does:

- A new section: put `data-reveal` on its heading block. Do not add it to paragraphs.
- A new list: `data-reveal` on each row, and a `data-reveal="rule"` element for its opening rule.
- A new figure: build a paused timeline in `app/utils/figures.ts` and bind it with `useFigure`.
