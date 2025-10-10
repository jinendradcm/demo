import React from 'react';
import { 
  Building2, Users, Bookmark, Download, Search, List,
  Home as HomeIcon, BarChart2, Calendar, Clock, Database
} from 'lucide-react';

// Unified light color scheme
const colorScheme = {
  primary: "bg-gradient-to-br from-blue-50 to-blue-100",
  secondary: "bg-gradient-to-br from-purple-50 to-purple-100",
  success: "bg-gradient-to-br from-green-50 to-green-100",
  info: "bg-gradient-to-br from-cyan-50 to-cyan-100",
  warning: "bg-gradient-to-br from-yellow-100 to-yellow-200",
  light: "bg-gradient-to-br from-gray-100 to-gray-200"
};

// Dashboard View Component
const UserDashboard = ({ setActiveView, isSidebarCollapsed }) => {
  const stats = [
    { 
      title: 'Total Companies', 
      value: '2.4M', 
      change: '+12.4%', 
      icon: Building2, 
      color: colorScheme.primary,
      iconColor: 'text-blue-600'
    },
    { 
      title: 'Active Contacts', 
      value: '184K', 
      change: '+8.2%', 
      icon: Users, 
      color: colorScheme.success,
      iconColor: 'text-green-600'
    },
    { 
      title: 'Saved Lists', 
      value: '24', 
      change: '+3.1%', 
      icon: Bookmark, 
      color: colorScheme.secondary,
      iconColor: 'text-purple-600'
    },
    { 
      title: 'Exports Used', 
      value: '156/200', 
      change: '78%', 
      icon: Download, 
      color: colorScheme.warning,
      iconColor: 'text-orange-600'
    }
  ];
 
  const recentActivities = [
    { action: 'Company Search', details: 'Technology sector in California', time: '2 min ago', icon: Search },
    { action: 'List Created', details: 'Enterprise Companies Q4', time: '1 hour ago', icon: List },
    { action: 'Export Completed', details: '500 companies exported', time: '3 hours ago', icon: Download },
    { action: 'Contact Saved', details: 'Added to Sales Prospects', time: '5 hours ago', icon: Bookmark }
  ];

  const quickActions = [
    { label: 'New Company Search', icon: Building2, view: 'company', color: colorScheme.primary },
    { label: 'Find People', icon: Users, view: 'people', color: colorScheme.success },
    { label: 'Create List', icon: List, view: 'saved-search', color: colorScheme.secondary },
    { label: 'Generate Export', icon: Download, view: 'exports', color: colorScheme.warning }
  ];

  return (
    <div className="flex-1 p-4 lg:p-6 space-y-6 lg:space-y-8 overflow-auto">
      {/* Welcome Banner */}
      <div className={`${colorScheme.primary} rounded-2xl p-6 text-gray-800 border border-blue-200`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome back, John!</h1>
            <p className="text-gray-600">Ready to discover your next business opportunity? You have 156 new company matches.</p>
          </div>
          <button className="mt-4 lg:mt-0 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:shadow-md transition-all transform hover:scale-105 border border-blue-200">
            View New Matches
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={`${stat.color} rounded-xl shadow-sm border border-gray-200 p-4 lg:p-6 hover:shadow-md transition-shadow`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                  <p className="text-xl lg:text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-green-600 text-sm font-medium mt-1">{stat.change}</p>
                </div>
                <div className="p-2 lg:p-3 rounded-xl bg-white bg-opacity-50">
                  <Icon size={20} className={stat.iconColor} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              onClick={() => setActiveView(action.view)}
              className={`${action.color} text-gray-800 p-3 lg:p-4 rounded-xl transition-all transform hover:scale-105 flex items-center gap-3 border border-gray-200 hover:shadow-md`}
            >
              <Icon size={18} />
              <span className="font-medium text-sm">{action.label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 lg:p-6">
          <div className="flex items-center justify-between mb-4 lg:mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
          </div>
          <div className="space-y-3 lg:space-y-4">
            {recentActivities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={index} className="flex items-center gap-3 lg:gap-4 p-2 lg:p-3 hover:bg-gray-50 rounded-lg transition border border-gray-100">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm lg:text-base truncate">{activity.action}</p>
                    <p className="text-xs lg:text-sm text-gray-600 truncate">{activity.details}</p>
                  </div>
                  <span className="text-xs text-gray-500 flex-shrink-0">{activity.time}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 lg:p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 lg:mb-6">Search Performance</h3>
          <div className="space-y-3 lg:space-y-4">
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Search Accuracy</span>
                <span>94%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '94%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Data Coverage</span>
                <span>87%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '87%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Export Success</span>
                <span>98%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '98%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;