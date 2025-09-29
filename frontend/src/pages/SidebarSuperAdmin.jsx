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
  X
} from "lucide-react";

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
    { id: "analytics", label: "Analytics", icon: BarChart3 },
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
        fixed top-0 left-0 bottom-0 z-50 w-60 bg-white shadow-2xl overflow-y-auto scrollbar-hidden
        transform transition-transform duration-300 ease-in-out lg:transform-none
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        lg:sticky lg:top-0 lg:h-screen lg:flex-shrink-0
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center">
                  <img
                    src="/image.png"
                    alt="SuperAdmin Logo"
                    className="w-30 h-30 object-contain"
                    onError={(e) => {
                      console.log("Logo failed to load");
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              </div>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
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
                  className={`flex items-center gap-3 px-4 py-3 w-full rounded-xl transition-all duration-200 hover:scale-105 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 border border-blue-100 shadow-sm" 
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Icon size={20} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* User Menu */}
          <div className="p-4 border-t border-gray-100 relative">
            <div 
              className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl mb-4 cursor-pointer hover:bg-gray-100 hover:scale-105 transition-all duration-200"
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                <span className="font-bold text-white text-sm">
                  {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || "SA"}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {user?.name || "Super Admin"}
                </p>
                <p className="text-xs text-gray-500 truncate">Administrator</p>
              </div>
              <ChevronDown size={16} className={`transform transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
            </div>
            
            {/* Dropdown Menu */}
            {isUserMenuOpen && (
              <div className="absolute bottom-20 left-4 right-4 bg-white rounded-xl shadow-lg border border-gray-200 p-2 space-y-1 z-50">
                <button 
                  onClick={() => handleMenuItemClick("settings")}
                  className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                >
                  <Settings size={16} />
                  Account Settings
                </button>
                <button className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200">
                  <Shield size={16} />
                  Security
                </button>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-red-600 hover:bg-red-50 transition-colors duration-200"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default SidebarSuperAdmin;