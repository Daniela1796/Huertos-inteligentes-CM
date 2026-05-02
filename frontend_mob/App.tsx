import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Tus pantallas
import { LoginScreen } from './src/presentation/views/login/Login';
import { RegisterScreen } from './src/presentation/views/register/Register';
import { HomeScreen } from './src/presentation/views/home/Home';
import { PlantsScreen } from './src/presentation/views/plantas/Plants';
import { ProfileInfoScreen } from './src/presentation/views/profile/ProfileInfo';
import { PlantFormScreen } from './src/presentation/views/plantas/Form/PlantFormScreen';
import { SensorScreen } from './src/presentation/views/Sensor/Sensor';
import { SensorFormScreen } from './src/presentation/views/Sensor/Form/SensorForm';

// 1. Tipos de navegación
export type RootStackParamList = {
  LoginScreen: undefined;
  RegisterScreen: undefined;
  HomeScreen: undefined;
  PlantsScreen: undefined;
  ProfileInfoScreen: undefined;
  PlantFormScreen: undefined;
  SensorScreen: undefined;
  SensorFormScreen: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="LoginScreen"
        screenOptions={{ headerShown: false }} // Ocultamos el header por defecto para personalizarlo en cada vista
      >
        {/* Autenticación */}
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="RegisterScreen" component={RegisterScreen} />

        {/* Pantalla Principal */}
        <Stack.Screen name="HomeScreen" component={HomeScreen} />

        {/* Gestión de Macetas y CRUD */}
        <Stack.Screen name="PlantsScreen" component={PlantsScreen} />
        <Stack.Screen name="PlantFormScreen" component={PlantFormScreen} />

        {/* Perfil */}
        <Stack.Screen name="ProfileInfoScreen" component={ProfileInfoScreen} />

        {/* Sensores */}
        <Stack.Screen name="SensorScreen" component={SensorScreen} />
        <Stack.Screen // ← agregar
          name="SensorFormScreen"
          component={SensorFormScreen}
          options={{ presentation: 'modal' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
