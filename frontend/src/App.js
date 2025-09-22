// // App.js
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { AuthProvider } from './contexts/AuthContext';
// import Login from './pages/Login';
// import Dashboard from './pages/Dashboard';
// import ProtectedRoute from './components/common/ProtectedRoute';
// import LoadingSpinner from './components/common/LoadingSpinner';

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <div className="App">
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
//             <Route path="/unauthorized" element={<div>Unauthorized access</div>} />
//           </Routes>
//         </div>
//       </Router>
//     </AuthProvider>
//   );  
// }

// export default App;