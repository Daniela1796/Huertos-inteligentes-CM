import { useState, useEffect } from 'react';
import { RemoveUserLocalUseCase } from '../../../domain/useCases/userLocal/RemoveUserLocal';
import { GetUserLocalUseCase } from '../../../domain/useCases/userLocal/GetUserLocal';
import { apiUser } from '../../../data/sources/remote/api/apiUser';
import { ProfileUser } from '../../../domain/entities/ProfileUser';
import { SaveUserUseCase } from '../../../domain/useCases/userLocal/SaveUserLocal';

export const ProfileInfoViewModel = () => {
  const [user, setUser] = useState<ProfileUser | null>(null);
  const [name, setName] = useState('');
  const [lastname, setLastname] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const loadUser = async () => {
      const saved = await GetUserLocalUseCase();
      if (saved) {
        const profileUser: ProfileUser = {
          id: saved.id ? Number(saved.id) : undefined,
          email: saved.email,
          name: saved.name,
          lastname: saved.lastname,
          phone: saved.phone,
          session_token: saved.session_token,
        };
        setUser(profileUser);
        setName(saved.name ?? '');
        setLastname(saved.lastname ?? '');
        setPhone(saved.phone ?? '');
        setEmail(saved.email ?? '');
      }
    };
    loadUser();
  }, []);

  const updateProfile = async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      await apiUser.updateUserProfile(Number(user.id), {
        name,
        lastname,
        phone,
        email,
        // ✅ no necesita id aquí porque va en la URL
      });

      const updatedUser: ProfileUser = {
        ...user,
        name,
        lastname,
        phone,
        email,
      };
      setUser(updatedUser);
      await SaveUserUseCase(updatedUser as any); // ← o alinea SaveUserUseCase para aceptar ProfileUser
      alert('Perfil actualizado con éxito');
    } catch (error) {
      console.log('Error updating profile:', error);
      alert('Error al actualizar el perfil');
    } finally {
      setLoading(false);
    }
  };

  const deleteAccount = async () => {
    if (!user?.id) return;
    setDeleting(true);
    try {
      await apiUser.deleteUser(Number(user.id));
      await RemoveUserLocalUseCase();
    } catch (error) {
      console.log('Error deleting account:', error);
      alert('Error al eliminar la cuenta');
    } finally {
      setDeleting(false);
    }
  };

  const removeSession = async () => {
    await RemoveUserLocalUseCase();
  };

  return {
    user,
    name,
    setName,
    lastname,
    setLastname,
    phone,
    setPhone,
    email,
    loading,
    deleting,
    removeSession,
    updateProfile,
    deleteAccount,
  };
};

export default ProfileInfoViewModel;
