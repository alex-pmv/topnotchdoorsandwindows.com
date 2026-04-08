# topnotchdoorsandwindows.com

A Next.js 16 clone of [topnotchdoorsandwindows.com](https://topnotchdoorsandwindows.com/) — a single-page WordPress + Elementor site for a Florida door & window service company.

Built with the global `/clone-website` Claude Code skill.

## Stack

- **Next.js 16** (App Router, React 19, TypeScript strict)
- **Tailwind CSS v4** with the original site's design tokens (`#004AAD` brand blue, Bebas Neue + Roboto + Roboto Slab)
- **shadcn/ui** primitives + custom components

## Sections

`src/app/page.tsx` composes 10 sections in order:

1. `SiteHeader` — sticky two-bar header (utility bar + main nav)
2. `HeroSection` — full-bleed crossfading photo background + headline
3. `CountersSection` — 3 stat columns
4. `AboutSection` — image + copy
5. `ServicesSection` — 16-card service grid
6. `CtaBannerSection` — brand-tinted full-width CTA
7. `TestimonialsSection` — 3 testimonial cards
8. `FaqSection` — client-side accordion
9. `ContactSection` — client-side contact form
10. `SiteFooter` — multi-column footer with links

Site data (nav, services, testimonials, FAQ) lives in `src/lib/site-data.ts`. Reusable icons in `src/components/icons.tsx`.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run check    # lint + typecheck + build
```

## Re-downloading assets

All images live in `public/images/` and were downloaded from the original site. To re-fetch:

```bash
node scripts/download-assets.mjs
```

## Research artifacts

- `docs/research/components/PAGE_SPEC.md` — full design tokens + per-section spec used to build this clone

## Notes

- The contact form is client-side only — submit just shows a thank-you message; wire it to your own backend before going live.
- Service card "Read More" links currently go to `#`.
- Mobile menu icon is rendered but not yet wired.
