import axios from 'axios';
import { GetUserLocalUseCase } from '../../../../domain/useCases/userLocal/GetUserLocal';

const apiHuerto = axios.create({
  //baseURL: 'http://192.168.80.12:3000/api',
  baseURL: 'http://10.9.221.98:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// apiHuerto.ts
apiHuerto.interceptors.request.use(async (config) => {
  const user = await GetUserLocalUseCase();
  console.log('👤 USER COMPLETO:', JSON.stringify(user));
  console.log('🔑 SESSION TOKEN:', user?.session_token);
  console.log('🌐 URL llamada:', config.url);

  if (user?.session_token) {
    config.headers.Authorization = user.session_token;
    console.log('✅ Header Authorization seteado');
  } else {
    console.log('❌ Sin token — Authorization NO seteado');
  }
  return config;
});

export { apiHuerto };
