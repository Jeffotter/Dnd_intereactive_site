import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import MapPage from './pages/Map';
import PlayersIndex from './pages/players/PlayersIndex';
import PlayerPage from './pages/players/PlayerPage';
import NpcsIndex from './pages/npcs/NpcsIndex';
import NpcPage from './pages/npcs/NpcPage';
import LocationPage from './pages/locations/LocationPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <MapPage /> },
      { path: 'players', element: <PlayersIndex /> },
      { path: 'players/:slug', element: <PlayerPage /> },
      { path: 'npcs', element: <NpcsIndex /> },
      { path: 'npcs/:slug', element: <NpcPage /> },
      { path: 'locations/:slug', element: <LocationPage /> }
    ]
  }
]);

const root = createRoot(document.getElementById('root')!);
root.render(<RouterProvider router={router} />);

