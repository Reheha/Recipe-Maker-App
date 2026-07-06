# Pantry

An ingredient-scanning / recipe-suggestion prototype built with [Expo](https://expo.dev) and [expo-router](https://docs.expo.dev/router/introduction/). Add ingredients to a pantry — by scanning them with a live embedded camera preview, or typing/quick-adding them — and browse recipes ranked by how well they match what's on hand.

## Features

- **Onboarding** — a first-run flow to pick starting ingredients across categories (Produce, Proteins & Dairy, Grains & Pantry, Seasonings) so the pantry isn't empty on first use.
- **Scan** — an embedded live camera preview (not a native camera-app launch) that expands on tap, plus a search box and quick-add pills for adding ingredients without the camera.
- **Pantry** — the current ingredient list, with per-item removal and a clear-all action.
- **Recipes** — a list ranked by match percentage against the pantry, with a filter sheet (quick, easy, breakfast, vegetarian, etc.) and a draggable, dismissible recipe detail sheet with a dimmed backdrop.

## Getting started

```bash
npm install
npm run web     # or: npm run ios / npm run android / npm start
```

## Commands

- `npm run web` / `npm run ios` / `npm run android` — start the Expo dev server for a given platform.
- `npm run lint` — `expo lint` (ESLint via `eslint-config-expo`).
- `npx tsc --noEmit` — type-check (no test suite is configured).

## Tech notes

- File-based routing under `src/app/` via `expo-router`; `(tabs)/` holds Scan/Pantry/Recipes, `recipe/[id].tsx` is a custom gesture-driven bottom sheet, `onboarding.tsx` is gated in front of the tabs until completed.
- Pantry state lives in `src/context/pantry-context.tsx` — in-memory only, no persistence.
- Recipe data and match-percent logic live in `src/data/recipes.ts`.
- Theming (`src/constants/theme.ts`) and icons (`src/components/icon-symbol.tsx`) are cross-platform abstractions — see `CLAUDE.md` for the architectural details worth knowing before changing them.

This project targets **Expo SDK 57**, which changed significantly from earlier versions — see `AGENTS.md` before writing Expo-related code.
