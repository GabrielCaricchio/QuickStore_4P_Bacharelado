import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para injetar token e identificação de usuário
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('quickstore_token');
  const userJson = localStorage.getItem('quickstore_user');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if (userJson) {
    try {
      const user = JSON.parse(userJson);
      if (user?.id) {
        config.headers['X-User-Id'] = user.id.toString();
      }
    } catch {
      // Ignora erro de JSON malformado
    }
  }

  return config;
}, (error) => {
  return Promise.reject(error);
});
