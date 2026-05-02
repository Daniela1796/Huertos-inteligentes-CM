import React, { useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { useSensorsViewModel } from './ViewModel';
import { Sensor } from '../../../domain/entities/Sensor';
import SensorStyles from './Styles';

// Ícono y color según tipo
const SENSOR_META = {
  Agua: { icon: 'water', color: '#0D47A1' },
  Luz: { icon: 'white-balance-sunny', color: '#E65100' },
  Nutrientes: { icon: 'leaf', color: '#2E7D32' },
} as const;

export const SensorScreen = ({ navigation }: { navigation: any }) => {
  const { sensors, loading, getSensors, deleteSensor } = useSensorsViewModel();

  useFocusEffect(
    useCallback(() => {
      getSensors();
    }, [])
  );

  const handleDelete = (sensorId: number) => {
    Alert.alert(
      'Eliminar sensor',
      '¿Estás seguro de que deseas desvincular este sensor?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => deleteSensor(sensorId),
        },
      ]
    );
  };

  const renderSensorCard = ({ item }: { item: Sensor }) => {
    const meta = SENSOR_META[item.type] ?? SENSOR_META.Agua;

    return (
      <View style={SensorStyles.card}>
        {/* Header de la card */}
        <View style={SensorStyles.headerRow}>
          <MaterialCommunityIcons
            name={meta.icon as any}
            size={32}
            color={meta.color}
          />

          <View style={SensorStyles.headerTextContainer}>
            <Text style={SensorStyles.sensorTitle}>{item.name}</Text>
            <Text style={SensorStyles.sensorId}>ID: {item.id}</Text>
            <Text style={SensorStyles.sensorLinked}>
              Maceta #{item.plant_id}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => handleDelete(item.id)}
            style={{ padding: 4 }}
          >
            <MaterialCommunityIcons
              name="trash-can-outline"
              size={20}
              color="#e53935"
            />
          </TouchableOpacity>
        </View>

        {/* Info: tipo y valor actual */}
        <View style={SensorStyles.infoRow}>
          <View style={SensorStyles.infoBox}>
            <Text style={SensorStyles.infoLabel}>Tipo</Text>
            <Text style={[SensorStyles.infoValue, { color: meta.color }]}>
              {item.type}
            </Text>
          </View>
          <View style={SensorStyles.infoBox}>
            <Text style={SensorStyles.infoLabel}>Valor actual</Text>
            <Text style={SensorStyles.infoValue}>{item.value}</Text>
          </View>
        </View>

        {/* Botón configurar */}
        <View style={SensorStyles.buttonsRow}>
          <TouchableOpacity
            style={[SensorStyles.btn, SensorStyles.btnPrimary, { flex: 1 }]}
            onPress={() =>
              navigation.navigate('SensorConfigModal', { sensor: item })
            }
          >
            <Ionicons name="settings-outline" size={16} color="#FFF" />
            <Text style={SensorStyles.btnPrimaryText}>Configurar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={SensorStyles.container}>
      {/* Header */}
      <View style={SensorStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={SensorStyles.headerTitle}>Mis Sensores</Text>
        <View style={{ width: 24 }} />
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#00B050" />
      ) : sensors.length === 0 ? (
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        >
          <MaterialCommunityIcons name="wifi-off" size={48} color="#ccc" />
          <Text style={{ color: '#999', marginTop: 12 }}>
            No hay sensores registrados
          </Text>
        </View>
      ) : (
        <FlatList
          data={sensors}
          renderItem={renderSensorCard}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      )}

      {/* Botón flotante */}
      <TouchableOpacity
        style={SensorStyles.fabAdd}
        onPress={() => navigation.navigate('SensorFormScreen')}
      >
        <Ionicons name="add" size={30} color="white" />
      </TouchableOpacity>
    </View>
  );
};
