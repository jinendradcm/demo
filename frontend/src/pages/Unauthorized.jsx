import React from 'react';
import { Link } from 'react-router-dom';

const Unauthorized = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-red-600 mb-4">401 - Unauthorized</h1>
        <p className="text-gray-600 mb-4">You don't have permission to access this page.</p>
        <Link 
          to="/portal-select" 
          className="text-blue-600 hover:text-blue-800 underline"
        >
          Go back to portal selection
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;