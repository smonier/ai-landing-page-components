# ai-landing-page-components

A **Jahia JavaScript module** providing a complete set of modern, design-system-aligned components and page templates for building AI-generated landing pages.

Built as part of the [ai-landing-page-generation](https://github.com/smonier/ai-landing-page-generation) project — a reference architecture that uses AI to generate CMS content and assemble landing pages automatically inside Jahia.

---

## Overview

This module delivers two ready-to-use page templates and eight reusable content components, all styled with a unified design system (blue/purple palette, card-based layout, responsive). Components are droppable via Jahia's jContent editor and are fully i18n-ready (English & French).

---

## Templates

| Template                   | Node type                 | Description                                                                                         |
| -------------------------- | ------------------------- | --------------------------------------------------------------------------------------------------- |
| **Landing Page — Classic** | `ailp:landingPageClassic` | Linear top-to-bottom layout: full-width hero → stacked content sections → gradient CTA band         |
| **Landing Page — Split**   | `ailp:landingPageSplit`   | Asymmetric 60/40 split hero (content left, dark social-proof panel right) → stacked body → CTA band |

### Classic layout

```
┌─────────────────────────────────────┐
│           HeroBanner (hero)         │  ← full-width, edge-to-edge
├─────────────────────────────────────┤
│   sections area (max-width 1200px)  │  ← RichText, TextImage, GridRow,
│   gap: 3rem between components      │    Card, Testimonial, Quote, CTA
├─────────────────────────────────────┤
│     CTA Banner (blue→purple grad.)  │  ← RichText + CallToAction
└─────────────────────────────────────┘
```

### Split layout

```
┌──────────────────────┬──────────────┐
│  heroContent (60%)   │ heroSide(40%)│  ← left: HeroBanner/RichText
│                      │  dark panel  │    right: Testimonial/Quote/CTA
├──────────────────────┴──────────────┤
│   bodyContent area (max-width 1200) │  ← all components
├─────────────────────────────────────┤
│     CTA Banner (navy→indigo grad.)  │
└─────────────────────────────────────┘
```

---

## Components

| Component          | Node type           | Key fields                                                                                 |
| ------------------ | ------------------- | ------------------------------------------------------------------------------------------ |
| **Hero Banner**    | `ailp:heroBanner`   | `headline`, `subheadline`, `backgroundImage`, child `ailp:callToAction` nodes              |
| **Call To Action** | `ailp:callToAction` | `label`, `url`, `target`, `styleVariant` (primary / secondary / ghost)                     |
| **Card**           | `ailp:card`         | `title`, `content` (richtext), `ctaLabel`, `ctaUrl`, `ctaVariant` — CTA pill aligned right |
| **Grid Row**       | `ailp:gridRow`      | `columns` (1–4) — accepts any droppable component per cell                                 |
| **Rich Text**      | `ailp:richText`     | `content` (WYSIWYG richtext)                                                               |
| **Text + Image**   | `ailp:textImage`    | `title`, `text` (richtext), `image`, `imagePosition` (left/right), child CTAs              |
| **Testimonial**    | `ailp:testimonial`  | `quote`, `authorName`, `authorRole`, `authorCompany`, `authorImage`                        |
| **Quote**          | `ailp:quote`        | `text`, `attribution`, `variant` (block / pull / centered)                                 |

### Component nesting rules

```
ailp:landingPageClassic
  └── hero          → ailp:heroBanner
  └── sections      → ailp:richText, ailp:textImage, ailp:gridRow,
                       ailp:card, ailp:testimonial, ailp:quote, ailp:callToAction
  └── ctaBanner     → ailp:richText, ailp:callToAction

ailp:landingPageSplit
  └── heroContent   → ailp:heroBanner, ailp:richText
  └── heroSide      → ailp:testimonial, ailp:quote, ailp:callToAction
  └── bodyContent   → ailp:richText, ailp:textImage, ailp:gridRow,
                       ailp:card, ailp:testimonial, ailp:quote, ailp:callToAction
  └── ctaBanner     → ailp:richText, ailp:callToAction

ailp:heroBanner
  └── * → ailp:callToAction

ailp:textImage
  └── * → ailp:callToAction

ailp:gridRow
  └── * → any jmix:droppableContent
```

---

## Design system

All components share a single compiled stylesheet (`dist/assets/style.css`).

| Token                 | Value          |
| --------------------- | -------------- |
| Primary blue          | `#2563eb`      |
| Purple accent         | `#7c3aed`      |
| Dark navy             | `#0f172a`      |
| Page background       | `#f8fafc`      |
| Card background       | `#ffffff`      |
| Card border           | `#e2e8f0`      |
| Body text             | `#475569`      |
| Heading text          | `#0f172a`      |
| Border radius (cards) | `16px – 24px`  |
| CTA border radius     | `100px` (pill) |

---

## Project structure

```
ai-landing-page-components/
├── src/
│   └── components/
│       ├── CallToAction/          # ailp:callToAction
│       ├── Card/                  # ailp:card
│       ├── GridRow/               # ailp:gridRow
│       ├── HeroBanner/            # ailp:heroBanner
│       ├── LandingPageClassic/    # ailp:landingPageClassic (template)
│       ├── LandingPageSplit/      # ailp:landingPageSplit   (template)
│       ├── Quote/                 # ailp:quote
│       ├── RichText/              # ailp:richText
│       ├── TextImage/             # ailp:textImage
│       └── Testimonial/           # ailp:testimonial
├── settings/
│   ├── definitions.cnd            # shared ailpmix:component mixin
│   ├── locales/                   # en.json / fr.json (UI labels)
│   ├── resources/                 # .properties (jContent field labels)
│   └── content-editor-forms/
│       └── fieldsets/             # custom field editors per type
├── docker/
│   └── provisioning.yml           # auto-provisioning for dev Jahia
├── docker-compose.yml
├── vite.config.mjs
├── tsconfig.json
└── package.json
```

Each component folder follows the same convention:

```
ComponentName/
  definition.cnd          ← JCR node type definition
  types.ts                ← TypeScript props interface
  default.server.tsx      ← Jahia server-side view (React/TSX)
  ComponentName.module.css
```

---

## Getting started

### Prerequisites

- Node.js ≥ 20
- Yarn ≥ 4
- Docker & Docker Compose

### Install dependencies

```bash
yarn install
```

### Start the development Jahia instance

```bash
docker compose up --wait
```

This starts a Jahia EE 8.2 instance at [http://localhost:8080](http://localhost:8080) with the module auto-provisioned.

### Build & watch

```bash
# Single build
yarn build

# Watch mode — rebuilds and redeploys on every file change
yarn dev
```

### Deploy to a running Jahia

```bash
yarn build && yarn package && yarn deploy
```

---

## Scripts

| Script         | Description                                             |
| -------------- | ------------------------------------------------------- |
| `yarn build`   | TypeScript check → Vite SSR build → package as `.tgz`   |
| `yarn dev`     | Watch mode — rebuilds on change                         |
| `yarn package` | Packs the module to `dist/package.tgz`                  |
| `yarn deploy`  | Deploys the packaged module to the local Jahia instance |
| `yarn lint`    | ESLint check                                            |
| `yarn format`  | Prettier format                                         |
| `yarn clean`   | Remove `dist/`                                          |

---

## Internationalization

All content properties marked `i18n` in `.cnd` files are translatable per language in jContent.

UI labels (field names, tooltips, choicelist values) are provided in:

| File                                                          | Purpose                              |
| ------------------------------------------------------------- | ------------------------------------ |
| `settings/locales/en.json`                                    | Runtime i18n keys used in components |
| `settings/locales/fr.json`                                    | French runtime keys                  |
| `settings/resources/ai-landing-page-components_en.properties` | jContent editor labels (EN)          |
| `settings/resources/ai-landing-page-components_fr.properties` | jContent editor labels (FR)          |

---

## Related project

This module is the **component library** half of the [ai-landing-page-generation](https://github.com/smonier/ai-landing-page-generation) repository, which provides:

- An AI content-generation pipeline that produces structured JSON matching these component schemas
- Jahia provisioning scripts to auto-create page trees from generated content
- Prompt templates for different industry verticals (healthcare, SaaS, events, etc.)

---

## License

This project is licensed under the **Apache 2.0 License**. See [LICENSE](LICENSE) for details.

| Category     | Script                | Description                                                             |
| ------------ | --------------------- | ----------------------------------------------------------------------- |
| Build        | `build`               | Produces a deployable artifact that can be uploaded to a Jahia instance |
| Build        | `deploy`              | Pushes the build artifact to a Jahia instance                           |
| Development  | `dev` (alias `watch`) | Watches for changes and rebuilds the module                             |
| Code quality | `format`              | Runs Prettier (a code formatter) on your code                           |
| Code quality | `lint`                | Runs ESLint (a linter) on your code                                     |
| Utils        | `clean`               | Removes build artifacts                                                 |
| Utils        | `package`             | Packs distributions files in a `.tgz` archive inside the `dist/` folder |
| Utils        | `watch:callback`      | Called every time a build succeeds in watch mode                        |

## Configuration

If you don't use default configuration for the Docker container port and credentials, please modify the provided `.env` file.
