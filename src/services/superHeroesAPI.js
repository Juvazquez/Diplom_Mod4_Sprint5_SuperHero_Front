const API_URL = "https://superheroserver-cebh.onrender.com/api/heroes";

// Obtener TODOS los héroes
export const fetchSuperHeroes = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Error al obtener la lista de héroes");
  }
  return response.json();
};

// Obtener héroe por ID
export const fetchSuperHero = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) {
    throw new Error("Error al obtener el héroe");
  }
  return response.json();
};

// Crear un nuevo héroe
export const createSuperHero = async (heroData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(heroData),
  });
  if (!response.ok) {
    throw new Error("Error al crear el héroe");
  }
  return response.json();
};

// Actualizar héroe
export const updateSuperHero = async (id, heroData) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(heroData),
  });
  if (!response.ok) {
    throw new Error("Error al actualizar el héroe");
  }
  return response.json();
};

// Eliminar héroe
export const deleteSuperHero = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Error al eliminar el héroe");
  }
  return response.json();
};
