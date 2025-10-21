import React, { useState } from 'react';
import { 
  Database, Users, Download, Settings, ChevronDown, User, LogOut, Shield,
  Building2, Contact, FileDown, UserCog
} from 'lucide-react';
import { authService } from '../services/auth';
import { useAuth } from "../contexts/AuthContext";

// User Profile Dropdown Component with Logout
const UserProfile = ({ onLogout, user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const isAdminUser = user?.role === 'admin' || user?.role === 'superadmin';

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await authService.logout();
      onLogout();
    } catch (error) {
      console.error('Logout failed:', error);
      localStorage.removeItem('ACCESS_TOKEN');
      onLogout();
    } finally {
      setIsLoggingOut(false);
      setIsOpen(false);
    }
  };

  const handleSwitchPortal = () => {
    window.location.href = '/admin/dashboard';
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-all duration-200"
      >
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
          <User size={16} className="text-white" />
        </div>
        <span className="font-medium text-gray-700">
          {user?.name || 'User'}
        </span>
        <ChevronDown size={16} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
          <div className="px-3 py-2 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-gray-900 text-sm">
                  {user?.name || 'User'}
                </p>
                <p className="text-xs text-gray-600">
                  {user?.email || 'user@example.com'}
                </p>
              </div>
              {isAdminUser && (
                <div className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full font-medium">
                  {user?.role === 'superadmin' ? 'Super Admin' : 'Admin'}
                </div>
              )}
            </div>
          </div>
          
          <div className="py-1">
            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
              <User size={14} />
              <span>Profile</span>
            </button>
            <button 
              onClick={() => window.location.href = '/user/settings'}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <Settings size={14} />
              <span>Settings</span>
            </button>
            
            {isAdminUser && (
              <button 
                onClick={handleSwitchPortal}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-purple-700 hover:bg-purple-50 transition-colors border-t border-gray-100 mt-1"
              >
                <Shield size={14} />
                <span>Switch to Admin Portal</span>
              </button>
            )}
          </div>
          
          <div className="border-t border-gray-200 pt-1">
            <button 
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <LogOut size={14} />
              <span>{isLoggingOut ? 'Logging out...' : 'Sign Out'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Main Dashboard Component
const DashboardView = () => {
  const { user, logout } = useAuth();

  const handleNavigation = (path) => {
    window.location.href = path;
  };

  const cards = [
    {
      title: "Company Search",
      description: "Discover detailed company profiles with firmographic data, technology stacks, and business intelligence to identify your ideal prospects",
      path: "/user/company-search",
      icon: Building2,
      gradient: "from-blue-400 to-cyan-400",
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
      borderColor: "border-blue-200",
      hoverColor: "hover:from-blue-100 hover:to-cyan-100"
    },
    {
      title: "People Search",
      description: "Find key decision makers and contacts with verified email addresses, direct phone numbers, and professional background information",
      path: "/user/people-search",
      icon: Contact,
      gradient: "from-green-400 to-emerald-400",
      bgColor: "bg-gradient-to-br from-green-50 to-emerald-50",
      borderColor: "border-green-200",
      hoverColor: "hover:from-green-100 hover:to-emerald-100"
    },
    {
      title: "Data Exports",
      description: "Download comprehensive reports, export contact lists, and access your data in multiple formats for seamless integration",
      path: "/user/exports",
      icon: FileDown,
      gradient: "from-orange-400 to-amber-400",
      bgColor: "bg-gradient-to-br from-orange-50 to-amber-50",
      borderColor: "border-orange-200",
      hoverColor: "hover:from-orange-100 hover:to-amber-100"
    },
    {
      title: "Settings",
      description: "Manage your account preferences, configure search filters, and customize your experience to match your workflow needs",
      path: "/user/settings",
      icon: UserCog,
      gradient: "from-purple-400 to-violet-400",
      bgColor: "bg-gradient-to-br from-purple-50 to-violet-50",
      borderColor: "border-purple-200",
      hoverColor: "hover:from-purple-100 hover:to-violet-100"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/60">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                <Database className="text-white" size={20} />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                DemandCurveMarketing
              </h1>
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-3">
              <UserProfile onLogout={logout} user={user} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-sm border border-white/60 p-8 mb-8">
          <div className="flex flex-col">
            <div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
                Welcome to DemandCurveMarketing
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl leading-relaxed">
                Your comprehensive B2B intelligence platform designed to drive marketing success. 
                Access advanced technographics, account demographics, and global coverage data 
                to build targeted outreach campaigns and accelerate your business growth.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions - 2 rows of 2 cards */}
        <div className="space-y-6 mb-8">
          {/* First Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cards.slice(0, 2).map((card, index) => (
              <button
                key={card.title}
                onClick={() => handleNavigation(card.path)}
                className={`${card.bgColor} ${card.borderColor} ${card.hoverColor} border-2 text-left p-8 rounded-3xl transition-all duration-300 hover:shadow-xl hover:scale-105 group backdrop-blur-sm`}
              >
                <div className="flex items-start gap-6">
                  <div className={`w-16 h-16 bg-gradient-to-br ${card.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <card.icon size={28} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-gray-900 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-left">
                      {card.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cards.slice(2, 4).map((card, index) => (
              <button
                key={card.title}
                onClick={() => handleNavigation(card.path)}
                className={`${card.bgColor} ${card.borderColor} ${card.hoverColor} border-2 text-left p-8 rounded-3xl transition-all duration-300 hover:shadow-xl hover:scale-105 group backdrop-blur-sm`}
              >
                <div className="flex items-start gap-6">
                  <div className={`w-16 h-16 bg-gradient-to-br ${card.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <card.icon size={28} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-gray-900 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-left">
                      {card.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

       
      </main>
    </div>
  );
};

export default DashboardView;