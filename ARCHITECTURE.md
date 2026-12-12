# Architecture

## Overview

This is a React + TypeScript single-page application for tracking a D&D campaign. It provides an interactive map, timeline of events, detailed location pages, and character information.

---

## Directory Structure

```
DNDWEBSITE/
├── .cursorrules          # AI assistant rules (auto-loaded by Cursor)
├── index.html            # Entry point, font imports
├── vite.config.ts        # Vite configuration
├── tsconfig.json         # TypeScript configuration
│
├── public/               # Static assets (served as-is)
│   ├── images/
│   │   ├── campaign-map.jpeg    # Main world map
│   │   ├── towns/               # Location images
│   │   ├── characters/          # Character portraits
│   │   └── structures/          # Building/structure images
│   ├── events/                  # Event/scene images
│   ├── markers/                 # Map marker SVGs
│   │   ├── tokens.json          # Marker configurations
│   │   ├── map_symbol.svg       # Default location marker
│   │   └── combat_icon.svg      # Combat encounter marker
│   ├── locations.json           # Location data (runtime loaded)
│   └── events.json              # (DEPRECATED - use src/data/events.ts)
│
├── src/
│   ├── main.tsx                 # React entry point
│   ├── App.tsx                  # Router and layout
│   │
│   ├── components/              # Reusable UI components
│   │   ├── Nav.tsx              # Navigation bar
│   │   ├── Timeline.tsx         # Event timeline component
│   │   └── DriveBrowser.tsx     # Google Drive file browser
│   │
│   ├── pages/                   # Route components
│   │   ├── Map.tsx              # Main map page (home)
│   │   ├── Campaign.tsx         # Campaign documents page
│   │   ├── Players.tsx          # Player files page
│   │   ├── Sessions.tsx         # Session notes page
│   │   ├── locations/
│   │   │   └── LocationPage.tsx # Individual location detail
│   │   ├── players/
│   │   │   ├── PlayersIndex.tsx # Player character list
│   │   │   └── PlayerPage.tsx   # Individual player detail
│   │   └── npcs/
│   │       ├── NpcsIndex.tsx    # NPC list
│   │       └── NpcPage.tsx      # Individual NPC detail
│   │
│   ├── data/                    # Static TypeScript data
│   │   ├── events.ts            # Timeline events (PRIMARY SOURCE)
│   │   ├── locations.ts         # Map config, fallback locations
│   │   ├── players.ts           # Player character data
│   │   └── npcs.ts              # NPC data
│   │
│   ├── hooks/                   # Data fetching hooks
│   │   ├── useLocations.ts      # Loads public/locations.json
│   │   ├── useEvents.ts         # Imports from data/events.ts
│   │   └── useTokens.ts         # Loads public/markers/tokens.json
│   │
│   ├── types/                   # TypeScript type definitions
│   │   ├── campaign.ts          # Location, CampaignEvent, Player, NPC
│   │   └── drive.ts             # Google Drive types
│   │
│   ├── styles/
│   │   └── gothic.css           # All application styles
│   │
│   ├── lib/
│   │   └── google.ts            # Google API integration
│   │
│   └── utils/
│       └── slug.ts              # URL slug utilities
│
└── Materials/                   # LOCAL ONLY (git-ignored)
    └── Campaign/                # Source documents, session notes, etc.
```

---

## Data Flow

### Locations
```
public/locations.json
        ↓
useLocations() hook (parses JSON, applies types)
        ↓
    ┌───┴───┐
    ↓       ↓
Map.tsx   LocationPage.tsx
```

### Events / Timeline
```
src/data/events.ts (TypeScript array)
        ↓
useEvents() hook (imports directly)
        ↓
    ┌───┴───┐
    ↓       ↓
Timeline.tsx (main page)   LocationPage.tsx (filtered by locationId)
```

### Map Markers
```
public/markers/tokens.json
        ↓
useTokens() hook
        ↓
Map.tsx (renders markers with configured styles)
```

---

## Type Definitions

### Location (`src/types/campaign.ts`)
```typescript
type Location = {
  id: string;           // Unique identifier
  slug: string;         // URL-safe name
  name: string;         // Display name
  x: number;            // Map X coordinate (pixels)
  y: number;            // Map Y coordinate (pixels)
  summary?: string;     // Short description (map popup)
  lore?: string;        // Long description (location page)
  imageUrl?: string;    // Location image path
  marker?: {
    type?: 'dot' | 'icon';
    token?: string;     // Reference to tokens.json entry
    iconUrl?: string;   // Custom icon URL
    size?: number;
    color?: string;
    outline?: string;
    outlineWidth?: number;
    hoverScale?: number;
  };
};
```

### CampaignEvent (`src/types/campaign.ts`)
```typescript
type CampaignEvent = {
  id: string;
  title: string;
  date: string;         // In-game date (e.g., "14th of Uktar, 485 DR")
  session?: number;     // Session number for grouping
  type?: 'story' | 'combat' | 'discovery' | 'social' | 'travel' | 'quest' | 'death' | 'levelup';
  locationId?: string;  // Links to Location.id
  summary?: string;
  imageUrl?: string;    // Event illustration
  characters?: string[]; // Involved character IDs
};
```

### MarkerToken (`src/hooks/useTokens.ts`)
```typescript
type MarkerToken = {
  name: string;         // Token identifier
  type?: 'dot' | 'icon';
  iconUrl?: string;     // Path to SVG/image
  size?: number;        // Pixel size
  color?: string;       // For dot type
  anchorX?: number;     // Icon anchor point
  anchorY?: number;
  outline?: string;     // Outline color
  outlineWidth?: number;
  hoverScale?: number;  // Scale on hover (1.5 = 150%)
};
```

---

## Styling System

### CSS Variables (defined in `gothic.css`)

```css
/* Colors */
--blood: #8b0000;
--blood-bright: #dc2626;
--gold: #c9a227;
--gold-pale: #d4af37;
--gold-muted: rgba(201,162,39,0.6);

/* Backgrounds */
--stone-dark: #1a1a1a;
--stone-mid: #2d2d2d;
--stone-light: #4a4a4a;

/* Text */
--text-primary: #e8e8e8;
--text-muted: #a0a0a0;

/* Effects */
--glow-gold: 0 0 10px rgba(201,162,39,0.5);
--glow-blood: 0 0 10px rgba(139,0,0,0.5);
```

### Key CSS Classes
- `.card` - Gothic styled card container
- `.btn`, `.btn-secondary` - Button styles
- `.text-blood`, `.text-gold`, `.text-muted` - Text colors
- `.divider-ornate` - Decorative section dividers
- `.location-page`, `.location-card` - Location page layout
- `.timeline-*` - Timeline component styles
- `.lore-text`, `.drop-cap` - Lore typography

---

## Adding Content

### New Location
1. Edit `public/locations.json`:
```json
{
  "id": "new-location",
  "slug": "new-location",
  "name": "New Location",
  "x": 500,
  "y": 300,
  "summary": "Brief description for map popup.",
  "lore": "Detailed history and lore...\n\nSecond paragraph...",
  "imageUrl": "/images/towns/new-location.jpg",
  "marker": { "token": "map_marker" }
}
```
2. Add image to `public/images/towns/`

### New Event
1. Edit `src/data/events.ts`:
```typescript
{
  id: 'event-id',
  title: 'Event Title',
  date: '15th of Uktar, 485 DR',
  session: 4,
  type: 'combat',
  locationId: 'bhaals-rest',
  summary: 'What happened...',
  imageUrl: '/events/event-image.png'
}
```
2. Add image to `public/events/`

### New Marker Type
1. Add SVG to `public/markers/`
2. Edit `public/markers/tokens.json`:
```json
{
  "name": "new_marker",
  "type": "icon",
  "iconUrl": "/markers/new_icon.svg",
  "size": 40,
  "outline": "#ff0000",
  "hoverScale": 1.3
}
```

---

## Routes

| Path | Component | Description |
|------|-----------|-------------|
| `/` | `Map.tsx` | Main map with timeline |
| `/locations/:slug` | `LocationPage.tsx` | Location detail page |
| `/players` | `PlayersIndex.tsx` | Player character list |
| `/players/:slug` | `PlayerPage.tsx` | Player detail page |
| `/npcs` | `NpcsIndex.tsx` | NPC list |
| `/npcs/:slug` | `NpcPage.tsx` | NPC detail page |
| `/sessions` | `Sessions.tsx` | Session notes (Google Drive) |
| `/campaign` | `Campaign.tsx` | Campaign docs (Google Drive) |

---

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

Hosted on Cloudflare Workers static assets (the current version of Cloudflare Pages) at https://harlindorcampaign.party. Worker `harlindor-campaign`; config and custom domains in `wrangler.toml`.
- Repository: https://github.com/Jeffotter/Dnd_intereactive_site
- Deploy with `npm run deploy` (builds, then `wrangler deploy`); pushing to GitHub does not deploy
