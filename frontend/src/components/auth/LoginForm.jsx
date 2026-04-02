// src/components/auth/LoginForm.jsx
import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "../../contexts/AuthContext";
import {
  Mail,
  Lock,
  X,
  CheckCircle,
  Fingerprint,
  Shield,
  Smartphone,
  ChevronRight,
  ArrowLeft,
  Eye,
  EyeOff,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

const LoginForm = ({ onSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showContactAdmin, setShowContactAdmin] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [show2FA, setShow2FA] = useState(false);
  const [authData, setAuthData] = useState(null);
  const { login, verify2fa, error } = useAuth();
  const inputRefs = useRef([]);
  const [token, setToken] = useState(["", "", "", "", "", ""]);
  const [showPassword, setShowPassword] = useState(false);

  // Check for existing refresh token and attempt auto-login
  useEffect(() => {
    attemptAutoLogin();

    // Load saved credentials
    const savedRememberMe = localStorage.getItem("rememberMe") === "true";
    if (savedRememberMe) {
      const savedEmail = localStorage.getItem("rememberedEmail");
      const savedPassword = localStorage.getItem("rememberedPassword");
      if (savedEmail && savedPassword) {
        setEmail(savedEmail);
        setPassword(savedPassword);
        setRememberMe(true);
        setSuccessMessage(
          "Your saved login details have been loaded automatically.",
        );
        setShowSuccessPopup(true);
        setTimeout(() => setShowSuccessPopup(false), 3000);
      }
    }
  }, []);

  // Attempt auto-login using refresh token
  const attemptAutoLogin = async () => {
    const refreshToken = localStorage.getItem("refreshToken");
    const tokenExpiry = localStorage.getItem("tokenExpiry");

    if (!refreshToken || !tokenExpiry) return;

    // Check if token is still valid (not expired)
    const now = new Date().getTime();
    if (now > parseInt(tokenExpiry)) {
      clearTokensFromStorage();
      return;
    }

    try {
      setIsLoading(true);
      const response = await fetch("/api/auth/refresh", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ refreshToken }),
      });

      if (response.ok) {
        const data = await response.json();
        storeTokens(data.accessToken, data.refreshToken, data.expiresIn);
        onSuccess(data);

        setSuccessMessage("Auto-login successful! Welcome back.");
        setShowSuccessPopup(true);
      } else {
        clearTokensFromStorage();
      }
    } catch (error) {
      console.error("Auto-login failed:", error);
      clearTokensFromStorage();
    } finally {
      setIsLoading(false);
    }
  };

  // Store tokens in secure storage
  const storeTokens = (accessToken, refreshToken, expiresIn) => {
    try {
      const expiryTime = new Date().getTime() + expiresIn * 1000;
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("tokenExpiry", expiryTime.toString());
    } catch (error) {
      console.error("Error storing tokens:", error);
    }
  };

  // Clear all tokens from storage
  const clearTokensFromStorage = () => {
    try {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("tokenExpiry");
    } catch (error) {
      console.error("Error clearing tokens:", error);
    }
  };

  // Save credentials to browser storage
  const saveCredentialsToStorage = (email, password) => {
    try {
      localStorage.setItem("rememberedEmail", email);
      localStorage.setItem("rememberedPassword", password);
      localStorage.setItem("rememberMe", "true");
      localStorage.setItem("credentialsSavedAt", new Date().toISOString());
    } catch (error) {
      console.error("Error saving credentials to storage:", error);
    }
  };

  // Clear credentials from browser storage
  const clearCredentialsFromStorage = () => {
    try {
      localStorage.removeItem("rememberedEmail");
      localStorage.removeItem("rememberedPassword");
      localStorage.removeItem("rememberMe");
      localStorage.removeItem("credentialsSavedAt");
    } catch (error) {
      console.error("Error clearing credentials from storage:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await login(email, password);

      // Check if 2FA is required
      if (response.requires_2fa) {
        setAuthData(response);
        setShow2FA(true);
        return;
      }

      // Store tokens if provided in response
      if (response.accessToken && response.refreshToken && response.expiresIn) {
        storeTokens(
          response.accessToken,
          response.refreshToken,
          response.expiresIn,
        );
        setSuccessMessage("Session secured with automatic token refresh!");
        setShowSuccessPopup(true);
      }

      // Only save credentials after successful login
      if (rememberMe && email && password) {
        saveCredentialsToStorage(email, password);
        setSuccessMessage(
          "Your login details have been saved! You will be automatically logged in next time.",
        );
        setShowSuccessPopup(true);
        setTimeout(() => setShowSuccessPopup(false), 5000);
      } else if (!rememberMe) {
        clearCredentialsFromStorage();
      }

      onSuccess(response);
    } catch (err) {
      console.error("Login error:", err);
      clearTokensFromStorage();
    } finally {
      setIsLoading(false);
    }
  };

  const handle2FASubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const fullToken = token.join("");
      const response = await verify2fa(authData.user_id, fullToken);

      // Store tokens if provided in response
      if (response.accessToken && response.refreshToken && response.expiresIn) {
        storeTokens(
          response.accessToken,
          response.refreshToken,
          response.expiresIn,
        );
      }

      // Only save credentials after successful login
      if (rememberMe && email && password) {
        saveCredentialsToStorage(email, password);
      }

      onSuccess(response);
    } catch (err) {
      console.error("2FA verification error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleContactAdmin = async () => {
    console.log("Contact administrator - sending email");
    setSuccessMessage(
      "Your account request has been sent to the administrator! They will contact you soon.",
    );
    setShowSuccessPopup(true);
    setShowContactAdmin(false);
  };

  const handleRememberMeChange = async (checked) => {
    setRememberMe(checked);
    if (!checked) {
      clearCredentialsFromStorage();
      const savedEmail = localStorage.getItem("rememberedEmail");
      const savedPassword = localStorage.getItem("rememberedPassword");
      if (!savedEmail && !savedPassword) {
        setEmail("");
        setPassword("");
      }
      setSuccessMessage("Your saved login details have been removed.");
      setShowSuccessPopup(true);
      setTimeout(() => setShowSuccessPopup(false), 3000);
    }
  };

  // Manual token refresh function
  const manualRefreshToken = async () => {
    const refreshToken = localStorage.getItem("refreshToken");
    if (!refreshToken) {
      setSuccessMessage("No refresh token available. Please login again.");
      setShowSuccessPopup(true);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/refresh", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ refreshToken }),
      });

      if (response.ok) {
        const data = await response.json();
        storeTokens(data.accessToken, data.refreshToken, data.expiresIn);
        setSuccessMessage("Session refreshed successfully!");
        setShowSuccessPopup(true);
      } else {
        throw new Error("Token refresh failed");
      }
    } catch (error) {
      console.error("Token refresh error:", error);
      setSuccessMessage("Failed to refresh session. Please login again.");
      setShowSuccessPopup(true);
      clearTokensFromStorage();
    } finally {
      setIsLoading(false);
    }
  };

  const handleTokenChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newToken = [...token];
      newToken[index] = value;
      setToken(newToken);

      if (value && index < 5) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleTokenKeyDown = (index, e) => {
    if (e.key === "Backspace" && !token[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleTokenPaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    const newToken = [...token];

    pasteData.split("").forEach((char, index) => {
      if (index < 6) {
        newToken[index] = char;
      }
    });

    setToken(newToken);

    const nextEmptyIndex = newToken.findIndex((val) => val === "");
    const focusIndex = nextEmptyIndex === -1 ? 5 : Math.min(nextEmptyIndex, 5);
    if (inputRefs.current[focusIndex]) {
      inputRefs.current[focusIndex].focus();
    }
  };

  // Check if user has active tokens
  const hasActiveTokens = () => {
    const refreshToken = localStorage.getItem("refreshToken");
    const tokenExpiry = localStorage.getItem("tokenExpiry");

    if (!refreshToken || !tokenExpiry) return false;

    const now = new Date().getTime();
    return now <= parseInt(tokenExpiry);
  };

  const PopupModal = ({
    isOpen,
    onClose,
    title,
    children,
    showCloseButton = true,
  }) => {
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl shadow-2xl max-w-md w-full transform transition-all duration-200 scale-100">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">{title}</h2>
            {showCloseButton && (
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                disabled={isLoading}
              >
                <X className="h-6 w-6" />
              </button>
            )}
          </div>
          <div className="p-6">{children}</div>
        </div>
      </div>
    );
  };

  const SuccessPopup = ({ isOpen, message, onClose }) => {
    if (!isOpen) return null;

    return (
      <div className="fixed top-4 right-4 bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-xl shadow-lg z-50 max-w-sm animate-in slide-in-from-right duration-300">
        <div className="flex items-start space-x-3">
          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold text-sm mb-1">Success!</p>
            <p className="text-sm">{message}</p>
          </div>
          <button
            onClick={onClose}
            className="text-green-400 hover:text-green-600 transition-colors duration-200 flex-shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  };

  if (show2FA) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200 p-4">
        <div className="w-full max-w-[400px] bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
          {/* Main Card */}
          <div className="relative">
            {/* Header with Icon */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-50 rounded-2xl mb-4 text-indigo-600">
                <Shield className="w-8 h-8" />
              </div>
              <h1 className="text-2xl font-semibold text-gray-900 mb-2">
                Verification Code
              </h1>
              <p className="text-gray-500 text-sm">
                Enter the 6-digit code from your authenticator app
              </p>
            </div>

            {/* QR Code Section */}
            {authData?.qr && (
              <div className="text-center mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
                <div className="inline-flex flex-col items-center">
                  <div className="inline-flex items-center text-xs font-medium text-gray-600 mb-3 bg-white px-3 py-1.5 rounded-full border border-gray-200">
                    <Smartphone className="w-3.5 h-3.5 mr-1.5 text-indigo-500" />
                    Scan with authenticator app
                  </div>
                  <div className="inline-flex items-center justify-center p-3 bg-white rounded-xl border border-gray-200 shadow-sm">
                    <QRCodeSVG value={authData.otpauth_url} size={140} />
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handle2FASubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm border border-red-100">
                  {error}
                </div>
              )}

              {/* 6-Digit OTP Boxes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3 text-center">
                  Enter 6-digit verification code
                </label>
                <div className="flex justify-center gap-2">
                  {token.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      value={digit}
                      onChange={(e) => handleTokenChange(index, e.target.value)}
                      onKeyDown={(e) => handleTokenKeyDown(index, e)}
                      onPaste={handleTokenPaste}
                      maxLength={1}
                      required
                      className="w-12 h-14 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent text-center text-xl font-semibold text-gray-900 shadow-sm transition-shadow"
                    />
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShow2FA(false)}
                  className="flex-1 py-2.5 px-4 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isLoading || token.some((digit) => digit === "")}
                  className="flex-[2] py-2.5 px-4 border border-transparent rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 transition-colors shadow-sm flex items-center justify-center"
                >
                  {isLoading ? "Verifying..." : "Verify Identity"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen w-full flex items-center justify-center  p-4">
        <div className="w-full max-w-[400px] bg-white rounded-2xl shadow-lg border border-gray-200 p-8 relative z-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="text-center mb-6">
              <div className="flex flex-col items-center gap-3">
                {/* Logo */}
                <img
                  src="/image_old.png"
                  className="w-24 h-24 object-contain"
                  alt="DEMANDCURVE MARKETING"
                />

                {/* Heading */}
                <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                  {hasActiveTokens() ? "Welcome Back!" : "Welcome Back"}
                </h1>

                {/* Subtext */}
                <p className="text-sm text-gray-500 leading-relaxed max-w-[260px]">
                  {hasActiveTokens()
                    ? "Your secure session is active"
                    : "Sign in to continue to your dashboard"}
                </p>
              </div>
            </div>
          </div>

          {/* Token Status Indicator */}
          {hasActiveTokens() && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                <span className="font-medium">Secure session active</span>
              </div>
              <button
                onClick={manualRefreshToken}
                disabled={isLoading}
                className="text-green-700 hover:text-green-800 font-medium text-sm underline transition-colors disabled:opacity-50"
              >
                Refresh
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-shadow text-sm text-gray-900 placeholder-gray-400 shadow-sm"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-shadow text-sm text-gray-900 placeholder-gray-400 shadow-sm"
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
                  disabled={isLoading}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => handleRememberMeChange(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600 transition-colors disabled:opacity-50"
                  disabled={isLoading}
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors select-none">
                  Remember me
                </span>
              </label>

              <button
                type="button"
                className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                disabled={isLoading}
              >
                Forgot password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors mt-2"
            >
              {isLoading && (
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white"></div>
              )}
              {isLoading ? "Signing in..." : "Log In"}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-500">
              Don't have an account?{" "}
              <button
                type="button"
                onClick={() => setShowContactAdmin(true)}
                className="font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                disabled={isLoading}
              >
                Contact administrator
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Contact Administrator Popup */}
      <PopupModal
        isOpen={showContactAdmin}
        onClose={() => setShowContactAdmin(false)}
        title="Contact Administrator"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            You need an administrator to create an account for you. Please
            contact your system administrator with the following information:
          </p>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <strong>Email:</strong> ashraf.ali@endbounce.com
            </p>
          </div>
        </div>
      </PopupModal>

      {/* Success Popup (Fallback) */}
      <SuccessPopup
        isOpen={showSuccessPopup}
        message={successMessage}
        onClose={() => setShowSuccessPopup(false)}
      />
    </>
  );
};

export default LoginForm;
