import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  User,
  LogOut,
  Crown,
  Globe,
  Settings as SettingsIcon,
  Search,
  Bell
} from 'lucide-react';
import { authService } from '../services/auth';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const ProfileDropdown = ({ user, onSwitchPortal, onSettings, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const getUserRoleDisplay = () => {
    if (user?.role === 'superadmin') return 'Super Admin';
    if (user?.role === 'admin') return 'Admin';
    return 'User';
  };

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-lg hover:bg-slate-100 transition-colors duration-150"
      >
        {/* Avatar */}
        <div className="w-7 h-7 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          {user?.role === 'superadmin' ? (
            <Crown size={13} className="text-white" />
          ) : (
            <span>{initials}</span>
          )}
        </div>
        {/* Name */}
        <div className="text-left hidden sm:block">
          <p className="text-sm font-semibold text-slate-800 leading-tight max-w-[120px] truncate">
            {user?.name || 'User'}
          </p>
          <p className="text-2xs text-slate-500 leading-tight">{getUserRoleDisplay()}</p>
        </div>
        <ChevronDown
          size={14}
          className={`text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-60 bg-white border border-slate-200 rounded-xl shadow-modal z-50 overflow-hidden animate-scale-in">
          {/* Profile Header */}
          <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {user?.role === 'superadmin' ? <Crown size={18} /> : <span>{initials}</span>}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-900 text-sm truncate">{user?.name || 'User'}</p>
                <p className="text-xs text-slate-500 truncate">{user?.email || ''}</p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-1">
            {(user?.role === 'admin' || user?.role === 'superadmin') && (
              <button
                onClick={() => { onSwitchPortal(); setIsOpen(false); }}
                className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <Globe size={15} className="text-indigo-500" />
                <span>Switch Portal</span>
              </button>
            )}

            <button
              onClick={() => { onSettings(); setIsOpen(false); }}
              className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <SettingsIcon size={15} className="text-slate-400" />
              <span>Settings</span>
            </button>

            <div className="mx-3 my-1 border-t border-slate-100" />

            <button
              onClick={() => { onLogout(); setIsOpen(false); }}
              className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <LogOut size={15} className="text-rose-400" />
              <span>Log out</span>
            </button>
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
      if (logout) logout();
      localStorage.removeItem('ACCESS_TOKEN');
      localStorage.removeItem('user');
      navigate('/login', { replace: true });
      if (onLogout) onLogout();
    } catch (error) {
      console.error('Logout failed:', error);
      localStorage.removeItem('ACCESS_TOKEN');
      localStorage.removeItem('user');
      if (logout) logout();
      navigate('/login', { replace: true });
      if (onLogout) onLogout();
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 h-14 flex items-center px-4 sm:px-6 gap-4 sticky top-0 z-40 shadow-xs">
      {/* Brand — left spacer on desktop (sidebar takes up space) */}
      <div className="flex-1 flex items-center gap-3">
        {/* Desktop brand text */}
        <span className="hidden lg:block text-sm font-semibold text-slate-800">
          DemandCurveMarketing
        </span>
        {/* Mobile brand */}
        <div className="flex lg:hidden items-center gap-2 ml-10">
          <span className="text-sm font-bold text-slate-900">DCM</span>
          <span className="text-xs text-slate-400">|</span>
          <span className="text-xs text-slate-500">B2B Intelligence</span>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-1">
        <ProfileDropdown
          user={user}
          onSwitchPortal={() => navigate('/portal-select')}
          onSettings={() => navigate('/user/settings')}
          onLogout={handleLogout}
        />
      </div>
    </header>
  );
};

export default Navbar;