import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { players } from '../../data/players';

export default function PlayerPage(): React.ReactElement {
  const { slug } = useParams<{ slug: string }>();
  const player = players.find(p => p.slug === slug);

  if (!player) {
    return (
      <section className="card" style={{ maxWidth: 600, margin: '2rem auto', textAlign: 'center' }}>
        <h2 className="text-blood">Soul Not Found</h2>
        <p className="text-muted">This hero has vanished into the mists...</p>
        <Link to="/players" className="btn btn-secondary" style={{ marginTop: '1rem', display: 'inline-block' }}>
          Return to the Heroes
        </Link>
      </section>
    );
  }

  return (
    <section>
      <Link to="/players" style={{ fontSize: '0.9rem' }}>← Return to the Heroes</Link>

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h1 style={{ marginBottom: '0.5rem' }}>{player.name}</h1>
        {player.title && <div className="text-blood" style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{player.title}</div>}
        {player.pronouns && <div className="text-dim" style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>{player.pronouns}</div>}

        <hr className="divider" />

        <div className="drop-cap">
          {player.summary ? (
            <p className="text-muted" style={{ fontSize: '1.05rem', lineHeight: 1.8 }}>{player.summary}</p>
          ) : (
            <p className="text-dim" style={{ fontStyle: 'italic' }}>
              The tale of this hero has yet to be written...
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
