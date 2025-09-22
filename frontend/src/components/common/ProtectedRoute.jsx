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
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import LoadingSpinner from './LoadingSpinner';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  // Check if user has the required role
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }
  
  // Check if user has access to the selected portal
  const selectedPortal = localStorage.getItem('selected_portal');
  if (selectedPortal === 'admin' && user.role === 'user') {
    return <Navigate to="/unauthorized" replace />;
  }
  if (selectedPortal === 'superadmin' && user.role !== 'superadmin') {
    return <Navigate to="/unauthorized" replace />;
  }
  
  return children;
};

export default ProtectedRoute;