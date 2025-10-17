import React, { useState } from 'react';
import { 
  Database,
  Bell, Settings, ChevronDown, User, LogOut, Mail,
  Users, Download, Search, Shield
} from 'lucide-react';
import { authService } from '../services/auth';
import { useAuth } from "../contexts/AuthContext";

// User Profile Dropdown Component with Logout
const UserProfile = ({ onLogout, user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Check if user is admin or superadmin using 'role' field
  const isAdminUser = user?.role === 'admin' || user?.role === 'superadmin';

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await authService.logout(); // Call the API logout
      onLogout(); // Call the parent logout handler from AuthContext
    } catch (error) {
      console.error('Logout failed:', error);
      // Fallback: clear local storage anyway and call logout handler
      localStorage.removeItem('ACCESS_TOKEN');
      onLogout();
    } finally {
      setIsLoggingOut(false);
      setIsOpen(false);
    }
  };

  const handleSwitchPortal = () => {
    // Redirect to admin portal - adjust the URL as needed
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
            
            {/* Switch Portal Option - Only for Admin/SuperAdmin */}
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
const DashboardView = ({ setActiveView }) => {
  const { user, logout } = useAuth(); // Get user data and logout function from AuthContext

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <Database className="text-white" size={16} />
              </div>
              <h1 className="text-xl font-bold text-gray-900">
                DemandCurveMarketing
              </h1>
            </div>

            {/* User Profile - Right side */}
            <div className="flex items-center gap-3">
              <button className="p-1.5 text-gray-600 hover:text-gray-900 transition-colors">
                <Bell size={18} />
              </button>
              <button className="p-1.5 text-gray-600 hover:text-gray-900 transition-colors">
                <Mail size={18} />
              </button>
              <UserProfile onLogout={logout} user={user} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Welcome to DemandCurveMarketing
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl">
                Your comprehensive B2B intelligence platform. Access advanced technographics, 
                account demographics, and global coverage data to drive your marketing success.
              </p>
            </div>
            <button 
              onClick={() => setActiveView('technographics')}
              className="mt-4 lg:mt-0 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Technographics Analysis */}
          <button
            onClick={() => setActiveView('technographics')}
            className="bg-blue-50 border border-blue-200 hover:bg-blue-100 text-left p-6 rounded-xl transition-all duration-200 hover:shadow-md"
          >
            <div className="flex items-center gap-4 mb-3">
              <Database size={24} className="text-blue-600" />
              <span className="font-semibold text-gray-900">Technographics Analysis</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Access 19K+ vendors technology usage data with comprehensive coverage
            </p>
          </button>

          {/* Account Discovery */}
          <button
            onClick={() => setActiveView('accounts')}
            className="bg-green-50 border border-green-200 hover:bg-green-100 text-left p-6 rounded-xl transition-all duration-200 hover:shadow-md"
          >
            <div className="flex items-center gap-4 mb-3">
              <Users size={24} className="text-green-600" />
              <span className="font-semibold text-gray-900">Account Discovery</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Explore 2.4M companies demographics and firmographic data
            </p>
          </button>

          {/* Niche Targeting */}
          <button
            onClick={() => setActiveView('niche-discovery')}
            className="bg-purple-50 border border-purple-200 hover:bg-purple-100 text-left p-6 rounded-xl transition-all duration-200 hover:shadow-md"
          >
            <div className="flex items-center gap-4 mb-3">
              <Search size={24} className="text-purple-600" />
              <span className="font-semibold text-gray-900">Niche Targeting</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Identify untapped market opportunities and growth segments
            </p>
          </button>

          {/* Export Data */}
          <button
            onClick={() => setActiveView('exports')}
            className="bg-orange-50 border border-orange-200 hover:bg-orange-100 text-left p-6 rounded-xl transition-all duration-200 hover:shadow-md"
          >
            <div className="flex items-center gap-4 mb-3">
              <Download size={24} className="text-orange-600" />
              <span className="font-semibold text-gray-900">Export Data</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Download comprehensive reports and data exports
            </p>
          </button>
        </div>

        {/* Support CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-3">Need Expert Assistance?</h3>
              <p className="text-blue-100 text-lg">
                Our marketing experts are online and ready to help you optimize your strategy.
              </p>
            </div>
            <button className="mt-4 lg:mt-0 bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
              Get Help Now
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardView;