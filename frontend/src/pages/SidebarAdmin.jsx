import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Upload,
  Building,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Shield,
  ChevronDown,
  X,
  Clock,
  Search,
  User
} from "lucide-react";

const SidebarAdmin = ({ activeTab, setActiveTab, isSidebarOpen, setIsSidebarOpen }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const handleNavigation = (tabId) => {
    setActiveTab(tabId);
    setIsUserMenuOpen(false);
    setIsSidebarOpen(false);
  };

  const menuItems = [
    { id: "companies", label: "Companies", icon: Building, description: "Manage company data" },
    { id: "contacts", label: "Contacts", icon: Users, description: "Manage contact data" },
    { id: "recent-uploads", label: "Recent Uploads", icon: Clock, description: "View upload history" },
    { id: "saved-search", label: "Saved Search", icon: Search, description: "Search and filter data" },
    { id: "analytics", label: "Analytics", icon: BarChart3, description: "System analytics" },
    { id: "account-settings", label: "Account", icon: User, description: "Profile and preferences" },
    { id: "security", label: "Security", icon: Shield, description: "Security settings" },
    { id: "settings", label: "Settings", icon: Settings, description: "System configuration" },
  ];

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
        fixed top-0 left-0 bottom-0 z-50 w-64 bg-white shadow-2xl
        transform transition-transform duration-300 ease-in-out lg:transform-none
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        lg:sticky lg:top-0 lg:h-screen lg:flex-shrink-0
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-gray-100 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center justify-center w-full">
                <img
                  src="/image.png"
                  alt="Admin Logo"
                  className="w-30 h-12 object-contain"
                />
              </div>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden p-1 hover:bg-gray-100 rounded-lg absolute right-3"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`flex items-center gap-3 px-3 py-2 w-full rounded-lg transition-all duration-200 ${
                    activeTab === item.id 
                      ? "bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 border border-blue-100 shadow-sm" 
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Icon size={18} />
                  <div className="text-left flex-1">
                    <div className="font-medium text-sm">{item.label}</div>
                    <div className="text-xs text-gray-500 mt-0.5 truncate">{item.description}</div>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* User Menu */}
          <div className="p-3 border-t border-gray-100 relative flex-shrink-0">
            <div 
              className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors duration-200"
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            >
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                <span className="font-bold text-white text-xs">
                  {user?.name?.split(' ').map(n => n[0]).join('') || "A"}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-900 truncate">{user?.name || "Admin"}</p>
                <p className="text-[10px] text-gray-500 truncate capitalize">{user?.role || "Administrator"}</p>
              </div>
              <ChevronDown size={14} className={`transform transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
            </div>
            
            {/* Dropdown Menu */}
            {isUserMenuOpen && (
              <div className="absolute bottom-16 left-3 right-3 bg-white rounded-lg shadow-lg border border-gray-200 p-1 space-y-0.5 z-50">
                <button 
                  onClick={() => handleNavigation('account-settings')}
                  className={`flex items-center gap-2 px-2 py-1.5 w-full rounded-md transition-colors duration-200 text-xs ${
                    activeTab === 'account-settings' 
                      ? 'bg-blue-50 text-blue-600' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <User size={14} />
                  Account
                </button>
                <button 
                  onClick={() => handleNavigation('security')}
                  className={`flex items-center gap-2 px-2 py-1.5 w-full rounded-md transition-colors duration-200 text-xs ${
                    activeTab === 'security' 
                      ? 'bg-blue-50 text-blue-600' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Shield size={14} />
                  Security
                </button>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-2 py-1.5 w-full rounded-md text-red-600 hover:bg-red-50 transition-colors duration-200 text-xs"
                >
                  <LogOut size={14} />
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

export default SidebarAdmin;