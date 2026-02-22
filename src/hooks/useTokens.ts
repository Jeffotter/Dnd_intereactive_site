import React from 'react';

export type MarkerToken = {
  name: string;
  type?: 'dot' | 'icon';
  iconUrl?: string;
  size?: number;
  color?: string;
  anchorX?: number;
  anchorY?: number;
  // Outline properties
  outline?: string;        // outline color
  outlineWidth?: number;   // outline thickness in pixels
  outlineStyle?: 'solid' | 'dashed' | 'dotted';
  // Hover behavior
  hoverScale?: number;     // scale factor on hover (e.g., 1.2 = 20% larger)
};

export function useTokens(): { tokens: Record<string, MarkerToken>; loading: boolean; error?: string } {
  const [tokens, setTokens] = React.useState<Record<string, MarkerToken>>({});
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | undefined>(undefined);

  React.useEffect(() => {
    const controller = new AbortController();
    const run = async () => {
      try {
        const res = await fetch(`${import.meta.env.BASE_URL}markers/tokens.json`, { signal: controller.signal, cache: 'no-store' });
        if (!res.ok) throw new Error(`Failed to load tokens.json (${res.status})`);
        const data = (await res.json()) as unknown;
        if (!Array.isArray(data)) throw new Error('tokens.json must be an array');
        const dict: Record<string, MarkerToken> = {};
        for (const item of data as any[]) {
          if (typeof item?.name !== 'string') continue;
          dict[item.name] = {
            name: item.name,
            type: item.type,
            iconUrl: typeof item.iconUrl === 'string' && item.iconUrl.startsWith('/')
              ? `${import.meta.env.BASE_URL}${item.iconUrl.slice(1)}`
              : item.iconUrl,
            size: typeof item.size === 'number' ? item.size : undefined,
            color: typeof item.color === 'string' ? item.color : undefined,
            anchorX: typeof item.anchorX === 'number' ? item.anchorX : undefined,
            anchorY: typeof item.anchorY === 'number' ? item.anchorY : undefined,
            outline: typeof item.outline === 'string' ? item.outline : undefined,
            outlineWidth: typeof item.outlineWidth === 'number' ? item.outlineWidth : undefined,
            outlineStyle: ['solid', 'dashed', 'dotted'].includes(item.outlineStyle) ? item.outlineStyle : undefined,
            hoverScale: typeof item.hoverScale === 'number' ? item.hoverScale : undefined
          };
        }
        setTokens(dict);
      } catch (err: any) {
        if (err?.name !== 'AbortError') {
          setError(err?.message ?? 'Failed to load tokens');
        }
      } finally {
        setLoading(false);
      }
    };
    run();
    return () => controller.abort();
  }, []);

  return { tokens, loading, error };
}

