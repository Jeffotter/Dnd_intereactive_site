import React from 'react';

export type TimelineEvent = {
  id: string;
  title: string;
  date: string;              // Fantasy calendar date (e.g., "1st of Deepwinter, 1492 DR")
  session?: number;          // Session number
  type?: 'story' | 'combat' | 'discovery' | 'social' | 'travel' | 'quest' | 'death' | 'levelup';
  locationId?: string;       // Links to a location
  characters?: string[];     // Character slugs involved, or ["all"]
  summary?: string;
};

export function useEvents(): { events: TimelineEvent[]; loading: boolean; error?: string } {
  const [events, setEvents] = React.useState<TimelineEvent[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | undefined>(undefined);

  React.useEffect(() => {
    const controller = new AbortController();
    const run = async () => {
      try {
        const res = await fetch(`${import.meta.env.BASE_URL}events.json`, { signal: controller.signal, cache: 'no-store' });
        if (!res.ok) throw new Error(`Failed to load events.json (${res.status})`);
        const data = (await res.json()) as unknown;
        if (!Array.isArray(data)) throw new Error('events.json must be an array');
        const parsed: TimelineEvent[] = [];
        for (const item of data as any[]) {
          if (typeof item?.id !== 'string' || typeof item?.title !== 'string') continue;
          parsed.push({
            id: item.id,
            title: item.title,
            date: typeof item.date === 'string' ? item.date : 'Unknown Date',
            session: typeof item.session === 'number' ? item.session : undefined,
            type: ['story', 'combat', 'discovery', 'social', 'travel', 'quest', 'death', 'levelup'].includes(item.type) ? item.type : undefined,
            locationId: typeof item.locationId === 'string' ? item.locationId : undefined,
            characters: Array.isArray(item.characters) ? item.characters : undefined,
            summary: typeof item.summary === 'string' ? item.summary : undefined
          });
        }
        setEvents(parsed);
      } catch (err: any) {
        if (err?.name !== 'AbortError') {
          setError(err?.message ?? 'Failed to load events');
        }
      } finally {
        setLoading(false);
      }
    };
    run();
    return () => controller.abort();
  }, []);

  return { events, loading, error };
}
