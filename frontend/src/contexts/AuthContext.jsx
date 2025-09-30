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
  const [user, setUser, removeUser] = useLocalStorage(STORAGE_KEYS.USER, null);
  const [accessToken, setAccessToken, removeAccessToken] = useLocalStorage(STORAGE_KEYS.ACCESS_TOKEN, null);
  const [refreshToken, setRefreshToken, removeRefreshToken] = useLocalStorage(STORAGE_KEYS.REFRESH_TOKEN, null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Enhanced initialization with role validation
  useEffect(() => {
    const initAuth = async () => {
      try {
        // If we have a token but no user data, verify the token
        if (accessToken && !user) {
          await verifyAndSetUser();
        }
        
        // If we have both token and user, just validate quickly
        if (accessToken && user) {
          // Optional: quick token validation without full user fetch
          const isValid = await authService.validateToken(accessToken);
          if (!isValid) {
            await handleTokenRefresh();
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        await logout();
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const verifyAndSetUser = async () => {
    try {
      const data = await authService.verifyToken();
      if (data?.ok && data.user) {
        setUser(data.user);
      } else {
        throw new Error('Invalid user data');
      }
    } catch (error) {
      if (refreshToken) {
        await handleTokenRefresh();
      } else {
        throw error;
      }
    }
  };

  const handleTokenRefresh = async () => {
    try {
      const newTokens = await refreshTokens();
      if (newTokens) {
        await verifyAndSetUser();
      } else {
        await logout();
      }
    } catch (error) {
      await logout();
    }
  };

  // Role checking utility functions
  const hasRole = (requiredRole) => {
    if (!user?.roles) return false;
    return user.roles.includes(requiredRole);
  };

  const hasAnyRole = (requiredRoles) => {
    if (!user?.roles) return false;
    return requiredRoles.some(role => user.roles.includes(role));
  };

  const canAccessPortal = (portalType) => {
    if (!user?.roles) return false;
    
    const portalAccessMap = {
      'admin': ['admin', 'superadmin', 'moderator'],
      'superadmin': ['superadmin'],
      'user': ['user', 'admin', 'superadmin']
    };

    const allowedRoles = portalAccessMap[portalType] || [];
    return allowedRoles.some(role => user.roles.includes(role));
  };

  // Enhanced login function
  const login = async (email, password, portalType = null) => {
    try {
      setError('');
      setLoading(true);
      
      const response = await authService.login(email, password, portalType);

      if (response.two_factor_required) {
        return response;
      }

      // Validate portal access if portalType is specified
      if (portalType && response.user?.roles) {
        const canAccess = canAccessPortal(portalType);
        if (!canAccess) {
          throw new Error(`You don't have permission to access the ${portalType} portal`);
        }
      }

      setUser(response.user);
      setAccessToken(response.access_token);
      setRefreshToken(response.refresh_token);
      setLoading(false);

      return response;
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Login failed');
      setLoading(false);
      throw err;
    }
  };

  // Rest of your existing functions (verify2fa, logout, refreshTokens) remain the same...
  const verify2fa = async (userId, token, portalType = null) => {
    try {
      setError('');
      setLoading(true);
      const response = await authService.verify2fa(userId, token);

      // Validate portal access after 2FA
      if (portalType && response.user?.roles) {
        const canAccess = canAccessPortal(portalType);
        if (!canAccess) {
          throw new Error(`You don't have permission to access the ${portalType} portal`);
        }
      }

      setUser(response.user);
      setAccessToken(response.tokens.access_token);
      setRefreshToken(response.tokens.refresh_token);
      setLoading(false);

      return response;
    } catch (err) {
      setError(err.response?.data?.error || err.message || '2FA verification failed');
      setLoading(false);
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
      removeUser();
      removeAccessToken();
      removeRefreshToken();
      localStorage.removeItem('selected_portal');
      setLoading(false);
    }
  };

  const refreshTokens = async () => {
    try {
      if (!refreshToken) throw new Error('No refresh token');

      const response = await authService.refreshToken(refreshToken);
      setAccessToken(response.access_token);
      setRefreshToken(response.refresh_token);

      return response.access_token;
    } catch (err) {
      await logout();
      throw err;
    }
  };

  const clearError = () => setError('');

  const value = {
    user,
    accessToken,
    refreshToken,
    login,
    verify2fa,
    logout,
    refreshTokens,
    error,
    clearError,
    loading,
    // Add role-based access methods
    hasRole,
    hasAnyRole,
    canAccessPortal,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};