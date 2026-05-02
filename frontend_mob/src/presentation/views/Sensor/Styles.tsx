import { StyleSheet } from 'react-native';
import { Sensor } from '../../../domain/entities/Sensor';

const SensorStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FBF8', padding: 16 },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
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
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  headerTextContainer: { flex: 1, marginLeft: 12 },
  sensorTitle: { fontSize: 16, fontWeight: 'bold', color: '#004D2E' },
  sensorId: { fontSize: 12, color: '#666' },
  sensorLinked: { fontSize: 12, color: '#00B050', marginTop: 2 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  statusText: { fontSize: 10, color: '#FFF', fontWeight: 'bold' },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  infoBox: {
    backgroundColor: '#F5F7F5',
    padding: 12,
    borderRadius: 8,
    width: '48%',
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
  infoLabel: { fontSize: 10, color: '#666' },
  infoValue: { fontSize: 14, fontWeight: 'bold', color: '#333', marginTop: 4 },
  buttonsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  btn: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 10,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
    gap: 6,
  },
  btnOutline: { borderWidth: 1, borderColor: '#ccc', backgroundColor: '#FFF' },
  btnOutlineText: { fontSize: 12, color: '#333', fontWeight: 'bold' },
  btnPrimary: { backgroundColor: '#00B050' },
  btnPrimaryText: { fontSize: 12, color: '#FFF', fontWeight: 'bold' },
});

export default SensorStyles;
