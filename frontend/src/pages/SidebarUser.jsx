import React, { useState, useEffect } from 'react';
import {
  Home,
  Building2,
  Users,
  Download,
  Menu,
  X,
} from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const SidebarUser = ({ isSidebarOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [activeView, setActiveView] = useState('dashboard');

  const mainMenuItems = [
    { id: 'dashboard', label: 'Home', icon: Home, to: "/user/dashboard" },
    { id: 'company', label: 'Company Search', icon: Building2, to: "/user/company-search" },
    { id: 'people', label: 'People Search', icon: Users, to: "/user/people-search" },
    { id: 'exports', label: 'Exports', icon: Download, to: "/user/exports" },
  ];

  const handleMenuItemClick = (itemId) => {
    setActiveView(itemId);
    
    // Close sidebar on mobile after selection
    if (window.innerWidth < 1024) {
      toggleSidebar(false);
    }
  };

  // Auto-detect route and set active view
  useEffect(() => {
    const path = location.pathname;
    let newActiveView = 'dashboard';
    
    if (path.includes('company-search')) {
      newActiveView = 'company';
    } else if (path.includes('people-search')) {
      newActiveView = 'people';
    } else if (path.includes('exports')) {
      newActiveView = 'exports';
    } else if (path.includes('dashboard')) {
      newActiveView = 'dashboard';
    }
    
    setActiveView(newActiveView);
  }, [location.pathname]);

  const MenuItem = ({ item }) => {
    const Icon = item.icon;
    const isActive = activeView === item.id;
    
    return (
      <button
        onClick={() => handleMenuItemClick(item.id)}
        className={`relative flex items-center justify-center w-full rounded-md transition-all duration-200 group ${
          isActive
            ? 'bg-white text-blue-600 shadow-sm border border-blue-200'
            : 'text-gray-700 hover:bg-white hover:text-blue-600 hover:shadow-sm border border-transparent'
        } px-2 py-3`}
        title={item.label}
      >
        <Icon size={18} className="flex-shrink-0" />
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
        w-10
        lg:sticky lg:top-0 lg:h-screen lg:flex-shrink-0
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="py-4 border-b border-blue-200 flex-shrink-0 px-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center justify-center w-full">
                <img
                  src="/image.png"
                  alt="User Portal Logo"
                  className="h-6 w-6"
                />
              </div>
              <button 
                onClick={() => toggleSidebar(false)}
                className="lg:hidden p-1 hover:bg-white hover:bg-opacity-50 rounded-lg transition-all duration-200"
              >
                <X size={14} className="text-gray-600" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-1 space-y-1 overflow-y-auto">
            <div className="space-y-1">
              {mainMenuItems.map((item) => (
                <Link key={item.id} to={item.to}>
                  <MenuItem item={item} />
                </Link>
              ))}
            </div>
          </nav>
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