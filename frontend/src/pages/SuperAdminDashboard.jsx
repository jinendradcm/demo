import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import SystemLogs from "./SystemLogs";
import Settings from "./user/Settings";
import {
  Bell,
  Menu,
  Download,
  UserPlus,
  TrendingUp,
  Clock,
  UserCheck,
  FileText,
  Globe,
  Home,
  Users,
  BarChart3,
  Database,
  Settings as SettingsIcon,
  Zap,
  Activity,
  ShieldCheck,
  CheckCircle,
  AlertTriangle,
  X,
  Search,
  Filter,
  Save,
  PieChart,
  DownloadCloud,
  Eye,
  RefreshCw,
  Shield,
  User,
  LogOut,
  Crown,
  ChevronDown,
  Sparkles,
  Rocket,
  Workflow,
  Target,
  ArrowUpRight,
  Star,
  Gem
} from "lucide-react";
import SuperAdminManagement from "./SuperAdminManagement";
import SidebarSuperAdmin from "./SidebarSuperAdmin";

// Unified light color scheme
const colorScheme = {
  primary: "bg-gradient-to-br from-blue-50 to-blue-100",
  secondary: "bg-gradient-to-br from-purple-50 to-purple-100",
  success: "bg-gradient-to-br from-green-50 to-green-100",
  info: "bg-gradient-to-br from-cyan-50 to-cyan-100",
  warning: "bg-gradient-to-br from-yellow-100 to-yellow-200",
  light: "bg-gradient-to-br from-gray-100 to-gray-200"
};

// Enhanced Profile Dropdown Component
const ProfileDropdown = ({ user, selectedPortal, onSwitchPortal, onSettings, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const getUserRoleDisplay = () => {
    if (user?.roles?.includes('superadmin') || user?.role === 'superadmin') {
      return 'Super Admin';
    } else if (user?.roles?.includes('admin') || user?.role === 'admin') {
      return 'Admin';
    }
    return 'User';
  };

  const getUserEmail = () => {
    return user?.email || '';
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md transition-all duration-200"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
            {user?.roles?.includes('superadmin') || user?.role === 'superadmin' ? (
              <Crown size={16} className="text-white" />
            ) : (
              <User size={16} className="text-white" />
            )}
          </div>
          <div className="text-left hidden lg:block">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900 text-sm">{getUserRoleDisplay()}</span>
              {user?.roles?.includes('superadmin') || user?.role === 'superadmin' ? (
                <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full font-medium">SA</span>
              ) : null}
            </div>
            <span className="text-xs text-gray-500 block">{getUserEmail()}</span>
          </div>
        </div>
        <ChevronDown 
          size={16} 
          className={`text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-purple-50 to-indigo-50">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                {user?.roles?.includes('superadmin') || user?.role === 'superadmin' ? (
                  <Crown size={20} className="text-white" />
                ) : (
                  <User size={20} className="text-white" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-gray-900 text-sm truncate">{getUserRoleDisplay()}</h3>
                  {user?.roles?.includes('superadmin') || user?.role === 'superadmin' ? (
                    <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full font-medium border border-purple-200">
                      Super Admin
                    </span>
                  ) : null}
                </div>
                <p className="text-xs text-gray-600 truncate">{getUserEmail()}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Globe size={12} className="text-gray-400" />
                  <span className="text-xs text-gray-500">Portal: {selectedPortal}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="py-2">
            <button
              onClick={() => {
                onSwitchPortal();
                setIsOpen(false);
              }}
              className="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200 group"
            >
              <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                <Globe size={16} className="text-blue-600" />
              </div>
              <div className="text-left">
                <div className="font-medium">Switch Portal</div>
                <div className="text-xs text-gray-500">Change to different portal</div>
              </div>
            </button>

            <button
              onClick={() => {
                onSettings();
                setIsOpen(false);
              }}
              className="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors duration-200 group"
            >
              <div className="p-2 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
                <SettingsIcon size={16} className="text-green-600" />
              </div>
              <div className="text-left">
                <div className="font-medium">Settings</div>
                <div className="text-xs text-gray-500">Manage your preferences</div>
              </div>
            </button>

            <div className="border-t border-gray-100 mt-2 pt-2">
              <button
                onClick={() => {
                  onLogout();
                  setIsOpen(false);
                }}
                className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors duration-200 group"
              >
                <div className="p-2 bg-red-100 rounded-lg group-hover:bg-red-200 transition-colors">
                  <LogOut size={16} className="text-red-600" />
                </div>
                <div className="text-left">
                  <div className="font-medium">Logout</div>
                  <div className="text-xs text-red-500">Sign out from system</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Creative Quick Actions Card Component
const QuickActionsCard = ({ onUserManagement, onSystemLogs }) => {
  const [activeAction, setActiveAction] = useState(null);

  const quickActions = [
    {
      id: 'user-management',
      title: 'User Management',
      description: 'Manage users and permissions',
      icon: Users,
      color: 'from-green-500 to-emerald-600',
      hoverColor: 'hover:from-green-600 hover:to-emerald-700',
      onClick: onUserManagement
    },
    {
      id: 'system-logs',
      title: 'System Logs',
      description: 'Monitor system activities',
      icon: FileText,
      color: 'from-orange-500 to-amber-600',
      hoverColor: 'hover:from-orange-600 hover:to-amber-700',
      onClick: onSystemLogs
    }
  ];

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl shadow-2xl border border-gray-200 hover:shadow-3xl transition-all duration-500 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full -translate-y-16 translate-x-16 opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-100 rounded-full translate-y-12 -translate-x-12 opacity-50"></div>
      
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Rocket size={24} className="text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full border-2 border-white animate-pulse flex items-center justify-center">
              <Star size={8} className="text-white" />
            </div>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-xl">Quick Actions</h3>
            <p className="text-gray-600 text-sm">Essential system functions at your fingertips</p>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-2 text-sm text-gray-500 bg-white px-3 py-1 rounded-full shadow-sm">
            <Sparkles size={14} className="text-yellow-500" />
            <span>Ready</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
        {quickActions.map((action) => (
          <button
            key={action.id}
            onClick={() => {
              setActiveAction(action.id);
              setTimeout(() => setActiveAction(null), 1000);
              action.onClick();
            }}
            className={`group relative bg-white p-5 rounded-xl border-2 border-gray-100 hover:border-transparent shadow-lg hover:shadow-2xl transition-all duration-300 transform-gpu hover:scale-105 overflow-hidden ${
              activeAction === action.id ? 'ring-2 ring-blue-400 scale-110 shadow-2xl' : ''
            }`}
          >
            {/* Gradient background on hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-100 transition-all duration-300`}></div>
            
            {/* Animated border */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 group-hover:animate-shine"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${action.color} group-hover:bg-white transition-all duration-300 shadow-md group-hover:scale-110`}>
                  <action.icon 
                    size={20} 
                    className="text-white group-hover:text-gray-700 transition-colors duration-300" 
                  />
                </div>
                {activeAction === action.id ? (
                  <div className="animate-spin">
                    <RefreshCw size={16} className="text-white" />
                  </div>
                ) : (
                  <ArrowUpRight size={16} className="text-gray-400 opacity-0 group-hover:opacity-100 group-hover:text-white transition-all duration-300" />
                )}
              </div>
              
              <div className="text-left">
                <h4 className="font-semibold text-gray-900 group-hover:text-white text-base transition-colors duration-300 mb-1">
                  {action.title}
                </h4>
                <p className="text-gray-500 group-hover:text-gray-200 text-sm transition-colors duration-300 line-clamp-2">
                  {action.description}
                </p>
              </div>
            </div>

            {/* Hover effect line */}
            <div className="absolute bottom-0 left-0 w-0 h-1 bg-white group-hover:w-full transition-all duration-500 rounded-full"></div>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-xs text-gray-500 font-medium">All systems operational</span>
        </div>
        <button className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1 bg-blue-50 px-3 py-1 rounded-full hover:bg-blue-100 transition-colors">
          <Workflow size={12} />
          View all actions
        </button>
      </div>
    </div>
  );
};

// Saved Search Component
const SavedSearch = () => {
  const [searchType, setSearchType] = useState('all');
  const [selectedUsers, setSelectedUsers] = useState('all');
  const [selectedTypes, setSelectedTypes] = useState(['People']);
  const [searchQuery, setSearchQuery] = useState('');

  const userOptions = [
    { id: 'all', label: 'All Users' },
    { id: 'mine', label: 'Mine' },
    { id: 'shared', label: 'Shared' }
  ];

  const typeOptions = [
    { id: 'company', label: 'Company' },
    { id: 'people', label: 'People' }
  ];

  const toggleTypeSelection = (typeId) => {
    setSelectedTypes(prev => 
      prev.includes(typeId) 
        ? prev.filter(id => id !== typeId)
        : [...prev, typeId]
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 max-w-2xl mx-auto">
      <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
        <Search size={20} />
        Saved Search
      </h2>
      
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Users</h3>
        <div className="space-y-2">
          {userOptions.map(option => (
            <label key={option.id} className="flex items-center cursor-pointer group">
              <input
                type="radio"
                name="users"
                value={option.id}
                checked={selectedUsers === option.id}
                onChange={(e) => setSelectedUsers(e.target.value)}
                className="sr-only"
              />
              <div className={`w-4 h-4 border-2 rounded-full mr-3 flex items-center justify-center transition-all duration-200 ${
                selectedUsers === option.id 
                  ? 'border-blue-500 bg-blue-500' 
                  : 'border-gray-300 group-hover:border-gray-400'
              }`}>
                {selectedUsers === option.id && (
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                )}
              </div>
              <span className="text-gray-700 group-hover:text-gray-900">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Search Type</h3>
        <div className="space-y-2">
          <label className="flex items-center cursor-pointer group">
            <input
              type="radio"
              name="searchType"
              value="all"
              checked={searchType === 'all'}
              onChange={(e) => setSearchType(e.target.value)}
              className="sr-only"
            />
            <div className={`w-4 h-4 border-2 rounded-full mr-3 flex items-center justify-center transition-all duration-200 ${
              searchType === 'all' 
                ? 'border-blue-500 bg-blue-500' 
                : 'border-gray-300 group-hover:border-gray-400'
            }`}>
              {searchType === 'all' && (
                <div className="w-2 h-2 bg-white rounded-full"></div>
              )}
            </div>
            <span className="text-gray-700 group-hover:text-gray-900">All Types</span>
          </label>

          <label className="flex items-center cursor-pointer group">
            <input
              type="radio"
              name="searchType"
              value="specific"
              checked={searchType === 'specific'}
              onChange={(e) => setSearchType(e.target.value)}
              className="sr-only"
            />
            <div className={`w-4 h-4 border-2 rounded-full mr-3 flex items-center justify-center transition-all duration-200 ${
              searchType === 'specific' 
                ? 'border-blue-500 bg-blue-500' 
                : 'border-gray-300 group-hover:border-gray-400'
            }`}>
              {searchType === 'specific' && (
                <div className="w-2 h-2 bg-white rounded-full"></div>
              )}
            </div>
            <span className="text-gray-700 group-hover:text-gray-900">Type To Search ...</span>
          </label>
        </div>
      </div>

      {searchType === 'specific' && (
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Types</h3>
          <div className="space-y-2">
            {typeOptions.map(option => (
              <label key={option.id} className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(option.id)}
                  onChange={() => toggleTypeSelection(option.id)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 border-2 rounded mr-3 flex items-center justify-center transition-all duration-200 ${
                  selectedTypes.includes(option.id)
                    ? 'border-blue-500 bg-blue-500' 
                    : 'border-gray-300 group-hover:border-gray-400'
                }`}>
                  {selectedTypes.includes(option.id) && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className="text-gray-700 group-hover:text-gray-900">{option.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Type to search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700 placeholder-gray-400"
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <Search className="w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div>

      <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-xl">
        <div className="text-gray-300 mb-3">
          <Filter size={48} className="mx-auto" />
        </div>
        <p className="text-gray-500 text-lg font-medium">No Result Found</p>
        <p className="text-gray-400 text-sm mt-1">Try adjusting your search criteria</p>
      </div>

      <div className="flex gap-3 mt-6">
        <button className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-4 rounded-xl font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg">
          Search
        </button>
        <button className="flex-1 border border-gray-300 text-gray-700 py-3 px-4 rounded-xl font-medium hover:bg-gray-50 transition-colors">
          Clear Filters
        </button>
      </div>
    </div>
  );
};

const SuperAdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const selectedPortal = localStorage.getItem('selected_portal') || 'Super Admin Portal';

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
      navigate("/login");
    }
  };

  const handlePortalSelect = () => {
    navigate("/portal-select");
  };

  const handleSettings = () => {
    setActiveView("settings");
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const DashboardView = () => (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className={`bg-gradient-to-br ${colorScheme.primary} rounded-2xl p-6 text-gray-900 shadow-2xl hover:shadow-3xl transition-all duration-500 relative overflow-hidden`}>
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-white bg-opacity-20 rounded-full -translate-y-20 translate-x-20"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-200 bg-opacity-30 rounded-full translate-y-16 -translate-x-16"></div>
        
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 relative z-10">
          <div>
            <h2 className="text-3xl font-bold mb-2">
              Welcome back, {user?.name || "Super Admin"}! 
            </h2>
            <p className="text-gray-700 text-lg">
              Here's what's happening with your system today.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="bg-white bg-opacity-60 backdrop-blur-sm px-5 py-3 rounded-xl hover:bg-opacity-80 hover:scale-105 transition-all duration-300 flex items-center gap-2 text-gray-700 text-sm font-medium shadow-lg">
              <Download size={18} />
              Export Report
            </button>
            <button 
              onClick={() => setActiveView("user-management")}
              className="bg-white text-blue-600 px-5 py-3 rounded-xl hover:bg-blue-50 hover:scale-105 transition-all duration-300 flex items-center gap-2 font-medium text-sm shadow-lg"
            >
              <UserPlus size={18} />
              Add User
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions Card */}
      <QuickActionsCard 
        onUserManagement={() => setActiveView("user-management")}
        onSystemLogs={() => setActiveView("system-logs")}
      />
    </div>
  );

  const AnalyticsView = () => (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Analytics Dashboard</h2>
          <p className="text-gray-600 text-sm">Comprehensive overview of system usage and performance</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 hover:scale-105 transition-all duration-300 shadow flex items-center gap-2 text-sm">
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      {/* Analytics content without stats cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4 text-base">Top Pages</h3>
          <div className="text-center py-8 text-gray-500">
            <FileText size={32} className="mx-auto mb-2 opacity-50" />
            <p>No page data available</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4 text-base">Traffic Sources</h3>
          <div className="text-center py-8 text-gray-500">
            <BarChart3 size={32} className="mx-auto mb-2 opacity-50" />
            <p>No traffic data available</p>
          </div>
        </div>
      </div>
    </div>
  );

  const SavedSearchView = () => (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Saved Search</h2>
          <p className="text-gray-600 text-sm">Manage and execute your saved search queries</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 hover:scale-105 transition-all duration-300 shadow flex items-center gap-2 text-sm">
            <Save size={16} />
            New Search
          </button>
        </div>
      </div>
      
      <SavedSearch />
    </div>
  );

  const Header = () => (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30 backdrop-blur-sm bg-white/95">
      <div className="flex items-center justify-between px-4 py-2 lg:px-6 lg:py-3">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg hover:scale-105 transition-all duration-200"
          >
            <Menu size={18} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">
            {activeView === "dashboard" ? "Dashboard Overview" : 
             activeView === "user-management" ? "User Management" :
             activeView === "analytics" ? "Analytics Dashboard" :
             activeView === "saved-search" ? "Saved Search" :
             activeView === "system-logs" ? "System Logs" :
             activeView === "settings" ? "Account Settings" : "SuperAdmin Panel"}
          </h1>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="relative">
            <button 
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg relative hover:scale-105 transition-all duration-200"
            >
              <Bell size={18} />
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
              )}
            </button>
            
            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-gray-200 z-40">
                <div className="p-3 border-b border-gray-100 flex justify-between items-center">
                  <h3 className="font-semibold text-gray-900 text-sm">Notifications</h3>
                  <button 
                    onClick={markAllNotificationsAsRead}
                    className="text-xs text-blue-600 hover:text-blue-800"
                  >
                    Mark all as read
                  </button>
                </div>
                <div className="max-h-48 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-gray-500">
                      <Bell size={24} className="mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No notifications</p>
                    </div>
                  ) : (
                    notifications.map(notification => (
                      <div key={notification.id} className={`p-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                        !notification.read ? 'bg-blue-50' : ''
                      }`}>
                        <div className="flex items-start gap-2">
                          <div className={`p-1 rounded-full ${
                            notification.type === 'info' ? 'bg-blue-100' :
                            notification.type === 'warning' ? 'bg-yellow-100' :
                            'bg-red-100'
                          }`}>
                            {notification.type === 'info' && <CheckCircle size={14} className="text-blue-600" />}
                            {notification.type === 'warning' && <AlertTriangle size={14} className="text-yellow-600" />}
                            {notification.type === 'error' && <AlertTriangle size={14} className="text-red-600" />}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900 text-sm">{notification.title}</p>
                            <p className="text-xs text-gray-600 mt-1">{notification.message}</p>
                            <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                <div className="p-2 text-center">
                  <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          <ProfileDropdown 
            user={user}
            selectedPortal={selectedPortal}
            onSwitchPortal={handlePortalSelect}
            onSettings={handleSettings}
            onLogout={handleLogout}
          />
        </div>
      </div>
    </header>
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <SidebarSuperAdmin 
        activeView={activeView}
        setActiveView={setActiveView}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      <main className="flex-1 lg:ml-0 min-w-0">
        <Header />
        <div className="p-4 lg:p-4">
          {activeView === "dashboard" && <DashboardView />}
          {activeView === "user-management" && <SuperAdminManagement />}
          {activeView === "analytics" && <AnalyticsView />}
          {activeView === "saved-search" && <SavedSearchView />}
          {activeView === "system-logs" && <SystemLogs />}
          {activeView === "settings" && <Settings />}
        </div>
      </main>

      {(isNotificationsOpen) && (
        <div 
          className="fixed inset-0 z-30"
          onClick={() => {
            setIsNotificationsOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default SuperAdminDashboard;