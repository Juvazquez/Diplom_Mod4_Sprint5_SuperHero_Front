import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useSuperHeroesContext } from "../../contexts/SuperHeroesContext";

const HeroCreate = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const { addHero } = useSuperHeroesContext();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    console.log("Hero data submitted:", data);

    const payload = {
      nombreSuperHeroe: data.nombreSuperHeroe,
      nombreReal: data.nombreReal,
      edad: Number(data.edad) || 0,
      poderes: data.poderes.split(",").map((p) => p.trim()), // array
      creador: data.creador,
      imagen: data.imagen, // URL de la imagen
    };

    try {
      await addHero(payload);
      navigate("/dashboard");
      alert("Héroe creado exitosamente");
    } catch (err) {
      console.error("Error al crear el héroe:", err);
    } finally {
      reset();
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-800 text-white p-4">
      <div className="bg-gray-900 p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-lg font-semibold mb-4">Crear nuevo Héroe</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Nombre de superhéroe */}
          <input
            className="border border-gray-700 p-2 rounded mb-4 w-full"
            placeholder="Nombre de superhéroe"
            type="text"
            {...register("nombreSuperHeroe", {
              required: "Este campo es obligatorio",
            })}
          />
          {errors.nombreSuperHeroe && (
            <p className="text-red-500 mb-4">{errors.nombreSuperHeroe.message}</p>
          )}

          {/* Nombre real */}
          <input
            className="border border-gray-700 p-2 rounded mb-4 w-full"
            placeholder="Nombre real"
            type="text"
            {...register("nombreReal", { required: "El nombre real es obligatorio" })}
          />
          {errors.nombreReal && (
            <p className="text-red-500 mb-4">{errors.nombreReal.message}</p>
          )}

          {/* Edad */}
          <input
            className="border border-gray-700 p-2 rounded mb-4 w-full"
            placeholder="Edad"
            type="number"
            {...register("edad")}
          />

          {/* Poderes */}
          <input
            className="border border-gray-700 p-2 rounded mb-4 w-full"
            placeholder="Poderes (separados por coma)"
            type="text"
            {...register("poderes", { required: "Los poderes son obligatorios" })}
          />
          {errors.poderes && (
            <p className="text-red-500 mb-4">{errors.poderes.message}</p>
          )}

          {/* Imagen */}
          <input
            className="border border-gray-700 p-2 rounded mb-4 w-full"
            placeholder="URL de la imagen"
            type="text"
            {...register("imagen", { required: "La imagen es obligatoria" })}
          />
          {errors.imagen && (
            <p className="text-red-500 mb-4">{errors.imagen.message}</p>
          )}

          {/* Creador */}
          <input
            className="border border-gray-700 p-2 rounded mb-4 w-full"
            placeholder="Nombre del creador"
            type="text"
            {...register("creador", { required: "El creador es obligatorio" })}
          />
          {errors.creador && (
            <p className="text-red-500 mb-4">{errors.creador.message}</p>
          )}

          {/* Botón */}
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
          >
            Crear Héroe
          </button>
        </form>
      </div>
    </div>
  );
};

export default HeroCreate;
