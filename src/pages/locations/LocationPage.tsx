import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLocations } from '../../hooks/useLocations';
import { events } from '../../data/events';

const EVENT_ICONS: Record<string, string> = {
  story: '📜',
  combat: '⚔️',
  discovery: '✨',
  social: '🍺',
  travel: '🗺️',
  quest: '📋',
  death: '💀',
  levelup: '⬆️'
};

const EVENT_COLORS: Record<string, string> = {
  story: 'var(--gold)',
  combat: 'var(--blood-bright)',
  discovery: '#a78bfa',
  social: '#60a5fa',
  travel: '#34d399',
  quest: 'var(--gold-pale)',
  death: '#6b7280',
  levelup: '#fbbf24'
};

export default function LocationPage(): React.ReactElement {
  const { slug } = useParams<{ slug: string }>();
  const { locations } = useLocations();
  const location = locations.find(l => l.slug === slug);
  const relatedEvents = events.filter(e => e.locationId === location?.id);
  const [expandedEventId, setExpandedEventId] = React.useState<string | null>(null);

  if (!location) {
    return (
      <section className="card" style={{ maxWidth: 600, margin: '2rem auto', textAlign: 'center' }}>
        <h2 className="text-blood">Location Lost</h2>
        <p className="text-muted">This place has been consumed by shadow...</p>
        <Link to="/" className="btn btn-secondary" style={{ marginTop: '1rem', display: 'inline-block' }}>
          Return to the Map
        </Link>
      </section>
    );
  }

  return (
    <section className="location-page">
      <Link to="/" className="back-link">← Return to the Map</Link>

      <div className="card location-card">
        {/* Header with decorative flourishes */}
        <div className="location-header">
          <div className="flourish">❧</div>
          <h1>{location.name}</h1>
          <div className="flourish">❧</div>
        </div>

          {/* Main image with gothic frame */}
        <div className="location-image-frame">
            <img
              src={location.imageUrl ?? 'https://images.unsplash.com/photo-1504805572947-34fad45aed93?q=80&w=1600&auto=format&fit=crop'}
              alt={location.name}
            />
          <div className="image-corner top-left" />
          <div className="image-corner top-right" />
          <div className="image-corner bottom-left" />
          <div className="image-corner bottom-right" />
          </div>

        {/* Lore section with drop cap */}
        <div className="divider-ornate mt-3">✦</div>
        <div className="lore-section">
          <h3 className="lore-title">Lore & History</h3>
          {(() => {
            const loreText = location.lore ?? location.summary ?? 'This place remains shrouded in mystery, its secrets lost to time and shadow. Perhaps brave adventurers will one day uncover the truth that lies hidden within...';
            // Split by double newlines to get paragraphs
            const paragraphs = loreText.split(/\n\n+/).filter(p => p.trim());
            return paragraphs.map((para, idx) => (
              <p 
                key={idx} 
                className={`lore-text ${idx === 0 ? 'drop-cap' : ''}`}
              >
                {para.trim()}
              </p>
            ));
          })()}
        </div>

        {/* Events Timeline for this location */}
        {relatedEvents.length > 0 && (
          <>
            <div className="divider-ornate mt-3">⚔</div>
            <h3 className="events-title">What Transpired Here</h3>
            <div className="location-timeline">
              {relatedEvents.map((ev, idx) => {
                const icon = EVENT_ICONS[ev.type ?? 'story'] ?? '📜';
                const accentColor = EVENT_COLORS[ev.type ?? 'story'] ?? 'var(--gold)';
                const isExpanded = expandedEventId === ev.id;
                const isLast = idx === relatedEvents.length - 1;

                return (
                  <div 
                    key={ev.id}
                    className={`location-event ${isExpanded ? 'location-event--expanded' : ''}`}
                    style={{ '--accent-color': accentColor } as React.CSSProperties}
                  >
                    {/* Connector line */}
                    {!isLast && <div className="location-event-connector" />}
                    
                    {/* Event node */}
                    <button 
                      className="location-event-node"
                      onClick={() => setExpandedEventId(isExpanded ? null : ev.id)}
                      title={ev.type ?? 'event'}
                    >
                      <span>{icon}</span>
                    </button>

                    {/* Event content */}
                    <div 
                      className="location-event-content"
                      onClick={() => setExpandedEventId(isExpanded ? null : ev.id)}
                    >
                      <div className="location-event-header">
                        <h4>{ev.title}</h4>
                        <span className="location-event-date">{ev.date}</span>
                      </div>

                      {isExpanded && (
                        <div className="location-event-details">
                          {ev.imageUrl && (
                            <div className="location-event-image">
                              <img src={ev.imageUrl} alt={ev.title} />
                            </div>
                          )}
                          {ev.summary && (
                            <p className="location-event-summary">{ev.summary}</p>
                          )}
                          {ev.type && (
                            <span 
                              className="location-event-tag" 
                              style={{ borderColor: accentColor, color: accentColor }}
                            >
                              {ev.type}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
