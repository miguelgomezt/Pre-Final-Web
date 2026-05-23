import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
// CAMBIA: fetchSpells por la función de tu servicio
import { fetchSpells } from "../services/spellService";
import { useFavorites } from "../context/FavoritesContext";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";

// CAMBIA: SpellDetail por el nombre de tu tema (CharacterDetail, etc.)
function SpellDetail() {

  // useParams lee el id de la URL → /spell/123 → id = "123"
  // CAMBIA: id si cambiaste el nombre del parámetro en App.jsx
  const { id } = useParams();

  // CAMBIA: spell y setSpell por el nombre de tu tema
  const [spell, setSpell] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  useEffect(() => {
    fetchData();
  }, [id]);

  async function fetchData() {
    try {
      setLoading(true);
      setError(null);
      // CAMBIA: fetchSpells por la función de tu servicio
      const data = await fetchSpells();
      // CAMBIA: spell y spell.id por el nombre de tu tema
      const found = data.find((spell) => spell.id === id);
      setSpell(found);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={fetchData} />;
  // Si no encuentra el hechizo con ese id
  // CAMBIA: el mensaje
  if (!spell) return <p className="text-white p-6">Hechizo no encontrado</p>;

  return (
    <div className="p-6 text-white">

      {/* Botón para volver — no cambia */}
      <Link to="/" className="text-yellow-400 hover:underline mb-4 block">
        ← Volver
      </Link>

      {/* CAMBIA: spell.name por el campo de tu tema */}
      <h1 className="text-3xl font-bold text-yellow-400 mb-4">{spell.name}</h1>

      {/* CAMBIA: los campos según lo que devuelva la API */}
      <p className="text-gray-300 mb-2">{spell.description}</p>

      {/* Botón de favorito — solo cambia spell por tu tema */}
      <button
        onClick={() =>
          isFavorite(spell.id)
            ? removeFavorite(spell.id)
            : addFavorite(spell)
        }
        className="flex items-center gap-2 mt-4 px-4 py-2 bg-gray-800 rounded"
      >
        {isFavorite(spell.id)
          ? <AiFillHeart className="text-red-500 text-2xl" />
          : <AiOutlineHeart className="text-gray-400 text-2xl" />
        }
        {/* CAMBIA: el texto */}
        {isFavorite(spell.id) ? "Quitar de favoritos" : "Agregar a favoritos"}
      </button>

    </div>
  );
}

export default SpellDetail;