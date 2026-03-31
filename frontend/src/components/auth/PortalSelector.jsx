// src/components/auth/PortalSelector.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import LoadingSpinner from "../common/LoadingSpinner";
import {
  User,
  Shield,
  Crown,
  LogOut,
  ChevronRight,
  Globe,
} from "lucide-react";

const PortalSelector = () => {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Helper to check if user has a role (supports both user.role and user.roles array)
  const hasUserRole = (roleName) => {
    if (!user) return false;
    if (user.role === roleName) return true;
    if (user.roles && Array.isArray(user.roles)) {
      return user.roles.includes(roleName);
    }
    return false;
  };

  // Redirect normal user immediately
  useEffect(() => {
    if (
      user &&
      hasUserRole("user") &&
      !hasUserRole("admin") &&
      !hasUserRole("superadmin")
    ) {
      // console.log("👤 Regular user detected, redirecting to user portal");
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
    console.log(`Selecting portal: ${portal}`);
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
    await logout();
    navigate("/login");
  };

  const portalConfig = {
    user: {
      icon: <User className="w-6 h-6 text-indigo-600" />,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-100",
      description: "Access user features and personal workspace",
      role: "Standard Access",
    },
    admin: {
      icon: <Shield className="w-6 h-6 text-indigo-600" />,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-100",
      description: "Manage users and system configurations",
      role: "Administrator Access",
    },
    superadmin: {
      icon: <Crown className="w-6 h-6 text-indigo-600" />,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-100",
      description: "Full system control and administration panel",
      role: "Super Administrator",
    },
  };

  // Show loading spinner
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  // Don't render anything if no user or if it's a regular user
  if (
    !user ||
    (hasUserRole("user") && !hasUserRole("admin") && !hasUserRole("superadmin"))
  ) {
    return null;
  }

  const availablePortals = [];
  if (hasUserRole("superadmin")) {
    availablePortals.push("user", "admin", "superadmin");
  } else if (hasUserRole("admin")) {
    availablePortals.push("user", "admin");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 flex flex-col items-center justify-center p-6 sm:p-8">
      
      {/* Top Right Logout Button */}
      <div className="absolute top-6 right-6">
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 hover:text-red-600 hover:border-red-200 transition-colors shadow-sm disabled:opacity-50"
          disabled={isLoggingOut}
        >
          <LogOut className={`w-4 h-4 ${isLoggingOut ? "animate-spin" : ""}`} />
          <span className="hidden sm:inline">
            {isLoggingOut ? "Signing Out..." : "Sign Out"}
          </span>
        </button>
      </div>

      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex flex-col items-center justify-center mb-4">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-gray-200 flex items-center justify-center mb-6">
              <Globe className="w-8 h-8 text-indigo-600" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-2">
              Select Workspace
            </h1>
            <p className="text-lg text-gray-600">
              Welcome back, <span className="font-semibold text-gray-900">{user.email}</span>
            </p>
          </div>
          <p className="text-sm text-gray-500">
            Choose your portal to continue
          </p>
        </div>

        {/* Portal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availablePortals.map((portal) => (
            <button
              key={portal}
              onClick={() => handlePortalSelect(portal)}
              className="group flex flex-col items-start p-6 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-indigo-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 transition-all text-left h-full w-full"
            >
              <div className={`p-3 rounded-lg mb-4 ${portalConfig[portal].bgColor} ${portalConfig[portal].color} border ${portalConfig[portal].borderColor}`}>
                {portalConfig[portal].icon}
              </div>
              
              <div className="flex-1 w-full">
                <h3 className="font-semibold text-gray-900 text-lg sm:text-xl capitalize mb-1 group-hover:text-indigo-600 transition-colors">
                  {portal} Portal
                </h3>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
                  {portalConfig[portal].role}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {portalConfig[portal].description}
                </p>
              </div>

              <div className="w-full flex items-center justify-between pt-4 mt-4 border-t border-gray-100">
                <span className="text-sm font-medium text-gray-500 group-hover:text-indigo-600 transition-colors">
                  Open Workspace
                </span>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PortalSelector;
