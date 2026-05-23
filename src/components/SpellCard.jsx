import { Link } from "react-router-dom";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { useFavorites } from "../context/FavoritesContext";

// CAMBIA: el nombre del componente y el parámetro (spell → character, house, etc.)
function SpellCard({ spell }) {

  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  return (
    <div className="bg-gray-800 rounded-lg p-4 flex flex-col gap-2">

      {/* CAMBIA: spell.name por el campo que traiga la API */}
      <Link to={`/spell/${spell.id}`}>
        <h2 className="text-yellow-400 text-xl font-bold hover:underline">
          {spell.name}
        </h2>
      </Link>

      {/* CAMBIA: los campos según lo que devuelva la API */}
      <p className="text-gray-300">{spell.description}</p>

      {/* Botón de favorito — no cambia casi nada */}
      <button
        onClick={() =>
          isFavorite(spell.id)
            ? removeFavorite(spell.id)
            : addFavorite(spell)
        }
        className="self-end text-2xl"
      >
        {isFavorite(spell.id)
          ? <AiFillHeart className="text-red-500" />
          : <AiOutlineHeart className="text-gray-400" />
        }
      </button>

    </div>
  );
}

export default SpellCard;