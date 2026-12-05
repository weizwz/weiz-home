# weiz-home

[中文](README.md) | [English](README.en.md)

A clean, modern personal homepage (`home page`) crafted with an **Editorial Blueprint** aesthetic.

![](public/preview/image.png)

## Design System & Highlights

Minimalist developer workbench aesthetics inspired by the **Tailwind CSS** official Editorial Blueprint grid:

- **Engineering Blueprint Aesthetic**: Flanked diagonal rails, 1px hairline dividers, dot-matrix textures, and an interactive dark terminal card for a clean, structured look.
- **Bilingual Support**: Built-in Chinese and English switching across all sections and interactions.
- **Light & Dark Themes**: Seamless `System / Light / Dark` switching with zero-FOUC initialization, syncing Tailwind CSS v4 and Ant Design v6.
- **Subtle & Smooth Motion**: Features staggered entrances, project spotlight carousel, cover waterfall, and responsive viewport ruler, with `prefers-reduced-motion` support.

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
