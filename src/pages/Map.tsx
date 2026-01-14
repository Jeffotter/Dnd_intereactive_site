import React from 'react';
import { MAP_DIMENSIONS, CAMPAIGN_MAP_URL } from '../data/locations';
import { useLocations } from '../hooks/useLocations';
import { useTokens } from '../hooks/useTokens';
import { useNavigate } from 'react-router-dom';
import Timeline from '../components/Timeline';

const MIN_SCALE = 0.4;
const MAX_SCALE = 3;
const CONTAINER_HEIGHT = 600;

export default function MapPage(): React.ReactElement {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = React.useState(0.6);
  const [pos, setPos] = React.useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = React.useState(false);
  const dragStart = React.useRef({ x: 0, y: 0, posX: 0, posY: 0 });
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const navigate = useNavigate();
  const locState = useLocations();
  const tokenState = useTokens();
  const tokens = tokenState.tokens;

  // Center map on initial load
  React.useEffect(() => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.clientWidth;
      const scaledMapWidth = MAP_DIMENSIONS.width * scale;
      const initialX = (containerWidth - scaledMapWidth) / 2;
      setPos({ x: Math.min(0, initialX), y: 0 });
    }
  }, []);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveId(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Clamp position to keep map in view
  const clampPosition = (x: number, y: number, currentScale: number) => {
    if (!containerRef.current) return { x, y };
    
    const containerWidth = containerRef.current.clientWidth;
    const scaledWidth = MAP_DIMENSIONS.width * currentScale;
    const scaledHeight = MAP_DIMENSIONS.height * currentScale;
    
    // Allow some overflow but keep at least 100px visible
    const minX = Math.min(0, containerWidth - scaledWidth);
    const maxX = 0;
    const minY = Math.min(0, CONTAINER_HEIGHT - scaledHeight);
    const maxY = 0;
    
    return {
      x: Math.max(minX, Math.min(maxX, x)),
      y: Math.max(minY, Math.min(maxY, y))
    };
  };

  // Zoom toward cursor position
  const onWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Calculate zoom factor (smoother for trackpads)
    const zoomIntensity = 0.002;
    const delta = -e.deltaY * zoomIntensity;
    const newScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale * (1 + delta)));
    
    if (newScale === scale) return;
    
    // Calculate new position to zoom toward cursor
    const scaleRatio = newScale / scale;
    const newX = mouseX - (mouseX - pos.x) * scaleRatio;
    const newY = mouseY - (mouseY - pos.y) * scaleRatio;
    
    const clamped = clampPosition(newX, newY, newScale);
    setScale(newScale);
    setPos(clamped);
  };

  const onMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return; // Only left click
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      posX: pos.x,
      posY: pos.y
    };
  };
  
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    const newPos = clampPosition(
      dragStart.current.posX + dx,
      dragStart.current.posY + dy,
      scale
    );
    setPos(newPos);
  };
  
  const onMouseUp = () => setIsDragging(false);
  const onMouseLeave = () => setIsDragging(false);

  return (
    <section>
      <h1>The Waning Light</h1>
      <p className="text-muted mb-2">
        Drag to pan the ancient lands. Scroll to zoom. Click a marker to unveil its secrets.
      </p>
      
      <div
        ref={containerRef}
        className="map-container"
        onWheel={onWheel}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseLeave}
        style={{ 
          width: '100%', 
          height: CONTAINER_HEIGHT, 
          position: 'relative', 
          cursor: isDragging ? 'grabbing' : 'grab',
          touchAction: 'none'
        }}
      >
        {/* Vignette overlay */}
        <div className="map-vignette" />
        
        {/* Zoom Controls */}
        <div className="map-controls">
          <button 
            className="map-control-btn" 
            onClick={(e) => {
              e.stopPropagation();
              const newScale = Math.min(MAX_SCALE, scale * 1.3);
              const clamped = clampPosition(pos.x, pos.y, newScale);
              setScale(newScale);
              setPos(clamped);
            }}
            title="Zoom In"
          >
            +
          </button>
          <button 
            className="map-control-btn" 
            onClick={(e) => {
              e.stopPropagation();
              const newScale = Math.max(MIN_SCALE, scale / 1.3);
              const clamped = clampPosition(pos.x, pos.y, newScale);
              setScale(newScale);
              setPos(clamped);
            }}
            title="Zoom Out"
          >
            −
          </button>
          <button 
            className="map-control-btn map-control-btn--reset" 
            onClick={(e) => {
              e.stopPropagation();
              if (containerRef.current) {
                const containerWidth = containerRef.current.clientWidth;
                const resetScale = 0.6;
                const scaledMapWidth = MAP_DIMENSIONS.width * resetScale;
                const initialX = (containerWidth - scaledMapWidth) / 2;
                setScale(resetScale);
                setPos({ x: Math.min(0, initialX), y: 0 });
              }
            }}
            title="Reset View"
          >
            ⟲
          </button>
        </div>

        <div
          style={{
            width: MAP_DIMENSIONS.width,
            height: MAP_DIMENSIONS.height,
            backgroundImage: `url(${CAMPAIGN_MAP_URL}), url(https://images.unsplash.com/photo-1523816572-2b9375b71d8d?q=80&w=1600&auto=format&fit=crop)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
            transformOrigin: 'top left',
            position: 'relative',
            filter: 'sepia(0.08) contrast(1.05)',
            willChange: 'transform',
            transition: isDragging ? 'none' : 'transform 0.08s ease-out'
          }}
        >
          {locState.locations.map(loc => {
            const cfg = loc.marker ?? {};
            const token = cfg.token ? tokens[cfg.token] : undefined;
            const size = cfg.size ?? token?.size ?? 24;
            const anchorX = cfg.anchorX ?? token?.anchorX ?? size / 2;
            const anchorY = cfg.anchorY ?? token?.anchorY ?? size / 2;
            const left = loc.x - anchorX;
            const top = loc.y - anchorY;
            const type = (cfg.type ?? token?.type ?? (cfg.iconUrl || token?.iconUrl ? 'icon' : 'dot')) as 'icon' | 'dot';
            const iconUrl = cfg.iconUrl ?? token?.iconUrl;
            const color = cfg.color ?? token?.color ?? '#8b0000';
            
            // Outline properties
            const outline = cfg.outline ?? token?.outline;
            const outlineWidth = cfg.outlineWidth ?? token?.outlineWidth ?? 2;
            const outlineStyle = cfg.outlineStyle ?? token?.outlineStyle ?? 'solid';
            
            // Hover scale (default 1.15 = 15% larger on hover)
            const hoverScale = cfg.hoverScale ?? token?.hoverScale ?? 1.15;
            const isHovered = hoveredId === loc.id;

            if (type === 'icon' && iconUrl) {
              // Build drop-shadow filter, add outline glow if outline color specified
              const baseFilter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.6))';
              const outlineFilter = outline 
                ? `drop-shadow(0 0 ${outlineWidth}px ${outline}) drop-shadow(0 0 ${outlineWidth * 2}px ${outline})`
                : '';
              
              return (
                <img
                  key={loc.id}
                  src={iconUrl}
                  alt={loc.name}
                  title={loc.name}
                  onClick={(e) => { e.stopPropagation(); setActiveId(a => a === loc.id ? null : loc.id); }}
                  onMouseEnter={() => setHoveredId(loc.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{
                    position: 'absolute',
                    left,
                    top,
                    width: size,
                    height: size,
                    cursor: 'pointer',
                    userSelect: 'none',
                    pointerEvents: 'auto',
                    filter: `${baseFilter} ${outlineFilter}`.trim(),
                    transform: isHovered ? `scale(${hoverScale})` : 'scale(1)',
                    transformOrigin: 'center center',
                    transition: 'transform 0.2s ease-out, filter 0.2s ease-out',
                    zIndex: isHovered ? 10 : 1
                  }}
                />
              );
            }

            // Dot marker with configurable outline
            const borderColor = outline ?? 'rgba(201,162,39,0.6)';
            const borderStr = `${outlineWidth}px ${outlineStyle} ${borderColor}`;

            return (
              <button
                key={loc.id}
                onClick={(e) => { e.stopPropagation(); setActiveId(a => a === loc.id ? null : loc.id); }}
                onMouseEnter={() => setHoveredId(loc.id)}
                onMouseLeave={() => setHoveredId(null)}
                title={loc.name}
                style={{
                  position: 'absolute',
                  left,
                  top,
                  width: size,
                  height: size,
                  borderRadius: '50%',
                  border: borderStr,
                  background: color,
                  cursor: 'pointer',
                  boxShadow: outline 
                    ? `0 0 12px ${outline}, 0 2px 8px rgba(0,0,0,0.4)`
                    : '0 0 12px rgba(139,0,0,0.5), 0 2px 8px rgba(0,0,0,0.4)',
                  transform: isHovered ? `scale(${hoverScale})` : 'scale(1)',
                  transformOrigin: 'center center',
                  transition: 'transform 0.2s ease-out, box-shadow 0.2s ease-out',
                  zIndex: isHovered ? 10 : 1
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Timeline of Events */}
      <Timeline />

      {/* Location Preview Overlay */}
      {activeId && (() => {
        const loc = locState.locations.find(l => l.id === activeId);
        if (!loc) return null;
        const src = loc.imageUrl ?? 'https://images.unsplash.com/photo-1504805572947-34fad45aed93?q=80&w=1600&auto=format&fit=crop';
        return (
          <div
            key={`${loc.id}-overlay`}
            className="overlay"
            onClick={() => setActiveId(null)}
          >
            <div
              className="modal"
              onClick={(e) => e.stopPropagation()}
              style={{ width: 'min(92vw, 900px)', padding: 0, overflow: 'hidden' }}
            >
              <img
                src={src}
                alt={loc.name}
                style={{
                  width: '100%',
                  maxHeight: '60vh',
                  objectFit: 'contain',
                  background: 'var(--stone-darkest)',
                  display: 'block'
                }}
              />
              <div style={{ padding: '1.25rem' }}>
                <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.4rem' }}>{loc.name}</h2>
                <p className="text-muted" style={{ margin: '0 0 1rem' }}>
                  {loc.summary ?? 'A place shrouded in mystery...'}
                </p>
                <div className="flex gap-2">
                  <button
                    className="btn btn-primary"
                    onClick={() => navigate(`/locations/${loc.slug}`)}
                  >
                    Enter Location
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={() => setActiveId(null)}
                  >
                    Close (Esc)
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
