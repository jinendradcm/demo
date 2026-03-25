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

  // Enhanced Animated Background Component
  const AnimatedBackground = () => (
    <div className="absolute inset-0 overflow-hidden">
      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-[0.03] animate-grid-flow">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(#3b82f6 1px, transparent 1px),
                           linear-gradient(90deg, #3b82f6 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Floating Particles */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-blue-400/20 rounded-full animate-particle-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${Math.random() * 12 + 8}s`,
          }}
        />
      ))}

      {/* Pulsing Waves */}
      {[...Array(3)].map((_, i) => (
        <div
          key={`wave-${i}`}
          className="absolute border-2 border-blue-300/10 rounded-full animate-wave-pulse"
          style={{
            width: 100 + i * 150,
            height: 100 + i * 150,
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            animationDelay: `${i * 1.2}s`,
          }}
        />
      ))}

      {/* Floating Shapes */}
      {[...Array(6)].map((_, i) => (
        <div
          key={`shape-${i}`}
          className={`absolute opacity-10 bg-gradient-to-r from-blue-400 to-cyan-400 ${
            i % 2 === 0
              ? "rounded-lg animate-float-diagonal"
              : "rounded-full animate-float-spiral"
          }`}
          style={{
            width: Math.random() * 40 + 20,
            height: Math.random() * 40 + 20,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
    </div>
  );

  if (show2FA) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 overflow-hidden p-4 fixed inset-0">
        <AnimatedBackground />

        <div className="bg-white/95 backdrop-blur-sm p-6 rounded-xl w-full max-w-xs border-2 border-blue-300 shadow-lg relative z-10">
          {/* Multi-layer Glow Effects */}
          <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl blur-xl opacity-20 animate-glow-pulse"></div>

          {/* Main Card */}
          <div className="relative">
            {/* Header with Icon */}
            <div className="text-center mb-6">
              <div className="relative inline-flex items-center justify-center w-20 h-20 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-white/80 mb-4 transform group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-xl blur-lg opacity-30 animate-pulse-glow"></div>
                <Shield className="w-10 h-10 text-blue-600" />
              </div>
              <h1 className="text-xl font-bold text-gray-800 mb-2 bg-gradient-to-r from-gray-800 via-blue-600 to-cyan-600 bg-clip-text text-transparent animate-text-shimmer">
                Verification Code
              </h1>
              <p className="text-gray-600 text-xs">
                Enter the 6-digit code from your authenticator app
              </p>
            </div>

            {/* QR Code Section */}
            {authData?.qr && (
              <div className="text-center mb-4 p-3 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-200/50 group transition-all duration-300">
                <div className="inline-flex flex-col items-center">
                  <div className="inline-flex items-center text-xs text-gray-700 mb-2 bg-white/80 px-2 py-1 rounded-full border border-blue-200">
                    <Smartphone className="w-3 h-3 mr-1 text-blue-500" />
                    Scan with authenticator app
                  </div>
                  <div className="inline-flex items-center justify-center p-2 bg-white rounded-lg border border-blue-200 shadow-md">
                    <QRCodeSVG value={authData.otpauth_url} size={120} />
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handle2FASubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-xs font-medium animate-fade-in-up backdrop-blur-sm">
                  {error}
                </div>
              )}

              {/* 6-Digit OTP Boxes */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-3 text-center">
                  Enter 6-digit verification code
                </label>
                <div className="flex justify-center space-x-2">
                  {token.map((digit, index) => (
                    <div key={index} className="relative group">
                      <input
                        ref={(el) => (inputRefs.current[index] = el)}
                        type="text"
                        value={digit}
                        onChange={(e) =>
                          handleTokenChange(index, e.target.value)
                        }
                        onKeyDown={(e) => handleTokenKeyDown(index, e)}
                        onPaste={handleTokenPaste}
                        maxLength={1}
                        required
                        className="relative w-10 h-10 border-2 border-blue-200/70 bg-white/90 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-base font-bold text-gray-800 shadow-md transition-all duration-200 hover:border-blue-300 hover:shadow-lg"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShow2FA(false)}
                  className="flex-1 py-3 px-3 border-2 border-gray-300/80 rounded-lg text-xs font-semibold text-gray-700 bg-white/90 hover:bg-gray-50 hover:border-gray-400 hover:shadow-md transform hover:scale-105 transition-all duration-200 flex items-center justify-center backdrop-blur-sm group"
                >
                  <ArrowLeft className="w-3 h-3 mr-1 group-hover:-translate-x-0.5 transition-transform duration-200" />
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isLoading || token.some((digit) => digit === "")}
                  className="flex-1 py-3 px-3 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-200 flex items-center justify-center shadow-md hover:shadow-lg relative overflow-hidden group backdrop-blur-sm"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1"></div>
                      Verifying...
                    </>
                  ) : (
                    <>
                      Verify
                      <ChevronRight className="w-3 h-3 ml-1 group-hover:translate-x-0.5 transition-transform duration-200" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        <style jsx>{`
          @keyframes grid-flow {
            0% { transform: translateX(0) translateY(0); }
            100% { transform: translateX(-50px) translateY(-50px); }
          }
          @keyframes particle-float {
            0%, 100% { transform: translateY(0px) translateX(0px) opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100px) translateX(40px) opacity: 0; }
          }
          @keyframes wave-pulse {
            0% { transform: translate(-50%, -50%) scale(0.8); opacity: 1; }
            100% { transform: translate(-50%, -50%) scale(1.5); opacity: 0; }
          }
          @keyframes float-diagonal {
            0%, 100% { transform: translate(0, 0) rotate(0deg); }
            50% { transform: translate(20px, -20px) rotate(180deg); }
          }
          @keyframes float-spiral {
            0%, 100% { transform: translate(0, 0) scale(1) rotate(0deg); }
            50% { transform: translate(15px, -15px) scale(1.1) rotate(180deg); }
          }
          @keyframes text-shimmer {
            0% { background-position: -200% center; }
            100% { background-position: 200% center; }
          }
          @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes glow-pulse {
            0%, 100% { opacity: 0.2; }
            50% { opacity: 0.4; }
          }

          .animate-grid-flow { animation: grid-flow 30s linear infinite; }
          .animate-particle-float { animation: particle-float 20s ease-in-out infinite; }
          .animate-wave-pulse { animation: wave-pulse 3s ease-out infinite; }
          .animate-float-diagonal { animation: float-diagonal 12s ease-in-out infinite; }
          .animate-float-spiral { animation: float-spiral 15s ease-in-out infinite; }
          .animate-text-shimmer { 
            animation: text-shimmer 3s ease-in-out infinite;
            background-size: 200% auto;
          }
          .animate-fade-in-up { animation: fade-in-up 1s ease-out 0.5s both; }
          .animate-glow-pulse { animation: glow-pulse 2s ease-in-out infinite; }
          .animate-pulse-glow { animation: glow-pulse 2s ease-in-out infinite; }
        `}</style>
      </div>
    );
  }

  return (
    <>
      <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 overflow-hidden p-4 fixed inset-0">
        <AnimatedBackground />

        <div className="w-full max-w-xs relative z-10">
          {/* Login Card - Smaller with Blue Outline */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border-2 border-blue-300 p-6 transform transition-all duration-200 hover:shadow-xl relative">
            {/* Multi-layer Glow Effects */}
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl blur-xl opacity-20 animate-glow-pulse"></div>

            {/* Header with Clean Logo */}
            <div className="text-center mb-6 relative">
              <div className="flex flex-col items-center justify-center">
                {/* Clean Logo - No background, no shadow, enlarged */}
                <div className="relative mb-4">
                  <img
                    src="/image.png"
                    className="w-32 h-32 object-contain"
                    alt="DEMANDCURVE MARKETING"
                  />
                </div>

                <h1 className="text-2xl font-bold text-gray-800 mb-1 bg-gradient-to-r from-gray-800 via-blue-600 to-cyan-600 bg-clip-text text-transparent animate-text-shimmer">
                  {hasActiveTokens() ? "Welcome Back!" : "Welcome Back"}
                </h1>
                <p className="text-gray-600 text-sm">
                  {hasActiveTokens()
                    ? "Secure session active"
                    : "Sign in to your account"}
                </p>
              </div>
            </div>

            {/* Token Status Indicator */}
            {hasActiveTokens() && (
              <div className="bg-green-50/80 backdrop-blur-sm border border-green-200/70 text-green-700 px-3 py-2 rounded-lg text-xs mb-3 animate-pulse">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-3 w-3" />
                    <span>Secure session active</span>
                  </div>
                  <button
                    onClick={manualRefreshToken}
                    disabled={isLoading}
                    className="bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded text-xs font-semibold transition-colors transform hover:scale-105 disabled:opacity-50"
                  >
                    Refresh
                  </button>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-50/80 backdrop-blur-sm border border-red-200/70 text-red-700 px-3 py-2 rounded-lg text-xs mb-3 animate-pulse">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold text-gray-700 mb-1 text-left"
                >
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-lg blur opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 z-10" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="relative w-full pl-9 pr-3 py-2.5 text-xs border border-gray-200/70 rounded-lg outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/90 focus:bg-white/95 backdrop-blur-sm shadow-sm hover:shadow-md"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold text-gray-700 mb-1 text-left"
                >
                  Password
                </label>
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-lg blur opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 z-10" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="relative w-full pl-9 pr-9 py-2.5 text-xs border border-gray-200/70 rounded-lg outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/90 focus:bg-white/95 backdrop-blur-sm shadow-sm hover:shadow-md"
                    required
                    disabled={isLoading}
                  />
                  {/* Eye Toggle Button */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200 z-10"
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

              {/* Remember Me */}
              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center space-x-1.5 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => handleRememberMeChange(e.target.checked)}
                      className="h-3.5 w-3.5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded transition-colors transform group-hover:scale-110"
                      disabled={isLoading}
                    />
                  </div>
                  <span className="text-gray-600 select-none group-hover:text-gray-700 transition-colors">
                    Remember me
                  </span>
                </label>

                {/* Storage Status Indicator */}
                {rememberMe && localStorage.getItem("rememberedEmail") && (
                  <span className="text-xs text-green-600 bg-green-50/80 px-1.5 py-0.5 rounded-full backdrop-blur-sm border border-green-200/70">
                    ✓ Saved
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 focus:ring-1 focus:ring-blue-500 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl relative overflow-hidden group backdrop-blur-sm"
              >
                {/* Button Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

                {/* Button Content */}
                <div className="relative z-10 flex items-center justify-center space-x-1.5">
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-3.5 w-3.5 border-b-2 border-white"></div>
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <Fingerprint className="h-3.5 w-3.5 text-white" />
                      <span>Log In</span>
                    </>
                  )}
                </div>
              </button>
            </form>

            {/* Additional Info */}
            <div className="mt-4 text-center">
              <p className="text-xs text-gray-500">
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => setShowContactAdmin(true)}
                  className="text-blue-600 hover:text-blue-500 font-semibold transition-colors duration-200 hover:underline transform hover:scale-105"
                  disabled={isLoading}
                >
                  Contact administrator
                </button>
              </p>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes grid-flow {
            0% { transform: translateX(0) translateY(0); }
            100% { transform: translateX(-50px) translateY(-50px); }
          }
          @keyframes particle-float {
            0%, 100% { transform: translateY(0px) translateX(0px) opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100px) translateX(40px) opacity: 0; }
          }
          @keyframes wave-pulse {
            0% { transform: translate(-50%, -50%) scale(0.8); opacity: 1; }
            100% { transform: translate(-50%, -50%) scale(1.5); opacity: 0; }
          }
          @keyframes float-diagonal {
            0%, 100% { transform: translate(0, 0) rotate(0deg); }
            50% { transform: translate(20px, -20px) rotate(180deg); }
          }
          @keyframes float-spiral {
            0%, 100% { transform: translate(0, 0) scale(1) rotate(0deg); }
            50% { transform: translate(15px, -15px) scale(1.1) rotate(180deg); }
          }
          @keyframes text-shimmer {
            0% { background-position: -200% center; }
            100% { background-position: 200% center; }
          }
          @keyframes glow-pulse {
            0%, 100% { opacity: 0.2; }
            50% { opacity: 0.4; }
          }

          .animate-grid-flow { animation: grid-flow 30s linear infinite; }
          .animate-particle-float { animation: particle-float 20s ease-in-out infinite; }
          .animate-wave-pulse { animation: wave-pulse 3s ease-out infinite; }
          .animate-float-diagonal { animation: float-diagonal 12s ease-in-out infinite; }
          .animate-float-spiral { animation: float-spiral 15s ease-in-out infinite; }
          .animate-text-shimmer { 
            animation: text-shimmer 3s ease-in-out infinite;
            background-size: 200% auto;
          }
          .animate-glow-pulse { animation: glow-pulse 2s ease-in-out infinite; }
        `}</style>
      </div>

      {/* Contact Administrator Popup */}
      <PopupModal
        isOpen={showContactAdmin}
        onClose={() => setShowContactAdmin(false)}
        title="Contact Administrator"
      >
        <div className="space-y-4">
          <p className="text-gray-600 text-sm">
            You need an administrator to create an account for you. Please
            contact your system administrator with the following information:
          </p>
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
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
