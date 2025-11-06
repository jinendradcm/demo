// src/components/auth/TwoFactorForm.jsx
import React, { useState, useRef, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";
import { useAuth } from "../../contexts/AuthContext";
import { Shield, ArrowLeft, Smartphone, Zap, Sparkles, ChevronRight } from "lucide-react";
 
const TwoFactorForm = ({ authData, onBack }) => {
  const [token, setToken] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const { verify2fa, error } = useAuth();
  const inputRefs = useRef([]);
 
  // Auto-submit when all 6 digits are filled
  useEffect(() => {
    const allFilled = token.every(digit => digit !== "");
    if (allFilled) {
      handleAutoSubmit();
    }
  }, [token]);
 
  const handleAutoSubmit = async () => {
    setIsLoading(true);
 
    try {
      const fullToken = token.join("");
      await verify2fa(authData.user_id, fullToken);
    } catch (err) {
      console.error("2FA verification error:", err);
      // Don't clear the token on error, let user correct it
    } finally {
      setIsLoading(false);
    }
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleAutoSubmit();
  };
 
  const handleChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newToken = [...token];
      newToken[index] = value;
      setToken(newToken);
 
      // Auto-focus next input
      if (value && index < 5) {
        inputRefs.current[index + 1].focus();
      }
    }
  };
 
  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !token[index] && index > 0) {
      // Move to previous input on backspace if current is empty
      inputRefs.current[index - 1].focus();
    }
  };
 
  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const newToken = [...token];
   
    pasteData.split("").forEach((char, index) => {
      if (index < 6) {
        newToken[index] = char;
      }
    });
   
    setToken(newToken);
   
    // Focus the next empty input or the last one
    const nextEmptyIndex = newToken.findIndex(val => val === "");
    const focusIndex = nextEmptyIndex === -1 ? 5 : Math.min(nextEmptyIndex, 5);
    if (inputRefs.current[focusIndex]) {
      inputRefs.current[focusIndex].focus();
    }
  };
 
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 overflow-hidden p-4 fixed inset-0">
     
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-[0.02] animate-grid-flow">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(#3b82f6 1px, transparent 1px),
                             linear-gradient(90deg, #3b82f6 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }} />
        </div>
 
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-400/30 rounded-full animate-particle-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 15 + 10}s`,
            }}
          />
        ))}
 
        {/* Pulsing Waves */}
        {[...Array(4)].map((_, i) => (
          <div
            key={`wave-${i}`}
            className="absolute border-2 border-blue-300/15 rounded-full animate-wave-pulse"
            style={{
              width: 100 + i * 120,
              height: 100 + i * 120,
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              animationDelay: `${i * 0.8}s`,
            }}
          />
        ))}
 
        {/* Floating Shapes */}
        {[...Array(8)].map((_, i) => (
          <div
            key={`shape-${i}`}
            className={`absolute opacity-15 bg-gradient-to-r from-blue-400 to-cyan-400 ${
              i % 3 === 0 ? 'rounded-lg animate-float-diagonal' :
              i % 3 === 1 ? 'rounded-full animate-float-spiral' :
              'animate-float-bounce'
            }`}
            style={{
              width: Math.random() * 60 + 20,
              height: Math.random() * 60 + 20,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
            }}
          />
        ))}
      </div>
 
      {/* Smaller Card with Blue Outline */}
      <div className="bg-white/95 backdrop-blur-sm p-6 rounded-xl w-full max-w-xs border-2 border-blue-300 shadow-lg relative z-10">
        {/* Multi-layer Glow Effects */}
        <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl blur-xl opacity-20 animate-glow-pulse"></div>
       
        {/* Main Card */}
        <div className="relative">
          {/* Header with Icon */}
          <div className="text-center mb-6">
            <div className="relative inline-flex items-center justify-center w-16 h-16 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-white/80 mb-4 transform group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-xl blur-lg opacity-30 animate-pulse-glow"></div>
              <Shield className="w-8 h-8 text-blue-600 animate-icon-dance" />
              <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-yellow-400 animate-sparkle-pulse" />
              {/* Floating particles around logo */}
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1.5 h-1.5 bg-blue-400 rounded-full animate-orbital-rotate"
                  style={{
                    animationDelay: `${i * 0.3}s`,
                    animationDuration: `${2 + i * 0.5}s`,
                  }}
                />
              ))}
            </div>
            <h1 className="text-xl font-bold text-gray-800 mb-2 bg-gradient-to-r from-gray-800 via-blue-600 to-cyan-600 bg-clip-text text-transparent animate-text-shimmer">
              Verification Code
            </h1>
            <p className="text-gray-600 text-sm animate-fade-in-up">
              Enter the 6-digit code from your authenticator app
            </p>
           
            {/* Auto-verify status */}
            {token.every(digit => digit !== "") && (
              <div className="mt-2 text-xs text-blue-600 font-medium animate-fade-in-up flex items-center justify-center">
                <div className="w-2 h-2 bg-blue-600 rounded-full mr-2 animate-pulse"></div>
                Auto-verifying...
              </div>
            )}
           
            {/* Enhanced Animated Divider */}
            <div className="flex justify-center mt-3">
              <div className="h-1 w-12 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 rounded-full animate-gradient-shift"></div>
            </div>
          </div>
 
          {/* QR Code Section */}
          {authData.qr && (
            <div className="text-center mb-4 p-3 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-200/50 group transition-all duration-500">
              <div className="inline-flex flex-col items-center">
                <div className="inline-flex items-center text-xs text-gray-700 mb-2 bg-white/80 px-2 py-1 rounded-full border border-blue-200">
                  <Smartphone className="w-3 h-3 mr-1 text-blue-500" />
                  Scan with authenticator app
                </div>
                <div className="inline-flex items-center justify-center p-2 bg-white rounded-lg border border-blue-200 shadow-md transform group-hover:scale-105 transition-all duration-500">
                  <QRCodeSVG value={authData.otpauth_url} size={120} />
                </div>
                <Zap className="absolute -top-1 -right-1 w-4 h-4 text-yellow-500 opacity-0 group-hover:opacity-100 transform group-hover:scale-125 transition-all duration-300 animate-zap-spark" />
              </div>
            </div>
          )}
 
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-xs font-medium animate-fade-in-up backdrop-blur-sm">
                {error}
              </div>
            )}
 
            {/* 6-Digit OTP Boxes */}
            <div className="animate-fade-slide-up">
              <label className="block text-xs font-semibold text-gray-700 mb-3 text-center">
                Enter 6-digit verification code
              </label>
              <div className="flex justify-center space-x-2">
                {token.map((digit, index) => (
                  <div key={index} className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-md blur opacity-0 group-hover:opacity-30 transition-all duration-300"></div>
                    <input
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      value={digit}
                      onChange={(e) => handleChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={handlePaste}
                      maxLength={1}
                      required
                      disabled={isLoading}
                      className="relative w-10 h-10 border-2 border-blue-200/70 bg-white/90 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent text-center text-base font-bold text-gray-800 shadow-md transition-all duration-300 hover:border-blue-300 hover:shadow-lg hover:scale-105 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                    {digit && (
                      <div className="absolute inset-0 border-2 border-blue-400 rounded-lg animate-pulse-glow pointer-events-none"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
 
            {/* Buttons */}
            <div className="flex space-x-2 pt-3 animate-fade-slide-up delay-100">
              <button
                type="button"
                onClick={onBack}
                disabled={isLoading}
                className="flex-1 py-3 px-3 border-2 border-gray-300/80 rounded-lg text-xs font-semibold text-gray-700 bg-white/90 hover:bg-gray-50 hover:border-gray-400 hover:shadow-md transform hover:scale-105 transition-all duration-300 flex items-center justify-center backdrop-blur-sm group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-3 h-3 mr-1 group-hover:-translate-x-0.5 transition-transform duration-300" />
                Back
              </button>
              <button
                type="submit"
                disabled={isLoading || token.some(digit => digit === "")}
                className="flex-1 py-3 px-3 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 flex items-center justify-center shadow-md hover:shadow-lg relative overflow-hidden group backdrop-blur-sm"
              >
                {/* Button Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
               
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1"></div>
                    Verifying...
                  </>
                ) : (
                  <>
                    Verify
                    <ChevronRight className="w-3 h-3 ml-1 group-hover:translate-x-0.5 transition-transform duration-300" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
 
      {/* Enhanced custom animations */}
      <style jsx>{`
        @keyframes grid-flow {
          0% { transform: translateX(0) translateY(0); }
          100% { transform: translateX(-50px) translateY(-50px); }
        }
        @keyframes particle-float {
          0%, 100% { transform: translateY(0px) translateX(0px) opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-120px) translateX(40px) opacity: 0; }
        }
        @keyframes wave-pulse {
          0% { transform: translate(-50%, -50%) scale(0.8); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(1.5); opacity: 0; }
        }
        @keyframes float-diagonal {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(20px, -25px) rotate(180deg); }
        }
        @keyframes float-spiral {
          0%, 100% { transform: translate(0, 0) scale(1) rotate(0deg); }
          50% { transform: translate(15px, -20px) scale(1.2) rotate(180deg); }
        }
        @keyframes float-bounce {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes orbital-rotate {
          0% { transform: rotate(0deg) translateX(15px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(15px) rotate(-360deg); }
        }
        @keyframes sparkle-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.2); }
        }
        @keyframes text-shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes glow-pulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
        @keyframes icon-dance {
          0%, 100% { transform: scale(1) rotate(0deg); }
          25% { transform: scale(1.05) rotate(3deg); }
          50% { transform: scale(1.1) rotate(0deg); }
          75% { transform: scale(1.05) rotate(-3deg); }
        }
        @keyframes zap-spark {
          0%, 100% { opacity: 1; transform: scale(1.25); }
          50% { opacity: 0.8; transform: scale(1.5); }
        }
        @keyframes fade-slide-up {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
 
        .animate-grid-flow { animation: grid-flow 30s linear infinite; }
        .animate-particle-float { animation: particle-float 20s ease-in-out infinite; }
        .animate-wave-pulse { animation: wave-pulse 3s ease-out infinite; }
        .animate-float-diagonal { animation: float-diagonal 12s ease-in-out infinite; }
        .animate-float-spiral { animation: float-spiral 15s ease-in-out infinite; }
        .animate-float-bounce { animation: float-bounce 8s ease-in-out infinite; }
        .animate-orbital-rotate { animation: orbital-rotate 3s linear infinite; }
        .animate-sparkle-pulse { animation: sparkle-pulse 2s ease-in-out infinite; }
        .animate-text-shimmer {
          animation: text-shimmer 3s ease-in-out infinite;
          background-size: 200% auto;
        }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out 0.5s both; }
        .animate-gradient-shift {
          animation: gradient-shift 3s ease infinite;
          background-size: 200% 200%;
        }
        .animate-glow-pulse { animation: glow-pulse 2s ease-in-out infinite; }
        .animate-icon-dance { animation: icon-dance 2s ease-in-out infinite; }
        .animate-zap-spark { animation: zap-spark 0.8s ease-in-out infinite; }
        .animate-fade-slide-up { animation: fade-slide-up 0.5s ease-out both; }
        .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
 
        .delay-100 { animation-delay: 100ms !important; }
 
        /* Prevent any scrolling */
        html, body, #root {
          height: 100%;
          margin: 0;
          padding: 0;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};
 
export default TwoFactorForm;
 