import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Users,
  BarChart3,
  Clock,
  ChevronLeft,
  ChevronRight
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
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);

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
        ${isCollapsed ? 'w-16' : 'w-64'}
        lg:sticky lg:top-0 lg:h-screen lg:flex-shrink-0
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className={`py-4 border-b border-blue-200 flex-shrink-0 ${isCollapsed ? 'px-3' : 'px-6'}`}>
            <div className="flex items-center justify-between">
              {!isCollapsed && (
                <div className="flex items-center justify-center w-full">
                  <img
                    src="/image.png"
                    alt="Admin Portal Logo"
                    className="h-30 w-30 mb-2"
                  />
                </div>
              )}
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsSidebarOpen(false)}
                  className="lg:hidden p-1 hover:bg-white hover:bg-opacity-50 rounded-lg transition-all duration-200"
                >
                  <ChevronLeft size={16} />
                </button>
                <button 
                  onClick={() => setIsCollapsed(!isCollapsed)}
                  className="hidden lg:block p-1 hover:bg-white hover:bg-opacity-50 rounded-lg transition-all duration-200 hover:scale-110"
                  title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                >
                  {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                </button>
              </div>
            </div>
          </div>

          {/* Navigation - Only menu items, no action buttons */}
          <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`flex items-center w-full rounded-md transition-all duration-200 group ${
                    activeTab === item.id
                      ? 'bg-white text-blue-600 shadow-sm border border-blue-200'
                      : 'text-gray-700 hover:bg-white hover:text-blue-600 hover:shadow-sm'
                  } ${isCollapsed ? 'justify-center px-2 py-3' : 'px-3 py-2 gap-3'}`}
                  title={isCollapsed ? item.label : ''}
                >
                  <Icon size={18} className="flex-shrink-0" />
                  {!isCollapsed && (
                    <div className="text-left flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{item.label}</div>
                      <div className="text-xs text-gray-500 mt-0.5 truncate">{item.description}</div>
                    </div>
                  )}
                </button>
              );
            })}
          </nav>

          {/* No bottom action section - completely removed */}
        </div>
      </aside>
    </>
  );
};

export default SidebarAdmin;