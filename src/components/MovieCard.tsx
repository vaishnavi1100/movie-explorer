import { Link } from 'react-router-dom';
import type { Movie } from '../data/movies';

type Props = { movie: Movie; saved: boolean; onToggle: (id: number) => void };

export default function MovieCard({ movie, saved, onToggle }: Props) {
  return (
    <article className="card">
      <Link to={`/movie/${movie.id}`} className="poster">{movie.title}</Link>
      <p>{movie.year}, {movie.genre}, rated {movie.rating}</p>
      <button onClick={() => onToggle(movie.id)} aria-pressed={saved}>
        {saved ? 'Remove from watchlist' : 'Add to watchlist'}
      </button>
    </article>
  );
}
