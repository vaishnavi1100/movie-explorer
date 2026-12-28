import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import MovieList from '../components/MovieList';
import { movies } from '../data/movies';

const genres = ['All', ...new Set(movies.map((m) => m.genre))];

export default function Home({ watchlist, onToggle }) {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('All');

  // Derived value: calculated on each render, not stored in state.
  const results = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(query.trim().toLowerCase()) &&
      (genre === 'All' || m.genre === genre)
  );

  return (
    <>
      <h1>What are we watching?</h1>
      <SearchBar query={query} genre={genre} genres={genres} onQueryChange={setQuery} onGenreChange={setGenre} />
      <MovieList movies={results} watchlist={watchlist} onToggle={onToggle} emptyText="No movies match. Try another title or genre." />
    </>
  );
}
