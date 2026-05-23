import { createContext, useContext, useState } from "react";

// CAMBIA: FavoritesContext por el nombre de tu tema (si quieres)
const FavoritesContext = createContext();

// CAMBIA: FavoritesProvider por el nombre de tu tema (si quieres)
export function FavoritesProvider({ children }) {

  // no cambia nada aquí — favorites siempre es el array de favoritos
  const [favorites, setFavorites] = useState([]);

  // CAMBIA: spell por el nombre de tu tema (character, house, etc.)
  function addFavorite(spell) {
    if (!isFavorite(spell.id)) {
      setFavorites([...favorites, spell]);
    }
  }

  // CAMBIA: spell por el nombre de tu tema
  function removeFavorite(spellId) {
    setFavorites(favorites.filter(spell => spell.id !== spellId));
  }

  // no cambia nada
  function isFavorite(spellId) {
    return favorites.some(spell => spell.id === spellId);
  }

  // no cambia nada
  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

// no cambia nada
export function useFavorites() {
  return useContext(FavoritesContext);
}