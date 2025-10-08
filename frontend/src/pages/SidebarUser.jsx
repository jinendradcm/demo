import React, { useState } from 'react';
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
  ChevronRight
} from 'lucide-react';

const SidebarUser = ({ activeView, setActiveView, handleLogout, isSidebarOpen, toggleSidebar }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'company', label: 'Company Search', icon: Building2 },
    { id: 'people', label: 'People Search', icon: Users },
    { id: 'saved-search', label: 'Saved Search', icon: Bookmark },
    { id: 'exports', label: 'Exports', icon: Download },
    { id: 'settings', label: 'Settings', icon: Settings },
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

  return (
    <>
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => toggleSidebar(false)}
        />
      )}

      <aside className={`
        fixed top-0 left-0 h-full bg-gradient-to-br from-blue-50 to-blue-100 shadow-xl flex flex-col z-50
        transition-all duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${isCollapsed ? 'w-16' : 'w-48'}
      `}>
        <div className="flex flex-col h-full">
          <div className={`flex-shrink-0 border-b border-blue-200 ${isCollapsed ? 'p-2' : 'p-3'}`}>
            <div className="flex items-center justify-between">
              {!isCollapsed ? (
                <>
                  <div className="flex items-center justify-center w-full">
                    <img 
                      src="/image.png" 
                      alt="Company Logo" 
                      className="h-16 w-16"
                    />
                  </div>
                  <button 
                    onClick={() => toggleSidebar(false)}
                    className="lg:hidden p-1 hover:bg-white rounded-lg transition-all duration-200"
                  >
                    <X size={20} className="text-gray-600" />
                  </button>
                </>
              ) : (
                <div className="w-full flex justify-center">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                    DC
                  </div>
                </div>
              )}
              
              <button 
                onClick={handleToggleCollapse}
                className="hidden lg:flex p-1 hover:bg-white rounded-lg transition-all duration-200 ml-1"
                title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
              </button>
            </div>
            
            {!isCollapsed && (
              <p className="text-xs text-gray-500 text-center mt-1">User</p>
            )}
          </div>
          
          <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleMenuItemClick(item.id)}
                  className={`flex items-center w-full rounded-lg transition-all duration-200 group ${
                    activeView === item.id
                      ? 'bg-white text-blue-600 shadow-md border border-blue-200'
                      : 'text-gray-700 hover:bg-white hover:text-blue-600 hover:shadow-sm border border-transparent'
                  } ${isCollapsed ? 'justify-center p-2' : 'px-2 py-2 gap-2'}`}
                  title={isCollapsed ? item.label : ''}
                >
                  <Icon size={20} className="flex-shrink-0" />
                  {!isCollapsed && (
                    <span className="font-medium text-sm">{item.label}</span>
                  )}
                </button>
              );
            })}
          </nav>
          
          <div className="flex-shrink-0 p-2 border-t border-blue-200">
            <button
              onClick={handleLogout}
              className={`flex items-center w-full rounded-lg text-red-600 hover:bg-white hover:shadow-sm transition-all duration-200 ${
                isCollapsed ? 'justify-center p-2' : 'px-2 py-2 gap-2'
              } border border-transparent hover:border-red-200`}
              title={isCollapsed ? 'Logout' : ''}
            >
              <LogOut size={20} className="flex-shrink-0" />
              {!isCollapsed && (
                <span className="font-medium text-sm">Logout</span>
              )}
            </button>
          </div>
        </div>
      </aside>

      {!isSidebarOpen && (
        <button
          onClick={() => toggleSidebar(true)}
          className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition-all duration-200"
        >
          <Menu size={20} />
        </button>
      )}
    </>
  );
};

export default SidebarUser;