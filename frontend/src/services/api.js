import axios from 'axios';
import { API_BASE_URL, STORAGE_KEYS } from '../utils/constants';

let csrfToken = null;

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // 🆕 allow cookies to flow
});

// Fetch CSRF token from backend
export async function fetchCsrfToken() {
  const res = await axios.get(`${API_BASE_URL}/csrf-token`, {
    withCredentials: true,
  });
  csrfToken = res.data.csrfToken;
  return csrfToken;
}

// Add JWT + CSRF headers to requests
api.interceptors.request.use(
  async (config) => {
    // Attach JWT access token if present
    const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Attach CSRF token for state-changing requests
    const needsCsrf = ['post', 'put', 'patch', 'delete'].includes(
      config.method.toLowerCase()
    );
    if (needsCsrf) {
      if (!csrfToken) {
        await fetchCsrfToken();
      }
      config.headers['csrf-token'] = csrfToken;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle token refresh on 401 responses
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
        if (!refreshToken) throw new Error('No refresh token');

        const response = await axios.post(
          `${API_BASE_URL}/auth/refresh`,
          { refresh_token: refreshToken },
          { withCredentials: true }
        );

        const { access_token, refresh_token } = response.data;
        localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, access_token);
        localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refresh_token);

        originalRequest.headers.Authorization = `Bearer ${access_token}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh failed, logout user
        localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER);
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
