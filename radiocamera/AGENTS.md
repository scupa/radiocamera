# AGENTS.md

This document describes the project architecture and conventions for AI agents working on this codebase.

## Project Overview

**Capital Monitor** — a single-page real-time dashboard that displays interactive maps of world capital city avenues alongside live radio stations from each country.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
├── public/                 # Static assets
├── src/
│   ├── routes/
│   │   ├── __root.tsx      # Root HTML shell, page title, global styles import
│   │   └── index.tsx       # Main app — all capital monitor logic lives here
│   ├── router.tsx          # TanStack Router setup
│   └── styles.css          # Tailwind import + global body/html height rules
├── netlify.toml            # Build config (vite build → dist/client)
├── package.json
├── tsconfig.json           # Strict mode, @/* alias for src/*
└── vite.config.ts          # Vite + TanStack Start + Tailwind + Netlify plugin
```

## Key Architecture Decisions

### Single-file component approach
All application logic (`CITIES` data, `RadioPlayer`, `MapView`, `CityCard`, `CapitalMonitor`) lives in `src/routes/index.tsx`. The app is small enough that splitting into separate component files would add indirection without benefit.

### No backend / API routes
- Maps use **OpenStreetMap** embed iframes (bbox URL, no API key, freely embeddable)
- Radio stations fetched client-side from **Radio Browser API** (`de1.api.radio-browser.info`) — this API supports CORS, requires no auth, and is free
- No Netlify Functions or server routes are needed

### Radio audio playback
The `RadioPlayer` component manages a single `Audio` element via a ref. When the city changes, the previous audio is stopped before fetching new stations. Stations are fetched by ISO country code (`/stations/bycountrycodeexact/{CC}`), sorted by votes descending, broken stations hidden.

### Local time
`useLocalTime(timezone)` is a custom hook using `Intl` / `Date.toLocaleTimeString` with `timeZone` option. It updates every 1 second via `setInterval` and cleans up on unmount.

### Responsive layout
- **≥ md breakpoint**: sidebar (city list) + main (map) + right panel (radio)
- **< md breakpoint**: horizontal scrollable tab strip replaces sidebar; layout stacks vertically

## Conventions

- Components: PascalCase
- Utilities/hooks: camelCase
- No comments except where behaviour is non-obvious
- Tailwind utility classes only — no custom CSS beyond global body/html rules in `styles.css`
- TypeScript strict mode; type-only imports with `type` keyword where applicable

## File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`:

- `__root.tsx` - Root layout wrapping all pages
- `index.tsx` - Route for `/`
- `api.*.ts` - Server API endpoints (e.g., `api.foo.ts` → `/api/foo`)

## Adding New Cities

Add an entry to the `CITIES` array in `src/routes/index.tsx`:

```typescript
{
  id: 'unique-slug',
  name: 'City Name',
  country: 'Country Name',
  countryCode: 'ISO-2',   // used for Radio Browser API
  avenue: 'Avenue Name',
  flag: '🏳️',
  lat: 0.0000,
  lng: 0.0000,
  timezone: 'Continent/City',  // IANA timezone string
  description: 'One sentence about the avenue.',
}
```

The `getMapUrl()` function auto-generates the OpenStreetMap embed URL from lat/lng.

## Development Commands

```bash
npm run dev      # Start dev server (port 3000)
npm run build    # Production build
netlify dev      # Full Netlify emulation (port 8888)
```
