import React, { useState, useEffect } from 'react';
import {
  Home,
  Building2,
  Users,
  Bookmark,
  Download,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const SidebarUser = ({isCollapsed,setIsCollapsed, activeView, setActiveView, handleLogout, isSidebarOpen, toggleSidebar }) => {
  

  const mainMenuItems = [
    { id: 'dashboard', label: 'Home', icon: Home, badge: null, to: "/user/dashboard" },
    { id: 'company', label: 'Company Search', icon: Building2, badge: '2.4M', to: "/user/company-search" },
    { id: 'people', label: 'People Search', icon: Users, badge: '184K', to: "/user/people-search" },
    { id: 'saved-search', label: 'Saved Search', icon: Bookmark, badge: '24', to: "/user/saved-search" },
    { id: 'exports', label: 'Exports', icon: Download, badge: '156/200', to: "/user/exports" },
  ];

  const secondaryMenuItems = [
    { id: 'settings', label: 'Settings', icon: Settings, badge: null, to: "/user/settings" },
  ];

  const handleMenuItemClick = (itemId) => {
    setActiveView(itemId);
    if (window.innerWidth < 1024) {
      toggleSidebar(false);
    }
  };

  const handleToggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
    if (window.innerWidth < 1024) {
      toggleSidebar(false);
    }
  };

  // Auto-collapse on mobile
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsCollapsed(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const MenuItem = ({ item, isCollapsed }) => {
    const Icon = item.icon;
    const isActive = activeView === item.id;
    
    return (
      <button
        key={item.id}
        onClick={() => handleMenuItemClick(item.id)}
        className={`relative flex items-center w-full rounded-md transition-all duration-200 group ${
          isActive
            ? 'bg-white text-blue-600 shadow-sm border border-blue-200'
            : 'text-gray-700 hover:bg-white hover:text-blue-600 hover:shadow-sm border border-transparent'
        } ${isCollapsed ? 'justify-center px-2 py-3' : 'px-3 py-2 gap-3'}`}
        title={isCollapsed ? item.label : ''}
      >
        <div className="relative">
          <Icon size={18} className="flex-shrink-0" />
          {item.badge && !isCollapsed && (
            <span className={`absolute -top-1 -right-1 text-xs ${
              isActive ? 'bg-blue-100 text-blue-600' : 'bg-blue-500 text-white'
            } rounded-full px-1 min-w-[20px] text-center`}>
              {item.badge}
            </span>
          )}
        </div>
        
        {!isCollapsed && (
          <div className="flex-1 flex items-center justify-between">
            <span className="font-medium text-sm">{item.label}</span>
            {item.badge && (
              <span className={`text-xs px-2 py-1 rounded-full ${
                isActive ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
              }`}>
                {item.badge}
              </span>
            )}
          </div>
        )}
      </button>
    );
  };

  return (
    <>
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => toggleSidebar(false)}
        />
      )}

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
                    alt="User Portal Logo"
                    className="h-30 w-30 mb-2"
                  />
                </div>
              )}
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => toggleSidebar(false)}
                  className="lg:hidden p-1 hover:bg-white hover:bg-opacity-50 rounded-lg transition-all duration-200"
                >
                  <X size={16} className="text-gray-600" />
                </button>
                <button 
                  onClick={handleToggleCollapse}
                  className="hidden lg:block p-1 hover:bg-white hover:bg-opacity-50 rounded-lg transition-all duration-200 hover:scale-110"
                  title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                >
                  {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                </button>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
            {/* Main Navigation */}
            <div className="space-y-1">
              {mainMenuItems.map((item) => (
                <Link key={item.id} to={item.to}>
                  <MenuItem item={item} isCollapsed={isCollapsed} />
                </Link>
              ))}
            </div>

            {/* Secondary Navigation */}
            <div className="pt-4 mt-4 border-t border-blue-200">
              {secondaryMenuItems.map((item) => (
                <Link key={item.id} to={item.to}>
                  <MenuItem item={item} isCollapsed={isCollapsed} />
                </Link>
              ))}
            </div>
          </nav>

          {/* Footer - Only Logout */}
          <div className="flex-shrink-0 p-2 border-t border-blue-200">
            <button
              onClick={handleLogout}
              className={`flex items-center w-full rounded-md text-red-600 hover:bg-white hover:shadow-sm transition-all duration-200 border border-transparent hover:border-red-200 group ${
                isCollapsed ? 'justify-center px-2 py-3' : 'px-3 py-2 gap-3'
              }`}
              title={isCollapsed ? 'Logout' : ''}
            >
              <LogOut size={18} className="flex-shrink-0" />
              {!isCollapsed && (
                <span className="font-medium text-sm flex-1 text-left">Logout</span>
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Menu Button */}
      {!isSidebarOpen && (
        <button
          onClick={() => toggleSidebar(true)}
          className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
        >
          <Menu size={20} />
        </button>
      )}
    </>
  );
};

export default SidebarUser;