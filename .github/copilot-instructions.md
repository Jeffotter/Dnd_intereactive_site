# Copilot Instructions for DNDWEBSITE

## Big picture
- This is a Vite + React + TypeScript campaign site with a single shell layout in `src/App.tsx` and routed pages under `src/pages/`.
- Routing uses `createHashRouter` (not BrowserRouter) in `src/main.tsx` (kept from the original GitHub Pages setup; it also works on Cloudflare with no SPA fallback config).
- Active routes today: map (`/`), players index/detail, NPC index/detail, and location detail.
- The map page (`src/pages/Map.tsx`) is the hub: it renders markers from location data, opens a location modal, and links into location detail pages.

## Data flow and source-of-truth files
- Locations are runtime-loaded JSON via `useLocations()` from `public/locations.json` with fallback to `src/data/locations.ts`.
- Marker tokens are runtime-loaded via `useTokens()` from `public/markers/tokens.json`.
- Important: image/icon paths from JSON are normalized with `import.meta.env.BASE_URL` in hooks; keep leading `/...` paths in JSON.
- Events currently have two sources:
  - `src/data/events.ts` is used by `Timeline` and `LocationPage`.
  - `src/hooks/useEvents.ts` loads `public/events.json` but is not currently used by routed pages.
- Character lists/details are static TS data: `src/data/players.ts` and `src/data/npcs.ts`.

## Styling and UI conventions
- Theme is custom gothic CSS in `src/styles/gothic.css`; prefer existing classes/tokens over introducing new style systems.
- Keep the existing medieval/gothic tone and typography patterns used in page headings, cards, dividers, and timeline components.
- Most pages use class-based styling with occasional local inline style objects for layout tweaks.

## Integration boundaries
- Google Drive integration exists in `src/components/DriveBrowser.tsx` + `src/lib/google.ts` and requires `VITE_GOOGLE_CLIENT_ID` and folder env vars.
- `Campaign`, `Sessions`, and legacy `Players` Drive pages exist but are not wired into the current router.
- Deployment is Cloudflare Workers static assets (`wrangler.toml`, Worker `harlindor-campaign`, custom domains declared there) via `npm run deploy`; site is served from the domain root (`base: '/'`).

## Developer workflow
- Install: `npm install`
- Dev server: `npm run dev` (Vite on port 5173)
- Build/type-check: `npm run build` (`tsc -b && vite build`)
- Preview build: `npm run preview`
- Deploy: `npm run deploy`

## Project-specific implementation rules
- Preserve hash-based routing unless deployment strategy changes.
- For new public assets/data, reference paths through `import.meta.env.BASE_URL` (or keep JSON paths leading with `/` so hooks normalize correctly).
- When adding location markers, follow the existing marker contract in `src/types/campaign.ts` and token override behavior used in `Map.tsx`.
- Prefer updating existing data files/hooks/components instead of adding parallel data paths.
- Do not assume `useEvents()` drives UI until timeline/location pages are refactored to consume it.
