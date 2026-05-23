import SpellCard from "./SpellCard";

// CAMBIA: el nombre del componente (SpellList → CharacterList, etc.)
function SpellList({ spells }) {
  return (
    // CAMBIA: los colores y columnas si quieres
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* CAMBIA: spells y spell por el nombre de tu tema */}
      {spells.map((spell) => (
        // key → obligatorio en todo .map(), usa el id único
        <SpellCard key={spell.id} spell={spell} />
      ))}
    </div>
  );
}

export default SpellList;