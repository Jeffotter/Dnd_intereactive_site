import React from 'react';
import { useNavigate } from 'react-router-dom';
import { events } from '../data/events';
import type { CampaignEvent } from '../types/campaign';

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

export default function Timeline(): React.ReactElement {
  const navigate = useNavigate();
  const [expandedId, setExpandedId] = React.useState<string | null>(null);

  if (events.length === 0) {
    return (
      <div className="timeline-container">
        <p className="text-muted">No tales have been recorded yet...</p>
      </div>
    );
  }

  // Group events by session
  const sessionGroups: Record<number, CampaignEvent[]> = {};
  const noSession: CampaignEvent[] = [];
  
  for (const event of events) {
    if (event.session !== undefined) {
      if (!sessionGroups[event.session]) sessionGroups[event.session] = [];
      sessionGroups[event.session].push(event);
    } else {
      noSession.push(event);
    }
  }

  const sortedSessions = Object.keys(sessionGroups).map(Number).sort((a, b) => a - b);

  return (
    <div className="timeline-container">
      <div className="timeline-header">
        <h2>Chronicle of Heroes</h2>
        <p className="text-muted">A record of deeds both brave and dark</p>
      </div>

      <div className="timeline-track">
        {/* Session groups */}
        {sortedSessions.map((sessionNum) => (
          <div key={`session-${sessionNum}`} className="timeline-session">
            <div className="session-marker">
              <span className="session-badge">Session {sessionNum}</span>
            </div>
            
            <div className="session-events">
              {sessionGroups[sessionNum].map((event, idx) => (
                <TimelineEventCard
                  key={event.id}
                  event={event}
                  isExpanded={expandedId === event.id}
                  onToggle={() => setExpandedId(expandedId === event.id ? null : event.id)}
                  onNavigate={(locId) => navigate(`/locations/${locId}`)}
                  isLast={idx === sessionGroups[sessionNum].length - 1}
                />
              ))}
            </div>
          </div>
        ))}

        {/* Events without sessions */}
        {noSession.length > 0 && (
          <div className="timeline-session">
            <div className="session-marker">
              <span className="session-badge session-badge--misc">Miscellaneous</span>
            </div>
            <div className="session-events">
              {noSession.map((event, idx) => (
                <TimelineEventCard
                  key={event.id}
                  event={event}
                  isExpanded={expandedId === event.id}
                  onToggle={() => setExpandedId(expandedId === event.id ? null : event.id)}
                  onNavigate={(locId) => navigate(`/locations/${locId}`)}
                  isLast={idx === noSession.length - 1}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function TimelineEventCard({
  event,
  isExpanded,
  onToggle,
  onNavigate,
  isLast
}: {
  event: CampaignEvent;
  isExpanded: boolean;
  onToggle: () => void;
  onNavigate: (locId: string) => void;
  isLast: boolean;
}): React.ReactElement {
  const icon = EVENT_ICONS[event.type ?? 'story'] ?? '📜';
  const accentColor = EVENT_COLORS[event.type ?? 'story'] ?? 'var(--gold)';

  return (
    <div 
      className={`timeline-event ${isExpanded ? 'timeline-event--expanded' : ''}`}
      style={{ '--accent-color': accentColor } as React.CSSProperties}
    >
      {/* Connector line */}
      {!isLast && <div className="event-connector" />}
      
      {/* Event node */}
      <button 
        className="event-node"
        onClick={onToggle}
        title={event.type ?? 'event'}
      >
        <span className="event-icon">{icon}</span>
      </button>

      {/* Event content */}
      <div className="event-content" onClick={onToggle}>
        <div className="event-header">
          <h4 className="event-title">{event.title}</h4>
          <span className="event-date">{event.date}</span>
        </div>

        {isExpanded && (
          <div className="event-details">
            {/* Event image */}
            {event.imageUrl && (
              <div className="event-image-container">
                <img 
                  src={event.imageUrl} 
                  alt={event.title}
                  className="event-image"
                />
              </div>
            )}
            
            {event.summary && (
              <p className="event-summary">{event.summary}</p>
            )}
            
            <div className="event-meta">
              {event.type && (
                <span className="event-tag" style={{ borderColor: accentColor, color: accentColor }}>
                  {event.type}
                </span>
              )}
              
              {event.locationId && (
                <button 
                  className="event-location-link"
                  onClick={(e) => { e.stopPropagation(); onNavigate(event.locationId!); }}
                >
                  📍 View Location
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
