// src/data/sources/remote/api/apiUser.ts
import { apiHuerto } from './apiHuerto';
import { ProfileUser } from '../../../../domain/entities/ProfileUser'; // o donde tengas tu interfaz

// Función para obtener los datos del usuario
export const apiUser = {
  // GET /users/:id  (requiere id, no /profile)
  getUserProfile: async (id: number) => {
    try {
      const response = await apiHuerto.get(`/users/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error obteniendo el perfil:', error);
      throw error;
    }
  },

  updateUserProfile: async (id: number, user: Partial<ProfileUser>) => {
    try {
      const response = await apiHuerto.put(`/users/update/${id}`, user);
      return response.data;
    } catch (error) {
      console.error('Error actualizando el perfil:', error);
      throw error;
    }
  },

  deleteUser: async (id: number) => {
    try {
      const response = await apiHuerto.delete(`/users/delete/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error eliminando el usuario:', error);
      throw error;
    }
  },
};
