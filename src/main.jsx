import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
// CAMBIA: el nombre del Provider si lo cambiaste
import { FavoritesProvider } from "./context/FavoritesContext";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* BrowserRouter — nunca cambia */}
    <BrowserRouter>
      {/* CAMBIA: FavoritesProvider si le cambiaste el nombre */}
      <FavoritesProvider>
        {/* App — nunca cambia */}
        <App />
      </FavoritesProvider>
    </BrowserRouter>
  </StrictMode>
);