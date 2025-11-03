import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import LoadingSpinner from "../common/LoadingSpinner";
import { User, Shield, Crown, LogOut, ChevronRight, Sparkles, Zap, Globe, Menu, X } from "lucide-react";

const PortalSelector = () => {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [isExiting, setIsExiting] = useState(false);
  const [hoveredPortal, setHoveredPortal] = useState(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Helper to check if user has a role (supports both user.role and user.roles array)
  const hasUserRole = (roleName) => {
    if (!user) return false;
    if (user.role === roleName) return true;
    if (user.roles && Array.isArray(user.roles)) {
      return user.roles.includes(roleName);
    }
    return false;
  };

  // 🚀 Redirect normal user immediately
  useEffect(() => {
    if (user && hasUserRole('user') && !hasUserRole('admin') && !hasUserRole('superadmin')) {
      console.log('👤 Regular user detected, redirecting to user portal');
      localStorage.setItem("selected_portal", "user");
      navigate("/user/dashboard");
    }
  }, [user, navigate, hasUserRole]);

  // Redirect if no user
  useEffect(() => {
    if (!loading && !user) {
      navigate("/login");
    }
  }, [loading, user, navigate]);

  const handlePortalSelect = async (portal) => {
    setIsExiting(true);
    setIsMobileMenuOpen(false);
    await new Promise(resolve => setTimeout(resolve, 300));
    console.log(`📍 Selecting portal: ${portal}`);
    localStorage.setItem("selected_portal", portal);
    switch (portal) {
      case "admin":
        navigate("/admin/dashboard");
        break;
      case "superadmin":
        navigate("/superadmin/dashboard");
        break;
      case "user":
      default:
        navigate("/user/dashboard");
        break;
    }
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    await logout();
    navigate("/login");
  };

  const portalConfig = {
    user: {
      icon: <User className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "text-blue-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
      borderColor: "border-blue-200",
      hoverColor: "hover:from-blue-100 hover:to-cyan-100",
      gradient: "from-blue-500 to-cyan-500",
      description: "Access user features and personal workspace",
      role: "Standard Access",
      accentColor: "bg-gradient-to-r from-blue-400 to-cyan-400"
    },
    admin: {
      icon: <Shield className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "text-green-600",
      bgColor: "bg-gradient-to-br from-green-50 to-emerald-50",
      borderColor: "border-green-200",
      hoverColor: "hover:from-green-100 hover:to-emerald-100",
      gradient: "from-green-500 to-emerald-500",
      description: "Manage users and system configurations",
      role: "Administrator Access",
      accentColor: "bg-gradient-to-r from-green-400 to-emerald-400"
    },
    superadmin: {
      icon: <Crown className="w-5 h-5 sm:w-6 sm:h-6" />,
      color: "text-purple-600",
      bgColor: "bg-gradient-to-br from-purple-50 to-violet-50",
      borderColor: "border-purple-200",
      hoverColor: "hover:from-purple-100 hover:to-violet-100",
      gradient: "from-purple-500 to-violet-500",
      description: "Full system control and administration panel",
      role: "Super Administrator",
      accentColor: "bg-gradient-to-r from-purple-400 to-violet-400"
    }
  };

  // Show loading spinner
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-lg opacity-20 animate-pulse"></div>
          <LoadingSpinner size="large" />
        </div>
      </div>
    );
  }

  // Don't render anything if no user or if it's a regular user
  if (!user || (hasUserRole('user') && !hasUserRole('admin') && !hasUserRole('superadmin'))) {
    return null;
  }

  const availablePortals = [];
  if (hasUserRole('superadmin')) {
    availablePortals.push("user", "admin", "superadmin");
  } else if (hasUserRole('admin')) {
    availablePortals.push("user", "admin");
  }

  console.log('🎯 Portal Selector - User roles:', user.roles || user.role, 'Available portals:', availablePortals);

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 flex items-center justify-center p-4 relative overflow-hidden transition-all duration-500 ${isExiting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
      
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
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 sm:w-2 sm:h-2 bg-blue-400/30 rounded-full animate-particle-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 15 + 10}s`,
            }}
          />
        ))}

        {/* Pulsing Waves */}
        {[...Array(3)].map((_, i) => (
          <div
            key={`wave-${i}`}
            className="absolute border-2 border-blue-300/15 rounded-full animate-wave-pulse"
            style={{
              width: 80 + i * 100,
              height: 80 + i * 100,
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              animationDelay: `${i * 0.8}s`,
            }}
          />
        ))}

        {/* Floating Shapes */}
        {[...Array(6)].map((_, i) => (
          <div
            key={`shape-${i}`}
            className={`absolute opacity-15 bg-gradient-to-r from-blue-400 to-cyan-400 ${
              i % 3 === 0 ? 'rounded-lg animate-float-diagonal' : 
              i % 3 === 1 ? 'rounded-full animate-float-spiral' : 
              'animate-float-bounce'
            }`}
            style={{
              width: Math.random() * 40 + 15,
              height: Math.random() * 40 + 15,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
            }}
          />
        ))}
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden absolute top-4 left-4 z-50 p-2 rounded-xl bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg"
      >
        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Enhanced Animated Sign Out Button */}
      <button
        onClick={handleLogout}
        className={`absolute top-4 right-4 z-10 inline-flex items-center space-x-2 px-3 py-2 sm:px-4 sm:py-2 rounded-xl text-sm font-semibold text-red-600 bg-white/90 backdrop-blur-sm border border-red-200 hover:bg-red-50 hover:text-red-700 hover:shadow-xl transform transition-all duration-500 shadow-lg ${
          isLoggingOut 
            ? 'animate-pulse scale-95 opacity-70' 
            : 'hover:scale-110 animate-bounce-subtle'
        }`}
        disabled={isLoggingOut}
      >
        <div className="relative">
          <LogOut className={`w-4 h-4 transition-all duration-500 ${
            isLoggingOut ? 'animate-spin-fast' : 'group-hover:rotate-180'
          }`} />
          <Sparkles className="absolute -top-1 -right-1 w-2 h-2 text-yellow-400 opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-300" />
        </div>
        <span className="hidden sm:inline relative overflow-hidden">
          {isLoggingOut ? 'Signing Out...' : 'Sign Out'}
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-600 group-hover:w-full transition-all duration-500"></span>
        </span>
      </button>

      <div className="w-full max-w-7xl relative z-10 px-2 sm:px-4 lg:px-6">
        {/* Enhanced Header */}
        <div className="text-center mb-6 sm:mb-8 lg:mb-12 relative">
          {/* Animated Logo Container */}
          <div className="relative inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/80 mb-4 sm:mb-6 transform hover:scale-110 transition-all duration-700 group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-2xl blur-lg opacity-30 animate-pulse-glow"></div>
            <Globe className="w-8 h-8 sm:w-10 sm:h-10 text-gray-700 animate-globe-rotate" />
            <Sparkles className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 animate-sparkle-pulse" />
            {/* Floating particles around logo */}
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-blue-400 rounded-full animate-orbital-rotate"
                style={{
                  animationDelay: `${i * 0.3}s`,
                  animationDuration: `${2 + i * 0.5}s`,
                }}
              />
            ))}
          </div>
          
          {/* Animated Title with Typing Effect */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-2 sm:mb-3 bg-gradient-to-r from-gray-800 via-blue-600 to-cyan-600 bg-clip-text text-transparent animate-text-shimmer">
            Select Portal
          </h1>
          
          {/* Enhanced Welcome Text */}
          <div className="relative inline-block mb-2">
            <p className="text-base sm:text-lg text-gray-600 animate-typewriter">
              Welcome, <span className="font-bold text-gray-800 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">{user.email}</span>
            </p>
            <div className="absolute -right-3 top-1 w-0.5 h-4 sm:h-5 bg-blue-500 animate-cursor-blink"></div>
          </div>
          
          <p className="text-gray-500 font-medium text-xs sm:text-sm animate-fade-in-up">
            Choose your workspace to continue
          </p>

          {/* Enhanced Animated Divider */}
          <div className="flex justify-center mt-3 sm:mt-4">
            <div className="h-1 w-16 sm:w-24 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 rounded-full animate-gradient-shift"></div>
          </div>

          {/* Floating Arrows - Hidden on mobile */}
          <div className="absolute -bottom-4 sm:-bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce-arrow hidden sm:block">
            <div className="flex space-x-1">
              <ChevronRight className="w-4 h-4 text-blue-400 rotate-90 animate-arrow-float" />
              <ChevronRight className="w-4 h-4 text-cyan-400 rotate-90 animate-arrow-float delay-100" />
              <ChevronRight className="w-4 h-4 text-blue-400 rotate-90 animate-arrow-float delay-200" />
            </div>
          </div>
        </div>

        {/* Enhanced Responsive Portal Cards */}
        <div className={`flex flex-col lg:flex-row justify-center items-stretch gap-3 sm:gap-4 lg:gap-5 mb-4 transition-all duration-300 ${
          isMobileMenuOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 lg:max-h-[1000px] opacity-0 lg:opacity-100 overflow-hidden lg:overflow-visible'
        }`}>
          {availablePortals.map((portal, index) => (
            <button
              key={portal}
              onMouseEnter={() => setHoveredPortal(portal)}
              onMouseLeave={() => setHoveredPortal(null)}
              onClick={() => handlePortalSelect(portal)}
              className="group relative flex-1 min-w-0 max-w-full lg:max-w-xs transform hover:scale-105 transition-all duration-700 animate-card-entrance"
              style={{ 
                animationDelay: `${index * 0.15}s`
              }}
            >
              {/* Multi-layer Glow Effects */}
              <div className={`absolute -inset-2 sm:-inset-3 bg-gradient-to-r ${portalConfig[portal].gradient} rounded-2xl blur-2xl opacity-0 group-hover:opacity-30 transition-all duration-1000 animate-glow-pulse`}></div>
              
              {/* Rotating Border Effect */}
              <div className={`absolute -inset-1 sm:-inset-1 bg-gradient-to-r ${portalConfig[portal].gradient} rounded-2xl opacity-0 group-hover:opacity-80 transition-all duration-500 group-hover:animate-border-rotate`}></div>

              {/* Main Card */}
              <div className={`relative bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl border-2 ${portalConfig[portal].borderColor} hover:shadow-3xl transition-all duration-500 p-4 sm:p-5 text-left flex flex-col group-hover:border-opacity-100 border-opacity-50 overflow-hidden min-h-[180px] sm:h-52 group-hover:animate-card-float`}>
                
                {/* Animated Top Bar */}
                <div className={`absolute top-0 left-0 w-full h-1.5 ${portalConfig[portal].accentColor} transform origin-left ${hoveredPortal === portal ? 'scale-x-100' : 'scale-x-0'} transition-transform duration-700 group-hover:animate-bar-pulse`} />
                
                {/* Header with Enhanced Icon */}
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div className={`relative p-2 sm:p-3 rounded-xl ${portalConfig[portal].bgColor} border-2 ${portalConfig[portal].borderColor} transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 flex-shrink-0 group-hover:animate-icon-dance`}>
                    <div className={portalConfig[portal].color}>
                      {portalConfig[portal].icon}
                    </div>
                    <Zap className="absolute -top-1 -right-1 w-3 h-3 text-yellow-500 opacity-0 group-hover:opacity-100 transform group-hover:scale-125 transition-all duration-300 animate-zap-spark" />
                  </div>

                  {/* Title Section */}
                  <div className="flex-1 text-left min-w-0">
                    <h3 className="font-bold text-gray-800 text-lg sm:text-xl capitalize group-hover:animate-text-glow truncate">
                      {portal} Portal
                    </h3>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mt-1 group-hover:animate-fade-slide-up truncate">
                      {portalConfig[portal].role}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <div className="flex-1 mb-3 sm:mb-4 min-h-[40px]">
                  <p className="text-gray-600 leading-relaxed text-xs sm:text-sm group-hover:animate-fade-slide-up delay-100 line-clamp-2">
                    {portalConfig[portal].description}
                  </p>
                </div>
                
                {/* Enhanced Footer */}
                <div className="flex items-center justify-between pt-2 sm:pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-400 group-hover:text-gray-600 transition-colors duration-300 group-hover:animate-slide-in-left hidden sm:inline">
                    Ready to explore →
                  </span>
                  <div className="flex items-center space-x-2 bg-gradient-to-r from-gray-50 to-gray-100 group-hover:from-gray-100 group-hover:to-gray-200 rounded-xl px-2 sm:px-3 py-1 sm:py-2 transition-all duration-500 group-hover:animate-button-pop ml-auto">
                    <span className="text-xs sm:text-sm font-semibold text-gray-500 group-hover:text-gray-700 transition-colors duration-300">
                      Enter
                    </span>
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all duration-300 group-hover:animate-arrow-slide" />
                  </div>
                </div>

                {/* Hover Particle Effects */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className={`absolute w-1 h-1 ${portalConfig[portal].color} rounded-full animate-particle-trail`}
                      style={{
                        animationDelay: `${i * 0.2}s`,
                        left: `${15 + i * 20}%`,
                        top: '5%',
                      }}
                    />
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Mobile Instructions */}
        <div className="text-center lg:hidden mt-4">
          <p className="text-xs text-gray-500 animate-pulse">
            {isMobileMenuOpen ? 'Tap a portal to continue' : 'Tap the menu icon to select a portal'}
          </p>
        </div>
      </div>

      {/* Enhanced custom animations */}
      <style jsx>{`
        @keyframes globe-rotate {
          0% { transform: rotate(0deg) scale(1); }
          25% { transform: rotate(90deg) scale(1.05); }
          50% { transform: rotate(180deg) scale(1.1); }
          75% { transform: rotate(270deg) scale(1.05); }
          100% { transform: rotate(360deg) scale(1); }
        }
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
        @keyframes typewriter {
          from { width: 0; }
          to { width: 100%; }
        }
        @keyframes cursor-blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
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
        @keyframes bounce-arrow {
          0%, 20%, 50%, 80%, 100% { transform: translateX(-50%) translateY(0); }
          40% { transform: translateX(-50%) translateY(-10px); }
          60% { transform: translateX(-50%) translateY(-5px); }
        }
        @keyframes arrow-float {
          0%, 100% { transform: rotate(90deg) translateY(0px); }
          50% { transform: rotate(90deg) translateY(-3px); }
        }
        @keyframes card-entrance {
          from { opacity: 0; transform: translateY(30px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes glow-pulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
        @keyframes border-rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes card-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes bar-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @keyframes icon-dance {
          0%, 100% { transform: scale(1.1) rotate(6deg); }
          25% { transform: scale(1.15) rotate(3deg); }
          50% { transform: scale(1.1) rotate(9deg); }
          75% { transform: scale(1.05) rotate(6deg); }
        }
        @keyframes zap-spark {
          0%, 100% { opacity: 1; transform: scale(1.25); }
          50% { opacity: 0.8; transform: scale(1.5); }
        }
        @keyframes text-glow {
          0%, 100% { text-shadow: 0 0 20px transparent; }
          50% { text-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
        }
        @keyframes fade-slide-up {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes button-pop {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes arrow-slide {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(3px); }
        }
        @keyframes particle-trail {
          0% { transform: translate(0, 0) scale(0); opacity: 1; }
          100% { transform: translate(var(--tx, 25px), var(--ty, -25px)) scale(1); opacity: 0; }
        }
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }
        @keyframes spin-fast {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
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
        .animate-typewriter { 
          animation: typewriter 2s steps(40) 0.5s both;
          overflow: hidden;
          white-space: nowrap;
          display: inline-block;
        }
        .animate-cursor-blink { animation: cursor-blink 1s infinite 2.5s; }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out 0.5s both; }
        .animate-gradient-shift { 
          animation: gradient-shift 3s ease infinite;
          background-size: 200% 200%;
        }
        .animate-bounce-arrow { animation: bounce-arrow 2s infinite; }
        .animate-arrow-float { animation: arrow-float 1.5s ease-in-out infinite; }
        .animate-card-entrance { animation: card-entrance 0.8s ease-out both; }
        .animate-glow-pulse { animation: glow-pulse 2s ease-in-out infinite; }
        .animate-border-rotate { animation: border-rotate 2s linear infinite; }
        .animate-card-float { animation: card-float 3s ease-in-out infinite; }
        .animate-bar-pulse { animation: bar-pulse 1.5s ease-in-out infinite; }
        .animate-icon-dance { animation: icon-dance 0.6s ease-in-out; }
        .animate-zap-spark { animation: zap-spark 0.8s ease-in-out infinite; }
        .animate-text-glow { animation: text-glow 1.5s ease-in-out infinite; }
        .animate-fade-slide-up { animation: fade-slide-up 0.5s ease-out both; }
        .animate-slide-in-left { animation: slide-in-left 0.4s ease-out both; }
        .animate-button-pop { animation: button-pop 0.3s ease-in-out; }
        .animate-arrow-slide { animation: arrow-slide 0.6s ease-in-out infinite; }
        .animate-particle-trail { 
          animation: particle-trail 1.2s ease-out infinite;
          --tx: ${Math.random() * 40 - 20}px;
          --ty: ${Math.random() * 40 - 20}px;
        }
        .animate-bounce-subtle { animation: bounce-subtle 2s ease-in-out infinite; }
        .animate-spin-fast { animation: spin-fast 1s linear infinite; }
        .animate-pulse-glow { animation: pulse-glow 4s ease-in-out infinite; }

        .delay-100 { animation-delay: 100ms !important; }
        .delay-200 { animation-delay: 200ms !important; }

        /* Line clamp utility for description text */
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default PortalSelector;