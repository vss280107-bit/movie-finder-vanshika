"use client";

import { useState, useEffect, useCallback } from "react";
import { Movie } from "@/lib/tmdb";

const FAVORITES_KEY = "movie-finder-favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch {
      // localStorage unavailable
    }
    setIsHydrated(true);
  }, []);

  const syncToStorage = useCallback((movies: Movie[]) => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(movies));
    } catch {
      // localStorage unavailable
    }
  }, []);

  const addFavorite = useCallback((movie: Movie) => {
    setFavorites((prev) => {
      if (prev.some((m) => m.id === movie.id)) return prev;
      const updated = [movie, ...prev];
      syncToStorage(updated);
      return updated;
    });
  }, [syncToStorage]);

  const removeFavorite = useCallback((movieId: number) => {
    setFavorites((prev) => {
      const updated = prev.filter((m) => m.id !== movieId);
      syncToStorage(updated);
      return updated;
    });
  }, [syncToStorage]);

  const toggleFavorite = useCallback((movie: Movie) => {
    if (favorites.some((m) => m.id === movie.id)) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movie);
    }
  }, [favorites, addFavorite, removeFavorite]);

  const isFavorite = useCallback((movieId: number) => {
    return favorites.some((m) => m.id === movieId);
  }, [favorites]);

  return {
    favorites,
    isHydrated,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
  };
}
