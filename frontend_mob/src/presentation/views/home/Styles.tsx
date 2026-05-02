import { StyleSheet } from 'react-native';
import { MyColors } from '../../theme/AppTheme';

const HomeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: MyColors.background || '#F0FBF6',
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#004D2E',
  },
  welcomeBanner: {
    backgroundColor: '#00B050',
    borderRadius: 20,
    padding: 20,
    marginBottom: 25,
  },
  bannerTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },
  bannerSubtitle: {
    color: 'white',
    opacity: 0.9,
    fontSize: 14,
    marginTop: 5,
  },
  tipBox: {
    flexDirection: 'row',
    backgroundColor: '#E8F5E9',
    padding: 10,
    borderRadius: 10,
    marginTop: 15,
    alignItems: 'center',
  },
  tipText: {
    color: '#004D2E',
    fontSize: 12,
    marginLeft: 8,
    flex: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  statCard: {
    backgroundColor: 'white',
    width: '30%',
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginVertical: 5,
  },
  statLabel: {
    fontSize: 11,
    color: '#666',
  },
  sectionContainer: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#004D2E',
    marginBottom: 10,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#00B050',
  },
  plantCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  plantInfo: {
    flex: 1,
  },
  plantName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  plantType: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },

  plantIconContainer: {
    backgroundColor: '#E8F5E9',
    padding: 10,
    borderRadius: 12,
    marginRight: 15,
  },

  progressText: {
    fontSize: 11,
    color: '#666',
    marginTop: 6,
    alignSelf: 'flex-end', // Opcional: alineado a la derecha
  },
});

export default HomeStyles;
