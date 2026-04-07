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
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Login from "./pages/Login";

import AdminDashboard from "./pages/AdminDashboard";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import SuperAdminManagement from "./pages/SuperAdminManagement";
import SystemLogs from "./pages/SystemLogs";
import TwoFactorForm from "./components/auth/TwoFactorForm";
import PortalSelector from "./components/auth/PortalSelector";
import Unauthorized from "./pages/Unauthorized";
import PageLoader from "./components/common/PageLoader";
import ErrorBoundary from "./components/common/ErrorBoundary";
import "./App";
import UserDashboard from "./pages/user/Dashboard";
import UserLayout from "./layouts/UserLayout";
import CompanySearch from "./pages/user/CompanySearch";
import PeopleSearch from "./pages/user/PeopleSearch";
import Exports from "./pages/user/Exports";
import Settings from "./pages/user/Settings";
import SavedSearch from "./pages/user/SavedSearch";
import SessionExpiredModal from "./components/auth/SessionExpiredModal";


/* ---------- Protected Route ---------- */
const ProtectedRoute = ({ children, requiredRole, requiredPortal }) => {
  const { user, loading } = useAuth();

  // console.log('🛡️ App.jsx ProtectedRoute:', {
  //   userRole: user?.role,
  //   requiredRole,
  //   requiredPortal,
  //   selectedPortal: localStorage.getItem("selected_portal")
  // });

  if (loading) {
    return <PageLoader text="Authenticating..." />;
  }

  if (!user) {
    console.warn('❌ No user, redirecting to login');
    return <Navigate to="/login" replace />;
  }

  // ✅ SUPERADMIN BYPASS - Allow superadmin to access everything
  if (user.role === 'superadmin') {
    // console.log('✅ SUPERADMIN ACCESS GRANTED - Bypassing all checks');
    return children;
  }

  // For non-superadmin users, check role
  if (requiredRole && user.role !== requiredRole) {
    console.warn(`❌ Role mismatch: required=${requiredRole}, actual=${user.role}`);
    return <Navigate to="/unauthorized" replace />;
  }

  // Check portal access
  const selectedPortal = localStorage.getItem("selected_portal");
  if (requiredPortal && selectedPortal !== requiredPortal) {
    console.warn(`❌ Portal mismatch: required=${requiredPortal}, selected=${selectedPortal}`);
    return <Navigate to="/unauthorized" replace />;
  }

  // console.log('✅ Access granted');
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
        return <Navigate to="/user/dashboard" replace />;
    }
  }

  // If no portal selected and user has multiple roles, show portal selector
  if (user.role === 'superadmin' || user.role === 'admin') {
    return <Navigate to="/portal-select" replace />;
  }

  // Regular users go straight to dashboard
  return <Navigate to="/user/dashboard" replace />;
};

/* ---------- App Component ---------- */
function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <ErrorBoundary>
            <Routes>


            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/two-factor" element={<TwoFactorForm authData={{}} onBack={() => { }} />} />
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
              path="user"
              element={
                <ProtectedRoute requiredPortal={"user"}>
                  <UserLayout />
                </ProtectedRoute>
                // <ProtectedRoute requiredPortal="user">
                //   <DashboardView />
                // </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<UserDashboard />} />
              <Route path="company-search" element={<CompanySearch />} />
              <Route path="people-search" element={<PeopleSearch />} />
              <Route path="saved-search" element={<SavedSearch />} />
              <Route path="exports" element={<Exports />} />
              <Route path="settings" element={<Settings />} />
            </Route>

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
            <Route path="*" element={<Navigate to="/portal-select" replace />} />


            </Routes>
          </ErrorBoundary>

          <SessionExpiredContent />
        </div>
      </Router>
    </AuthProvider>
  );
}

const SessionExpiredContent = () => {
  const { isSessionExpired, handleSessionExpiredLogout } = useAuth();
  return (
    <SessionExpiredModal
      isOpen={isSessionExpired}
      onConfirm={handleSessionExpiredLogout}
    />
  );
};


export default App;