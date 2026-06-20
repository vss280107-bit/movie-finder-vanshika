"use client";

import { createContext, useContext, ReactNode } from "react";
import { Movie } from "@/lib/tmdb";
import { useFavorites } from "@/hooks/useFavorites";

interface FavoritesContextType {
  favorites: Movie[];
  isHydrated: boolean;
  toggleFavorite: (movie: Movie) => void;
  isFavorite: (movieId: number) => boolean;
  removeFavorite: (movieId: number) => void;
}

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const favoritesState = useFavorites();

  return (
    <FavoritesContext.Provider value={favoritesState}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavoritesContext() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavoritesContext must be used within FavoritesProvider");
  }
  return context;
}
