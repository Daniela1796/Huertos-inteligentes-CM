import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Dimensions,
  TouchableWithoutFeedback,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const SCREEN_WIDTH = Dimensions.get('window').width;
const DRAWER_WIDTH = SCREEN_WIDTH * 0.75;

interface MenuItem {
  label: string;
  icon: string;
  screen: string;
}

const menuItems: MenuItem[] = [
  { label: 'Inicio', icon: 'home-outline', screen: 'HomeScreen' },
  { label: 'Mi Perfil', icon: 'account-outline', screen: 'ProfileInfoScreen' },
  { label: 'Macetas', icon: 'flower-tulip-outline', screen: 'PlantsScreen' },
  { label: 'Sensores', icon: 'thermometer-lines', screen: 'SensorScreen' },
];

interface Props {
  visible: boolean;
  onClose: () => void;
  navigation: any;
  currentScreen: string;
}

export const CustomDrawer = ({
  visible,
  onClose,
  navigation,
  currentScreen,
}: Props) => {
  const translateX = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.5,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: -DRAWER_WIDTH,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <View style={StyleSheet.absoluteFill}>
      {/* Fondo oscuro */}
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View style={[styles.overlay, { opacity }]} />
      </TouchableWithoutFeedback>

      {/* Panel lateral */}
      <Animated.View style={[styles.drawer, { transform: [{ translateX }] }]}>
        {/* Header del drawer */}
        <View style={styles.drawerHeader}>
          <MaterialCommunityIcons name="leaf" size={40} color="#fff" />
          <Text style={styles.drawerTitle}>PlantasGrow</Text>
          <Text style={styles.drawerSubtitle}>Huerto Inteligente</Text>
        </View>

        {/* Items del menú */}
        <View style={styles.menuItems}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.screen}
              style={[
                styles.menuItem,
                currentScreen === item.screen && styles.menuItemActive,
              ]}
              onPress={() => {
                onClose();
                navigation.navigate(item.screen);
              }}
            >
              <MaterialCommunityIcons
                name={item.icon as any}
                size={24}
                color={currentScreen === item.screen ? '#00B050' : '#333'}
              />
              <Text
                style={[
                  styles.menuLabel,
                  currentScreen === item.screen && styles.menuLabelActive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => {
            onClose();
            navigation.reset({ index: 0, routes: [{ name: 'LoginScreen' }] });
          }}
        >
          <MaterialCommunityIcons name="logout" size={24} color="#e53935" />
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },
  drawer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: DRAWER_WIDTH,
    backgroundColor: '#fff',
    elevation: 16,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  drawerHeader: {
    backgroundColor: '#00B050',
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  drawerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 8,
  },
  drawerSubtitle: {
    color: '#c8f5dc',
    fontSize: 13,
    marginTop: 2,
  },
  menuItems: {
    flex: 1,
    paddingTop: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginHorizontal: 8,
    marginBottom: 4,
    gap: 16,
  },
  menuItemActive: {
    backgroundColor: '#e8f5e9',
  },
  menuLabel: {
    fontSize: 16,
    color: '#333',
  },
  menuLabelActive: {
    color: '#00B050',
    fontWeight: 'bold',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    gap: 16,
  },
  logoutText: {
    fontSize: 16,
    color: '#e53935',
  },
});
