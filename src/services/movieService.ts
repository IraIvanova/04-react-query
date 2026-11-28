import axios from 'axios';
import type { MoviesHttpResponse } from '../types/movie.ts';

export const fetchMovies = async (query: string, page = 1) => {
  const response = await axios.get<MoviesHttpResponse>(
    `https://api.themoviedb.org/3/search/movie`,
    {
      params: {
        query: query,
        page: page,
      },
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      },
    },
  );

  return {
    results: response.data.results,
    totalPages: response.data.total_pages,
  };
};
