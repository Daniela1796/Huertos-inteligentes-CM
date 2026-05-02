import { Sensor, CreateSensorDTO } from '../../domain/entities/Sensor';
import { SensorRepository } from '../../domain/repositories/SensorRepository';
import { apiSensor } from '../sources/remote/api/apiSensor';

export class SensorRepositoryImpl implements SensorRepository {
  async getSensors(): Promise<Sensor[]> {
    try {
      const response = await apiSensor.getAll();
      return response.data.data ?? []; // ← aquí
    } catch (error) {
      console.log('❌ Error en repo:', error);
      return []; // ← aquí solo retorna vacío
    }
  }

  async createSensor(sensor: CreateSensorDTO): Promise<void> {
    try {
      await apiSensor.create(sensor);
    } catch (error) {
      console.log('Error creating sensor:', error);
      throw error;
    }
  }

  async updateSensor(id: number, sensor: CreateSensorDTO): Promise<void> {
    try {
      await apiSensor.update(id, sensor);
    } catch (error) {
      console.log('Error updating sensor:', error);
      throw error;
    }
  }

  async deleteSensor(id: number): Promise<void> {
    try {
      await apiSensor.delete(id);
    } catch (error) {
      console.log('Error deleting sensor:', error);
      throw error;
    }
  }
}
