// pages/Login.jsx
import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import LoginForm from '../components/auth/LoginForm';
import TwoFactorForm from '../components/auth/TwoFactorForm';
import PortalSelector from '../components/auth/PortalSelector';

const Login = () => {
  const [authData, setAuthData] = useState(null);
  const [portalSelected, setPortalSelected] = useState(false);
  const { user } = useAuth();

  // If user is already logged in, redirect to dashboard
  if (user && portalSelected) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleLoginSuccess = (response) => {
    if (response.two_factor_required) {
      setAuthData(response);
    } else {
      // For users without 2FA, show portal selector
      setAuthData(response);
    }
  };

  const handlePortalSelect = (portal) => {
    // Store the selected portal preference
    localStorage.setItem('selected_portal', portal);
    setPortalSelected(true);
  };

  const handleBackToLogin = () => {
    setAuthData(null);
  };

  if (user && !portalSelected) {
    return <PortalSelector user={user} onSelect={handlePortalSelect} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Apollo-like Company & User Data Platform
          </p>
        </div>
        
        {authData?.two_factor_required ? (
          <TwoFactorForm 
            authData={authData} 
            onBack={handleBackToLogin} 
          />
        ) : (
          <LoginForm onSuccess={handleLoginSuccess} />
        )}
      </div>
    </div>
  );
};

export default Login; 