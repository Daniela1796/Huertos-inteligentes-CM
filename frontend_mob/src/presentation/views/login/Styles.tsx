import { StyleSheet } from 'react-native';

const LoginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FBF6', // Fondo suave que se ve si la imagen no carga
  },
  imageBackground: {
    width: '100%',
    height: '100%',
    position: 'absolute', // Asegura que cubra todo
    bottom: '30%', // Mantiene tu ajuste original
    // opacity: 0.7, // ELIMINAMOS ESTO para que se vea clara
  },
  logoContainer: {
    position: 'absolute',
    alignSelf: 'center',
    top: '12%',
    alignItems: 'center',
  },
  logoImage: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
  },
  logoText: {
    color: '#f8f8f8', // Verde oscuro del huerto
    textAlign: 'center',
    fontSize: 35,
    marginTop: 10,
    fontWeight: 'bold',
    // Opcional: añade una pequeña sombra si la imagen es muy clara detrás
    textShadowColor: 'rgba(255, 255, 255, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  form: {
    width: '100%',
    height: '60%', // Altura cómoda para la tarjeta
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 0,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 30,
    // Sombras para efecto de tarjeta (iOS y Android)
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  formText: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#004D2E', // Verde oscuro
    marginBottom: 10,
  },
  formIcon: {
    width: 24,
    height: 24,
    marginTop: 5,
  },
  formInput: {
    flexDirection: 'row',
    marginTop: 25,
  },
  formTextInput: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#00B050', // Línea verde brillante
    marginLeft: 15,
    fontSize: 15,
    color: '#333', // Color de texto oscuro para que se lea bien
  },
  formRegister: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },
  formRegisterText: {
    fontStyle: 'normal',
    color: '#00B050', // Verde brillante
    borderBottomWidth: 1,
    borderBottomColor: '#00B050',
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default LoginStyles;
