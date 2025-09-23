import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const SuperAdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const selectedPortal = localStorage.getItem('selected_portal');

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handlePortalSelect = () => {
    navigate('/portal-select');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header with buttons */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome to Super Admin Dashboard</h1>
          <div className="flex gap-4">
            <button
              onClick={handlePortalSelect}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
            >
              Select Portal
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-200"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Dashboard content */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-indigo-50 p-4 rounded-lg">
              <h3 className="font-semibold text-indigo-900">Super Admin Info</h3>
              <p className="text-gray-700">Role: <span className="font-medium">{user?.role}</span></p>
              <p className="text-gray-700">Portal: <span className="font-medium">{selectedPortal}</span></p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-900">System Control</h3>
              <p className="text-gray-700">Full system access and configuration</p>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <h3 className="font-semibold text-orange-900">Audit Logs</h3>
              <p className="text-gray-700">System activity and security logs</p>
            </div>
            <div className="bg-pink-50 p-4 rounded-lg">
              <h3 className="font-semibold text-pink-900">Advanced Tools</h3>
              <p className="text-gray-700">Database management and API controls</p>
            </div>
          </div>
          <p className="text-gray-600">This is the super admin dashboard content. You have full system access and can manage all aspects of the application.</p>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;