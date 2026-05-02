import React, { useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { usePlantsViewModel } from './ViewModel';
import PlantasStyles from './Styles';
import { MyColors } from '../../../presentation/theme/AppTheme';

export const PlantsScreen = ({ navigation }: { navigation: any }) => {
  // Recibimos la navegación
  const { plants, loading, getPlants, deletePlant } = usePlantsViewModel(); // <-- Extraemos las funciones

  useFocusEffect(
    useCallback(() => {
      getPlants();
    }, [])
  );

  // Componente para renderizar cada tarjeta
  const renderPlantCard = ({ item }: { item: any }) => (
    <TouchableOpacity style={PlantasStyles.card}>
      <View style={PlantasStyles.imageContainer}>
        <Image
          source={{
            uri:
              item.image ||
              'https://via.placeholder.com/300x150.png?text=Sin+Imagen',
          }}
          style={PlantasStyles.plantImage}
        />

        {/* Etiqueta de estado */}
        <View
          style={[
            PlantasStyles.statusBadge,
            {
              backgroundColor:
                item.healthStatus === 'Saludable' ? '#00E676' : '#FFC107',
            },
          ]}
        >
          <Text style={PlantasStyles.statusText}>{item.healthStatus}</Text>
        </View>

        {/* Botones de Editar y Eliminar */}
        <View style={PlantasStyles.actionButtonsContainer}>
          <TouchableOpacity
            style={[PlantasStyles.actionButton, PlantasStyles.editButton]}
            // Enlazamos la acción de editar (podrías enviarlo a la pantalla de formulario)
            onPress={() => {
              navigation.navigate('PlantFormScreen', { plant: item });
            }}
          >
            <MaterialCommunityIcons name="pencil" size={18} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={[PlantasStyles.actionButton, PlantasStyles.deleteButton]}
            onPress={() => deletePlant(item.id)} // <-- ¡Enlazamos la función eliminar!
          >
            <MaterialCommunityIcons
              name="trash-can-outline"
              size={18}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* 2. Información básica */}
      <View style={PlantasStyles.infoContainer}>
        <Text style={PlantasStyles.plantName}>{item.name}</Text>
        <Text style={PlantasStyles.plantType}>{item.type}</Text>
      </View>

      {/* 3. Bloques de sensores en una única fila */}
      <View style={PlantasStyles.sensorsRow}>
        {/* Humedad */}
        <View style={[PlantasStyles.sensorBlock, PlantasStyles.humidityBlock]}>
          <MaterialCommunityIcons name="water" size={20} color="#0D47A1" />
          <Text style={PlantasStyles.sensorLabel}>Agua</Text>
          <Text style={PlantasStyles.sensorValue}>{item.humidity}%</Text>
        </View>

        {/* Luz */}
        <View style={[PlantasStyles.sensorBlock, PlantasStyles.lightBlock]}>
          <Ionicons name="sunny-outline" size={20} color="#E65100" />
          <Text style={PlantasStyles.sensorLabel}>Luz</Text>
          <Text style={PlantasStyles.sensorValue}>{item.lightLevel}%</Text>
        </View>

        {/* Nutrientes */}
        <View style={[PlantasStyles.sensorBlock, PlantasStyles.nutrientsBlock]}>
          <MaterialCommunityIcons name="leaf" size={20} color="#1B5E20" />
          <Text style={PlantasStyles.sensorLabel}>Nutrientes</Text>
          <Text style={PlantasStyles.sensorValue}>
            {item.nutrientsLevel || 70}%
          </Text>
        </View>
      </View>

      {/* 4. Texto de riego */}
      <Text style={PlantasStyles.wateringText}>
        {item.needsWatering ? 'Necesita riego' : 'Riego adecuado'}
      </Text>
    </TouchableOpacity>
  );

  console.log('Plants data:', JSON.stringify(plants)); // <-- Añadido para depuración

  return (
    <View style={PlantasStyles.container}>
      {/* Cabecera personalizada */}
      <View style={PlantasStyles.header}>
        <TouchableOpacity
          style={PlantasStyles.backButton}
          onPress={() => navigation.navigate('HomeScreen')}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={PlantasStyles.headerTitle}>Mis Macetas</Text>
      </View>

      {/* Filtros rápidos (Todas, Saludables, Atención) */}
      <View style={PlantasStyles.filtersContainer}>
        <TouchableOpacity
          style={[PlantasStyles.filterTab, PlantasStyles.filterTabActive]}
        >
          <Text style={PlantasStyles.filterTextActive}>
            Todas ({plants.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={PlantasStyles.filterTab}>
          <Text style={PlantasStyles.filterText}>Saludables (4)</Text>
        </TouchableOpacity>
        <TouchableOpacity style={PlantasStyles.filterTab}>
          <Text style={PlantasStyles.filterText}>Atención (1)</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de Macetas */}
      {loading ? (
        <ActivityIndicator
          size="large"
          color={MyColors.primary}
          style={{ marginTop: 20 }}
        />
      ) : (
        <FlatList
          data={plants}
          keyExtractor={(item) =>
            item.id?.toString() || Math.random().toString()
          }
          renderItem={renderPlantCard}
          contentContainerStyle={PlantasStyles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Botones Flotantes (Añadir) */}
      <View style={PlantasStyles.fabContainer}>
        <TouchableOpacity
          style={PlantasStyles.fabAdd}
          onPress={() => navigation.navigate('PlantFormScreen')}
        >
          <Ionicons name="add" size={30} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
};
