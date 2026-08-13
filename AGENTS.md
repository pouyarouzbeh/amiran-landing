# Amiran Landing — Agent Instructions

## Product and scope

- This repository is the Persian RTL landing page for Amiran rice.
- Version one is a product catalog and order-intent experience. It does not include a cart, checkout, payment gateway, or backend order system.
- The reference image in `inspiring/` is a visual reference only. Never ship it as a page image.
- Original customer assets in `real-images/` must remain unchanged. Web-ready copies belong in `public/images/real/`.

## Architecture

```text
app/                 App Router entrypoints, metadata, global CSS
components/ui/       Stateless primitives: buttons, containers, badges, media
components/layout/   Header, navigation, brand mark, footer
components/catalog/  Categories, products, catalog CTAs
components/trust/    Trust strip and small trust items
components/content/  Story, guide, testimonial, article and newsletter components
components/sections/ Page-level composition only; no duplicated primitive markup
content/             Typed content and site configuration; no presentation logic
lib/                 Types, icon mapping and pure helpers
public/images/       Published web assets
```

## Component rules

- Components must have one clear responsibility and typed props.
- Keep repeated markup in reusable components. A section may compose components but must not become a second design system.
- Keep business copy, product data, prices, links and image metadata in `content/` or `lib/`; do not hardcode them in JSX.
- Prefer Server Components. Add `"use client"` only to the smallest interactive leaf (mobile menu, carousel, newsletter interaction).
- Components must be portable: avoid imports from `app/`, avoid page-specific state, and expose public props instead of reading global content directly.
- Every reusable component should accept `className` when styling extension is useful and should preserve semantic HTML.
- Use `cn`-style composition or ordinary template strings consistently; do not create one-off style variants inside page files.

## RTL, accessibility and interaction

- The root document is `lang="fa" dir="rtl"`.
- Use logical CSS properties and Tailwind start/end utilities where possible. Do not encode layout assumptions with `left`/`right` when `start`/`end` is correct.
- Every interactive element needs a visible focus state, an accessible name and a keyboard path.
- Icon-only controls require `aria-label`. Menus require `aria-expanded`, `aria-controls`, Escape handling and a sensible focus target.
- Respect `prefers-reduced-motion`; motion must clarify hierarchy, never block access to content.

## Images and typography

- Use `next/image` for all published raster assets, with explicit `alt`, `sizes` and a stable aspect-ratio container.
- Preserve the source photos. Crops and overlays are presentation choices, not destructive edits to the originals.
- Do not use the inspiration screenshot or invented AI imagery in production.
- The brand mark is a replaceable slot. A temporary text fallback is acceptable until an official SVG/PNG is provided.
- `public/images/hero/amiran-hero-backdrop.png` is an approved reference-derived design asset for the current Hero slice. It contains no baked copy or UI and must remain replaceable when final production photography is approved.
- Iran Sans is self-hosted from `public/fonts/` through `next/font/local` in `app/layout.tsx`; do not add component-level font overrides or external font requests.
- Keep the font weight mapping stable: Regular `400`, Medium `500`, Bold `700`.

## Content safety

- Do not invent prices, stock, shipping guarantees, customer testimonials, certifications or business claims.
- Draft data may be used for local visual development, but production content must be clearly verified before being marked published.
- Phone and domain values live in `content/landing.ts` so they can be updated once confirmed.

## Verification checklist

Before handing off a change:

1. Run `npm run lint`.
2. Run `npm run typecheck`.
3. Run `npm run build` when the change affects layout, routing or dependencies.
4. Check 360px, 768px, 1024px and 1440px widths.
5. Check RTL order, keyboard focus, reduced motion and no horizontal overflow.
6. Check all images have correct alt text and no layout shift.
7. Record any intentionally deferred content or asset in the handoff notes.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
