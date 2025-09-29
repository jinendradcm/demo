// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import { AuthProvider, useAuth } from "./contexts/AuthContext";
// import ProtectedRoute from "./components/common/ProtectedRoute";
// import Login from "./pages/Login";
// import UserDashboard from "./pages/UserDashboard";
// import AdminDashboard from "./pages/AdminDashboard";
// import SuperAdminDashboard from "./pages/SuperAdminDashboard";
// import TwoFactorForm from "./components/auth/TwoFactorForm";
// import PortalSelector from "./components/auth/PortalSelector";
// import Unauthorized from "./pages/Unauthorized";
// import "./App.css";

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <div className="App">
//           <Routes>
//             {/* Public Routes */}
//             <Route path="/login" element={<Login />} />
//             <Route path="/two-factor" element={<TwoFactorForm authData={{}} onBack={() => {}} />} />
//             <Route path="/unauthorized" element={<Unauthorized />} />

//             {/* Portal Selection */}
//             <Route
//               path="/portal-select"
//               element={
//                 <ProtectedRoute>
//                   <PortalSelector />
//                 </ProtectedRoute>
//               }
//             />

//             {/* User Dashboard */}
//             <Route
//               path="/dashboard"
//               element={
//                 <ProtectedRoute requiredPortal="user">
//                   <UserDashboard />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Admin Dashboard */}
//             <Route
//               path="/admin/dashboard"
//               element={
//                 <ProtectedRoute requiredRole="admin" requiredPortal="admin">
//                   <AdminDashboard />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Super Admin Dashboard */}
//             <Route
//               path="/superadmin/dashboard"
//               element={
//                 <ProtectedRoute requiredRole="superadmin" requiredPortal="superadmin">
//                   <SuperAdminDashboard />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Root Route → redirect logic */}
//             <Route path="/" element={<RootRedirect />} />
//           </Routes>
//         </div>
//       </Router>
//     </AuthProvider>
//   );
// }

// // Root redirect logic
// function RootRedirect() {
//   const { user, loading } = useAuth();

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div>Loading...</div>
//       </div>
//     );
//   }

//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

//   const selectedPortal = localStorage.getItem("selected_portal");

//   if (selectedPortal) {
//     switch (selectedPortal) {
//       case "admin":
//         return <Navigate to="/admin/dashboard" replace />;
//       case "superadmin":
//         return <Navigate to="/superadmin/dashboard" replace />;
//       case "user":
//       default:
//         return <Navigate to="/dashboard" replace />;
//     }
//   }

//   return <Navigate to="/portal-select" replace />;
// }

// export default App;


// App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Login from "./pages/Login";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import SuperAdminManagement from "./pages/SuperAdminManagement";
import SystemLogs from "./pages/SystemLogs";
import TwoFactorForm from "./components/auth/TwoFactorForm";
import PortalSelector from "./components/auth/PortalSelector";
import Unauthorized from "./pages/Unauthorized";
import "./App.css";

/* ---------- Protected Route ---------- */
const ProtectedRoute = ({ children, requiredRole, requiredPortal }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  const selectedPortal = localStorage.getItem("selected_portal");

  if (requiredPortal && selectedPortal !== requiredPortal) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

/* ---------- Root Redirect ---------- */
const RootRedirect = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const selectedPortal = localStorage.getItem("selected_portal");

  if (selectedPortal) {
    switch (selectedPortal) {
      case "admin":
        return <Navigate to="/admin/dashboard" replace />;
      case "superadmin":
        return <Navigate to="/superadmin/dashboard" replace />;
      case "user":
      default:
        return <Navigate to="/dashboard" replace />;
    }
  }

  return <Navigate to="/portal-select" replace />;
};

/* ---------- App Component ---------- */
function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/two-factor" element={<TwoFactorForm authData={{}} onBack={() => {}} />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Portal Selection */}
            <Route
              path="/portal-select"
              element={
                <ProtectedRoute>
                  <PortalSelector />
                </ProtectedRoute>
              }
            />

            {/* User Dashboard */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute requiredPortal="user">
                  <UserDashboard />
                </ProtectedRoute>
              }
            />

            {/* Admin Dashboard */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute requiredRole="admin" requiredPortal="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* Super Admin Routes */}
            <Route
              path="/superadmin/dashboard"
              element={
                <ProtectedRoute requiredRole="superadmin" requiredPortal="superadmin">
                  <SuperAdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/superadmin/management"
              element={
                <ProtectedRoute requiredRole="superadmin" requiredPortal="superadmin">
                  <SuperAdminManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/superadmin/logs"
              element={
                <ProtectedRoute requiredRole="superadmin" requiredPortal="superadmin">
                  <SystemLogs />
                </ProtectedRoute>
              }
            />

            {/* Root Redirect */}
            <Route path="/" element={<RootRedirect />} />

            {/* Catch-all: redirect to dashboard */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
