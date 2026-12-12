## DND 5E Website (React + Vite)

A starter site scaffold for your 5E campaign. Focused on:

- Home page: interactive Map (pan + zoom placeholder)
- Players: list and individual character pages
- NPCs: list and individual character pages

Google Drive integration is paused for now.

### Run locally

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

### App structure (scaffold)

- `src/pages/Map.tsx` — interactive map placeholder (drag to pan, scroll to zoom)
- `src/hooks/useLocations.ts` — loads `public/locations.json`
- `src/hooks/useTokens.ts` — loads `public/markers/tokens.json`
- `src/pages/players/PlayersIndex.tsx` — players directory
- `src/pages/players/PlayerPage.tsx` — individual player page by slug
- `src/pages/npcs/NpcsIndex.tsx` — NPCs directory
- `src/pages/npcs/NpcPage.tsx` — individual NPC page by slug
- `src/data/players.ts` — mock player data
- `src/data/npcs.ts` — mock NPC data
- `src/types/campaign.ts` — shared `Character` and `Location` types
- `src/utils/slug.ts` — helper for future slug creation
- `src/components/Nav.tsx` — top navigation

### Images and markers

Place images under `public/` so they’re served statically:

- `public/campaign-map.jpg` — world/region map (or update `CAMPAIGN_MAP_URL` in `src/data/locations.ts`)
- `public/images/characters/` — portraits for player characters and NPCs
- `public/images/towns/` — town/city images
- `public/images/structures/` — keeps, dungeons, sites
- `public/markers/` — small marker icons and `tokens.json`

Marker tokens:

- Edit `public/markers/tokens.json` to define reusable marker styles/icons:
```json
[
  { "name": "pin-red",  "type": "icon", "iconUrl": "/markers/pin-red.svg",  "size": 28, "anchorX": 14, "anchorY": 28 },
  { "name": "pin-blue", "type": "icon", "iconUrl": "/markers/pin-blue.svg", "size": 28, "anchorX": 14, "anchorY": 28 },
  { "name": "dot-red",  "type": "dot",  "color": "#ef4444", "size": 20 }
]
```

Locations JSON:

- Edit `public/locations.json` to place markers:
```json
{
  "id": "bhaals-rest",
  "slug": "bhaals-rest",
  "name": "Bhaals Rest",
  "x": 880,
  "y": 275,
  "summary": "Harbor town...",
  "imageUrl": "/images/towns/bhaals-rest.jpg",
  "marker": { "token": "pin-red" }
}
```

Notes:
- `x`/`y` are pixels in a 1600x1000 coordinate space (see `MAP_DIMENSIONS`).
- You can override a token per-location via `marker.iconUrl`, `marker.size`, `marker.color`, `marker.anchorX`, `marker.anchorY`.

### Planning and next steps

1) Map enhancements (phase 1)
- Swap the placeholder image for your world/region map
- Add pins/markers for locations (data-driven)
- Click marker → open location detail drawer or page

2) Players and NPCs (phase 1)
- Replace mock data with real entries
- Add portraits and rich bios
- Optional: group NPCs by location or faction

3) Content (phase 2)
- Add pages: `Locations`, `Factions`, `Quests`, `Items`
- Global search across characters/locations

4) Theming and layout (phase 2)
- Add global styles or a UI library (e.g., Tailwind)
- Dark mode toggle

5) Optional integrations (later)
- Revisit Google Drive for document linking
- Image hosting/CDN for faster map and portrait delivery

### Deployment

Hosted on Cloudflare (Workers static assets, the current version of Cloudflare Pages) at https://harlindorcampaign.party. Config, including the custom domain, is in `wrangler.toml`.

```bash
npx wrangler login   # first time only
npm run deploy       # builds and uploads dist/ to Cloudflare
```

Pushing to GitHub does not deploy; run `npm run deploy` to publish changes.

