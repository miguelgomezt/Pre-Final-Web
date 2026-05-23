import { useFavorites } from "../context/FavoritesContext";
// CAMBIA: SpellList por el nombre de tu tema
import SpellList from "../components/SpellList";
import EmptyState from "../components/EmptyState";

// CAMBIA: Favorites puede quedarse igual, es genérico
function Favorites() {

  // Trae los favoritos del Context
  const { favorites } = useFavorites();

  return (
    <div className="p-6">
      {/* CAMBIA: el título */}
      <h1 className="text-3xl text-yellow-400 font-bold mb-6">
        Mis Favoritos
      </h1>

      {/* Si no hay favoritos muestra EmptyState, si hay muestra la lista */}
      {favorites.length === 0
        ? <EmptyState />
        // CAMBIA: spells por el nombre de tu tema
        : <SpellList spells={favorites} />
      }
    </div>
  );
}

export default Favorites;