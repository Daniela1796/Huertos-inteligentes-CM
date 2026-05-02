import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { usePlantsViewModel } from '../ViewModel';
import formPlantStyles from './Styles';

const HEALTH_OPTIONS = ['Saludable', 'Atención', 'Árida'];

export const PlantFormScreen = ({
  route,
  navigation,
}: {
  route: any;
  navigation: any;
}) => {
  const { createPlant, editPlant } = usePlantsViewModel();
  const plantItem = route.params?.plant;
  const isEditing = !!plantItem;

  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [humidity, setHumidity] = useState('');
  const [lightLevel, setLightLevel] = useState('');
  const [healthStatus, setHealthStatus] = useState('Saludable');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditing) {
      setName(plantItem.name || '');
      setType(plantItem.type || '');
      setDescription(plantItem.description || '');
      // Sensores no se cargan en edición — los maneja el sensor
    }
  }, [plantItem]);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'El nombre es obligatorio');
      return;
    }
    if (!type.trim()) {
      Alert.alert('Error', 'El tipo es obligatorio');
      return;
    }
    if (!isEditing && (!humidity || !lightLevel)) {
      Alert.alert('Error', 'Humedad y nivel de luz son obligatorios');
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        await editPlant(plantItem.id, {
          name: name.trim(),
          type: type.trim(),
          description: description.trim(),
          // Sensores se mantienen intactos
          humidity: plantItem.humidity,
          lightLevel: plantItem.lightLevel,
          healthStatus: plantItem.healthStatus,
        });
        Alert.alert('Éxito', 'Maceta actualizada correctamente');
      } else {
        await createPlant({
          name: name.trim(),
          type: type.trim(),
          description: description.trim(),
          humidity: parseInt(humidity),
          lightLevel: parseInt(lightLevel),
          healthStatus,
        });
        Alert.alert('Éxito', 'Maceta registrada correctamente');
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar la maceta');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={formPlantStyles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={formPlantStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={formPlantStyles.title}>
          {isEditing ? 'Editar Maceta' : 'Registrar Semilla'}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Nombre */}
      <Text style={formPlantStyles.label}>Nombre *</Text>
      <TextInput
        style={formPlantStyles.input}
        placeholder="Ej. Tomate Cherry Balcón"
        value={name}
        onChangeText={setName}
        maxLength={100}
      />

      {/* Tipo */}
      <Text style={formPlantStyles.label}>Tipo de planta *</Text>
      <TextInput
        style={formPlantStyles.input}
        placeholder="Ej. Tomate, Albahaca, Lechuga..."
        value={type}
        onChangeText={setType}
        maxLength={100}
      />

      {/* Descripción */}
      <Text style={formPlantStyles.label}>Descripción (opcional)</Text>
      <TextInput
        style={[formPlantStyles.input, formPlantStyles.textArea]}
        placeholder="Info del paquete de semilla..."
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={3}
        maxLength={300}
        textAlignVertical="top"
      />

      {/* Campos de sensores — solo en CREAR */}
      {!isEditing && (
        <>
          <View style={formPlantStyles.sensorBanner}>
            <MaterialCommunityIcons
              name="information-outline"
              size={16}
              color="#1565C0"
            />
            <Text style={formPlantStyles.sensorBannerText}>
              Ingresa los valores del paquete de semilla
            </Text>
          </View>

          {/* Humedad */}
          <Text style={formPlantStyles.label}>Humedad ideal (%) *</Text>
          <TextInput
            style={formPlantStyles.input}
            placeholder="Ej. 70"
            value={humidity}
            onChangeText={(v) => setHumidity(v.replace(/[^0-9]/g, ''))}
            keyboardType="numeric"
            maxLength={3}
          />

          {/* Nivel de luz */}
          <Text style={formPlantStyles.label}>Nivel de luz ideal (%) *</Text>
          <TextInput
            style={formPlantStyles.input}
            placeholder="Ej. 80"
            value={lightLevel}
            onChangeText={(v) => setLightLevel(v.replace(/[^0-9]/g, ''))}
            keyboardType="numeric"
            maxLength={3}
          />

          {/* Estado de salud inicial */}
          <Text style={formPlantStyles.label}>Estado inicial *</Text>
          <View style={formPlantStyles.healthSelector}>
            {HEALTH_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option}
                style={[
                  formPlantStyles.healthChip,
                  healthStatus === option && formPlantStyles.healthChipActive,
                ]}
                onPress={() => setHealthStatus(option)}
              >
                <Text
                  style={[
                    formPlantStyles.healthChipText,
                    healthStatus === option &&
                      formPlantStyles.healthChipTextActive,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}

      {/* Info sensores en modo edición */}
      {isEditing && (
        <View style={formPlantStyles.sensorBanner}>
          <MaterialCommunityIcons name="lock-outline" size={16} color="#555" />
          <Text style={formPlantStyles.sensorBannerText}>
            Humedad, luz y estado son actualizados por los sensores
          </Text>
        </View>
      )}

      {/* Botón */}
      <TouchableOpacity
        style={[formPlantStyles.saveButton, loading && { opacity: 0.7 }]}
        onPress={handleSave}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={formPlantStyles.saveButtonText}>
            {isEditing ? 'Actualizar maceta' : 'Registrar maceta'}
          </Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};
