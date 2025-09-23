//  // src/App.jsx
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { AuthProvider } from './contexts/AuthContext';
// import Login from './pages/Login';
// import Dashboard from './pages/Dashboard';
// import ProtectedRoute from './components/common/ProtectedRoute';

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <div className="min-h-screen bg-gray-50">
//           <Routes>
//             <Route path="/login" element={<Login />} />
//             <Route 
//               path="/dashboard" 
//               element={
//                 <ProtectedRoute>
//                   <Dashboard />
//                 </ProtectedRoute>
//               } 
//             />
//             <Route path="/" element={<Navigate to="/dashboard" replace />} />
//             <Route path="/unauthorized" element={
//               <div className="min-h-screen flex items-center justify-center">
//                 <div className="text-center">
//                   <h1 className="text-2xl font-bold text-red-600 mb-4">Unauthorized Access</h1>
//                   <p className="text-gray-600">You don't have permission to access this page.</p>
//                 </div>
//               </div>
//             } />
//             <Route path="*" element={
//               <div className="min-h-screen flex items-center justify-center">
//                 <div className="text-center">
//                   <h1 className="text-2xl font-bold text-gray-800 mb-4">Page Not Found</h1>
//                   <p className="text-gray-600">The page you're looking for doesn't exist.</p>
//                 </div>
//               </div>
//             } />
//           </Routes>
//         </div>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import ProtectedRoute from "./components/common/ProtectedRoute";
import Login from "./pages/Login";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import TwoFactorForm from "./components/auth/TwoFactorForm";
import PortalSelector from "./components/auth/PortalSelector";
import Unauthorized from "./pages/Unauthorized";
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/two-factor" element={<TwoFactorForm />} />
            <Route 
              path="/portal-select" 
              element={
                <ProtectedRoute>
                  <PortalSelector />
                </ProtectedRoute>
              } 
            />
            <Route path="/unauthorized" element={<Unauthorized />} />
            
            {/* User Dashboard - accessible to all roles but requires user portal */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute requiredPortal="user">
                  <UserDashboard />
                </ProtectedRoute>
              } 
            />
            
            {/* Admin Dashboard - requires admin role and admin portal */}
            <Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute requiredRole="admin" requiredPortal="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            
            {/* Super Admin Dashboard - requires superadmin role and superadmin portal */}
            <Route 
              path="/superadmin/dashboard" 
              element={
                <ProtectedRoute requiredRole="superadmin" requiredPortal="superadmin">
                  <SuperAdminDashboard />
                </ProtectedRoute>
              } 
            />
            
            {/* Root route - redirect based on portal selection or role */}
            <Route path="/" element={<RootRedirect />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

// Root redirect component
function RootRedirect() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div>Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const selectedPortal = localStorage.getItem('selected_portal');

  if (selectedPortal) {
    switch (selectedPortal) {
      case 'admin':
        return <Navigate to="/admin/dashboard" replace />;
      case 'superadmin':
        return <Navigate to="/superadmin/dashboard" replace />;
      case 'user':
      default:
        return <Navigate to="/dashboard" replace />;
    }
  }

  // If no portal selected, go to portal selection
  return <Navigate to="/portal-select" replace />;
}

export default App;