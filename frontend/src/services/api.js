// import axios from 'axios';
// import { API_BASE_URL, STORAGE_KEYS } from '../utils/constants';

// let csrfToken = null;

// // Axios instance
// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: { 'Content-Type': 'application/json' },
//   withCredentials: true, // allow cookies
// });

// // Fetch CSRF token from backend
// export async function fetchCsrfToken() {
//   const res = await axios.get(`${API_BASE_URL}/csrf-token`, { withCredentials: true });
//   csrfToken = res.data.csrfToken;
//   return csrfToken;
// }

// // Request interceptor → attach JWT + CSRF
// // Request interceptor - fix
// api.interceptors.request.use(
//   async (config) => {
//     const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
//     if (token) config.headers.Authorization = `Bearer ${token}`;

//     // Skip CSRF for specific endpoints
//     const skipCsrfEndpoints = ['/auth/refresh', '/auth/login'];
//     const isCsrfExcluded = skipCsrfEndpoints.some(endpoint => 
//       config.url?.includes(endpoint)
//     );

//     const needsCsrf = ['post', 'put', 'patch', 'delete'].includes(config.method.toLowerCase()) && !isCsrfExcluded;
    
//     if (needsCsrf) {
//       if (!csrfToken) await fetchCsrfToken();
//       config.headers['csrf-token'] = csrfToken;
//     }

//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Response interceptor → auto-refresh JWT
// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     if (error.response?.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true;

//       try {
//         const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
//         if (!refreshToken) throw new Error('No refresh token');

//         const response = await axios.post(
//           `${API_BASE_URL}/auth/refresh`,
//           { refresh_token: refreshToken },
//           //{ withCredentials: true }
//         );

//         const { access_token, refresh_token } = response.data;
//         localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, access_token);
//         localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refresh_token);

//         originalRequest.headers.Authorization = `Bearer ${access_token}`;
//         return api(originalRequest);
//       } catch (refreshError) {
//         // Logout on refresh failure
//         localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
//         localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
//         localStorage.removeItem(STORAGE_KEYS.USER);
//         window.location.href = '/login';
//         return Promise.reject(refreshError);
//       }
//     }

//     return Promise.reject(error);
//   }
// );


import axios from 'axios';
import { API_BASE_URL, STORAGE_KEYS } from '../utils/constants';

let csrfToken = null;
let isRefreshing = false;
let refreshSubscribers = [];

// Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  //headers: { 'Content-Type': 'application/json' },
  withCredentials: true, // crucial for cookie-based refresh
});

// Fetch CSRF token from backend
export async function fetchCsrfToken() {
  try {
    const res = await api.get('/csrf-token');
    csrfToken = res.data.csrfToken;
    return csrfToken;
  } catch (error) {
    console.error('Failed to fetch CSRF token:', error);
    throw error;
  }
}

// Queue requests while refresh is in progress
const onRefreshed = (token) => {
  refreshSubscribers.forEach((cb) => cb(token));
  refreshSubscribers = [];
};
const addRefreshSubscriber = (cb) => refreshSubscribers.push(cb);

// Request interceptor → attach access token + CSRF
api.interceptors.request.use(
  async (config) => {
    const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    if (token) config.headers.Authorization = `Bearer ${token}`;

    const skipCsrfEndpoints = ['/auth/refresh', '/auth/login', '/auth/csrf-token'];
    const needsCsrf =
      ['post', 'put', 'patch', 'delete',].includes(config.method?.toLowerCase()) &&
      !skipCsrfEndpoints.some((url) => config.url?.includes(url));

    if (needsCsrf) {
      if (!csrfToken) await fetchCsrfToken();
      config.headers['csrf-token'] = csrfToken;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor → auto-refresh access token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (originalRequest.url?.includes('/auth/refresh')) {
      return Promise.reject(error); // do not retry refresh
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve) => {
          addRefreshSubscriber((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            resolve(api(originalRequest));
          });
        });
      }

      isRefreshing = true;

      try {
        // Refresh access token using cookie
        const { data } = await api.post('/auth/refresh');
        const { access_token } = data;

        localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, access_token);

        await fetchCsrfToken(); // update CSRF token after refresh

        isRefreshing = false;
        onRefreshed(access_token);

        originalRequest.headers.Authorization = `Bearer ${access_token}`;
        return api(originalRequest);
      } catch (refreshError) {
        isRefreshing = false;
        // Dispatch global event for session expiration
        window.dispatchEvent(new CustomEvent('session-expired'));
        return Promise.reject(refreshError);
      }

    }

    return Promise.reject(error);
  }
);

export default api;
