# AGENTS.md

Astro 4 + Tailwind 3.4 (via `@astrojs/tailwind`, `applyBaseStyles: false`) + React 18 blog. AstroPaper-based, restyled as a retro pixel theme (NES.css + Press Start 2P / VT323). No test framework.

## Commands

- `npm run dev` — dev server
- `npm run check` — `astro check` (typecheck; must pass before finishing)
- `npm run build` — `astro build` **+ jampack** (post-optimizer). Use this, not bare `astro build`, for final verification — jampack rewrites dist assets
- `npm run lint` — eslint; `npm run format` — prettier (astro plugin)
- husky + lint-staged formats staged files on commit; commitizen (`npm run cz`) for conventional commits

## CSS layering trap (critical)

- Tailwind directives are imported manually in `src/styles/base.css` (not auto-injected).
- **NES.css is unlayered; Tailwind utilities live in `@layer` — unlayered rules beat layered ones.**
- Any override of NES.css classes (`.nes-btn`, `.nes-input`, dark-mode recoloring) MUST live in the unlayered block at the top of `base.css`, before `@layer base`. Rules inside `@layer` will silently lose.
- `Layout.astro` imports `nes.css/css/nes-core.min.css` **before** `base.css` — keep that order.

## Pixel theme conventions

- All design tokens live in `tailwind.config.ts` `theme.extend`: `colors.pixel.*` (light + `*-dark` variants), `shadow-pixel*`, `font-pixel-heading/body`, `animate-pixel-*` (steps() animations).
- **Never use arbitrary values** (`bg-[#...]`, `text-[13px]`, `translate-x-[2px]`) — style rule enforced during refactor. Use tokens + `dark:` variants only.
- Hard shadows use `var(--pixel-shadow)` (defined in base.css, flips per theme) — don't hardcode shadow colors.
- Theme switching: `darkMode: 'class'`, driven by `public/toggle-theme.js` (injected `is:inline` in Layout.astro). It toggles `.dark` on `<html>` + keeps `data-theme`, stores `"theme"` in localStorage, rebinds on `astro:after-swap` (View Transitions). Don't break that contract.
- Rules enforced during review: pixel heading font ≥14px on mobile; 44px+ touch targets; visible `:focus-visible` outline; `prefers-reduced-motion` handled globally in base.css; zero border-radius everywhere.

## Component gotchas

- **React `.tsx` components cannot use Astro's `set:html`** — use `dangerouslySetInnerHTML`. (`Datetime.tsx`, `Search.tsx` inline pixel icon paths this way.)
- **Astro scoped `<style>` rules never apply to JS-created DOM** (no `data-astro-cid` attribute). PostDetails.astro creates progress bar / copy buttons / heading links via `is:inline` script — their styles must be full Tailwind classes **inside the JS strings**, including `dark:` variants.
- Icons: `src/assets/pixelIcons.ts` = pixelarticons paths (24×24 grid); `socialIcons.ts` = pixel box + brand initial. Keep the 24×24 fill-path style when adding icons; brand icons must stay as SVG strings (components inject via `set:html`/`dangerouslySetInnerHTML`).

## Build-time network dependencies

- OG images (`src/utils/generateOgImages.tsx`) fetch IBM Plex Mono TTF from 1001fonts.com at build time via satori — a network failure fails the build. Don't touch unless you have a mirror strategy.
- Content lives in `src/content/blog/*.md`; content schema in `src/content/config.ts` (do not loosen with `any`).
- Decap CMS config: `.pages.yml` (Cloudflare Pages backend).
- `.npmrc` `shamefully-hoist` warning and blocked install scripts (esbuild/sharp) on `npm install` are harmless; builds work.

## tsconfig

`include`/`exclude` in `tsconfig.json` is intentional: `dist` is excluded or `astro check` scans the built react-dom bundle and reports hundreds of false errors.
