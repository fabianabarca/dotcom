# Fabián Abarca: Academic Website

Personal academic website of Fabián Abarca Calderón, professor at the School of Electrical Engineering of the University of Costa Rica and head of the Intelligent Mobility Systems Laboratory (SIMOVI). Built from the [Nuxt UI portfolio template](https://github.com/nuxt-ui-pro/portfolio).

## Sections

- **Home**: introduction, academic appointments, SIMOVI overview, latest posts, FAQ
- **Research** (`/projects`): SIMOVI projects
- **Publications**, **Teaching**, **Talks**, **Blog**, **About**

Markdown is rendered with [Comark](https://comark.dev) (`@comark/vue`) through `app/components/AppMarkdown.vue`; `mermaid` code blocks are drawn with [Pele](https://pele.run) via `comark-pele`.

## Editing content

All content lives in `content/` (YAML and Markdown). Entries marked `[PLACEHOLDER ...]` or with `picsum.photos` images are unknown details to replace. Search for them with `grep -rn PLACEHOLDER content app`.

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
