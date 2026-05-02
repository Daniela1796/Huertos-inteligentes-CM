import React, { useEffect } from 'react';
import { Text, View, Image, ScrollView, ToastAndroid } from 'react-native';
import { RoundedButton } from '../../components/RoundedButton';
import { CustomTextInput } from '../../components/CustomTextInput';
import useViewModel from './ViewModel';
import styles from './Styles';

export const RegisterScreen = () => {
  const {
    name,
    lastname,
    phone,
    email,
    password,
    confirmPassword,
    errorMessage,
    onChange,
    register,
  } = useViewModel();

  useEffect(() => {
    if (errorMessage !== '') ToastAndroid.show(errorMessage, ToastAndroid.LONG);
  }, [errorMessage]);

  const handleRegister = async () => {
    try {
      await register(); // Llama a la lógica de tu ViewModel

      // Si el registro es exitoso, navegamos al Home
      navigation.navigate('HomeScreen');
    } catch (error) {
      console.log('Error al registrar');
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('../../../../assets/Registro/background.jpg')}
        style={styles.imageBackground}
      />
      <View style={styles.logoContainer}>
        <Image
          source={require('../../../../assets/Registro/Logotipo.png')} // Asegúrate de que este archivo sea transparente
          style={[
            styles.logoImage,
            { tintColor: 'rgb(60, 255, 0)' }, // <--- ESTA ES LA LÍNEA CLAVE
          ]}
        />
        <Text style={styles.logoText}>SmartGrow</Text>
      </View>
      <View style={styles.form}>
        <ScrollView>
          <Text style={styles.formText}>REGÍSTRATE</Text>
          <CustomTextInput
            placeholder="Nombres"
            keyboardType="default"
            property="name"
            onChangeText={onChange}
            value={name}
            iconName="account-outline"
          />
          <CustomTextInput
            placeholder="Apellidos"
            keyboardType="default"
            property="lastname"
            onChangeText={onChange}
            value={lastname}
            iconName="account-plus-outline"
          />
          <CustomTextInput
            placeholder="Correo Electrónico"
            keyboardType="email-address"
            property="email"
            onChangeText={onChange}
            value={email}
            iconName="email-outline"
          />
          <CustomTextInput
            placeholder="Teléfono"
            keyboardType="numeric"
            property="phone"
            onChangeText={onChange}
            value={phone}
            iconName="phone-outline"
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
          <CustomTextInput
            placeholder="Confirmar Contraseña"
            keyboardType="default"
            property="confirmPassword"
            onChangeText={onChange}
            value={confirmPassword}
            secureTextEntry={true}
            iconName="lock-check"
          />
          <View style={{ marginTop: 10 }}>
            <RoundedButton text="CONFIRMAR" onPress={() => register()} />
          </View>
        </ScrollView>
      </View>
    </View>
  );
};
