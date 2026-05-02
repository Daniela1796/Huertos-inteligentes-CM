import { StyleSheet } from 'react-native';

const PlantasStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FBF8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  backButton: {
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  filtersContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
  },
  filterTab: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: '#F0F0F0',
  },
  filterTabActive: {
    backgroundColor: '#00B050',
  },
  filterText: {
    color: '#333',
    fontWeight: '500',
    fontSize: 13,
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
  listContent: {
    paddingHorizontal: 15,
    paddingBottom: 100, // Espacio para los botones flotantes
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 180,
  },
  plantImage: {
    width: '100%',
    height: '100%',
  },
  statusBadge: {
    position: 'absolute',
    top: 15,
    right: 15,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 15,
  },
  statusText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  infoContainer: {
    paddingHorizontal: 15,
    paddingTop: 15,
  },
  plantName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  plantType: {
    color: '#777',
    fontSize: 14,
    marginTop: 2,
  },
  sensorsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  sensorBlock: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    marginHorizontal: 5,
  },
  humidityBlock: { backgroundColor: '#E3F2FD' },
  lightBlock: { backgroundColor: '#FFF3E0' },
  nutrientsBlock: { backgroundColor: '#E8F5E9' },
  sensorLabel: {
    fontSize: 12,
    color: '#555',
    marginVertical: 4,
  },
  sensorValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  wateringText: {
    fontSize: 12,
    color: '#777',
    paddingHorizontal: 15,
    paddingBottom: 15,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    alignItems: 'center',
  },

  fabAdd: {
    backgroundColor: '#00B050',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  actionButtonsContainer: {
    position: 'absolute',
    top: 15,
    left: 15,
    flexDirection: 'row',
  },
  actionButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },
  editButton: {
    backgroundColor: '#00B050', // Color primario del huerto
  },
  deleteButton: {
    backgroundColor: '#D32F2F', // Rojo para acción de peligro
  },
});

export default PlantasStyles;
