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
import { Link, useNavigate, useLocation } from 'react-router-dom';

const SidebarUser = ({ isCollapsed, setIsCollapsed, activeView, setActiveView, isSidebarOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Local state for active view if not provided via props
  const [localActiveView, setLocalActiveView] = useState(activeView || 'dashboard');
  
  // Use the prop setActiveView if available, otherwise use local state
  const handleSetActiveView = (view) => {
    if (setActiveView && typeof setActiveView === 'function') {
      setActiveView(view);
    } else {
      setLocalActiveView(view);
    }
  };

  // Get the current active view (from props or local state)
  const currentActiveView = setActiveView ? activeView : localActiveView;

  const handleLogout = () => {
    // Clear user data from localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Clear sessionStorage if used
    sessionStorage.clear();
    
    // Redirect to login page
    navigate('/login');
  };

  const mainMenuItems = [
    { id: 'dashboard', label: 'Home', icon: Home, to: "/user/dashboard" },
    { id: 'company', label: 'Company Search', icon: Building2, to: "/user/company-search" },
    { id: 'people', label: 'People Search', icon: Users, to: "/user/people-search" },
    { id: 'saved-search', label: 'Saved Search', icon: Bookmark, to: "/user/saved-search" },
    { id: 'exports', label: 'Exports', icon: Download, to: "/user/exports" },
  ];

  const secondaryMenuItems = [
    { id: 'settings', label: 'Settings', icon: Settings, to: "/user/settings" },
  ];

  // Check if current page should always have collapsed sidebar
  const shouldAlwaysCollapse = currentActiveView === 'company' || currentActiveView === 'people';

  const handleMenuItemClick = (itemId) => {
    handleSetActiveView(itemId);
    
    // Collapse sidebar when clicking Company Search or People Search
    if (itemId === 'company' || itemId === 'people') {
      setIsCollapsed(true);
    }
    
    // Close sidebar on mobile after selection
    if (window.innerWidth < 1024) {
      toggleSidebar(false);
    }
  };

  const handleToggleCollapse = () => {
    // Don't allow expanding if we're on company or people search pages
    if (shouldAlwaysCollapse && !isCollapsed) {
      return; // Already collapsed or trying to expand when it should stay collapsed
    }
    setIsCollapsed(!isCollapsed);
  };

  // Auto-detect route and set active view
  useEffect(() => {
    const path = location.pathname;
    let newActiveView = 'dashboard';
    
    if (path.includes('company-search')) {
      newActiveView = 'company';
      setIsCollapsed(true); // Auto-collapse for company search
    } else if (path.includes('people-search')) {
      newActiveView = 'people';
      setIsCollapsed(true); // Auto-collapse for people search
    } else if (path.includes('saved-search')) {
      newActiveView = 'saved-search';
    } else if (path.includes('exports')) {
      newActiveView = 'exports';
    } else if (path.includes('settings')) {
      newActiveView = 'settings';
    } else if (path.includes('dashboard')) {
      newActiveView = 'dashboard';
    }
    
    handleSetActiveView(newActiveView);
  }, [location.pathname, setIsCollapsed]);

  // Auto-collapse on mobile and enforce collapse rules
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsCollapsed(false);
      } else {
        // On desktop, enforce collapse rules based on current view
        if (shouldAlwaysCollapse && !isCollapsed) {
          setIsCollapsed(true);
        }
      }
    };

    // Enforce collapse rules whenever the active view changes
    if (shouldAlwaysCollapse && !isCollapsed) {
      setIsCollapsed(true);
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setIsCollapsed, shouldAlwaysCollapse, isCollapsed]);

  const MenuItem = ({ item, isCollapsed }) => {
    const Icon = item.icon;
    const isActive = currentActiveView === item.id;
    
    return (
      <button
        onClick={() => handleMenuItemClick(item.id)}
        className={`relative flex items-center w-full rounded-md transition-all duration-200 group ${
          isActive
            ? 'bg-white text-blue-600 shadow-sm border border-blue-200'
            : 'text-gray-700 hover:bg-white hover:text-blue-600 hover:shadow-sm border border-transparent'
        } ${isCollapsed ? 'justify-center px-2 py-3' : 'px-3 py-2 gap-3'}`}
        title={isCollapsed ? item.label : ''}
      >
        <Icon size={18} className="flex-shrink-0" />
        
        {!isCollapsed && (
          <div className="flex-1 flex items-center justify-between">
            <span className="font-medium text-sm">{item.label}</span>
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
                {/* Hide collapse button when on company or people pages */}
                {!shouldAlwaysCollapse && (
                  <button 
                    onClick={handleToggleCollapse}
                    className="hidden lg:block p-1 hover:bg-white hover:bg-opacity-50 rounded-lg transition-all duration-200 hover:scale-110"
                    title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                  >
                    {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                  </button>
                )}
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