import api, { fetchCsrfToken } from './api';

export const superAdminService = {
  // CREATE USER
  createUser: async (userData) => {
    await fetchCsrfToken();
    const response = await api.post(
      '/superadmin/users/create',
      userData,
      { headers: { 'Content-Type': 'application/json' } }
    );
    return response.data;
  },

  // UPDATE USER
  updateUser: async (userData) => {
    await fetchCsrfToken();
    const response = await api.put(
      '/superadmin/users/update',
      userData,
      { headers: { 'Content-Type': 'application/json' } }
    );
    return response.data;
  },

  // DELETE USER
  deleteUser: async (userId) => {
    await fetchCsrfToken();
    const response = await api.delete('/superadmin/users/delete', {
      headers: { 'Content-Type': 'application/json' },
      data: { userId },
    });
    return response.data;
  },

  // RESET PASSWORD
  resetPassword: async (passwordData) => {
    await fetchCsrfToken();
    const response = await api.post(
      '/superadmin/users/reset-password',
      passwordData,
      { headers: { 'Content-Type': 'application/json' } }
    );
    return response.data;
  },

  // LIST USERS
  listUsers: async (page = 1, limit = 10) => {
    const response = await api.get('/superadmin/users/list', {
      params: { page, limit },
    });
    return response.data;
  },

  // FETCH USER LOGS
  fetchUserLogs: async (userId) => {
    const response = await api.get('/superadmin/users/logs', {
      params: { userId },
    });
    return response.data;
  },
};



// import api, { fetchCsrfToken } from './api';

// export const superAdminService = {
//   // CREATE USER
//   createUser: async (userData) => {
//     // Ensure CSRF token is fetched before sending request
//     await fetchCsrfToken();
//     const response = await api.post('/superadmin/users/create', userData);
//     return response.data;
//   },

//   // UPDATE USER
//   updateUser: async (userData) => {
//     await fetchCsrfToken();
//     const response = await api.put('/superadmin/users/update', userData);
//     return response.data;
//   },

//   // DELETE USER
//   deleteUser: async (userId) => {
//     await fetchCsrfToken();
//     const response = await api.delete('/superadmin/users/delete', {
//       data: { userId },
//     });
//     return response.data;
//   },

//   // RESET PASSWORD
//   resetPassword: async (passwordData) => {
//     await fetchCsrfToken();
//     const response = await api.post('/superadmin/users/reset-password', passwordData);
//     return response.data;
//   },

//   // LIST USERS (GET request, CSRF not required but included by interceptor)
//   listUsers: async (page = 1, limit = 10) => {
//     const response = await api.get('/superadmin/users/list', {
//       params: { page, limit },
//     });
//     return response.data;
//   },

//   // FETCH USER LOGS (GET request)
//   fetchUserLogs: async (userId) => {
//     const response = await api.get('/superadmin/users/logs', {
//       params: { userId },
//     });
//     return response.data;
//   },
// };
