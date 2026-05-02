import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSensorsViewModel } from '../ViewModel';
import formSensorStyles from './Styles';
import { usePlantsViewModel } from '../../plantas/ViewModel';

const SENSOR_TYPES = [
  { type: 'Agua', label: 'Humedad', icon: 'water', color: '#0D47A1' },
  { type: 'Luz', label: 'Luz', icon: 'white-balance-sunny', color: '#E65100' },
  { type: 'Nutrientes', label: 'Nutrientes', icon: 'leaf', color: '#2E7D32' },
] as const;

const generateName = (type: string) => {
  const labels: Record<string, string> = {
    Agua: 'Humedad',
    Luz: 'Luz',
    Nutrientes: 'Nutrientes',
  };
  const rand = Math.floor(Math.random() * 9000) + 1000;
  return `Sensor de ${labels[type]} #${rand}`;
};

export const SensorFormScreen = ({ navigation }: { navigation: any }) => {
  const { createSensor, loading } = useSensorsViewModel();

  const [selectedType, setSelectedType] = useState<
    'Agua' | 'Luz' | 'Nutrientes'
  >('Agua');
  const [selectedPlant, setSelectedPlant] = useState<number | null>(null);
  const [value, setValue] = useState('');

  // TODO: reemplazar con usePlantsViewModel() cuando esté listo
  const { plants } = usePlantsViewModel();

  const handleSave = async () => {
    if (!selectedPlant || !value) {
      alert('Selecciona una maceta e ingresa el valor inicial');
      return;
    }
    try {
      await createSensor({
        name: generateName(selectedType),
        type: selectedType,
        value: Number(value),
        plant_id: selectedPlant,
      });
      alert('¡Sensor registrado!');
      navigation.goBack();
    } catch {
      alert('Error al registrar el sensor');
    }
  };

  return (
    <ScrollView
      style={formSensorStyles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header modal */}
      <View style={formSensorStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={formSensorStyles.title}>Nuevo Sensor</Text>
        <View style={{ width: 60 }} />
      </View>

      {/* Tipo de sensor */}
      <Text style={formSensorStyles.label}>Tipo de sensor *</Text>
      <View style={{ flexDirection: 'row', gap: 12, marginBottom: 16 }}>
        {SENSOR_TYPES.map(({ type, label, icon, color }) => (
          <TouchableOpacity
            key={type}
            onPress={() => setSelectedType(type)}
            style={{
              flex: 1,
              alignItems: 'center',
              paddingVertical: 16,
              backgroundColor: '#fff',
              borderRadius: 12,
              borderWidth: selectedType === type ? 2 : 1,
              borderColor: selectedType === type ? color : '#E0E0E0',
            }}
          >
            <MaterialCommunityIcons
              name={icon as any}
              size={28}
              color={color}
            />
            <Text
              style={{
                marginTop: 6,
                fontSize: 13,
                color: selectedType === type ? color : '#666',
              }}
            >
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Preview nombre generado */}
      <View style={formSensorStyles.infoBanner}>
        <MaterialCommunityIcons name="tag-outline" size={16} color="#004D2E" />
        <Text style={formSensorStyles.infoBannerText}>
          Se registrará como:{' '}
          <Text style={{ fontWeight: 'bold' }}>
            {generateName(selectedType)}
          </Text>
        </Text>
      </View>

      {/* Valor inicial */}
      <Text style={formSensorStyles.label}>Valor inicial *</Text>
      <TextInput
        style={formSensorStyles.input}
        keyboardType="numeric"
        placeholder="Ej. 75.5"
        value={value}
        onChangeText={setValue}
      />

      {/* Selección de maceta */}
      <Text style={formSensorStyles.label}>Maceta a vincular *</Text>
      {plants.map((plant) => (
        <TouchableOpacity
          key={plant.id}
          onPress={() => setSelectedPlant(plant.id ?? null)}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            backgroundColor: selectedPlant === plant.id ? '#F0FFF4' : '#fff',
            padding: 14,
            borderRadius: 10,
            marginBottom: 8,
            borderWidth: 1,
            borderColor: selectedPlant === plant.id ? '#00B050' : '#E0E0E0',
          }}
        >
          <MaterialCommunityIcons
            name="flower"
            size={20}
            color={selectedPlant === plant.id ? '#00B050' : '#aaa'}
          />
          <Text
            style={{
              fontSize: 15,
              color: selectedPlant === plant.id ? '#004D2E' : '#555',
              fontWeight: selectedPlant === plant.id ? '600' : '400',
            }}
          >
            {plant.name}
          </Text>
          {selectedPlant === plant.id && (
            <Ionicons
              name="checkmark-circle"
              size={20}
              color="#00B050"
              style={{ marginLeft: 'auto' }}
            />
          )}
        </TouchableOpacity>
      ))}

      {/* Botón guardar */}
      <TouchableOpacity
        style={[formSensorStyles.saveButton, loading && { opacity: 0.7 }]}
        onPress={handleSave}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={formSensorStyles.saveButtonText}>Registrar sensor</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};
