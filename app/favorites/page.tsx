"use client";

import { useState } from "react";
import Link from "next/link";
import { useFavoritesContext } from "@/components/FavoritesProvider";
import MovieCard from "@/components/MovieCard";
import Loading from "@/components/Loading";

export default function FavoritesPage() {
  const { favorites, isHydrated, toggleFavorite, isFavorite, removeFavorite } = useFavoritesContext();
  const [confirmClear, setConfirmClear] = useState(false);

  const handleClearAll = () => {
    if (confirmClear) {
      favorites.forEach((m) => removeFavorite(m.id));
      setConfirmClear(false);
    } else {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 3000);
    }
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen">
        <Loading message="Loading favorites..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1 flex items-center gap-3">
            <svg className="w-7 h-7 text-red-400 fill-red-400" viewBox="0 0 24 24">
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            My Favorites
          </h1>
          <p className="text-zinc-500 text-sm">
            {favorites.length === 0
              ? "No saved movies yet"
              : `${favorites.length} movie${favorites.length !== 1 ? "s" : ""} saved`}
          </p>
        </div>

        {favorites.length > 0 && (
          <button
            onClick={handleClearAll}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              confirmClear
                ? "bg-red-500 text-white hover:bg-red-600"
                : "bg-zinc-800 text-zinc-400 hover:text-red-400 border border-zinc-700 hover:border-red-400/50"
            }`}
          >
            {confirmClear ? "Confirm clear all?" : "Clear all"}
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        // Empty state
        <div className="flex flex-col items-center justify-center py-24 gap-5">
          <div className="w-20 h-20 bg-zinc-800/60 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </div>
          <div className="text-center">
            <h2 className="text-white font-semibold text-lg mb-2">No favorites yet</h2>
            <p className="text-zinc-500 text-sm max-w-xs mx-auto">
              Browse movies and tap the heart icon to save them here. Your favorites persist across sessions.
            </p>
          </div>
          <Link
            href="/"
            className="mt-2 px-6 py-3 bg-amber-400 text-zinc-900 font-semibold rounded-xl hover:bg-amber-300 transition-colors text-sm"
          >
            Browse Movies
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {favorites.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={isFavorite(movie.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
