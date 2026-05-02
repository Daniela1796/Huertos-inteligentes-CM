import { apiHuerto } from './apiHuerto';
import { CreateSensorDTO } from '../../../../domain/entities/Sensor';

export const apiSensor = {
  getAll: () => apiHuerto.get('/sensors'),
  create: (sensor: CreateSensorDTO) => apiHuerto.post('/sensors', sensor),
  update: (id: number, sensor: CreateSensorDTO) =>
    apiHuerto.put(`/sensors/${id}`, sensor),
  delete: (id: number) => apiHuerto.delete(`/sensors/${id}`),
};
