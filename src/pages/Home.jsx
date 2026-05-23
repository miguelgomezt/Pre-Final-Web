import { useState, useEffect } from "react";
// CAMBIA: el nombre del servicio y la función
import { fetchSpells } from "../services/spellService";
// CAMBIA: SpellList y SearchBar si les cambiaste el nombre
import SpellList from "../components/SpellList";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

function Home() {
  // CAMBIA: spells por el nombre de tu tema (characters, houses, etc.)
  const [spells, setSpells] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Se ejecuta cuando la página carga
  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      setLoading(true);
      setError(null);
      // CAMBIA: fetchSpells por la función de tu servicio
      const data = await fetchSpells();
      // CAMBIA: setSpells por el nombre de tu tema
      setSpells(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Filtra en tiempo real según lo que escribe el usuario
  // CAMBIA: spells y spell por el nombre de tu tema
  // CAMBIA: spell.name por el campo que quieras filtrar
  const filteredSpells = spells.filter((spell) =>
    spell.name.toLowerCase().includes(query.toLowerCase())
  );

  // Tres estados: loading, error, data
  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={fetchData} />;

  return (
    <div className="p-6">
      {/* CAMBIA: el título */}
      <h1 className="text-3xl text-yellow-400 font-bold mb-6">
        Catálogo de Hechizos
      </h1>

      <SearchBar query={query} onQueryChange={setQuery} />

      {/* Si no hay resultados muestra EmptyState, si hay muestra la lista */}
      {filteredSpells.length === 0
        ? <EmptyState />
        // CAMBIA: spells por el nombre de tu tema
        : <SpellList spells={filteredSpells} />
      }
    </div>
  );
}

export default Home;