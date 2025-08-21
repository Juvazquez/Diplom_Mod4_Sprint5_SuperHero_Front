// hooks/useSuperHeroes.js
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { fetchSuperHero } from "../services/superHeroesAPI";

const useSuperHeroes = () => {
  // Estado para un héroe único
  const [heroData, setHeroData] = useState(null);

  // Estado para listas de héroes
  const [heroesData, setHeroesData] = useState([]);

  // Control de carga y errores
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Favoritos (persistidos en localStorage)
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("heroFavorites")) || [];
  });

  const [isOpenModalFavorites, setIsOpenModalFavorites] = useState(false);

  // Persistencia de favoritos
  useEffect(() => {
    localStorage.setItem("heroFavorites", JSON.stringify(favorites));
  }, [favorites]);

  // Obtener datos de un héroe por nombre o id
  const getHero = async (heroName) => {
    setHeroData(null);
    setError(null);
    setLoading(true);

    try {
      const response = await fetchSuperHero(heroName);
      setHeroData(response);
      toast.success(`Héroe encontrado: ${response.name}`, { autoClose: 3000 });
    } catch (err) {
      setError(err.message);
      toast.error("No se pudo obtener el héroe");
    } finally {
      setLoading(false);
    }
  };

  // Obtener héroes por publisher (ej: Marvel, DC)
  const getHeroesByPublisher = async (publisher) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchSuperHeroesByPublisher(publisher);
      setHeroesData(response);
    } catch (err) {
      setError("Error al obtener los héroes por publisher");
      toast.error("No se pudieron cargar los héroes");
    } finally {
      setLoading(false);
    }
  };

  // Agregar o quitar favoritos
  const toggleFavorite = (hero) => {
    setFavorites((prev) => {
      const exists = prev.find((fav) => fav.id === hero.id);
      const updated = exists
        ? prev.filter((fav) => fav.id !== hero.id)
        : [...prev, hero];

      toast[exists ? "info" : "success"](
        exists
          ? `${hero.name} eliminado de favoritos`
          : `${hero.name} agregado a favoritos`
      );

      return updated;
    });
  };

  const handleOpenModalFavorites = () => setIsOpenModalFavorites(true);
  const handleCloseFavorites = () => setIsOpenModalFavorites(false);

  const removeAllFromFavorites = () => {
    setFavorites([]);
    toast.info("Se vaciaron los favoritos");
  };

  const removeFromFavorites = (id) => {
    setFavorites((prev) => prev.filter((fav) => fav.id !== id));
    toast.info("Héroe eliminado de favoritos");
  };

  const isFavorite = (hero) => favorites.some((fav) => fav.id === hero.id);

  return {
    heroData,               // un solo héroe
    heroesData,             // lista de héroes
    loading,
    error,
    getHero,
    getHeroesByPublisher,
    favorites,
    toggleFavorite,
    removeAllFromFavorites,
    removeFromFavorites,
    isOpenModalFavorites,
    handleOpenModalFavorites,
    handleCloseFavorites,
    isFavorite,
  };
};

export default useSuperHeroes;
