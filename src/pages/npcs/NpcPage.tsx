import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { npcs } from '../../data/npcs';

export default function NpcPage(): React.ReactElement {
  const { slug } = useParams<{ slug: string }>();
  const npc = npcs.find(n => n.slug === slug);

  if (!npc) {
    return (
      <section className="card" style={{ maxWidth: 600, margin: '2rem auto', textAlign: 'center' }}>
        <h2 className="text-blood">Entity Unknown</h2>
        <p className="text-muted">This denizen has slipped beyond the veil...</p>
        <Link to="/npcs" className="btn btn-secondary" style={{ marginTop: '1rem', display: 'inline-block' }}>
          Return to Denizens
        </Link>
      </section>
    );
  }

  return (
    <section>
      <Link to="/npcs" style={{ fontSize: '0.9rem' }}>← Return to Denizens</Link>

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h1 style={{ marginBottom: '0.5rem' }}>{npc.name}</h1>
        {npc.title && <div className="text-gold" style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{npc.title}</div>}
        {npc.pronouns && <div className="text-dim" style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>{npc.pronouns}</div>}

        <hr className="divider" />

        <div className="drop-cap">
          {npc.summary ? (
            <p className="text-muted" style={{ fontSize: '1.05rem', lineHeight: 1.8 }}>{npc.summary}</p>
          ) : (
            <p className="text-dim" style={{ fontStyle: 'italic' }}>
              Little is known of this mysterious figure...
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
