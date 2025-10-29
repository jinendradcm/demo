import React, { useState } from 'react';
import { 
  Database, User, LogOut, Settings, Shield, ChevronDown, Menu, X
} from 'lucide-react';
import { authService } from '../services/auth';
import { useAuth } from "../contexts/AuthContext";

// User Profile Dropdown Component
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
    window.location.href = '/portal-select';
    setIsOpen(false);
  };

  const handleSettings = () => {
    window.location.href = '/user/settings';
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 hover:border-gray-300 transition-all duration-200 shadow-sm hover:shadow-md"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
          <div className="text-left hidden sm:block">
            <p className="font-semibold text-gray-900 text-sm leading-tight max-w-[120px] truncate">
              {user?.name || 'User'}
            </p>
            <p className="text-xs text-gray-500">
              {user?.role === 'superadmin' ? 'Super Admin' : user?.role === 'admin' ? 'Admin' : 'User'}
            </p>
          </div>
        </div>
        <ChevronDown size={16} className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
          {/* Switch Portal - Only for Admin Users */}
          {isAdminUser && (
            <button 
              onClick={handleSwitchPortal}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 transition-colors"
            >
              <Shield size={16} className="text-blue-600" />
              <div className="text-left">
                <div className="font-medium text-gray-900">Switch Portal</div>
                <div className="text-xs text-gray-500 mt-0.5">Change to different portal</div>
              </div>
            </button>
          )}
          
          {/* Settings */}
          <button 
            onClick={handleSettings}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 transition-colors border-t border-gray-100"
          >
            <Settings size={16} className="text-blue-600" />
            <div className="text-left">
              <div className="font-medium text-gray-900">Settings</div>
              <div className="text-xs text-gray-500 mt-0.5">Manage your preferences</div>
            </div>
          </button>
          
          {/* Logout */}
          <button 
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 transition-colors border-t border-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <LogOut size={16} className="text-blue-600" />
            <div className="text-left">
              <div className="font-medium text-gray-900">{isLoggingOut ? 'Logging out...' : 'Logout'}</div>
              <div className="text-xs text-gray-500 mt-0.5">Sign out from system</div>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

// Main Navbar Component
const Navbar = ({ 
  onMenuToggle, 
  isSidebarOpen,
  showMenuToggle = true 
}) => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white border-b border-gray-200/60 sticky top-0 z-30">
      <div className="px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left side - Logo and Menu Toggle */}
          <div className="flex items-center gap-4">
            {/* Menu Toggle Button - Only show when needed */}
            {showMenuToggle && (
              <button
                onClick={onMenuToggle}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors lg:hidden"
              >
                {isSidebarOpen ? (
                  <X size={20} className="text-gray-600" />
                ) : (
                  <Menu size={20} className="text-gray-600" />
                )}
              </button>
            )}
            
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                <Database className="text-white" size={20} />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  DemandCurveMarketing
                </h1>
                <p className="text-xs text-gray-500 mt-1 hidden sm:block">
                  B2B Intelligence Platform
                </p>
              </div>
            </div>
          </div>

          {/* Right side - User Profile */}
          <div className="flex items-center gap-3">
            <UserProfile onLogout={logout} user={user} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;