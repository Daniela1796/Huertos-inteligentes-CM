// Lo que la API recibe para crear/editar
export interface CreateSensorDTO {
  name: string;
  type: 'Agua' | 'Luz' | 'Nutrientes';
  value: number;
  plant_id: number;
}

// Lo que la API devuelve para mostrar en la UI
export interface Sensor {
  id: number;
  name: string;
  type: 'Agua' | 'Luz' | 'Nutrientes';
  value: number;
  plant_id: number;
}
