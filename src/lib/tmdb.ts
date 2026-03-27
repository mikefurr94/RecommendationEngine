const TMDB_BASE = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

interface TMDBResult {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
  release_date?: string;
  first_air_date?: string;
  overview: string;
  genre_ids: number[];
}

export interface MediaResult {
  title: string;
  posterUrl: string | null;
  year: number | null;
  overview: string;
  externalUrl: string;
}

export async function searchMovie(title: string): Promise<MediaResult | null> {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) return null;

  const res = await fetch(
    `${TMDB_BASE}/search/movie?api_key=${apiKey}&query=${encodeURIComponent(title)}&page=1`
  );
  if (!res.ok) return null;

  const data = await res.json();
  const result = data.results?.[0] as TMDBResult | undefined;
  if (!result) return null;

  return {
    title: result.title ?? title,
    posterUrl: result.poster_path
      ? `${TMDB_IMAGE_BASE}/w500${result.poster_path}`
      : null,
    year: result.release_date
      ? parseInt(result.release_date.slice(0, 4), 10)
      : null,
    overview: result.overview,
    externalUrl: `https://www.themoviedb.org/movie/${result.id}`,
  };
}

export async function searchTV(title: string): Promise<MediaResult | null> {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) return null;

  const res = await fetch(
    `${TMDB_BASE}/search/tv?api_key=${apiKey}&query=${encodeURIComponent(title)}&page=1`
  );
  if (!res.ok) return null;

  const data = await res.json();
  const result = data.results?.[0] as TMDBResult | undefined;
  if (!result) return null;

  return {
    title: result.name ?? title,
    posterUrl: result.poster_path
      ? `${TMDB_IMAGE_BASE}/w500${result.poster_path}`
      : null,
    year: result.first_air_date
      ? parseInt(result.first_air_date.slice(0, 4), 10)
      : null,
    overview: result.overview,
    externalUrl: `https://www.themoviedb.org/tv/${result.id}`,
  };
}
