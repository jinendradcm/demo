import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Users,
  BarChart3,
  Clock,
  LogOut,
  Database,
  Upload,
  ChevronLeft,
  ChevronRight,
  Settings
} from 'lucide-react';

// Unified light color scheme (same as admin dashboard)
const colorScheme = {
  primary: "bg-gradient-to-br from-blue-50 to-blue-100",
  secondary: "bg-gradient-to-br from-purple-50 to-purple-100",
  success: "bg-gradient-to-br from-green-50 to-green-100",
  info: "bg-gradient-to-br from-cyan-50 to-cyan-100",
  warning: "bg-gradient-to-br from-yellow-100 to-yellow-200",
  light: "bg-gradient-to-br from-gray-100 to-gray-200"
};

const SidebarAdmin = ({ activeTab, setActiveTab, isSidebarOpen, setIsSidebarOpen }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const menuItems = [
    { id: 'companies', label: 'Companies Management', icon: Building2, description: 'Manage company data' },
    { id: 'contacts', label: 'Contacts Management', icon: Users, description: 'Manage contact data' },
    { id: 'recent-uploads', label: 'Recent Uploads', icon: Clock, description: 'View upload history' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, description: 'System analytics' }
  ];

  const handleNavigation = (tabId) => {
    console.log(`Setting admin active tab to ${tabId}`);
    setActiveTab(tabId);
    setIsSidebarOpen(false);
  };

  const handleAdminLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleSettings = () => {
    // Navigate to settings or open settings modal
    console.log('Settings clicked');
    setIsUserDropdownOpen(false);
  };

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
        fixed top-0 left-0 bottom-0 z-50 bg-gradient-to-br from-blue-50 to-blue-100 shadow-2xl
        transform transition-all duration-300 ease-in-out lg:transform-none
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${isCollapsed ? 'w-20' : 'w-64'}
        lg:sticky lg:top-0 lg:h-screen lg:flex-shrink-0
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className={`px-6 py-4 border-b border-blue-200 flex-shrink-0 ${isCollapsed ? 'px-4' : ''}`}>
            <div className="flex items-center justify-between">
              <div className={`flex items-center justify-center w-full ${isCollapsed ? 'hidden' : 'block'}`}>
                <img
                  src="/image.png"
                  alt="Admin Portal Logo"
                  className="h-30 w-30 mb-2"
                />
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsSidebarOpen(false)}
                  className="lg:hidden p-1 hover:bg-white hover:bg-opacity-50 rounded-lg"
                >
                  <ChevronLeft size={16} />
                </button>
                <button 
                  onClick={() => setIsCollapsed(!isCollapsed)}
                  className="hidden lg:block p-1 hover:bg-white hover:bg-opacity-50 rounded-lg transition-all duration-200"
                >
                  {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                </button>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`flex items-center gap-3 w-full rounded-md transition ${
                    activeTab === item.id
                      ? 'bg-white text-blue-600 shadow-sm border border-blue-200'
                      : 'text-gray-700 hover:bg-white hover:text-blue-600 hover:shadow-sm'
                  } ${isCollapsed ? 'justify-center px-2 py-3' : 'px-3 py-2'}`}
                >
                  <Icon size={18} />
                  {!isCollapsed && (
                    <div className="text-left flex-1">
                      <div className="font-medium text-sm">{item.label}</div>
                      <div className="text-xs text-gray-500 mt-0.5 truncate">{item.description}</div>
                    </div>
                  )}
                </button>
              );
            })}
          </nav>

          {/* User Section */}
          <div className={`p-4 border-t border-blue-200 ${isCollapsed ? 'px-2' : ''}`}>
            <div className="relative">
              <button
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                className={`flex items-center gap-3 w-full bg-white rounded-md border border-blue-200 shadow-sm hover:shadow-md transition-all duration-200 ${
                  isCollapsed ? 'justify-center px-2 py-3' : 'px-3 py-2'
                }`}
              >
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-white text-xs">
                    {user?.name?.split(' ').map(n => n[0]).join('') || "A"}
                  </span>
                </div>
                {!isCollapsed && (
                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-sm font-semibold text-gray-900 truncate">{user?.name || "Admin User"}</p>
                    <p className="text-xs text-gray-500 truncate capitalize">{user?.role || "Administrator"}</p>
                  </div>
                )}
              </button>
              
              {/* User Dropdown */}
              {isUserDropdownOpen && (
                <div className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-blue-200 rounded-lg shadow-lg z-10 overflow-hidden">
                  <button
                    onClick={handleSettings}
                    className="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 transition-colors"
                  >
                    <Settings size={16} />
                    <span>Settings</span>
                  </button>
                  <button
                    onClick={handleAdminLogout}
                    className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-gray-100"
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default SidebarAdmin;