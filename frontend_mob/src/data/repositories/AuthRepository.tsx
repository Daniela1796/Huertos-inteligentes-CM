import { AxiosError } from 'axios';
import { User } from '../../domain/entities/User';
import { AuthRepository } from '../../domain/repositories/AuthRepository';
import { apiHuerto } from '../sources/remote/api/apiHuerto';
import { ResponseApiHuerto } from '../sources/remote/models/ResponseApiHuerto';

export class AuthRepositoryImpl implements AuthRepository {
  async register(user: User): Promise<ResponseApiHuerto> {
    try {
      const response = await apiHuerto.post<ResponseApiHuerto>(
        '/users/create',
        user
      );
      return Promise.resolve(response.data);
    } catch (error) {
      let e = error as AxiosError;
      console.log('Error: ' + JSON.stringify(e.response?.data));
      const apiError: ResponseApiHuerto = JSON.parse(
        JSON.stringify(e.response?.data)
      );
      return Promise.resolve(apiError);
    }
  }

  async login(email: string, password: string): Promise<ResponseApiHuerto> {
    try {
      const response = await apiHuerto.post<ResponseApiHuerto>('/users/login', {
        email: email,
        password: password,
      });
      return Promise.resolve(response.data);
    } catch (error) {
      let e = error as AxiosError;
      console.log('error' + JSON.stringify(e.response?.data));
      const apiError: ResponseApiHuerto = JSON.parse(
        JSON.stringify(e.response?.data)
      );
      return Promise.resolve(apiError);
    }
  }
}
