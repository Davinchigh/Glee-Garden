# Glee Garden

**Live:** https://glee-garden.vercel.app

![Glee Garden home page: the heading "Gardening in your home, made joyful" above a garden photo](docs/screenshot.webp)

A concept garden care business for Accra, from brand to website: care plans and project pricing, a planting guide for southern Ghana and a plan builder where a garden grows as you choose. It is a design and front-end project, not a trading business.

**Built with:** Next.js, React, TypeScript and Tailwind CSS.

## How the code is organised

The home page is a list of sections. Copy lives in `content/`, pricing and the visit request live in `lib/`, interactive state lives in `hooks/`, and markup lives in `components/`. `docs/ARCHITECTURE.md` explains each layer.

```
app/            pages and global CSS
components/     layout, sections, and interactive UI
content/        words, prices, and lists
hooks/          React state and browser effects
lib/            estimate and visit request
tests/          unit tests for pricing and content
docs/           architecture note and screenshot
```

## Run locally

```bash
pnpm install
pnpm dev
pnpm lint
pnpm test
pnpm typecheck
pnpm build
```

`pnpm build` writes a static export to `out/`.

---

Built by [Benedict Frimpong Boateng](https://benedict-frimpong-boateng.vercel.app) with help from AI coding assistants (Claude Code).
