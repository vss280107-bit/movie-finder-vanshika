const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
console.log("API_KEY =", API_KEY);
const BASE_URL = "https://api.themoviedb.org/3";
export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

if (!API_KEY) {
  console.warn("TMDB API key is not set. Set NEXT_PUBLIC_TMDB_API_KEY in your .env.local file.");
}

export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  overview: string;
  genre_ids?: number[];
  genres?: Genre[];
  runtime?: number;
}

export interface Genre {
  id: number;
  name: string;
}

export interface MovieDetails extends Omit<Movie, "runtime"> {
  genres: Genre[];
  runtime: number | null;
  tagline: string;
  budget: number;
  revenue: number;
  status: string;
  production_companies: { id: number; name: string; logo_path: string | null }[];
}

export interface MoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

async function fetchTMDB<T>(
  endpoint: string,
  params: Record<string, string | number> = {}
): Promise<T> {
  const url = new URL(`${BASE_URL}${endpoint}`);

  url.searchParams.set("api_key", API_KEY!);

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, String(value));
  });

  const response = await fetch(url.toString(), {
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("TMDB URL:", url.toString());
    console.error("TMDB Status:", response.status);
    console.error("TMDB Response:", errorText);

    throw new Error(`TMDB API error: ${response.status}`);
  }

  return response.json();
}

export async function getPopularMovies(page: number = 1): Promise<MoviesResponse> {
  return fetchTMDB<MoviesResponse>("/movie/popular", { page });
}

export async function searchMovies(query: string, page: number = 1): Promise<MoviesResponse> {
  if (!query.trim()) {
    return getPopularMovies(page);
  }
  return fetchTMDB<MoviesResponse>("/search/movie", { query, page, include_adult: "false" });
}

export async function getMovieDetails(
  id: number
): Promise<MovieDetails> {
  console.log("Movie ID requested:", id);
  console.log("Running in browser:", typeof window !== "undefined");

  const response = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}`,
    {
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    const errorText = await response.text();

    console.error(`Movie ${id} failed with status ${response.status}`);
    console.error("Response:", errorText);

    throw new Error(
      `Movie details are temporarily unavailable from TMDB. (${response.status})`
    );
  }

  return response.json();
}

export function getImageUrl(path: string | null, size: "w185" | "w342" | "w500" | "w780" | "original" = "w342"): string {
  if (!path) return "/placeholder.png";
  return `${IMAGE_BASE_URL}/${size}${path}`;
}

export function getReleaseYear(dateString: string): string {
  if (!dateString) return "N/A";
  return new Date(dateString).getFullYear().toString();
}

export function formatRuntime(minutes: number | null | undefined): string {
  if (!minutes) return "N/A";
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}
