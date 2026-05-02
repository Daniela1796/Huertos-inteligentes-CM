import React, { useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { MyColors } from '../../theme/AppTheme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CustomDrawer } from '../../components/CustomDrawer';
import styles from './Styles';

export const HomeScreen = ({ navigation }: any) => {
  const [drawerVisible, setDrawerVisible] = React.useState(false);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setDrawerVisible(true)}>
            <MaterialCommunityIcons
              name="menu"
              size={32}
              color={MyColors.primary}
            />
          </TouchableOpacity>
          <Text style={styles.title}>Huerto Inteligente</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('ProfileInfoScreen')}
          >
            <MaterialCommunityIcons
              name="account-circle"
              size={32}
              color={MyColors.primary}
            />
          </TouchableOpacity>
        </View>

        {/* 2. Banner Dinámico de Bienvenida y Tips */}
        <View style={styles.welcomeBanner}>
          <Text style={styles.bannerTitle}>¡Hola de nuevo!</Text>
          <Text style={styles.bannerSubtitle}>
            Tus plantas están creciendo saludables.
          </Text>
          <View style={styles.tipBox}>
            <MaterialCommunityIcons
              name="lightbulb-outline"
              size={20}
              color="#004D2E"
            />
            <Text style={styles.tipText}>
              Tip: Revisa la humedad de tus tomates hoy.
            </Text>
          </View>
        </View>

        {/* 3. Resumen de Sensores en Miniatura */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <MaterialCommunityIcons
              name="flower-tulip-outline"
              size={24}
              color={MyColors.primary}
            />
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Macetas</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialCommunityIcons
              name="water-percent"
              size={24}
              color="#2196F3"
            />
            <Text style={styles.statNumber}>78%</Text>
            <Text style={styles.statLabel}>Humedad</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialCommunityIcons
              name="white-balance-sunny"
              size={24}
              color="#FF9800"
            />
            <Text style={styles.statNumber}>87%</Text>
            <Text style={styles.statLabel}>Luz</Text>
          </View>
        </View>

        {/* 4. Estado de salud general mejorado */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Estado de Salud</Text>
          <View style={styles.statusRow}>
            <Text style={{ color: '#00B050', fontWeight: 'bold' }}>
              🌱 4 Saludables
            </Text>
            <Text style={{ color: '#FF9800', fontWeight: 'bold' }}>
              ⚠️ 1 Atención
            </Text>
          </View>
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: '80%' }]} />
          </View>
          <Text style={styles.progressText}>
            80% del huerto en condiciones óptimas
          </Text>
        </View>

        {/* 5. Macetas Recientes */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Macetas Recientes</Text>

          <TouchableOpacity
            style={styles.plantCard}
            onPress={() => navigation.navigate('PlantsScreen')}
          >
            {/* Aquí añadimos un icono representativo de la maceta (puedes cambiarlo por una imagen remota) */}
            <View style={styles.plantIconContainer}>
              <MaterialCommunityIcons name="leaf" size={28} color="#00B050" />
            </View>

            <View style={styles.plantInfo}>
              <Text style={styles.plantName}>Tomate Cherry</Text>
              <Text style={styles.plantType}>
                Temperatura: 24°C • Saludable
              </Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={24}
              color="#888"
            />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Drawer fuera del ScrollView */}
      <CustomDrawer
        visible={drawerVisible}
        onClose={() => setDrawerVisible(false)}
        navigation={navigation}
        currentScreen="HomeScreen"
      />
    </View>
  );
};
