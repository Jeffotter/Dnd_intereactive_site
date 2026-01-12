export type Character = {
  slug: string;
  name: string;
  title?: string;
  pronouns?: string;
  summary?: string;
  portraitUrl?: string;
};

export type Location = {
  id: string;
  slug: string;
  name: string;
  x: number;
  y: number;
  summary?: string;            // Short description for map popups
  lore?: string;               // Longer history/lore for the location page
  imageUrl?: string;
  marker?: {
    type?: 'dot' | 'icon';
    token?: string;       // optional token name from tokens.json
    iconUrl?: string;     // custom icon URL
    size?: number;        // px, default 24
    color?: string;       // for dot
    anchorX?: number;     // px from left
    anchorY?: number;     // px from top
    // Outline properties
    outline?: string;              // outline color
    outlineWidth?: number;         // outline thickness in pixels
    outlineStyle?: 'solid' | 'dashed' | 'dotted';
    // Hover behavior
    hoverScale?: number;           // scale factor on hover (e.g., 1.2 = 20% larger)
  };
};

export type CampaignEvent = {
  id: string;
  title: string;
  date: string;
  session?: number;
  type?: 'story' | 'combat' | 'discovery' | 'social' | 'travel' | 'quest' | 'death' | 'levelup';
  locationId?: string;
  characters?: string[];
  summary?: string;
  imageUrl?: string;
};

