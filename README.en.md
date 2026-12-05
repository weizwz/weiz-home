# weiz-home

[中文](README.md) | [English](README.en.md)

A clean, modern personal homepage (`home page`) crafted with an **Editorial Blueprint** aesthetic.

![](public/preview/image.png)

## Design System & Highlights

Blends the **Tailwind CSS** editorial blueprint framing with **Developer Minimalism**:

- **Blueprint Rails & Atmosphere**: On `xl+` viewports, full-height `w-10` `.blueprint-hatch` diagonal rails flank the `max-w-7xl` main container. The Hero section pairs a seamless `.hero-spotlight` glow, `.blueprint-dots-masked` radial grid, corner `+` crosshairs, and an interactive dark terminal card (`profile.ts` / `stack.json` / `links.sh`).
- **Rhythmic & Interactive Sections**:
  - `01 / Featured Projects`: Dynamic spotlight carousel with a `01~07` tab rail, `5s` linear progress indicator, hover/manual pause, and keyboard navigation (`←` / `→`).
  - `02 / Cover Generator` (`ThisCover`): 3-column counter-scrolling cover waterfall with vertical edge fade (`.mask-fade-y`), hover-to-pause with a "View Larger" button, and a smooth `450ms` click-to-preview modal.
  - `03 / Knowledge & Notes`: Interactive responsive viewport ruler (`Desktop 1280px` / `md 768px` / `sm 375px`).
  - `04 / Articles & Notes`: 3-column engineering index grid with category filters, count badges, and expand/collapse controls.
  - `05 / About & Contact`: Asymmetric Bento layout featuring a high-contrast dark `// developer.metrics` card.
- **Native Dual Theme**: Supports `System / Light / Dark` modes with zero-FOUC initialization, syncing Tailwind CSS v4 `@custom-variant dark` and Ant Design v6 `ConfigProvider`.
- **Compositor-Only Motion**: Built around `--ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`) animating only `transform` and `opacity`, with full `prefers-reduced-motion` fallbacks.

## Tech Stack

- React 19 + React Router 8 + Vite 8 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Ant Design v6 (`ConfigProvider` dynamic theming + `@ant-design/icons`)
- `@iconify/react` (article card icons)

## Development & Build

```bash
# Install dependencies
pnpm i

# Start local dev server
pnpm run dev

# Run typecheck
pnpm run typecheck

# Build for production
pnpm run build
```

_Recommended for local development: `pnpm run dev`._

## Deployment

Deploy to Cloudflare Pages or Vercel:

```bash
# Authenticate with Cloudflare
npx wrangler login

# Deploy
pnpm run deploy
```

## Notes & References

- Device mockup tool: https://mockuphone.com/
- Iconify React API: https://iconify.design/docs/icon-components/react/
- Article icons: Powered by `@iconify/react` (see `app/utils/Icon.ts` and `app/components/common/Icon.tsx`)
- RSS feed source: `https://note.weizwz.com/feed.xml` (parsed in `app/routes/home.tsx` via `parseRSS`)
- Design guidelines & workflows: [.agent/workflows/weiz-style.md](.agent/workflows/weiz-style.md), [.agents/rules/ui-design-system.md](.agents/rules/ui-design-system.md), and [.agents/skills/weiz-ui-design/SKILL.md](.agents/skills/weiz-ui-design/SKILL.md)
