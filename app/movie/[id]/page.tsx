"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getMovieDetails, MovieDetails, getImageUrl, getReleaseYear, formatRating, formatRuntime } from "@/lib/tmdb";
import { useFavoritesContext } from "@/components/FavoritesProvider";
import Loading from "@/components/Loading";

export default function MovieDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toggleFavorite, isFavorite } = useFavoritesContext();

  useEffect(() => {
    if (!id) return;

    const fetchMovie = async () => {
      setIsLoading(true);
      setError(null);
      try {
  const data = await getMovieDetails(Number(id));

  if (!data) {
    throw new Error("Movie details unavailable.");
  }

  setMovie(data);
} catch (err) {
  setError(
    err instanceof Error
      ? err.message
      : "Failed to load movie details."
  );
}finally {
        setIsLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Loading message="Loading movie details..." />
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <div className="w-14 h-14 bg-red-500/10 rounded-full flex items-center justify-center">
          <svg className="w-7 h-7 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <div className="text-center">
          <p className="text-white font-medium mb-1">Movie not found</p>
          <p className="text-zinc-500 text-sm">{error}</p>
        </div>
        <Link href="/" className="px-5 py-2.5 bg-amber-400 text-zinc-900 font-semibold rounded-lg hover:bg-amber-300 transition-colors text-sm">
          Back to Browse
        </Link>
      </div>
    );
  }

  const favorited = isFavorite(movie.id);
  const posterUrl = getImageUrl(movie.poster_path, "w500");
  const backdropUrl = getImageUrl(movie.backdrop_path, "w780");
  const releaseYear = getReleaseYear(movie.release_date);
  const rating = formatRating(movie.vote_average);
  const runtime = formatRuntime(movie.runtime);

  const movieForFavorite = {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
    overview: movie.overview,
    genres: movie.genres,
  };

  return (
    <div className="min-h-screen">
      {/* Backdrop */}
      {movie.backdrop_path && (
        <div className="relative h-64 sm:h-80 lg:h-96 overflow-hidden">
          <Image
            src={backdropUrl}
            alt={`${movie.title} backdrop`}
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950/20" />
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Back button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm mb-6 mt-4"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <div className={`flex flex-col sm:flex-row gap-8 ${movie.backdrop_path ? "-mt-24 sm:-mt-32" : "mt-8"}`}>
          {/* Poster */}
          <div className="relative w-48 sm:w-56 lg:w-64 aspect-[2/3] rounded-xl overflow-hidden border border-zinc-700 shadow-2xl flex-shrink-0 mx-auto sm:mx-0">
            {movie.poster_path ? (
              <Image
                src={posterUrl}
                alt={`${movie.title} poster`}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="absolute inset-0 bg-zinc-800 flex items-center justify-center">
                <svg className="w-16 h-16 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                </svg>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            {/* Title & year */}
            <div className="mb-4">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-1">
                {movie.title}
              </h1>
              {movie.tagline && (
                <p className="text-zinc-400 italic text-sm sm:text-base">{movie.tagline}</p>
              )}
            </div>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              {/* Rating */}
              <div className="flex items-center gap-1.5 bg-amber-400/10 border border-amber-400/20 rounded-lg px-3 py-1.5">
                <svg className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-amber-400 font-bold text-sm">{rating}</span>
                <span className="text-zinc-500 text-xs">/10</span>
              </div>

              {/* Release date */}
              <div className="flex items-center gap-1.5 text-zinc-400 text-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>{movie.release_date ? new Date(movie.release_date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "N/A"}</span>
              </div>

              {/* Runtime */}
              {movie.runtime && (
                <div className="flex items-center gap-1.5 text-zinc-400 text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{runtime}</span>
                </div>
              )}
            </div>

            {/* Genres */}
            {movie.genres && movie.genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-3 py-1 bg-zinc-800 border border-zinc-700 text-zinc-300 text-xs font-medium rounded-full"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            {/* Overview */}
            {movie.overview && (
              <div className="mb-8">
                <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Overview</h2>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">{movie.overview}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => toggleFavorite(movieForFavorite)}
                aria-pressed={favorited}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  favorited
                    ? "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/20"
                    : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700 border border-zinc-700 hover:border-zinc-500"
                }`}
              >
                <svg
                  className="w-4 h-4"
                  fill={favorited ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth={favorited ? 0 : 2}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {favorited ? "Remove from Favorites" : "Add to Favorites"}
              </button>

              <Link
                href="/favorites"
                className="flex items-center gap-2 px-5 py-2.5 bg-zinc-800/60 text-zinc-400 hover:text-white border border-zinc-700 hover:border-zinc-500 rounded-xl font-medium text-sm transition-all"
              >
                View All Favorites
              </Link>
            </div>
          </div>
        </div>

        {/* Additional details */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Release Year</p>
            <p className="text-white font-semibold text-lg">{releaseYear}</p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Rating</p>
            <p className="text-white font-semibold text-lg">{rating} <span className="text-zinc-500 font-normal text-sm">/ 10</span></p>
          </div>
          {movie.runtime ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
              <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Runtime</p>
              <p className="text-white font-semibold text-lg">{runtime}</p>
            </div>
          ) : (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
              <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Status</p>
              <p className="text-white font-semibold text-lg">{movie.status || "N/A"}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
