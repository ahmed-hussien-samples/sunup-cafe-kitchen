# Sunup Cafe — sample template

A cafe and kitchen site rebuilt as a real Next.js app with its own design system.

## Design system
- **Type:** Schibsted Grotesk for headings and prices, Instrument Sans for body, IBM Plex Sans Arabic for Arabic.
- **Palette:** espresso #2a1c16, cream #fbf3e6, paprika #d8402a. No gradients except the hero scrim.
- **Shape:** 10px cards, pill buttons and chips, a square red price tag, a small green open-now dot.
- **Layout:** full-bleed photo hero with the headline on the bottom edge; a three-cell hours strip; three bake cards; a tabbed menu that filters in place; a split kitchen section with ruled facts; an espresso quote band; a red CTA block.
- **Motion:** button and link colour changes only.

## Stack
- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript, no UI library.
- `/en` and `/ar` real routes, RTL through logical properties.
- Theme: `dark` class on `<html>`, persisted as `sunup-theme`, `?theme=dark` supported.
- Static-exportable with `NEXT_OUTPUT=export`; no server actions and no runtime writes.

## Pages
Home, menu, kitchen/about, visit with hours, address and table booking, credits. English and Arabic.

## Local
```
npm install
npm run dev
```

Copy lives in `lib/content.ts` as bilingual pairs. Cafe, menu, prices and reviews are fictional; photographs are openly licensed and typefaces are SIL OFL.
