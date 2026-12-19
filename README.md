# YasVilla (`yasvilla.com`)

A serene, responsive, conversion-focused luxury Balinese retreat showcase website built with **React**, **TypeScript**, **Vite**, and **Material-UI (MUI v7)**.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Replacing Villa Photos

All villa images live in [`src/assets/images/`](./src/assets/images/) and are automatically discovered and bundled via Vite's `import.meta.glob` in [`src/config/assets.ts`](./src/config/assets.ts).

To swap in your own photographs:
1. Replace the files in `src/assets/images/` (`.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif` are all supported), **or** drop in additional photos.
2. Filenames matching keywords (`hero`, `story`, `pool`, `garden`, `living`, `dining`, `room`, `bath`, `evening`, `fire`, etc.) are automatically sorted into matching gallery categories (*Pool & Outdoors*, *Interiors*, *Rooms*, *Evening Ambience*).
3. To customize titles, captions, or ordering for specific photos, edit `CURATED_METADATA` in [`src/config/assets.ts`](./src/config/assets.ts).

> The real YasVilla photographs from `Yasvilla.zip` are oriented upright and stored in [`src/assets/images/`](./src/assets/images/) (28 curated photos across *Pool & Outdoors*, *Interiors*, *Rooms*, and *Bathrooms*). Previously generated concept images were archived into [`63/`](./63/) and are not bundled into the app.

## Customizing Content & Amenities

Edit [`src/config/villaConfig.ts`](./src/config/villaConfig.ts) to update:
- Host name, phone number, WhatsApp number, email (`bhumika@yasvilla.com`), Instagram handle
- Check-in / check-out times and response time copy
- Location summary and Google Maps link
- Story copy and highlight pillars
- Toggle (`enabled: true/false`), reorder, or edit any Amenity card

## Design System

Configured in [`src/theme/villaTheme.ts`](./src/theme/villaTheme.ts):
- Canvas (Alabaster Sand): `#FAF7F2`
- Surface (Warm Limestone): `#F1ECE4`
- Primary (Deep Teak): `#4A3728`
- Secondary (Tropical Sage): `#4A634E`
- CTA Accent (Muted Terracotta): `#C86D51`
- Dark Footer (Volcanic Espresso): `#231C16`
- Typography: `Cormorant Garamond` (display serif) + `Plus Jakarta Sans` (body sans-serif) with `responsiveFontSizes`.
