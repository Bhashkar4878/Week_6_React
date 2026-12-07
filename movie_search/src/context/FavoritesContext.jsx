import { createContext, useState, useEffect } from "react";

export const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (movie) => {
    setFavorites((previous) => {
      const exists = previous.some(
        (item) => item.imdbID === movie.imdbID
      );

      if (exists) return previous;

      return [...previous, movie];
    });
  };

  const removeFavorite = (id) => {
    setFavorites((previous) =>
      previous.filter((movie) => movie.imdbID !== id)
    );
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}