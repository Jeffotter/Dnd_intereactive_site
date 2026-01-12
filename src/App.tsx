import React from 'react';
import { Outlet } from 'react-router-dom';
import Nav from './components/Nav';
import './styles/gothic.css';

export default function App(): React.ReactElement {
  return (
    <div className="app-container">
      <header className="nav-header">
        <div className="nav-inner">
          <div className="nav-brand">Heros of Halindor</div>
          <Nav />
        </div>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
      <footer style={{ maxWidth: 1400, margin: '0 auto', padding: '2rem', textAlign: 'center' }}>
        <hr className="divider" />
        <p className="text-dim" style={{ fontSize: '0.85rem', marginTop: '1rem' }}>
          ✧ © {new Date().getFullYear()} The Heros of Halindor — A 5E Campaign ✧
        </p>
      </footer>
    </div>
  );
}
