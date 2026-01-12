import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Nav(): React.ReactElement {
  return (
    <nav className="nav-links">
      <NavLink
        to="/"
        end
        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
      >
        World Map
      </NavLink>
      <NavLink
        to="/players"
        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
      >
        Heroes
      </NavLink>
      <NavLink
        to="/npcs"
        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
      >
        Denizens
      </NavLink>
    </nav>
  );
}
