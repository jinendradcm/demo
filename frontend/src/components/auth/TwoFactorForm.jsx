// src/components/auth/TwoFactorForm.jsx
import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react'; // Changed from default import to named import
import { useAuth } from '../../contexts/AuthContext';

const TwoFactorForm = ({ authData, onBack }) => {
  const [token, setToken] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { verify2fa, error } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await verify2fa(authData.user_id, token);
      // The context will handle the redirect after successful verification
    } catch (err) {
      console.error('2FA verification error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-lg font-medium text-gray-900 mb-4">Two-Factor Authentication</h2>
      
      {authData.qr && (
        <div className="mb-6 text-center">
          <p className="text-sm text-gray-600 mb-2">
            Scan this QR code with your authenticator app
          </p>
          <div className="inline-block p-2 bg-white rounded">
            <QRCodeSVG value={authData.otpauth_url} size={200} /> {/* Changed to QRCodeSVG */}
          </div>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}
        
        <div>
          <label htmlFor="token" className="block text-sm font-medium text-gray-700">
            Verification Code
          </label>
          <input
            id="token"
            type="text"
            value={token}
            onChange={(e) => setToken(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="Enter 6-digit code"
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-center text-xl tracking-widest"
          />
        </div>
        
        <div className="flex space-x-3">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Back
          </button>
          <button
            type="submit"
            disabled={isLoading || token.length !== 6}
            className="flex-1 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {isLoading ? 'Verifying...' : 'Verify'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TwoFactorForm;