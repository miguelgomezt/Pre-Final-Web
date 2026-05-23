import { Routes, Route } from "react-router-dom";
// CAMBIA: los nombres de las páginas según tu tema
import Home from "./pages/Home";
import SpellDetail from "./pages/SpellDetail";
import Favorites from "./pages/Favorites";
// CAMBIA: el nombre del Navbar si lo tienes
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="min-h-screen bg-gray-900">

      {/* Navbar aparece en todas las páginas — no cambia */}
      <Navbar />

      <Routes>
        {/* CAMBIA: nunca cambia la ruta "/" */}
        <Route path="/" element={<Home />} />

        {/* CAMBIA: /spell/ por el nombre de tu tema (/character/, /house/, etc.) */}
        <Route path="/spell/:id" element={<SpellDetail />} />

        {/* CAMBIA: nunca cambia la ruta "/favorites" */}
        <Route path="/favorites" element={<Favorites />} />
      </Routes>

    </div>
  );
}

export default App;