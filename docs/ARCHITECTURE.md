# Architecture

This note describes how the Glee Garden site is organised, what each part owns, and why. The live site is a single marketing page. The code is split so a reader can find copy, pricing, interaction, and layout in different places.

## What the site is

Glee Garden is a concept garden care business for Accra. The website is a static Next.js page: care plans, project price ranges, a planting guide for southern Ghana, a plan builder, and a visit form that does not send anything.

There is no server, database, or login. Every page is built ahead of time (`output: "export"` in `next.config.mjs`) and can be hosted as static files.

## Layers

The page is assembled from five layers. Each layer has one job.

### 1. Content and data (`content/`)

This folder holds the words, prices, lists, and image paths the page shows.

- `site.ts`: brand name, navigation, footer columns, hero copy, and other page-level text.
- `audiences.ts`: the four kinds of client.
- `services.ts`: the three core services and the extra care list.
- `plans.ts`: monthly care plans and one-off project ranges.
- `promises.ts`: the four promises under the process steps.
- `process.ts`: the three steps and the gardener values.
- `planting-guide.ts`: the twelve-month planting and care guide.
- `plan-builder.ts`: spaces, size ranges, sun options, and garden needs.
- `visit-form.ts`: visit form labels and the "I need help with" choices.
- `types.ts`: shared TypeScript shapes for those records.

Copy lives here so a wording change does not require opening a React component. Components import these lists and render them.

### 2. Domain logic (`lib/`)

This folder holds calculations and the visit-form action. It does not render UI.

- `estimate.ts`: turns a space, size, sun level, and chosen needs into a matching plan and an indicative monthly price. The plan builder calls this. The result is a rough guide, not a quote.
- `visit-request.ts`: handles a visit form submit. On this concept site it does not send or store anything. The form still goes through this function so a later real booking step has one place to live.

There is no remote API today. `visit-request.ts` is the stand-in for that boundary.

### 3. State and hooks (`hooks/`)

Interactive pieces keep their React state in hooks, not in the markup.

- `use-header-scroll.ts`: tracks scroll so the nav can tighten, hide, and show.
- `use-plan-builder.ts`: space, size, sun, needs, and the live estimate.
- `use-planting-guide.ts`: the selected month, starting on the current month.
- `use-visit-form.ts`: whether the concept form has been "sent".
- `use-site-motion.ts`: smooth scrolling, reveal-on-scroll, the statement highlight, and parallax.

A hook returns values and handlers. The matching component decides how those values look.

### 4. Presentational components (`components/`)

These files draw the page. They read content, call hooks, and return markup.

- `brand/`: the sprout mark and the wordmark.
- `layout/`: header, footer, and the motion runner that mounts the site-wide effects.
- `ui/`: small shared pieces, such as the sliding arrow on buttons.
- `sections/`: one file per home-page section (hero, services, plans, and so on).
- `plan-builder/`: the builder shell, the growing garden drawing, and the choice controls.
- `planting-guide/`: the month tabs and the plant and care panel.
- `visit/`: the visit form and its thank-you state.

Oversized files were split along those lines. The plan builder, for example, used to hold state, the SVG garden, and the form in one file. Those three jobs now sit in a hook, a drawing component, and a controls component.

### 5. Pages (`app/`)

- `layout.tsx`: HTML shell, metadata, fonts via CSS, and the skip link.
- `page.tsx`: the home page. It lists the sections in order and does not hold copy or business rules.
- `globals.css`: Tailwind layers, shared classes, and the motion styles the hooks and CSS animations rely on.

## How a request flows

1. Next.js builds `app/page.tsx` to static HTML.
2. The page renders layout and sections.
3. Sections read lists from `content/`.
4. Interactive sections call hooks.
5. Hooks call `lib/` when they need a price or a form result.
6. Client components hydrate in the browser for the nav, motion, plan builder, planting guide, and visit form.

## Data shapes

Records use named fields rather than positional tuples, except where a short pair is clearer (a nav label and its hash). Shared types live in `content/types.ts` so a plan, a service, or a month has one definition.

The estimate function takes typed ids (`SpaceId`, `NeedId`, `SunId`) so a typo in a need name fails at compile time.

## What stays the same

This layout is a code structure change. Headings, prices, images, colours, motion, and form behaviour stay as they are on the live site.

## Checks

- `pnpm lint` runs ESLint.
- `pnpm test` runs unit tests for pricing, content shape, and the visit request.
- `pnpm typecheck` runs the TypeScript compiler.
- `pnpm build` produces the static export in `out/`.
