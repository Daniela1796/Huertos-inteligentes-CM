import { useState, useEffect } from 'react';
import { Plant } from '../../../domain/entities/Planta';
import { PlantRepositoryImpl } from '../../../data/repositories/PlantRepository';

export const usePlantsViewModel = () => {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(false);
  const repository = new PlantRepositoryImpl();

  // 1. Obtener todas las plantas
  const getPlants = async () => {
    setLoading(true);
    const data = await repository.getPlants();
    setPlants(data);
    setLoading(false);
  };

  // 2. Crear una nueva planta
  const createPlant = async (plant: Plant) => {
    try {
      const response = await repository.createPlant(plant);
      return response.data;
    } catch (error) {
      console.log('Error creating plant:', error);
      throw error;
    }
  };

  // 3. Editar planta
  const editPlant = async (id: number, plant: Plant) => {
    try {
      const response = await repository.editPlant(id, plant);
      getPlants(); // <-- Recargamos la lista tras la modificación
      return response.data;
    } catch (error) {
      console.log('Error editing plant:', error);
      throw error;
    }
  };

  // 4. Eliminar planta
  const deletePlant = async (id: number) => {
    try {
      const response = await repository.deletePlant(id);
      getPlants(); // <-- Recargamos la lista tras eliminar
      return response.data;
    } catch (error) {
      console.log('Error deleting plant:', error);
      throw error;
    }
  };

  useEffect(() => {
    getPlants();
  }, []);

  return {
    plants,
    loading,
    getPlants,
    createPlant,
    editPlant, // <-- ¡Añadido aquí!
    deletePlant, // <-- ¡Añadido aquí!
  };
};
