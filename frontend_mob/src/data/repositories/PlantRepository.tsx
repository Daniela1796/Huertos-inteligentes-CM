import { Plant } from '../../domain/entities/Planta';
import { PlantRepository } from '../../domain/repositories/PlantRepository';
import { apiPlant } from '../sources/remote/api/apiPlantas';
import { ResponseApiHuerto } from '../sources/remote/models/ResponseApiHuerto';

export class PlantRepositoryImpl implements PlantRepository {
  async getPlants(): Promise<Plant[]> {
    try {
      const response = await apiPlant.getAll();
      console.log('Repository response:', JSON.stringify(response)); // ← agregar
      return response.data ?? [];
    } catch (error) {
      console.log('Error fetching plants:', error);
      return [];
    }
  }

  async createPlant(plant: Plant): Promise<ResponseApiHuerto> {
    try {
      return await apiPlant.create(plant);
    } catch (error) {
      console.log('Error creating plant:', error);
      return { success: false, message: 'Error al crear planta' };
    }
  }

  async editPlant(id: number, plant: Plant): Promise<ResponseApiHuerto> {
    try {
      return await apiPlant.update(id.toString(), plant);
    } catch (error) {
      console.log('Error editing plant:', error);
      return { success: false, message: 'Error al editar planta' };
    }
  }

  async deletePlant(id: number): Promise<ResponseApiHuerto> {
    try {
      return await apiPlant.delete(id.toString());
    } catch (error) {
      console.log('Error deleting plant:', error);
      return { success: false, message: 'Error al eliminar planta' };
    }
  }
}
