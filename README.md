# Fabián Abarca: Academic Website

Personal academic website of Fabián Abarca Calderón, professor at the School of Electrical Engineering of the University of Costa Rica and head of the Intelligent Mobility Systems Laboratory (SIMOVI). Built from the [Nuxt UI portfolio template](https://github.com/nuxt-ui-pro/portfolio).

## Sections

- **Home**: nameplate and introduction, contents index, areas of work, featured projects, published notes, profile, and completed FAQ answers
- **Research** (`/investigacion`, `/en/research`, `/pt/pesquisa`): research themes and methods
- **Projects** (`/proyectos`, `/en/projects`, `/pt/projetos`): initiatives and portfolio
- **Publications**, **Teaching**, **Ideas and Notes**, **Talks**, **About**, **Contact**

See the [content strategy](docs/content-strategy.md) for positioning, audiences, editorial directions, and details still requiring confirmation.

## Design

The visual identity is documented in the [art direction](docs/art-direction.md): palette, typography, grid, components, and figures. Movement is specified in [motion](docs/motion.md) and implemented with Anime.js in `app/composables/useMotion.ts`. Design tokens live in `app/assets/css/main.css` and component defaults in `app/app.config.ts`.

- Wrap a phrase of a page `title` in asterisks to set it in serif italic, for example `"Ideas *and notes*"`.
- To show a portrait in the homepage hero and on the About page, add the photograph to `public/` and set `global.portrait.src` in `app/app.config.ts`. Until then the hero shows a construction drawing of the FA monogram.
- `global.location` in `app/app.config.ts` sets the location line shown in the hero and footer.

Markdown is rendered with [Comark](https://comark.dev) (`@comark/vue`) through `app/components/AppMarkdown.vue`; `mermaid` code blocks are drawn with [Pele](https://pele.run) via `comark-pele`.

## Editing content

The site is trilingual with `@nuxtjs/i18n`: Spanish (default, no URL prefix), English (`/en`) and Portuguese (`/pt`). Page slugs are translated (e.g. `/investigacion`, `/en/research`, `/pt/pesquisa`); they are configured in `nuxt.config.ts` (`i18n.customRoutes`/`pages`). UI strings live in `i18n/locales/*.json`.

All content lives in `content/{es,en,pt}/` (YAML and Markdown) with identical file names in each language folder. Keep `type`/`category` enum keys (e.g. `journal`, `talk`) identical across languages. Publications, courses, talks, and FAQ answers containing `PLACEHOLDER` are hidden; placeholder images from `picsum.photos` are also hidden. The About page keeps unfinished copy in the non-rendered `draftContent` field. Replace the unknown details before publishing them. Blog posts with `draft: true` are excluded from listings, search, and direct access; remove the flag or set it to `false` when ready to publish.

These visibility controls are not access controls: content collection data can still be downloaded. Do not put private information in content files.

## Editing with Nuxt Studio

[Nuxt Studio](https://nuxt.studio) is enabled (`studio` in `nuxt.config.ts`).

- **Development:** run `pnpm dev` and use the floating Studio button; edits are written to the local `content/` files.
- **Production:** deploy with `nuxt build` on a platform that supports SSR, then open `/_studio` and sign in with GitHub. Changes are committed to `fabianabarca/dotcom` on `main`. Create a GitHub OAuth App with the callback URL `<site-url>/__nuxt_studio/auth/github` and set `STUDIO_GITHUB_CLIENT_ID` and `STUDIO_GITHUB_CLIENT_SECRET` (see `.env.example`).

## Setup

Make sure to install the dependencies:

```bash
pnpm install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
pnpm dev
```

## Production

Build the application for production:

```bash
pnpm build
```

Locally preview production build:

```bash
pnpm preview
```

## Deployment

The site is deployed on [Vercel](https://vercel.com) at <https://fabianabarca.com>. Vercel detects Nuxt and needs no configuration file.

- **Production** deploys from `main`; every other branch and pull request gets a preview deployment.
- The canonical URL is set in `nuxt.config.ts` (`site.url`).
- To edit with Nuxt Studio in production, add `STUDIO_GITHUB_CLIENT_ID` and `STUDIO_GITHUB_CLIENT_SECRET` to the Vercel project's environment variables (see `.env.example`).
- DNS: point the apex domain and `www` to Vercel with the records shown under the project's **Domains** settings.

## Renovate integration

Install [Renovate GitHub app](https://github.com/apps/renovate/installations/select_target) on your repository and you are good to go.
