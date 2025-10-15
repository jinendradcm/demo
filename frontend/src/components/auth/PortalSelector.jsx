import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import LoadingSpinner from "../common/LoadingSpinner";
import { User, Shield, Crown, LogOut, ChevronRight, Building } from "lucide-react";

const PortalSelector = () => {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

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

  const handlePortalSelect = (portal) => {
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
    await logout();
    navigate("/login");
  };

  const portalConfig = {
    user: {
      icon: <User className="w-8 h-8" />,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-100",
      description: "Access user features and personal workspace",
      role: "Standard Access"
    },
    admin: {
      icon: <Shield className="w-8 h-8" />,
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-100",
      description: "Manage users and system configurations",
      role: "Administrator Access"
    },
    superadmin: {
      icon: <Crown className="w-8 h-8" />,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-100",
      description: "Full system control and administration panel",
      role: "Super Administrator"
    }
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
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 relative">
      {/* Sign Out Button - Top Right Corner */}
      <button
        onClick={handleLogout}
        className="absolute top-6 right-6 inline-flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium text-red-600 bg-red-50 border border-red-100 hover:bg-red-100 hover:text-red-700 transition-all duration-200"
      >
        <LogOut className="w-4 h-4" />
        <span>Sign Out</span>
      </button>

      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-2xl shadow-sm border border-gray-100 mb-6">
            <Building className="w-10 h-10 text-gray-600" />
          </div>
          <h1 className="text-3xl font-semibold text-gray-800 mb-3">
            Select Your Portal
          </h1>
          <p className="text-lg text-gray-600">
            Welcome back, <span className="font-medium text-gray-800">{user.email}</span>
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Choose your workspace to continue
          </p>
        </div>

        {/* Portal Cards Grid */}
        <div className="flex justify-center gap-6 mb-8">
          {availablePortals.map((portal) => (
            <button
              key={portal}
              onClick={() => handlePortalSelect(portal)}
              className="group bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-200 p-6 text-left hover:border-gray-200 hover:translate-y-[-2px] flex flex-col items-center text-center w-72"
            >
              <div className={`p-4 rounded-2xl ${portalConfig[portal].bgColor} ${portalConfig[portal].borderColor} border-2 mb-4`}>
                <div className={portalConfig[portal].color}>
                  {portalConfig[portal].icon}
                </div>
              </div>
              <div className="flex-1 flex flex-col items-center">
                <h3 className="font-semibold text-gray-800 text-lg mb-3 capitalize">
                  {portal} Portal
                </h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  {portalConfig[portal].description}
                </p>
                <div className="flex items-center justify-between w-full mt-auto">
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    {portalConfig[portal].role}
                  </span>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-sm text-gray-400">
            Need assistance? Contact your system administrator
          </p>
        </div>
      </div>
    </div>
  );
};

export default PortalSelector;