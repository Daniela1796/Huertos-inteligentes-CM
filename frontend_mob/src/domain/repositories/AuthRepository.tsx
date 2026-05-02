import { User } from '../entities/User';
import { ResponseApiHuerto } from '../../data/sources/remote/models/ResponseApiHuerto';

export interface AuthRepository {
  login(email: string, password: string): Promise<ResponseApiHuerto>;
  register(user: User): Promise<ResponseApiHuerto>;
}
