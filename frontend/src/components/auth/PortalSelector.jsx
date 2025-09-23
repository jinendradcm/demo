import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import LoadingSpinner from '../common/LoadingSpinner';

const PortalSelector = () => {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  // Show loading spinner while authentication is being checked
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  // Redirect to login if user is not authenticated
  if (!user) {
    navigate('/login');
    return null;
  }

  const availablePortals = [];
  
  // Determine available portals based on user role
  if (user.role === 'superadmin') {
    availablePortals.push('user', 'admin', 'superadmin');
  } else if (user.role === 'admin') {
    availablePortals.push('user', 'admin');
  } else {
    availablePortals.push('user');
  }

  const handlePortalSelect = (portal) => {
    localStorage.setItem('selected_portal', portal);
    
    // Redirect based on selected portal
    switch (portal) {
      case 'admin':
        navigate('/admin/dashboard');
        break;
      case 'superadmin':
        navigate('/superadmin/dashboard');
        break;
      case 'user':
      default:
        navigate('/dashboard');
        break;
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-4">
          Select Portal
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Welcome, {user.email}! Please select a portal to continue.
        </p>
        
        <div className="space-y-3">
          {availablePortals.map(portal => (
            <button
              key={portal}
              onClick={() => handlePortalSelect(portal)}
              className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors duration-200 capitalize"
            >
              {portal} Portal
            </button>
          ))}
        </div>

        <button
          onClick={handleLogout}
          className="w-full mt-4 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition duration-200"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default PortalSelector;