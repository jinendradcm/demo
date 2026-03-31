// // components/common/ProtectedRoute.jsx
// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../../contexts/AuthContext';
// import LoadingSpinner from './LoadingSpinner';

// const ProtectedRoute = ({ children, requiredRole }) => {
//   const { user, loading } = useAuth();
  
//   if (loading) {
//     return <LoadingSpinner />;
//   }
  
//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }
  
//   // Check if user has the required role
//   if (requiredRole && user.role !== requiredRole) {
//     return <Navigate to="/unauthorized" replace />;
//   }
  
//   // Check if user has access to the selected portal
//   const selectedPortal = localStorage.getItem('selected_portal');
//   if (selectedPortal === 'admin' && user.role === 'user') {
//     return <Navigate to="/unauthorized" replace />;
//   }
//   if (selectedPortal === 'superadmin' && user.role !== 'superadmin') {
//     return <Navigate to="/unauthorized" replace />;
//   }
  
//   return children;
// };

// export default ProtectedRoute;

// // src/components/common/ProtectedRoute.jsx
// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../../contexts/AuthContext';
// import LoadingSpinner from './LoadingSpinner';

// const ProtectedRoute = ({ children, requiredRole }) => {
//   const { user, loading } = useAuth();
  
//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <LoadingSpinner size="large" />
//       </div>
//     );
//   }
  
//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }
  
//   // Check if user has the required role
//   if (requiredRole && user.role !== requiredRole) {
//     return <Navigate to="/unauthorized" replace />;
//   }
  
//   // Check if user has access to the selected portal
//   const selectedPortal = localStorage.getItem('selected_portal');
//   if (selectedPortal === 'admin' && user.role === 'user') {
//     return <Navigate to="/unauthorized" replace />;
//   }
//   if (selectedPortal === 'superadmin' && user.role !== 'superadmin') {
//     return <Navigate to="/unauthorized" replace />;
//   }
  
//   return children;
// };

// export default ProtectedRoute;

// src/components/common/ProtectedRoute.jsx
// src/components/common/ProtectedRoute.jsx

// src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import LoadingSpinner from './LoadingSpinner';

const ProtectedRoute = ({ children, requiredRole, requiredPortal, allowedRoles }) => {
  const { user, loading } = useAuth();

  // While loading, show spinner
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner size="large" />
        <span className="ml-3 text-gray-600">Checking session...</span>
      </div>
    );
  }

  // Redirect to login if user is not authenticated after loading
  if (!user) {
    console.warn('ProtectedRoute: No user found, redirecting to login');
    return <Navigate to="/login" replace />;
  }

  // Get selected portal from localStorage
  const selectedPortal = localStorage.getItem('selected_portal');

  // DEBUG: Log everything
  console.log('🔍 ProtectedRoute Debug:', {
    userRole: user.role,
    userRoles: user.roles,
    userObject: user,
    selectedPortal,
    requiredRole,
    requiredPortal,
    allowedRoles
  });

  // Helper to check if user has a role (supports both user.role and user.roles array)
  const hasUserRole = (roleName) => {
    const hasRole = user.role === roleName;
    const hasRoleInArray = user.roles && Array.isArray(user.roles) && user.roles.includes(roleName);
    console.log(`🔎 hasUserRole('${roleName}'): hasRole=${hasRole}, hasRoleInArray=${hasRoleInArray}`);
    return hasRole || hasRoleInArray;
  };

  // SUPERADMIN BYPASS: Allow superadmin to access anything
  // This must be checked FIRST and return immediately
  const isSuperadmin = hasUserRole('superadmin');
  // console.log(`🔐 Superadmin check: isSuperadmin=${isSuperadmin}`);
  
  if (isSuperadmin) {
    // console.log('✅ SUPERADMIN ACCESS GRANTED - Bypassing all checks');
    // Return immediately - no further checks needed for superadmin
    return <>{children}</>;
  }
  
  console.log('⚠️ Not superadmin, continuing with normal checks...');

  // ============================================
  // All checks below are ONLY for non-superadmin users
  // ============================================

  // Role-based access control with multiple options
  if (requiredRole || allowedRoles) {
    const hasRequiredRole = requiredRole ? hasUserRole(requiredRole) : false;
    const hasAllowedRole = allowedRoles ? allowedRoles.some(role => hasUserRole(role)) : false;

    if (!hasRequiredRole && !hasAllowedRole) {
      console.warn(
        `❌ ProtectedRoute: User doesn't have required role. User roles: ${JSON.stringify(user.roles || user.role)}, Required: ${requiredRole}, Allowed: ${allowedRoles}`
      );
      return <Navigate to="/unauthorized" replace />;
    }
  }

  // Portal-based access control
  if (requiredPortal) {
    if (!selectedPortal) {
      console.warn('ProtectedRoute: No portal selected, redirecting to portal selection');
      return <Navigate to="/portal-select" replace />;
    }

    if (selectedPortal !== requiredPortal) {
      console.warn(
        `ProtectedRoute: Portal '${selectedPortal}' does not match required portal '${requiredPortal}'`
      );
      return <Navigate to="/unauthorized" replace />;
    }
  }

  // Portal-role compatibility checks
  if (selectedPortal) {
    switch (selectedPortal) {
      case 'admin':
        if (hasUserRole('user') && !hasUserRole('admin')) {
          console.warn('❌ ProtectedRoute: Pure user role cannot access admin portal');
          return <Navigate to="/unauthorized" replace />;
        }
        break;

      case 'superadmin':
        // This should never happen since superadmin already returned above
        if (!hasUserRole('superadmin')) {
          console.warn('❌ ProtectedRoute: Non-superadmin trying to access superadmin portal');
          return <Navigate to="/unauthorized" replace />;
        }
        break;

      case 'user':
        // All roles can access user portal
        break;

      default:
        console.warn(`❌ ProtectedRoute: Unknown portal '${selectedPortal}'`);
        return <Navigate to="/portal-select" replace />;
    }
  }

  // Check if user role and selected portal are compatible
  if (selectedPortal) {
    const validCombinations = {
      user: ['user', 'admin'],
      admin: ['admin'],
      superadmin: ['superadmin'],
    };

    const userHasValidRole = validCombinations[selectedPortal]?.some(role => hasUserRole(role));

    if (!userHasValidRole) {
      console.warn(`❌ ProtectedRoute: No valid role for '${selectedPortal}' portal. User roles: ${JSON.stringify(user.roles || user.role)}`);
      return <Navigate to="/unauthorized" replace />;
    }
  }

  // All checks passed, render the protected component
  return <>{children}</>;
};

// Default props
ProtectedRoute.defaultProps = {
  requiredRole: null,
  requiredPortal: null,
  allowedRoles: null,
};

export default ProtectedRoute;