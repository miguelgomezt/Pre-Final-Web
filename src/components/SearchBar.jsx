import { AiOutlineSearch } from "react-icons/ai";

{/* CAMBIA: el nombre del componente si quieres (SearchBar siempre sirve) */}
function SearchBar({ query, onQueryChange }) {
  return (
    <div className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg mb-6">
      <AiOutlineSearch className="text-gray-400 text-xl" />
      <input
        type="text"
        // Se puede cambiar el placeholder dependiendo del tema del trabajo 
        placeholder="Buscar hechizo..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        className="bg-transparent text-white outline-none w-full"
      />
    </div>
  );
}

export default SearchBar;