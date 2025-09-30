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

  // SUPERADMIN BYPASS: Allow superadmin to access anything
  if (user.role === 'superadmin') {
    // SUPERADMIN ACCESS: Log superadmin access for debugging
    console.log(
      `Superadmin accessing: requiredRole=${requiredRole}, requiredPortal=${requiredPortal}, selectedPortal=${selectedPortal}`
    );
    
    // All checks passed for superadmin, render the protected component
    return <div className="protected-route">{children}</div>;
  }

  // For non-superadmin users, perform all checks:

  // Role-based access control with multiple options
  if (requiredRole || allowedRoles) {
    const hasRequiredRole = requiredRole ? user.role === requiredRole : false;
    const hasAllowedRole = allowedRoles ? allowedRoles.includes(user.role) : false;

    if (!hasRequiredRole && !hasAllowedRole) {
      console.warn(
        `ProtectedRoute: User role '${user.role}' not allowed. Required: ${requiredRole}, Allowed: ${allowedRoles}`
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
        if (user.role === 'user') {
          console.warn('ProtectedRoute: User role cannot access admin portal');
          return <Navigate to="/unauthorized" replace />;
        }
        break;

      case 'superadmin':
        if (user.role !== 'superadmin') {
          console.warn('ProtectedRoute: Only superadmin can access superadmin portal');
          return <Navigate to="/unauthorized" replace />;
        }
        break;

      case 'user':
        // All roles can access user portal
        break;

      default:
        console.warn(`ProtectedRoute: Unknown portal '${selectedPortal}'`);
        return <Navigate to="/portal-select" replace />;
    }
  }

  // Check if user role and selected portal are compatible
  if (selectedPortal && user.role) {
    const validCombinations = {
      user: ['user', 'admin', 'superadmin'],
      admin: ['admin', 'superadmin'],
      superadmin: ['superadmin'],
    };

    if (
      validCombinations[selectedPortal] &&
      !validCombinations[selectedPortal].includes(user.role)
    ) {
      console.warn(`ProtectedRoute: Role '${user.role}' cannot access '${selectedPortal}' portal`);
      return <Navigate to="/unauthorized" replace />;
    }
  }

  // All checks passed, render the protected component
  return <div className="protected-route">{children}</div>;
};

// Default props
ProtectedRoute.defaultProps = {
  requiredRole: null,
  requiredPortal: null,
  allowedRoles: null,
};

export default ProtectedRoute;