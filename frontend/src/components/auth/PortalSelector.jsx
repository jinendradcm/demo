// components/auth/PortalSelector.jsx
import React from 'react';

const PortalSelector = ({ user, onSelect }) => {
  const availablePortals = [];
  
  // Determine available portals based on user role
  if (user.role === 'superadmin') {
    availablePortals.push('user', 'admin', 'superadmin');
  } else if (user.role === 'admin') {
    availablePortals.push('user', 'admin');
  } else {
    availablePortals.push('user');
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Select Portal</h2>
      <p className="text-gray-600 mb-6">Choose which portal you want to access:</p>
      
      <div className="space-y-3">
        {availablePortals.map(portal => (
          <button
            key={portal}
            onClick={() => onSelect(portal)}
            className="w-full py-3 px-4 bg-blue-100 hover:bg-blue-200 text-blue-800 font-medium rounded-md transition-colors duration-200 capitalize"
          >
            {portal} Portal
          </button>
        ))}
      </div>
    </div>
  );
};

export default PortalSelector;