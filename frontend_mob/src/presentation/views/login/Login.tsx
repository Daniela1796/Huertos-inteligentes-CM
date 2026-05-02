import React, { useEffect, useState } from 'react';
import {
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  ToastAndroid,
  Alert,
} from 'react-native';
import { RoundedButton } from '../../components/RoundedButton';
import { CustomTextInput } from '../../components/CustomTextInput';
import useViewModel from './ViewModel';
import styles from './Styles';
import { apiHuerto } from '../../../data/sources/remote/api/apiHuerto';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const LoginScreen = ({ navigation }: any) => {
  const { email, password, errorMessage, onChange, login } = useViewModel();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (errorMessage !== '') {
      ToastAndroid.show(errorMessage, ToastAndroid.LONG);
    }
  }, [errorMessage]);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor llena todos los campos');
      return;
    }

    setLoading(true);

    try {
      const response = await apiHuerto.post('/users/login', {
        email,
        password,
      });
      console.log('Respuesta:', JSON.stringify(response.data));

      if (response.data.success && response.data.data.session_token) {
        // El token y el usuario están en response.data.data
        const { session_token, ...userData } = response.data.data;

        await AsyncStorage.setItem('token', session_token);
        await AsyncStorage.setItem('user', JSON.stringify(userData));

        // LoginScreen.tsx
        navigation.reset({
          index: 0,
          routes: [{ name: 'HomeScreen' }], // ← cambiar esto
        });
      } else {
        Alert.alert(
          'Error',
          response.data.message || 'Credenciales incorrectas'
        );
      }
    } catch (error: any) {
      const msg = error?.response?.data?.message || 'No se pudo conectar';
      Alert.alert('Error', msg);
      console.log('Error:', error?.response?.data || error?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* 1. Imagen de fondo con opacidad suave */}
      <Image
        source={require('../../../../assets/Registro/background.jpg')}
        style={styles.imageBackground}
      />

      {/* 2. Logo sin fondo blanco (estilo corporativo) */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../../../../assets/Login/Logotipo.png')} // Asegúrate de que este archivo sea transparente
          style={[styles.logoImage, { tintColor: '#FFFFFF' }]}
        />
        <Text style={styles.logoText}>PlantasGrow</Text>
      </View>

      {/* 3. Formulario de ingreso */}
      <View style={styles.form}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.formText}>INGRESAR</Text>

          <CustomTextInput
            placeholder="Correo Electrónico"
            keyboardType="email-address"
            property="email"
            onChangeText={onChange}
            value={email}
            iconName="email-outline"
          />

          <CustomTextInput
            placeholder="Contraseña"
            keyboardType="default"
            property="password"
            onChangeText={onChange}
            value={password}
            secureTextEntry={true}
            iconName="lock-outline"
          />

          <View style={{ marginTop: 30 }}>
            <RoundedButton text="INGRESAR" onPress={handleLogin} />
          </View>

          <View style={styles.formRegister}>
            <Text style={{ color: '#666' }}>¿No tienes cuenta? </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('RegisterScreen')}
            >
              <Text style={styles.formRegisterText}>Regístrate</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};
