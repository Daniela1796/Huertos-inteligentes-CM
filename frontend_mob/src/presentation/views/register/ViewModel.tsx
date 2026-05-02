import { useState } from 'react';
import { AuthRepositoryImpl } from '../../../data/repositories/AuthRepository';
import { User } from '../../../domain/entities/User';

const RegisterViewModel = () => {
  // 1. Agregamos el estado para el mensaje de error
  const [errorMessage, setErrorMessage] = useState('');
  const authRepo = new AuthRepositoryImpl();
  const [values, setValues] = useState({
    name: '',
    lastname: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const onChange = (property: string, value: any) => {
    setValues({ ...values, [property]: value });
  };

  const register = async () => {
    if (isValidForm()) {
      try {
        const response = await authRepo.register(values as User);

        console.log('Respuesta del servidor:', response);

        // Dependiendo de cómo devuelva el éxito tu API (puede ser con success o un token)
        if (response.success) {
          alert('Registro exitoso. ¡Bienvenido a PlantasGrow!');
          // Aquí puedes navegar a la pantalla de Login o Home
        } else {
          setErrorMessage(response.message || 'Error al registrar el usuario');
        }
      } catch (error) {
        console.error('Error en el registro:', error);
        setErrorMessage('Hubo un problema al conectar con el servidor');
      }
    }
  };

  const isValidForm = () => {
    if (
      !values.name ||
      !values.lastname ||
      !values.phone ||
      !values.email ||
      !values.password ||
      !values.confirmPassword
    ) {
      setErrorMessage('Todos los campos son obligatorios');
      return false;
    }
    if (values.password !== values.confirmPassword) {
      setErrorMessage('Las contraseñas no coinciden');
      return false;
    }

    console.log(JSON.stringify(values));
    return true;
  };

  return {
    ...values,
    errorMessage,
    onChange,
    register,
  };
};

export default RegisterViewModel;
