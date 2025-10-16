// import api, { fetchCsrfToken } from './api';

// export const authService = {
//   login: async (email, password) => {
//     const { data } = await api.post(
//       '/auth/login',
//       { email, password },
//       { headers: { 'Content-Type': 'application/json' } }
//     );
//     await fetchCsrfToken(); // CSRF for subsequent POST/PUT/PATCH/DELETE
//     localStorage.setItem('ACCESS_TOKEN', data.access_token);
//     return data;
//   },

//   verify2fa: async (userId, token) => {
//     const { data } = await api.post(
//       '/auth/2fa/verify',
//       { user_id: userId, token },
//       { headers: { 'Content-Type': 'application/json' } }
//     );
//     localStorage.setItem('ACCESS_TOKEN', data.access_token);
//     return data;
//   },

//   logout: async () => {
//     const { data } = await api.post(
//       '/auth/logout',
//       {},
//       { headers: { 'Content-Type': 'application/json' } }
//     );
//     localStorage.removeItem('ACCESS_TOKEN');
//     return data;
//   },

//   refreshToken: async () => {
//     const { data } = await api.post(
//       '/auth/refresh',
//       {},
//       { headers: { 'Content-Type': 'application/json' } }
//     );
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
  // -------------------------
  // LOGIN
  // -------------------------
  login: async (email, password) => {
    const { data } = await api.post(
      '/auth/login',
      { email, password },
      { headers: { 'Content-Type': 'application/json' } }
    );

    if (data.two_factor_required) {
      return data; // Frontend handles QR/token input next
    }

    await fetchCsrfToken();
    localStorage.setItem('ACCESS_TOKEN', data.access_token);
    return data;
  },

  // -------------------------
  // VERIFY 2FA (during login or setup)
  // -------------------------
  verify2fa: async (userId, token) => {
    const { data } = await api.post(
      '/auth/2fa/verify',
      { user_id: userId, token },
      { headers: { 'Content-Type': 'application/json' } }
    );
    if (data.access_token) {
      localStorage.setItem('ACCESS_TOKEN', data.access_token);
      await fetchCsrfToken();
    }
    return data;
  },

  // -------------------------
  // MANUAL 2FA SETUP (optional for normal users)
  // -------------------------
  setup2fa: async () => {
    await fetchCsrfToken();
    const { data } = await api.post(
      '/auth/2fa/setup',
      {},
      { headers: { 'Content-Type': 'application/json' } }
    );
    return data; // { qr, otpauth_url }
  },

  // -------------------------
  // DISABLE 2FA
  // -------------------------
  disable2fa: async () => {
    await fetchCsrfToken();
    const { data } = await api.post(
      '/auth/2fa/disable',
      {},
      { headers: { 'Content-Type': 'application/json' } }
    );
    return data;
  },

  // -------------------------
  // LOGOUT
  // -------------------------
  logout: async () => {
    await fetchCsrfToken();
    const { data } = await api.post(
      '/auth/logout',
      {},
      { headers: { 'Content-Type': 'application/json' } }
    );
    localStorage.removeItem('ACCESS_TOKEN');
    return data;
  },

  // -------------------------
  // REFRESH ACCESS TOKEN
  // -------------------------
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

  // -------------------------
  // VERIFY ACCESS TOKEN
  // -------------------------
  verifyToken: async () => {
    const { data } = await api.get('/auth/verify');
    return data;
  },

  // -------------------------
  // CHANGE PASSWORD
  // -------------------------
  changePassword: async (oldPassword, newPassword, confirmPassword) => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      throw new Error('All fields are required');
    }
    if (newPassword !== confirmPassword) {
      throw new Error('New password and confirmation do not match');
    }

    await fetchCsrfToken();

    const { data } = await api.post(
      '/auth/password/change',
      {
        oldPassword: oldPassword,
    newPassword: newPassword,
    confirmNewPassword: confirmPassword,
      },
      { headers: { 'Content-Type': 'application/json' } }
    );

    return data;
  },
};
