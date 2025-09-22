// services/auth.js
import api from './api';

export const authService = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  verify2fa: async (userId, token) => {
    const response = await api.post('/auth/2fa/verify', { user_id: userId, token });
    return response.data;
  },

  logout: async (refreshToken) => {
    const response = await api.post('/auth/logout', { refresh_token: refreshToken });
    return response.data;
  },

  refreshToken: async (refreshToken) => {
    const response = await api.post('/auth/refresh', { refresh_token: refreshToken });
    return response.data;
  },

  verifyToken: async () => {
    const response = await api.get('/auth/verify'); // You'll need to implement this endpoint
    return response.data;
  }
};