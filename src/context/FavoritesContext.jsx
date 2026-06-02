import { createContext, useCallback } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useLocalStorage('pokemon-favorites', []);

  const addFavorite = useCallback((id, name) => {
    setFavorites((prev) => {
      if (prev.some((fav) => fav.id === id)) {
        return prev;
      }
      return [...prev, { id, name }];
    });
  }, [setFavorites]);

  const removeFavorite = useCallback((id) => {
    setFavorites((prev) => prev.filter((fav) => fav.id !== id));
  }, [setFavorites]);

  const isFavorite = useCallback((id) => {
    return favorites.some((fav) => fav.id === id);
  }, [favorites]);

  const toggleFavorite = useCallback((id, name) => {
    if (isFavorite(id)) {
      removeFavorite(id);
    } else {
      addFavorite(id, name);
    }
  }, [isFavorite, addFavorite, removeFavorite]);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        toggleFavorite
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

