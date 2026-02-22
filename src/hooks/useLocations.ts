import React from 'react';
import type { Location } from '../types/campaign';
import { fallbackLocations } from '../data/locations';

export function useLocations(): { locations: Location[]; loading: boolean; error?: string } {
  const [locations, setLocations] = React.useState<Location[]>(fallbackLocations);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | undefined>(undefined);

  React.useEffect(() => {
    const controller = new AbortController();
    const run = async () => {
      try {
        const res = await fetch(`${import.meta.env.BASE_URL}locations.json`, { signal: controller.signal, cache: 'no-store' });
        if (!res.ok) throw new Error(`Failed to load locations.json (${res.status})`);
        const data = (await res.json()) as unknown;
        if (!Array.isArray(data)) throw new Error('locations.json must be an array');
        const parsed: Location[] = [];
        for (const item of data as any[]) {
          if (typeof item?.id !== 'string' || typeof item?.slug !== 'string' || typeof item?.name !== 'string') continue;
          if (typeof item?.x !== 'number' || typeof item?.y !== 'number') continue;
          const loc: Location = {
            id: item.id,
            slug: item.slug,
            name: item.name,
            x: item.x,
            y: item.y,
            summary: typeof item?.summary === 'string' ? item.summary : undefined,
            lore: typeof item?.lore === 'string' ? item.lore : undefined,
            imageUrl: typeof item?.imageUrl === 'string'
              ? (item.imageUrl.startsWith('/') ? `${import.meta.env.BASE_URL}${item.imageUrl.slice(1)}` : item.imageUrl)
              : undefined
          };
          if (item?.marker && typeof item.marker === 'object') {
            const m = item.marker as any;
            loc.marker = {
              type: m.type,
              token: typeof m.token === 'string' ? m.token : undefined,
              iconUrl: typeof m.iconUrl === 'string'
                ? (m.iconUrl.startsWith('/') ? `${import.meta.env.BASE_URL}${m.iconUrl.slice(1)}` : m.iconUrl)
                : undefined,
              size: typeof m.size === 'number' ? m.size : undefined,
              color: typeof m.color === 'string' ? m.color : undefined,
              anchorX: typeof m.anchorX === 'number' ? m.anchorX : undefined,
              anchorY: typeof m.anchorY === 'number' ? m.anchorY : undefined,
              outline: typeof m.outline === 'string' ? m.outline : undefined,
              outlineWidth: typeof m.outlineWidth === 'number' ? m.outlineWidth : undefined,
              outlineStyle: ['solid', 'dashed', 'dotted'].includes(m.outlineStyle) ? m.outlineStyle : undefined,
              hoverScale: typeof m.hoverScale === 'number' ? m.hoverScale : undefined
            };
          }
          parsed.push(loc);
        }
        if (parsed.length > 0) setLocations(parsed);
      } catch (err: any) {
        if (err?.name !== 'AbortError') {
          setError(err?.message ?? 'Failed to load locations');
        }
      } finally {
        setLoading(false);
      }
    };
    run();
    return () => controller.abort();
  }, []);

  return { locations, loading, error };
}

