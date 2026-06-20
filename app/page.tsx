"use client";

import { useState, useEffect, useCallback } from "react";
import { searchMovies, Movie, MoviesResponse } from "@/lib/tmdb";
import { useDebounce } from "@/hooks/useDebounce";
import { useFavoritesContext } from "@/components/FavoritesProvider";
import SearchBar from "@/components/SearchBar";
import MovieCard from "@/components/MovieCard";
import Pagination from "@/components/Pagination";
import Loading from "@/components/Loading";
import Footer from "@/components/Footer";

const MOVIES_PER_PAGE = 12;

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const debouncedQuery = useDebounce(query, 500);
  const { toggleFavorite, isFavorite } = useFavoritesContext();

  const fetchMovies = useCallback(async (searchQuery: string, page: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const data: MoviesResponse = await searchMovies(searchQuery, page);
      // Slice to exactly 12 per page from results
      const sliced = data.results.slice(0, MOVIES_PER_PAGE);
      setMovies(sliced);
      setTotalPages(data.total_pages);
      setTotalResults(data.total_results);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch movies. Please try again.");
      setMovies([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedQuery]);

  useEffect(() => {
    fetchMovies(debouncedQuery, currentPage);
  }, [debouncedQuery, currentPage, fetchMovies]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 tracking-tight">
            Discover{" "}
            <span className="text-amber-400">Great Films</span>
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base max-w-md mx-auto">
            Browse thousands of movies, search by title, and save your favorites.
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <SearchBar
            value={query}
            onChange={handleQueryChange}
            placeholder="Search movies by title..."
          />
        </div>

        {/* Results info */}
        {!isLoading && !error && movies.length > 0 && (
          <div className="flex items-center justify-between mb-6">
            <p className="text-zinc-500 text-sm">
              {debouncedQuery ? (
                <>
                  <span className="text-zinc-300 font-medium">{totalResults.toLocaleString()}</span>
                  {" results for "}
                  <span className="text-amber-400 font-medium">&ldquo;{debouncedQuery}&rdquo;</span>
                </>
              ) : (
                <>
                  <span className="text-zinc-300 font-medium">Popular</span> movies
                </>
              )}
            </p>
            <p className="text-zinc-600 text-xs">
              Page {currentPage} of {totalPages}
            </p>
          </div>
        )}

        {/* States */}
        {isLoading ? (
          <Loading message={debouncedQuery ? "Searching movies..." : "Loading movies..."} />
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-14 h-14 bg-red-500/10 rounded-full flex items-center justify-center">
              <svg className="w-7 h-7 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="text-center">
              <p className="text-white font-medium mb-1">Something went wrong</p>
              <p className="text-zinc-500 text-sm max-w-sm">{error}</p>
            </div>
            <button
              onClick={() => fetchMovies(debouncedQuery, currentPage)}
              className="mt-2 px-5 py-2.5 bg-amber-400 text-zinc-900 font-semibold rounded-lg hover:bg-amber-300 transition-colors text-sm"
            >
              Try again
            </button>
          </div>
        ) : movies.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-14 h-14 bg-zinc-800 rounded-full flex items-center justify-center">
              <svg className="w-7 h-7 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <div className="text-center">
              <p className="text-white font-medium mb-1">No movies found</p>
              <p className="text-zinc-500 text-sm">
                Try a different search term or{" "}
                <button onClick={() => setQuery("")} className="text-amber-400 hover:text-amber-300 transition-colors">
                  browse popular movies
                </button>
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Movie Grid — exactly 12 per page */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isFavorite={isFavorite(movie.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={Math.min(totalPages, 500)}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}
