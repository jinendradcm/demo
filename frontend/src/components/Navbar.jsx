import React, { useState } from 'react';
import {
  Database,
  ChevronDown,
  User,
  LogOut,
  Crown,
  Globe,
  Settings as SettingsIcon
} from 'lucide-react';
import { authService } from '../services/auth';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const ProfileDropdown = ({ user, onSwitchPortal, onSettings, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const getUserRoleDisplay = () => {
    if (user?.role === 'superadmin') return 'Super Admin';
    if (user?.role === 'admin') return 'Admin';
    return 'User';
  };

  const getUserEmail = () => user?.email || '';

  return (
    <div className="relative">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-3 py-1.5 rounded-lg bg-white border border-blue-200 hover:border-blue-300 shadow-sm hover:shadow-md transition-all duration-200"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
            {user?.role === 'superadmin' ? (
              <Crown size={16} className="text-white" />
            ) : (
              <User size={16} className="text-white" />
            )}
          </div>
          <div className="text-left hidden sm:block">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900 text-sm leading-tight max-w-[120px] truncate">
                {user?.name || 'User'}
              </span>
              {user?.role === 'superadmin' && (
                <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[10px] rounded-full font-medium">
                  SA
                </span>
              )}
            </div>
            <p className="text-[11px] text-gray-500">{getUserRoleDisplay()}</p>
          </div>
        </div>
        <ChevronDown
          size={14}
          className={`text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
          {/* Profile Header */}
          <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-cyan-50">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center flex-shrink-0">
                {user?.role === 'superadmin' ? (
                  <Crown size={20} className="text-white" />
                ) : (
                  <User size={20} className="text-white" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm truncate">{user?.name || 'User'}</h3>
                <p className="text-xs text-gray-600 truncate">{getUserEmail()}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Globe size={12} className="text-gray-400" />
                  <span className="text-xs text-gray-500">Portal: Main</span>
                </div>
              </div>
            </div>
          </div>

          {/* Options */}
          <div className="py-2">
            {user?.role === 'admin' || user?.role === 'superadmin' ? (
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
            ) : null}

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

const Navbar = ({ onLogout }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authService.logout();
      // Clear any user data from context
      if (logout) {
        logout();
      }
      
      // Clear localStorage
      localStorage.removeItem('ACCESS_TOKEN');
      localStorage.removeItem('user');
      
      // Redirect to login page immediately
      navigate('/login', { replace: true });
      
      // Also call the parent onLogout callback if provided
      if (onLogout) {
        onLogout();
      }
    } catch (error) {
      console.error('Logout failed:', error);
      // Even if the API call fails, clear local storage and redirect
      localStorage.removeItem('ACCESS_TOKEN');
      localStorage.removeItem('user');
      
      if (logout) {
        logout();
      }
      
      navigate('/login', { replace: true });
      
      if (onLogout) {
        onLogout();
      }
    }
  };

  const handleSwitchPortal = () => {
    navigate('/portal-select');
  };

  const handleSettings = () => {
    navigate('/user/settings');
  };

  return (
    <header className="bg-gradient-to-br from-blue-50 to-blue-100 border-b border-blue-200 fixed top-0 left-0 right-0 z-50 h-[3.5rem] flex items-center shadow-md">
      <div className="w-full px-4 sm:px-6">
        <div className="flex items-center justify-between h-full">
          {/* Logo Section */}
          <div className="flex items-center gap-2">
            <img 
              src="/Dcm_Color.png"  
              className="w-8 h-8 object-contain"
              alt="DemandCurveMarketing Logo"
            />
            <div>
              <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent leading-none">
                DemandCurveMarketing
              </h1>
              <p className="text-[10px] text-gray-600 hidden sm:block leading-none mt-0.5">
                B2B Intelligence Platform
              </p>
            </div>
          </div>

          {/* Updated Profile Dropdown */}
          <ProfileDropdown
            user={user}
            onSwitchPortal={handleSwitchPortal}
            onSettings={handleSettings}
            onLogout={handleLogout}
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;