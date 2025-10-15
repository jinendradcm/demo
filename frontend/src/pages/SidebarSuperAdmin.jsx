import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Home,
  Users,
  BarChart3,
  Database,
  Settings,
  LogOut,
  Shield,
  ChevronDown,
  X,
  FileText
} from "lucide-react";

// Unified light color scheme (same as other sidebars)
const colorScheme = {
  primary: "bg-gradient-to-br from-blue-50 to-blue-100",
  secondary: "bg-gradient-to-br from-purple-50 to-purple-100",
  success: "bg-gradient-to-br from-green-50 to-green-100",
  info: "bg-gradient-to-br from-cyan-50 to-cyan-100",
  warning: "bg-gradient-to-br from-yellow-100 to-yellow-200",
  light: "bg-gradient-to-br from-gray-100 to-gray-200"
};

const SidebarSuperAdmin = ({ activeView, setActiveView, isSidebarOpen, setIsSidebarOpen }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  // Debug logging - remove this after fixing
  useEffect(() => {
    console.log("SidebarSuperAdmin props:", {
      activeView,
      isSidebarOpen,
      user: user ? "exists" : "null"
    });
  }, [activeView, isSidebarOpen, user]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
      // Force navigation even if logout fails
      navigate("/login");
    }
  };

  const handleMenuItemClick = (itemId) => {
    console.log("Menu item clicked:", itemId);
    try {
      setActiveView(itemId);
      setIsSidebarOpen(false);
    } catch (error) {
      console.error("Error setting active view:", error);
    }
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "user-management", label: "User Management", icon: Users },
    // { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "system-logs", label: "System Logs", icon: Database },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  // Early return if required props are missing
  if (!setActiveView || !setIsSidebarOpen) {
    console.error("SidebarSuperAdmin: Missing required props");
    return null;
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 bottom-0 z-50 w-64 bg-gradient-to-br from-blue-50 to-blue-100 shadow-2xl
        transform transition-transform duration-300 ease-in-out lg:transform-none
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        lg:sticky lg:top-0 lg:h-screen lg:flex-shrink-0
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="px-6 py-4 border-b border-blue-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center justify-center w-full">
                <img
                  src="/image.png"
                  alt="SuperAdmin Logo"
                  className="h-29 w-35 mb-0.1"
                  onError={(e) => {
                    console.log("Logo failed to load");
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden p-1 hover:bg-white hover:bg-opacity-50 rounded-lg absolute right-3"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {menuItems?.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => handleMenuItemClick(item.id)}
                  className={`flex items-center gap-3 px-3 py-2 w-full rounded-md transition ${
                    isActive
                      ? 'bg-white text-blue-600 shadow-sm border border-blue-200'
                      : 'text-gray-700 hover:bg-white hover:text-blue-600 hover:shadow-sm'
                  }`}
                >
                  <Icon size={18} />
                  <div className="text-left flex-1">
                    <div className="font-medium text-sm">{item.label}</div>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* User Section */}
          <div className="p-4 border-t border-blue-200">
            <div className="flex items-center gap-3 px-3 py-2 mb-3 bg-white rounded-md border border-blue-200 shadow-sm">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                <span className="font-bold text-white text-xs">
                  {user?.name?.split(' ').map(n => n[0]).join('') || "SA"}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">{user?.name || "Super Admin"}</p>
                <p className="text-xs text-gray-500 truncate capitalize">{user?.role || "Super Administrator"}</p>
              </div>
            </div>
            
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-red-600 hover:bg-white hover:shadow-sm transition border border-red-200 hover:border-red-300"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default SidebarSuperAdmin;