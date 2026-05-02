import { Sensor, CreateSensorDTO } from '../entities/Sensor';

export interface SensorRepository {
  getSensors(): Promise<Sensor[]>;
  createSensor(sensor: CreateSensorDTO): Promise<void>;
  updateSensor(id: number, sensor: CreateSensorDTO): Promise<void>;
  deleteSensor(id: number): Promise<void>;
}
