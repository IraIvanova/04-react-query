import css from './MovieGrid.module.css';
import type { Movie } from '../../types/movie.ts';
// import Pagination from '../Pagination/Pagination.tsx';

interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}

export default function MovieGrid({ movies, onSelect }: MovieGridProps) {
  function handleClick(movie: Movie) {
    onSelect(movie);
  }

  return (
    <>
      {/*<Pagination totalPages={} currentPage={} onPageChange={} />*/}
      <ul className={css.grid}>
        {movies.map((movie) => (
          <li
            onClick={() => {
              handleClick(movie);
            }}
            key={movie.id}
          >
            <div className={css.card}>
              <img
                className={css.image}
                src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                alt={movie.title}
                loading="lazy"
              />
              <h2 className={css.title}>{movie.title}</h2>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
