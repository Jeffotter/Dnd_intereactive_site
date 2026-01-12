import React from 'react';
import { Link } from 'react-router-dom';
import { npcs } from '../../data/npcs';

export default function NpcsIndex(): React.ReactElement {
  return (
    <section>
      <h1>Denizens of the Realm</h1>
      <p className="text-muted mb-3">
        Allies, adversaries, and those whose allegiances remain... uncertain.
      </p>

      <div className="divider-ornate">✧</div>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
        {npcs.map(n => (
          <li key={n.slug}>
            <Link to={`/npcs/${n.slug}`} style={{ textDecoration: 'none' }}>
              <article className="card card-hover" style={{ height: '100%' }}>
                <h3 className="character-name" style={{ margin: 0 }}>{n.name}</h3>
                {n.title && <div className="text-gold" style={{ fontSize: '0.9rem', marginTop: '0.25rem' }}>{n.title}</div>}
                {n.summary && <p className="text-muted" style={{ marginTop: '0.75rem', marginBottom: 0, fontSize: '0.95rem' }}>{n.summary}</p>}
              </article>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
