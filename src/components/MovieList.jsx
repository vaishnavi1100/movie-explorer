import MovieCard from './MovieCard';

export default function MovieList({ movies, watchlist, onToggle, emptyText }) {
  if (movies.length === 0) return <p>{emptyText}</p>;
  return (
    <div className="grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} saved={watchlist.includes(movie.id)} onToggle={onToggle} />
      ))}
    </div>
  );
}
