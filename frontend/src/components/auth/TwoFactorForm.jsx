// src/components/auth/TwoFactorForm.jsx
import React, { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { useAuth } from "../../contexts/AuthContext";
import { Shield, ArrowLeft, Smartphone } from "lucide-react";

const TwoFactorForm = ({ authData, onBack }) => {
  const [token, setToken] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { verify2fa, error } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await verify2fa(authData.user_id, token);
    } catch (err) {
      console.error("2FA verification error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-8">
      <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-8 rounded-2xl">
        <div className="bg-white w-full max-w-sm rounded-xl shadow-lg border border-blue-100 p-6">
        {/* Header with Icon */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 rounded-xl border border-blue-100 mb-3">
            <Shield className="w-6 h-6 text-blue-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-1">
            Verification Code
          </h2>
          <p className="text-sm text-gray-600">
            Enter the 6-digit code from your authenticator app
          </p>
        </div>

        {/* QR Code Section */}
        {authData.qr && (
          <div className="mb-5 text-center p-3 bg-blue-50 rounded-lg border border-blue-100">
            <div className="inline-flex items-center text-xs text-gray-700 mb-2">
              <Smartphone className="w-3 h-3 mr-1 text-blue-600" />
              Scan with authenticator app
            </div>
            <div className="inline-block p-2 bg-white rounded border border-blue-200">
              <QRCodeSVG value={authData.otpauth_url} size={90} />
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-xs font-medium">
              {error}
            </div>
          )}

          {/* Code Input */}
          <div>
            <label htmlFor="token" className="block text-xs font-medium text-gray-700 mb-2">
              Enter 6-digit code
            </label>
            <input
              id="token"
              type="text"
              value={token}
              onChange={(e) =>
                setToken(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="000000"
              required
              className="w-full px-4 py-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-lg tracking-widest font-medium text-gray-800 placeholder-gray-400 bg-blue-50"
            />
          </div>

          {/* Buttons */}
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 py-2.5 px-4 border border-blue-200 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 flex items-center justify-center"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back
            </button>
            <button
              type="submit"
              disabled={isLoading || token.length !== 6}
              className="flex-1 py-2.5 px-4 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1"></div>
                  Verifying...
                </>
              ) : (
                "Verify Code"
              )}
            </button>
          </div>
        </form>

        {/* Footer Note */}
        <div className="text-center mt-4 pt-4 border-t border-blue-100">
          <p className="text-xs text-gray-500">
            Using Google Authenticator, Authy, or similar
          </p>
        </div>
              </div>
      </div>
    </div>
  );
};

export default TwoFactorForm;