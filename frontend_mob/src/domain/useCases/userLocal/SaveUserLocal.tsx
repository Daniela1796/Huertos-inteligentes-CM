import { UserLocalRepositoryImp } from '../../../data/repositories/UserLocalRepository';
import { User } from '../../entities/User';

const { save } = new UserLocalRepositoryImp();

export const SaveUserUseCase = async (user: User) => {
  console.log('💾 SaveUserUseCase recibe:', JSON.stringify(user));
  // ¿Aparece session_token aquí? ← eso nos dice si el problema
  //                                  es antes o después del save
  return await save(user);
};
