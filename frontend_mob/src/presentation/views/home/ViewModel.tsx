import { useState, useEffect } from 'react';
//import * as Location from 'expo-location'; // Opcional si usas sensores, o lo adaptas a tu lógica

export const useHomeViewModel = () => {
  const [loading, setLoading] = useState(false);
  const [plantasData, setPlantasData] = useState({
    macetasCount: 5,
    humedad: '78%',
    luz: '87%',
  });

  useEffect(() => {
    // Aquí puedes cargar la información de los sensores desde tu backend o base de datos local
    cargarDatosDelHuerto();
  }, []);

  const cargarDatosDelHuerto = async () => {
    setLoading(true);
    try {
      // Llamada opcional a tu API de huertos
      // const response = await HuertoRepository.getAll();
    } catch (error) {
      console.log('Error al cargar datos:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    ...plantasData,
    loading,
    cargarDatosDelHuerto,
  };
};
