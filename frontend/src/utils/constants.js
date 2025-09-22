// src/utils/constants.js
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';


export const USER_ROLES = {
  SUPERADMIN: 'superadmin',
  ADMIN: 'admin',
  USER: 'user'
};

export const PORTALS = {
  USER: 'user',
  ADMIN: 'admin',
  SUPERADMIN: 'superadmin'
};

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
  SELECTED_PORTAL: 'selected_portal'
};

export const AUTH_ERRORS = {
  INVALID_CREDENTIALS: 'Invalid credentials',
  ACCOUNT_DISABLED: 'Account disabled',
  TWO_FACTOR_REQUIRED: '2FA required',
  INVALID_TOTP: 'Invalid TOTP code',
  TOKEN_EXPIRED: 'Token expired',
  UNAUTHORIZED: 'Unauthorized access'
};

export default {
  API_BASE_URL,
  USER_ROLES,
  PORTALS,
  STORAGE_KEYS,
  AUTH_ERRORS
};