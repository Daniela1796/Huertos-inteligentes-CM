import { apiHuerto } from './apiHuerto';
import { Plant } from '../../../../domain/entities/Planta';

export const apiPlant = {
  getAll: async () => {
    try {
      const response = await apiHuerto.get('/plants');
      return response.data;
    } catch (error) {
      console.error('Error obteniendo las plantas:', error);
      throw error;
    }
  },

  create: async (plant: Plant) => {
    try {
      const response = await apiHuerto.post('/plants', plant);
      return response.data;
    } catch (error) {
      console.error('Error creando la planta:', error);
      throw error;
    }
  },

  update: async (id: string, plant: Plant) => {
    try {
      const response = await apiHuerto.put(`/plants/${id}`, plant);
      return response.data;
    } catch (error) {
      console.error('Error actualizando la planta:', error);
      throw error;
    }
  },

  delete: async (id: string) => {
    try {
      const response = await apiHuerto.delete(`/plants/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error eliminando la planta:', error);
      throw error;
    }
  },
};
