# Fabián Abarca: Academic Website

Personal academic website of Fabián Abarca Calderón, professor at the School of Electrical Engineering of the University of Costa Rica and head of the Intelligent Mobility Systems Laboratory (SIMOVI). Built from the [Nuxt UI portfolio template](https://github.com/nuxt-ui-pro/portfolio).

## Sections

- **Home**: introduction, academic appointments, SIMOVI overview, latest posts, FAQ
- **Research** (`/projects`): SIMOVI projects
- **Publications**, **Teaching**, **Talks**, **Blog**, **About**

Markdown is rendered with [Comark](https://comark.dev) (`@comark/vue`) through `app/components/AppMarkdown.vue`; `mermaid` code blocks are drawn with [Pele](https://pele.run) via `comark-pele`.

## Editing content

The site is trilingual with `@nuxtjs/i18n`: Spanish (default, no URL prefix), English (`/en`) and Portuguese (`/pt`). Page slugs are translated (e.g. `/investigacion`, `/en/research`, `/pt/pesquisa`); they are configured in `nuxt.config.ts` (`i18n.customRoutes`/`pages`). UI strings live in `i18n/locales/*.json`.

All content lives in `content/{es,en,pt}/` (YAML and Markdown) with identical file names in each language folder,. Keep `type`/`category` enum keys (e.g. `journal`, `talk`) identical across languages. Entries marked `[PLACEHOLDER ...]` or with `picsum.photos` images are unknown details to replace. Search for them with `grep -rn PLACEHOLDER content app`.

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

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Renovate integration

Install [Renovate GitHub app](https://github.com/apps/renovate/installations/select_target) on your repository and you are good to go.
