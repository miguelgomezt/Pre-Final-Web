import { AiOutlineInbox } from "react-icons/ai";

function EmptyState() {
  return (
    <div className="flex flex-col items-center mt-10 text-gray-400">
      <AiOutlineInbox className="text-5xl mb-3" />
      {/* CAMBIA: el texto según el tema del examen */}
      <p className="text-lg">No se encontraron hechizos</p>
    </div>
  );
}

export default EmptyState;