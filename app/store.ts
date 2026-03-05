import { create } from "zustand";

interface Movie {
  id: string;
  title: string;
  poster: string;
  year?: string;
  rating?: string;
}
interface FavoriteState {
  favorites: Movie[];
  isDarkMode: boolean;
  toggleFavorite: (movie: Movie) => void;
  clearFavorites: () => void;
  toggleTheme: () => void;
}

export const useStore = create<FavoriteState>((set) => ({
  favorites: [],
  isDarkMode: true,
  toggleFavorite: (movie) =>
    set((state) => {
      const isExist = state.favorites.find((m) => m.id === movie.id);
      if (isExist)
        return { favorites: state.favorites.filter((m) => m.id !== movie.id) };
      return { favorites: [...state.favorites, movie] };
    }),
  clearFavorites: () => set({ favorites: [] }),
  toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })), // І ось це
}));
