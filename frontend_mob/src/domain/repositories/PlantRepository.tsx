import { Plant } from '../entities/Planta';
import { ResponseApiHuerto } from '../../data/sources/remote/models/ResponseApiHuerto';

export interface PlantRepository {
  getPlants(): Promise<Plant[]>;
  createPlant(plant: Plant): Promise<ResponseApiHuerto>;
  editPlant(id: number, plant: Plant): Promise<ResponseApiHuerto>;
  deletePlant(id: number): Promise<ResponseApiHuerto>; // ← cambiar void por esto
}
