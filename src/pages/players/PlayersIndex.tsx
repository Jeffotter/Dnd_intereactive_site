import React from 'react';
import { Link } from 'react-router-dom';
import { players } from '../../data/players';

export default function PlayersIndex(): React.ReactElement {
  return (
    <section>
      <h1>The Heroes</h1>
      <p className="text-muted mb-3">
        Those who dare to stand against the encroaching darkness.
      </p>

      <div className="divider-ornate">✧</div>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
        {players.map(p => (
          <li key={p.slug}>
            <Link to={`/players/${p.slug}`} style={{ textDecoration: 'none' }}>
              <article className="card card-hover" style={{ height: '100%' }}>
                <h3 className="character-name" style={{ margin: 0 }}>{p.name}</h3>
                {p.title && <div className="text-blood" style={{ fontSize: '0.9rem', marginTop: '0.25rem' }}>{p.title}</div>}
                {p.summary && <p className="text-muted" style={{ marginTop: '0.75rem', marginBottom: 0, fontSize: '0.95rem' }}>{p.summary}</p>}
              </article>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
