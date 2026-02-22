import type { Location } from '../types/campaign';

export const MAP_DIMENSIONS = { width: 1600, height: 1200 };

// Campaign map image (stored in public/images/)
export const CAMPAIGN_MAP_URL = `${import.meta.env.BASE_URL}images/campaign-map.jpeg`;

export const fallbackLocations: Location[] = [
  {
    id: 'bhaals-rest',
    slug: 'bhaals-rest',
    name: 'Bhaals Rest',
    // Starter coordinates: center of the map
    x: Math.floor(MAP_DIMENSIONS.width / 2),
    y: Math.floor(MAP_DIMENSIONS.height / 2),
    summary: 'Harbor town and frequent starting point for adventurers.',
    imageUrl: 'https://images.unsplash.com/photo-1504805572947-34fad45aed93?q=80&w=1600&auto=format&fit=crop'
  }
];

