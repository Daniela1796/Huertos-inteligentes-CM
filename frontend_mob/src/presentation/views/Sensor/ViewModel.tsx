import { useState, useRef, useEffect } from 'react';
import { Sensor, CreateSensorDTO } from '../../../domain/entities/Sensor';
import { SensorRepositoryImpl } from '../../../data/repositories/SensorRepository';

export const useSensorsViewModel = () => {
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [loading, setLoading] = useState(false);
  const repository = useRef(new SensorRepositoryImpl()).current; // ← fix del bug 4

  const getSensors = async () => {
    setLoading(true);
    try {
      const data = await repository.getSensors();
      setSensors(data);
    } catch (error) {
      console.log('❌ Error fetching sensors:', error);
    } finally {
      setLoading(false);
    }
  };

  const createSensor = async (sensor: CreateSensorDTO) => {
    await repository.createSensor(sensor);
    getSensors();
  };

  const updateSensor = async (id: number, sensor: CreateSensorDTO) => {
    await repository.updateSensor(id, sensor);
    getSensors();
  };

  const deleteSensor = async (id: number) => {
    await repository.deleteSensor(id);
    getSensors();
  };

  useEffect(() => {
    getSensors();
  }, []);

  return {
    sensors,
    loading,
    getSensors,
    createSensor,
    updateSensor,
    deleteSensor,
  };
};
