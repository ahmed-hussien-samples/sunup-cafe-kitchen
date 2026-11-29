# Sunup Café & Kitchen (restaurant and café template)

Sample website template. Everything about the business is fictional. Photos are real and openly licensed (see CREDITS.md).

Stack: Vite, React, TypeScript, Tailwind CSS 3, shadcn/ui-style components (Radix primitives under `src/kit/ui`).

## Run
    npm install
    npm run dev       # local preview
    npm run build     # static output in dist/ (deploy to any free static host)

Preview a state with URL params: `?lang=ar&theme=dark`.

## Customise for a client
- Brand, copy, menu, hours: `src/template/content.ts` and `src/template/App.tsx` (every string has `en` and `ar`).
- Colours: CSS variables in `src/index.css` (`:root` light, `.dark` dark). Solid colours only.
- Logo: `src/template/Logo.tsx` and `public/logo/` (SVG, light and dark). Concept: a half-disc sun rising over a bowl-shaped half-disc on a saucer line.
- Photos: edit `images.json`, run `npm run images`. This re-downloads from Wikimedia Commons and rewrites `CREDITS.md` and `src/credits.json`, so credits stay in sync. Replace with client photos before launch and remove the credits that no longer apply.
- Forms are front-end only and send nothing. Connect a real form service on delivery.
- Remove the sample banner (`SampleBanner` in App.tsx) before going live for a real client.

Not included: map embed, online ordering, payments, backend.
