// // contexts/AuthContext.jsx
// import React, { createContext, useContext, useState, useEffect } from 'react';
// import { authService } from '../services/auth';
// import { useLocalStorage } from '../hooks/useLocalStorage';
// import { STORAGE_KEYS } from '../utils/constants';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useLocalStorage(STORAGE_KEYS.USER, null);
//   const [accessToken, setAccessToken, removeAccessToken] = useLocalStorage(STORAGE_KEYS.ACCESS_TOKEN, null);
//   const [refreshToken, setRefreshToken, removeRefreshToken] = useLocalStorage(STORAGE_KEYS.REFRESH_TOKEN, null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     // Check if user is logged in on app load
//     if (accessToken && user) {
//       // Verify token is still valid
//       authService.verifyToken()
//         .catch(() => {
//           logout();
//         })
//         .finally(() => {
//           setLoading(false);
//         });
//     } else {
//       setLoading(false);
//     }
//   }, [accessToken, user]);

//   const login = async (email, password) => {
//     try {
//       setError('');
//       const response = await authService.login(email, password);
      
//       if (response.two_factor_required) {
//         return response;
//       }
      
//       // Regular login without 2FA
//       setUser(response.user);
//       setAccessToken(response.access_token);
//       setRefreshToken(response.refresh_token);
      
//       return response;
//     } catch (err) {
//       setError(err.message || 'Login failed');
//       throw err;
//     }
//   };

//   const verify2fa = async (userId, token) => {
//     try {
//       setError('');
//       const response = await authService.verify2fa(userId, token);
      
//       setUser(response.user);
//       setAccessToken(response.tokens.access_token);
//       setRefreshToken(response.tokens.refresh_token);
      
//       return response;
//     } catch (err) {
//       setError(err.message || '2FA verification failed');
//       throw err;
//     }
//   };

//   const logout = async () => {
//     try {
//       if (refreshToken) {
//         await authService.logout(refreshToken);
//       }
//     } catch (err) {
//       console.error('Logout error:', err);
//     } finally {
//       setUser(null);
//       removeAccessToken();
//       removeRefreshToken();
//     }
//   };

//   const refreshTokenFn = async () => {
//     try {
//       if (!refreshToken) throw new Error('No refresh token');
      
//       const response = await authService.refreshToken(refreshToken);
      
//       setAccessToken(response.access_token);
//       setRefreshToken(response.refresh_token);
      
//       return response.access_token;
//     } catch (err) {
//       logout();
//       throw err;
//     }
//   };

//   const clearError = () => {
//     setError('');
//   };

//   const value = {
//     user,
//     accessToken,
//     refreshToken,
//     login,
//     verify2fa,
//     logout,
//     refreshToken: refreshTokenFn,
//     error,
//     clearError,
//     loading
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // Export the useAuth hook directly from this file
// export const useAuth = () => {
//   const context = useContext(AuthContext);
  
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
  
//   return context;
// };

// export default AuthContext;
 

// src/contexts/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/auth';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/constants';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage(STORAGE_KEYS.USER, null);
  const [accessToken, setAccessToken, removeAccessToken] = useLocalStorage(STORAGE_KEYS.ACCESS_TOKEN, null);
  const [refreshToken, setRefreshToken, removeRefreshToken] = useLocalStorage(STORAGE_KEYS.REFRESH_TOKEN, null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if user is logged in on app load
    if (accessToken && user) {
      // Verify token is still valid
      authService.verifyToken()
        .catch(() => {
          logout();
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [accessToken, user]);

  const login = async (email, password) => {
    try {
      setError('');
      const response = await authService.login(email, password);
      
      if (response.two_factor_required) {
        return response;
      }
      
      // Regular login without 2FA
      setUser(response.user);
      setAccessToken(response.access_token);
      setRefreshToken(response.refresh_token);
      
      return response;
    } catch (err) {
      setError(err.message || 'Login failed');
      throw err;
    }
  };

  const verify2fa = async (userId, token) => {
    try {
      setError('');
      const response = await authService.verify2fa(userId, token);
      
      setUser(response.user);
      setAccessToken(response.tokens.access_token);
      setRefreshToken(response.tokens.refresh_token);
      
      return response;
    } catch (err) {
      setError(err.message || '2FA verification failed');
      throw err;
    }
  };

  const logout = async () => {
    try {
      if (refreshToken) {
        await authService.logout(refreshToken);
      }
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setUser(null);
      removeAccessToken();
      removeRefreshToken();
    }
  };

  const refreshTokens = async () => { // Renamed from refreshTokenFn to refreshTokens
    try {
      if (!refreshToken) throw new Error('No refresh token');
      
      const response = await authService.refreshToken(refreshToken);
      
      setAccessToken(response.access_token);
      setRefreshToken(response.refresh_token);
      
      return response.access_token;
    } catch (err) {
      logout();
      throw err;
    }
  };

  const clearError = () => {
    setError('');
  };

  const value = {
    user,
    accessToken,
    refreshToken, // This is the state variable
    login,
    verify2fa,
    logout,
    refreshTokens, // This is the function (renamed)
    error,
    clearError,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};

export default AuthContext;