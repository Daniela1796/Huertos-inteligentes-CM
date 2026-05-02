import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { RootStackParamList } from '../../../../App';
import useViewModel from './ViewModel';
import ProfileStyles from './Styles';

type Props = {
  navigation: NativeStackNavigationProp<
    RootStackParamList,
    'ProfileInfoScreen'
  >;
};

export const ProfileInfoScreen = ({ navigation }: Props) => {
  const {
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
  } = useViewModel();

  const [editing, setEditing] = useState(false);

  const handleUpdate = async () => {
    await updateProfile();
    setEditing(false);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Eliminar cuenta',
      '¿Estás seguro? Esta acción no se puede deshacer.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            await deleteAccount();
            navigation.navigate('LoginScreen');
          },
        },
      ]
    );
  };

  const handleLogout = async () => {
    await removeSession();
    navigation.navigate('LoginScreen');
  };

  return (
    <ScrollView
      style={ProfileStyles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={ProfileStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={ProfileStyles.title}>Mi Perfil</Text>
        {/* Botón editar / cancelar */}
        <TouchableOpacity onPress={() => setEditing(!editing)}>
          <Text style={{ fontSize: 15, color: editing ? '#999' : '#00B050' }}>
            {editing ? 'Cancelar' : 'Editar'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Avatar */}
      <View style={ProfileStyles.avatarContainer}>
        <View style={ProfileStyles.avatar}>
          <MaterialCommunityIcons name="account" size={50} color="#004D2E" />
        </View>
        <Text style={ProfileStyles.avatarLabel}>
          {user?.name} {user?.lastname}
        </Text>
      </View>

      {editing ? (
        /* ── MODO EDICIÓN ── */
        <>
          <Text style={ProfileStyles.label}>Nombre</Text>
          <TextInput
            style={ProfileStyles.input}
            value={name}
            onChangeText={setName}
            placeholder="Tu nombre"
          />

          <Text style={ProfileStyles.label}>Apellido</Text>
          <TextInput
            style={ProfileStyles.input}
            value={lastname}
            onChangeText={setLastname}
            placeholder="Tu apellido"
          />

          <Text style={ProfileStyles.label}>Teléfono</Text>
          <TextInput
            style={ProfileStyles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="Tu teléfono"
            keyboardType="phone-pad"
          />

          <Text style={ProfileStyles.label}>Correo electrónico</Text>
          <TextInput
            style={[ProfileStyles.input, { color: '#999' }]}
            value={email}
            editable={false}
          />

          <TouchableOpacity
            style={[ProfileStyles.saveButton, loading && { opacity: 0.7 }]}
            onPress={handleUpdate}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={ProfileStyles.saveButtonText}>Guardar cambios</Text>
            )}
          </TouchableOpacity>
        </>
      ) : (
        /* ── MODO VISTA ── */
        <>
          {[
            { label: 'Nombre', value: `${user?.name} ${user?.lastname}` },
            { label: 'Teléfono', value: user?.phone },
            { label: 'Correo', value: user?.email },
          ].map(({ label, value }) => (
            <View
              key={label}
              style={{
                backgroundColor: '#fff',
                borderRadius: 10,
                padding: 16,
                marginBottom: 10,
                borderWidth: 1,
                borderColor: '#E0E0E0',
              }}
            >
              <Text style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>
                {label}
              </Text>
              <Text style={{ fontSize: 15, color: '#333' }}>
                {value ?? '—'}
              </Text>
            </View>
          ))}
        </>
      )}

      {/* Cerrar sesión */}
      <TouchableOpacity
        style={ProfileStyles.logoutButton}
        onPress={handleLogout}
      >
        <Ionicons name="log-out-outline" size={20} color="#e53935" />
        <Text style={ProfileStyles.logoutText}>Cerrar sesión</Text>
      </TouchableOpacity>

      {/* Eliminar cuenta */}
      <TouchableOpacity
        onPress={handleDeleteAccount}
        disabled={deleting}
        style={{
          alignItems: 'center',
          marginBottom: 40,
          opacity: deleting ? 0.6 : 1,
        }}
      >
        {deleting ? (
          <ActivityIndicator color="#e53935" />
        ) : (
          <Text style={{ color: '#e53935', fontSize: 14 }}>
            Eliminar cuenta
          </Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};
