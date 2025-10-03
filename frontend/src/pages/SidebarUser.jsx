import React from 'react';
import {
  Home,
  Building2,
  Users,
  Bookmark,
  List,
  Tag,
  Download,
  Settings,
  LogOut,
  FileText,
  BarChart2,
} from 'lucide-react';

const SidebarUser = ({ activeView, setActiveView, handleLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'company', label: 'Company Search', icon: Building2 },
    { id: 'people', label: 'People Search', icon: Users },
    { id: 'saved-search', label: 'Saved Search', icon: Bookmark },
    { id: 'list-management', label: 'List Management', icon: List },
    { id: 'label-management', label: 'Label Management', icon: Tag },
    { id: 'exports', label: 'Exports', icon: Download },
    { id: 'reports', label: 'Reports', icon: BarChart2 },
    { id: 'docs', label: 'Docs', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white shadow-lg flex flex-col">
      <div className="px-6 py-4 border-b">
        <img src="/image.png" alt="Company Logo" className="h-8 w-auto mb-2" />
        <p className="text-xs text-gray-500">User</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => {
                console.log(`Setting active view to ${item.id}`);
                setActiveView(item.id);
              }}
              className={`flex items-center gap-3 px-3 py-2 w-full rounded-md transition ${
                activeView === item.id
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
              }`}
            >
              <Icon size={18} />
              {item.label}
            </button>
          );
        })}
      </nav>
      
      <div className="p-4 border-t">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-red-600 hover:bg-red-50 transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default SidebarUser;