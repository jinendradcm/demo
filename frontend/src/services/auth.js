// import api, { fetchCsrfToken } from './api';

// export const authService = {
//   login: async (email, password) => {
//     const { data } = await api.post('/auth/login', { email, password });
//     await fetchCsrfToken(); // CSRF for subsequent POST/PUT/PATCH/DELETE
//     localStorage.setItem('ACCESS_TOKEN', data.access_token);
//     return data;
//   },

//   verify2fa: async (userId, token) => {
//     const { data } = await api.post('/auth/2fa/verify', { user_id: userId, token });
//     localStorage.setItem('ACCESS_TOKEN', data.access_token);
//     return data;
//   },

//   logout: async () => {
//     const { data } = await api.post('/auth/logout'); // refresh token read from cookie
//     localStorage.removeItem('ACCESS_TOKEN');
//     return data;
//   },

//   refreshToken: async () => {
//     const { data } = await api.post('/auth/refresh'); // uses cookie automatically
//     localStorage.setItem('ACCESS_TOKEN', data.access_token);
//     await fetchCsrfToken();
//     return data;
//   },

//   verifyToken: async () => {
//     const { data } = await api.get('/auth/verify');
//     return data;
//   },
// };


import api, { fetchCsrfToken } from './api';

export const authService = {
  login: async (email, password) => {
    const { data } = await api.post(
      '/auth/login',
      { email, password },
      { headers: { 'Content-Type': 'application/json' } }
    );
    await fetchCsrfToken(); // CSRF for subsequent POST/PUT/PATCH/DELETE
    localStorage.setItem('ACCESS_TOKEN', data.access_token);
    return data;
  },

  verify2fa: async (userId, token) => {
    const { data } = await api.post(
      '/auth/2fa/verify',
      { user_id: userId, token },
      { headers: { 'Content-Type': 'application/json' } }
    );
    localStorage.setItem('ACCESS_TOKEN', data.access_token);
    return data;
  },

  logout: async () => {
    const { data } = await api.post(
      '/auth/logout',
      {},
      { headers: { 'Content-Type': 'application/json' } }
    );
    localStorage.removeItem('ACCESS_TOKEN');
    return data;
  },

  refreshToken: async () => {
    const { data } = await api.post(
      '/auth/refresh',
      {},
      { headers: { 'Content-Type': 'application/json' } }
    );
    localStorage.setItem('ACCESS_TOKEN', data.access_token);
    await fetchCsrfToken();
    return data;
  },

  verifyToken: async () => {
    const { data } = await api.get('/auth/verify');
    return data;
  },
};
