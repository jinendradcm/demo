import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Database,
  Upload,
  Clock,
  Shield,
  UserCog,
  Server,
  Activity,
  FileText,
  Download,
  Home,
  PieChart,
  Target,
  Zap,
  TrendingUp,
  Check,
  AlertCircle,
  Bell,
  Globe,
  Menu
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

  const menuItems = [
    { id: 'companies', label: 'Companies Management', icon: Building2, description: 'Manage company data' },
    { id: 'contacts', label: 'Contacts Management', icon: Users, description: 'Manage contact data' },
    { id: 'recent-uploads', label: 'Recent Uploads', icon: Clock, description: 'View upload history' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, description: 'System analytics' },
    { id: 'settings', label: 'Settings', icon: Settings, description: 'System configuration' },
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
          <div className="px-6 py-4 border-b border-blue-200 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center justify-center w-full">
                <img
                  src="/image.png"
                  alt="Admin Portal Logo"
                  className="h-30 w-30 mb-2"
                />
              </div>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden p-1 hover:bg-white hover:bg-opacity-50 rounded-lg absolute right-3"
              >
                <Menu size={16} />
              </button>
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
                  className={`flex items-center gap-3 px-3 py-2 w-full rounded-md transition ${
                    activeTab === item.id
                      ? 'bg-white text-blue-600 shadow-sm border border-blue-200'
                      : 'text-gray-700 hover:bg-white hover:text-blue-600 hover:shadow-sm'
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

          {/* User Section */}
          <div className="p-4 border-t border-blue-200">
            <div className="flex items-center gap-3 px-3 py-2 mb-3 bg-white rounded-md border border-blue-200 shadow-sm">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                <span className="font-bold text-white text-xs">
                  {user?.name?.split(' ').map(n => n[0]).join('') || "A"}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">{user?.name || "Admin User"}</p>
                <p className="text-xs text-gray-500 truncate capitalize">{user?.role || "Administrator"}</p>
              </div>
            </div>
            
            <button
              onClick={handleAdminLogout}
              className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-red-600 hover:bg-white hover:shadow-sm transition border border-red-200 hover:border-red-300"
            >
              <LogOut size={18} />
              Logout Admin
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default SidebarAdmin;