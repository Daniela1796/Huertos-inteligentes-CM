import { User } from '../../domain/entities/User';
import { UserLocalRepository } from '../../domain/repositories/UserLocalRepository';
import { LocalStorage } from '../sources/local/LocalStorage';

export class UserLocalRepositoryImp implements UserLocalRepository {
  // UserLocalRepositoryImp.ts
  async save(user: User): Promise<void> {
    const { save } = LocalStorage();
    const toSave = JSON.stringify(user);
    console.log('📦 Guardando en AsyncStorage:', toSave);
    await save('user', toSave);
  }

  async getUser(): Promise<User> {
    const { getItem } = LocalStorage();
    const data = await getItem('user');
    console.log('📖 Leyendo de AsyncStorage:', data);
    const user: User = JSON.parse(data as any);
    return user;
  }

  async remove(): Promise<void> {
    const { remove } = LocalStorage();
    await remove('user');
  }
}
