import { AiOutlineLoading3Quarters } from "react-icons/ai";

function Loader() {
  return (
    <div className="flex justify-center items-center mt-10">
      <AiOutlineLoading3Quarters className="animate-spin text-4xl text-yellow-400" />
      {/* CAMBIA: el texto según el tema del examen */}
      <p className="ml-3 text-white text-lg">Cargando hechizos...</p>
    </div>
  );
}

export default Loader;