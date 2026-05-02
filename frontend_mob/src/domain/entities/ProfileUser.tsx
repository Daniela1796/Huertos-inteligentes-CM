import { User } from './User';

export type ProfileUser = Omit<User, 'password' | 'confirmPassword' | 'role'>;
