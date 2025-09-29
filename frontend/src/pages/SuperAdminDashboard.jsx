import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  Menu,
  Download,
  UserPlus,
  TrendingUp,
  Clock,
  UserCheck,
  FileText,
  Globe,
  Home,
  Users,
  BarChart3,
  Database,
  Settings,
  Cpu,
  Server,
  HardDrive,
  Network,
  Zap,
  Activity,
  ShieldCheck,
  CheckCircle,
  AlertTriangle,
  X
} from "lucide-react";
import SuperAdminManagement from "./SuperAdminManagement";
import SidebarSuperAdmin from "./SidebarSuperAdmin";

const StatCard = ({ icon: Icon, title, value, subtitle, trend, gradient }) => (
  <div className={`bg-gradient-to-br ${gradient} p-6 rounded-2xl shadow-lg border border-white border-opacity-20 backdrop-blur-sm hover:scale-105 transition-transform duration-300 transform-gpu hover:shadow-2xl hover:z-10 relative`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-white text-opacity-80 text-sm font-medium">{title}</p>
        <p className="text-3xl font-bold text-white mt-2">{value}</p>
        {subtitle && <p className="text-white text-opacity-60 text-xs mt-1">{subtitle}</p>}
        {trend && (
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp size={14} className="text-white" />
            <p className="text-white text-opacity-90 text-xs font-medium">{trend}</p>
          </div>
        )}
      </div>
      <div className="p-3 rounded-2xl bg-white bg-opacity-20">
        <Icon size={28} className="text-white" />
      </div>
    </div>
  </div>
);

const SystemHealthCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 transform-gpu hover:border-blue-200 hover:z-10 relative">
    <div className="flex items-center justify-between mb-3">
      <span className="text-sm font-medium text-gray-600">{title}</span>
      <Icon size={20} className={color} />
    </div>
    <div className="flex items-end justify-between">
      <span className="text-2xl font-bold text-gray-900">{value}</span>
      <div className="w-16 bg-gray-200 rounded-full h-2">
        <div 
          className={`h-2 rounded-full ${color.replace('text', 'bg')}`}
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  </div>
);

const SuperAdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  // Sample data
  const [users] = useState([
    {
      id: 1,
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      role: "Admin",
      status: "active",
      lastLogin: "2024-01-15 14:30",
      avatar: "JD",
    },
    {
      id: 2,
      firstName: "Jane",
      lastName: "Smith",
      email: "jane@example.com",
      role: "User",
      status: "active",
      lastLogin: "2024-01-14 09:15",
      avatar: "JS",
    },
    {
      id: 3,
      firstName: "Mike",
      lastName: "Johnson",
      email: "mike@example.com",
      role: "Admin",
      status: "active",
      lastLogin: "2024-01-10 16:45",
      avatar: "MJ",
    },
    {
      id: 4,
      firstName: "Sarah",
      lastName: "Wilson",
      email: "sarah@example.com",
      role: "User",
      status: "active",
      lastLogin: "2024-01-16 11:20",
      avatar: "SW",
    },
    {
      id: 5,
      firstName: "David",
      lastName: "Brown",
      email: "david@example.com",
      role: "User",
      status: "active",
      lastLogin: "2024-01-17 08:45",
      avatar: "DB",
    }
  ]);

  const [systemStats] = useState({
    cpuUsage: 45,
    memoryUsage: 68,
    storageUsage: 42,
    networkLatency: 28,
    activeSessions: 24,
    uptime: "99.9%"
  });

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New user registration",
      message: "Sarah Wilson just signed up",
      time: "5 min ago",
      type: "info",
      read: false
    },
    {
      id: 2,
      title: "System Update Available",
      message: "Version 2.1.0 is ready to install",
      time: "1 hour ago",
      type: "warning",
      read: false
    },
    {
      id: 3,
      title: "Security Alert",
      message: "Unusual login activity detected",
      time: "2 hours ago",
      type: "error",
      read: true
    }
  ]);

  const [analyticsData] = useState({
    totalVisits: 12457,
    uniqueVisitors: 8934,
    bounceRate: 32.5,
    avgSessionDuration: "00:04:23",
    topPages: [
      { page: "/dashboard", visits: 3456, conversion: 12.3 },
      { page: "/reports", visits: 2345, conversion: 8.7 },
      { page: "/settings", visits: 1876, conversion: 15.2 },
      { page: "/users", visits: 1567, conversion: 6.4 }
    ],
    trafficSources: {
      direct: 45,
      organic: 30,
      social: 15,
      referral: 10
    }
  });

  // Add error boundary for view changes
  const handleViewChange = (newView) => {
    try {
      console.log("Changing view from", activeView, "to", newView);
      setActiveView(newView);
    } catch (error) {
      console.error("Error changing view:", error);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
      navigate("/login");
    }
  };

  const handlePortalSelect = () => {
    navigate("/portal-select");
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const DashboardView = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-2xl hover:shadow-3xl transition-all duration-300">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div>
            <h2 className="text-3xl font-bold mb-2">
              Welcome back, {user?.name || "Super Admin"}! 
            </h2>
            <p className="text-blue-100 text-lg">
              Here's what's happening with your system today.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="bg-white bg-opacity-20 backdrop-blur-sm px-6 py-3 rounded-xl hover:bg-opacity-30 hover:scale-105 transition-all duration-300 flex items-center gap-2">
              <Download size={18} />
              Export Report
            </button>
            <button 
              onClick={() => handleViewChange("user-management")}
              className="bg-white text-blue-600 px-6 py-3 rounded-xl hover:bg-blue-50 hover:scale-105 transition-all duration-300 flex items-center gap-2 font-medium"
            >
              <UserPlus size={18} />
              Add User
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={Users}
          title="Total Users"
          value={users.length}
          subtitle="Active users"
          trend="+12% this month"
          gradient="from-blue-500 to-blue-600"
        />
        <StatCard 
          icon={ShieldCheck}
          title="Admins"
          value={users.filter(u => u.role === 'Admin').length}
          subtitle="Administrators"
          gradient="from-purple-500 to-purple-600"
        />
        <StatCard 
          icon={Activity}
          title="Active Sessions"
          value="24"
          subtitle="Current users"
          trend="+5 today"
          gradient="from-green-500 to-green-600"
        />
        <StatCard 
          icon={Zap}
          title="System Health"
          value="100%"
          subtitle="Uptime"
          gradient="from-emerald-500 to-emerald-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
          <h3 className="font-semibold text-gray-900 mb-6 text-lg">System Health</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <SystemHealthCard 
              title="CPU Usage" 
              value={systemStats.cpuUsage} 
              icon={Cpu}
              color="text-blue-600"
            />
            <SystemHealthCard 
              title="Memory" 
              value={systemStats.memoryUsage} 
              icon={Server}
              color="text-green-600"
            />
            <SystemHealthCard 
              title="Storage" 
              value={systemStats.storageUsage} 
              icon={HardDrive}
              color="text-purple-600"
            />
            <SystemHealthCard 
              title="Network" 
              value={100 - systemStats.networkLatency} 
              icon={Network}
              color="text-orange-600"
            />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
          <h3 className="font-semibold text-gray-900 mb-6 text-lg">Quick Actions</h3>
          <div className="space-y-3">
            <button 
              onClick={() => handleViewChange("user-management")}
              className="w-full p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 hover:scale-105 transition-all duration-200 text-left flex items-center gap-3"
            >
              <Users className="text-blue-600" size={20} />
              <div>
                <p className="font-medium text-gray-900">Manage Users</p>
                <p className="text-sm text-gray-600">Add, edit, or remove users</p>
              </div>
            </button>
            <button 
              onClick={() => handleViewChange("settings")}
              className="w-full p-4 border border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 hover:scale-105 transition-all duration-200 text-left flex items-center gap-3"
            >
              <Settings className="text-green-600" size={20} />
              <div>
                <p className="font-medium text-gray-900">System Settings</p>
                <p className="text-sm text-gray-600">Configure system options</p>
              </div>
            </button>
            <button className="w-full p-4 border border-gray-200 rounded-xl hover:border-purple-300 hover:bg-purple-50 hover:scale-105 transition-all duration-200 text-left flex items-center gap-3">
              <Database className="text-purple-600" size={20} />
              <div>
                <p className="font-medium text-gray-900">Backup Data</p>
                <p className="text-sm text-gray-600">Create system backup</p>
              </div>
            </button>
            <button 
              onClick={() => handleViewChange("analytics")}
              className="w-full p-4 border border-gray-200 rounded-xl hover:border-orange-300 hover:bg-orange-50 hover:scale-105 transition-all duration-200 text-left flex items-center gap-3"
            >
              <BarChart3 className="text-orange-600" size={20} />
              <div>
                <p className="font-medium text-gray-900">View Reports</p>
                <p className="text-sm text-gray-600">Analytics dashboard</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
          <h3 className="font-semibold text-gray-900 mb-6 text-lg">Recent Activity</h3>
          <div className="space-y-4">
            {users.slice(0, 4).map(user => (
              <div key={user.id} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200 hover:scale-105 transform-gpu">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                  <span className="font-bold text-blue-600 text-sm">{user.avatar}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-xs text-gray-500">Last login: {user.lastLogin} | Role: {user.role}</p>
                </div>
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Active
                </span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
          <h3 className="font-semibold text-gray-900 mb-6 text-lg">Top Administrators</h3>
          <div className="space-y-4">
            {users.filter(u => u.role === 'Admin').slice(0, 3).map(user => (
              <div key={user.id} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200 hover:scale-105 transform-gpu">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="font-bold text-white text-sm">{user.avatar}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{user.firstName} {user.lastName}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{user.lastLogin.split(' ')[0]}</p>
                  <p className="text-xs text-gray-500">Last active</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const AnalyticsView = () => (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
          <p className="text-gray-600">Comprehensive overview of system usage and performance</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2.5 rounded-xl hover:from-blue-700 hover:to-indigo-700 hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-2">
            <Download size={18} />
            Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={Users}
          title="Total Visits"
          value={analyticsData.totalVisits.toLocaleString()}
          subtitle="All time visits"
          trend="+8.2% this month"
          gradient="from-blue-500 to-blue-600"
        />
        <StatCard 
          icon={UserCheck}
          title="Unique Visitors"
          value={analyticsData.uniqueVisitors.toLocaleString()}
          subtitle="Distinct users"
          trend="+5.7% this month"
          gradient="from-green-500 to-green-600"
        />
        <StatCard 
          icon={TrendingUp}
          title="Bounce Rate"
          value={`${analyticsData.bounceRate}%`}
          subtitle="Single page visits"
          trend="-2.1% improvement"
          gradient="from-purple-500 to-purple-600"
        />
        <StatCard 
          icon={Clock}
          title="Avg. Session"
          value={analyticsData.avgSessionDuration}
          subtitle="Average duration"
          trend="+00:23 longer"
          gradient="from-orange-500 to-orange-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-6 text-lg">Top Pages</h3>
          <div className="space-y-4">
            {analyticsData.topPages.map((page, index) => (
              <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{page.page}</p>
                    <p className="text-sm text-gray-500">{page.visits.toLocaleString()} visits</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  {page.conversion}% conversion
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-6 text-lg">Traffic Sources</h3>
          <div className="space-y-4">
            {Object.entries(analyticsData.trafficSources).map(([source, percentage]) => (
              <div key={source} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700 capitalize">{source}</span>
                  <span className="text-gray-900 font-semibold">{percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full bg-blue-600"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const Header = () => (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30 backdrop-blur-sm bg-white/95">
      <div className="flex items-center justify-between px-4 py-2 lg:px-6 lg:py-3">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-xl hover:scale-105 transition-all duration-200"
          >
            <Menu size={20} />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            {activeView === "dashboard" ? "Dashboard Overview" : 
             activeView === "user-management" ? "User Management" :
             activeView === "analytics" ? "Analytics Dashboard" :
             activeView === "system-logs" ? "System Logs" :
             activeView === "settings" ? "System Settings" : "SuperAdmin Panel"}
          </h1>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <button 
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="p-2 hover:bg-gray-100 rounded-xl relative hover:scale-105 transition-all duration-200"
            >
              <Bell size={20} />
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              )}
            </button>
            
            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 z-40">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                  <h3 className="font-semibold text-gray-900">Notifications</h3>
                  <button 
                    onClick={markAllNotificationsAsRead}
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    Mark all as read
                  </button>
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {notifications.map(notification => (
                    <div key={notification.id} className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                      !notification.read ? 'bg-blue-50' : ''
                    }`}>
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-full ${
                          notification.type === 'info' ? 'bg-blue-100' :
                          notification.type === 'warning' ? 'bg-yellow-100' :
                          'bg-red-100'
                        }`}>
                          {notification.type === 'info' && <CheckCircle size={16} className="text-blue-600" />}
                          {notification.type === 'warning' && <AlertTriangle size={16} className="text-yellow-600" />}
                          {notification.type === 'error' && <AlertTriangle size={16} className="text-red-600" />}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{notification.title}</p>
                          <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                          <p className="text-xs text-gray-400 mt-2">{notification.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 text-center">
                  <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handlePortalSelect}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2.5 rounded-xl hover:from-blue-700 hover:to-indigo-700 hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-2"
          >
            <Globe size={18} />
            Switch Portal
          </button>
        </div>
      </div>
    </header>
  );

  // Debug logging
  useEffect(() => {
    console.log("SuperAdminDashboard state:", {
      activeView,
      isSidebarOpen,
      user: user ? "exists" : "null"
    });
  }, [activeView, isSidebarOpen, user]);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Sidebar Component - Fixed props */}
      <SidebarSuperAdmin 
        activeView={activeView}
        setActiveView={handleViewChange}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      <main className="flex-1 lg:ml-0 min-w-0">
        <Header />
        <div className="p-4 lg:p-6">
          {activeView === "dashboard" && <DashboardView />}
          {activeView === "user-management" && <SuperAdminManagement />}
          {activeView === "analytics" && <AnalyticsView />}
          {activeView === "system-logs" && (
            <div className="text-center py-12">
              <h3 className="text-lg font-medium text-gray-900 mb-2">System Logs</h3>
              <p className="text-gray-500">System logs view coming soon...</p>
            </div>
          )}
          {activeView === "settings" && (
            <div className="text-center py-12">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Settings</h3>
              <p className="text-gray-500">Settings view coming soon...</p>
            </div>
          )}
        </div>
      </main>

      {/* Overlay for dropdowns */}
      {(isNotificationsOpen || isUserMenuOpen) && (
        <div 
          className="fixed inset-0 z-30"
          onClick={() => {
            setIsNotificationsOpen(false);
            setIsUserMenuOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default SuperAdminDashboard;