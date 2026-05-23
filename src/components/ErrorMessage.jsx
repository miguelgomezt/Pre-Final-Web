import { AiOutlineWarning } from "react-icons/ai";

{/* CAMBIA: message y onRetry son props, no cambias nada aquí */}
function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center mt-10 text-red-400">
      <AiOutlineWarning className="text-5xl mb-3" />
      {/* CAMBIA: nada, message viene de afuera */}
      <p className="text-lg">{message}</p>
      <button
        onClick={onRetry}
        className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
      >
        Reintentar
      </button>
    </div>
  );
}

export default ErrorMessage;