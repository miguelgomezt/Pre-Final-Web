const BASE_URL = "https://hp-api.onrender.com"; // CAMBIA: la URL de la API

export async function fetchSpells() { // CAMBIA: fetchSpells por el nombre de tu tema (fetchCharacters, etc.)
  const response = await fetch(`${BASE_URL}/api/spells`); // CAMBIA: /api/spells por el endpoint de tu API

  if (!response.ok) { // no cambia
    throw new Error("Error, vuelva a intentarlo"); // CAMBIA: el mensaje si quieres
  }

  return response.json(); // no cambia
}