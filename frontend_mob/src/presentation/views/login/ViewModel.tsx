import React, { useState, useEffect } from 'react';
import { LoginAuthUseCase } from '../../../domain/useCases/auth/LoginAuth';
import { SaveUserUseCase } from '../../../domain/useCases/userLocal/SaveUserLocal';
import { GetUserLocalUseCase } from '../../../domain/useCases/userLocal/GetUserLocal';
import { apiHuerto } from '../../../data/sources/remote/api/apiHuerto';

const HomeViewModel = () => {
  const [errorMessage, setErrorMessage] = useState('');

  const [values, setValues] = useState({
    email: '',
    password: '',
  });

  useEffect(() => {
    getUserSession();
  }, []);

  const getUserSession = async () => {
    const user = await GetUserLocalUseCase();
    console.log('Sesión de Usuario: ' + JSON.stringify(user));
  };

  const onChange = (property: string, value: any) => {
    setValues({ ...values, [property]: value });
  };

  // HomeViewModel.ts — asegúrate de tener ESTO exactamente:
  const login = async () => {
    if (!isValidForm()) return;
    try {
      const response = await LoginAuthUseCase(values.email, values.password); // ← no await apiHuerto
      console.log('🔍 RAW response:', JSON.stringify(response));

      if (!response.success) {
        setErrorMessage(response.message);
        return;
      }
      // response.data ya tiene session_token: "JWT eyJ..."
      console.log('💾 Guardando:', JSON.stringify(response.data));
      await SaveUserUseCase(response.data); // ← response.data directo
    } catch (error) {
      setErrorMessage('Error al iniciar sesión');
    }
  };

  const isValidForm = () => {
    if (values.email === '') {
      setErrorMessage('El email es requerido');
      return false;
    }
    if (values.password === '') {
      setErrorMessage('La contraseña es requerido');
      return false;
    }
    return true;
  };

  return {
    ...values,
    onChange,
    login,
    errorMessage,
  };
};

export default HomeViewModel;
