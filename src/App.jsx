import { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Watchlist from './pages/Watchlist';

export default function App() {
  // Only ids are stored; full movie objects are looked up when needed.
  const [watchlist, setWatchlist] = useState([]);

  function toggleWatchlist(id) {
    setWatchlist((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id]
    );
  }
  const shared = { watchlist, onToggle: toggleWatchlist };

  return (
    <>
      <nav aria-label="Main">
        <strong>Movie Explorer</strong>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/watchlist">Watchlist ({watchlist.length})</NavLink>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home {...shared} />} />
          <Route path="/movie/:id" element={<MovieDetails {...shared} />} />
          <Route path="/watchlist" element={<Watchlist {...shared} />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
    </>
  );
}
