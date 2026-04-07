import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import SystemLogs from "./SystemLogs";
import Settings from "./user/Settings";
import {
  Menu,
  UserPlus,
  FileText,
  Globe,
  Home,
  Users,
  Database,
  Settings as SettingsIcon,
  X,
  RefreshCw,
  User as UserIcon,
  LogOut,
  Crown,
  ChevronDown,
  Sparkles,
  Rocket,
  ArrowUpRight,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import SuperAdminManagement from "./SuperAdminManagement";
import SidebarSuperAdmin from "./SidebarSuperAdmin";
import AutomationJobs from "./AutomationJobs";

// Unified light color scheme
const colorScheme = {
  primary: "bg-gradient-to-br from-blue-50 to-blue-100",
  secondary: "bg-gradient-to-br from-purple-50 to-purple-100",
  success: "bg-gradient-to-br from-green-50 to-green-100",
  info: "bg-gradient-to-br from-cyan-50 to-cyan-100",
  warning: "bg-gradient-to-br from-yellow-100 to-yellow-200",
  light: "bg-gradient-to-br from-gray-100 to-gray-200",
};

// Enhanced Profile Dropdown Component
const ProfileDropdown = ({
  user,
  selectedPortal,
  onSwitchPortal,
  onSettings,
  onLogout,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const getUserRoleDisplay = () => {
    if (user?.roles?.includes("superadmin") || user?.role === "superadmin") {
      return "Super Admin";
    } else if (user?.roles?.includes("admin") || user?.role === "admin") {
      return "Admin";
    }
    return "User";
  };

  const getUserEmail = () => {
    return user?.email || "";
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md transition-all duration-200"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
            {user?.roles?.includes("superadmin") ||
            user?.role === "superadmin" ? (
              <Crown size={16} className="text-white" />
            ) : (
              <UserIcon size={16} className="text-white" />
            )}
          </div>
          <div className="text-left hidden lg:block">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900 text-sm">
                {getUserRoleDisplay()}
              </span>
              {user?.roles?.includes("superadmin") ||
              user?.role === "superadmin" ? (
                <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full font-medium">
                  SA
                </span>
              ) : null}
            </div>
            <span className="text-xs text-gray-500 block">
              {getUserEmail()}
            </span>
          </div>
        </div>
        <ChevronDown
          size={16}
          className={`text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-purple-50 to-indigo-50">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                {user?.roles?.includes("superadmin") ||
                user?.role === "superadmin" ? (
                  <Crown size={20} className="text-white" />
                ) : (
                  <UserIcon size={20} className="text-white" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-gray-900 text-sm truncate">
                    {getUserRoleDisplay()}
                  </h3>
                  {user?.roles?.includes("superadmin") ||
                  user?.role === "superadmin" ? (
                    <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full font-medium border border-purple-200">
                      Super Admin
                    </span>
                  ) : null}
                </div>
                <p className="text-xs text-gray-600 truncate">
                  {getUserEmail()}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <Globe size={12} className="text-gray-400" />
                  <span className="text-xs text-gray-500">
                    Portal: {selectedPortal}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="py-2">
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
                <div className="text-xs text-gray-500">
                  Change to different portal
                </div>
              </div>
            </button>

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
                <div className="text-xs text-gray-500">
                  Manage your preferences
                </div>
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
                  <div className="text-xs text-red-500">
                    Sign out from system
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Creative Quick Actions Card Component
const QuickActionsCard = ({ onUserManagement, onSystemLogs }) => {
  const [activeAction, setActiveAction] = useState(null);

  const quickActions = [
    {
      id: "user-management",
      title: "User Management",
      description: "Manage users and permissions",
      icon: Users,
      color: "from-green-500 to-emerald-600",
      hoverColor: "hover:from-green-600 hover:to-emerald-700",
      onClick: onUserManagement,
    },
    {
      id: "system-logs",
      title: "System Logs",
      description: "Monitor system activities",
      icon: FileText,
      color: "from-orange-500 to-amber-600",
      hoverColor: "hover:from-orange-600 hover:to-amber-700",
      onClick: onSystemLogs,
    },
  ];

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-50 rounded-full blur-3xl -mr-32 -mt-32 opacity-50 group-hover:opacity-80 transition-opacity"></div>

      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center border border-brand-100 shadow-sm group-hover:scale-110 transition-transform duration-500">
            <Rocket size={28} className="text-brand-600" />
          </div>
          <div>
            <h3 className="font-black text-slate-900 text-2xl tracking-tight">
              System Orks
            </h3>
            <p className="text-slate-500 text-sm font-medium">
              Critical Administrative Orchestration
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">
            Platform Ready
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        {quickActions.map((action) => (
          <button
            key={action.id}
            onClick={() => {
              setActiveAction(action.id);
              setTimeout(() => setActiveAction(null), 1000);
              action.onClick();
            }}
            className="group relative bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:bg-white hover:border-brand-500/30 hover:shadow-xl hover:shadow-brand-500/5 transition-all duration-300 text-left overflow-hidden active:scale-[0.98]"
          >
            <div className="flex items-center gap-5 relative z-10">
              <div
                className={`p-4 rounded-xl bg-gradient-to-br ${action.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-500`}
              >
                <action.icon size={24} strokeWidth={2.5} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-black text-slate-900 text-lg tracking-tight mb-1 group-hover:text-brand-600 transition-colors">
                  {action.title}
                </h4>
                <p className="text-slate-500 text-sm font-medium line-clamp-1 group-hover:text-slate-600 transition-colors">
                  {action.description}
                </p>
              </div>
              <ArrowUpRight
                size={20}
                className="text-slate-300 group-hover:text-brand-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
              />
            </div>

            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-brand-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
          <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">
            Global Telemetry Active
          </span>
        </div>
        <div className="text-[10px] text-slate-400 font-medium">
          Last Sync: Just Now
        </div>
      </div>
    </div>
  );
};

const SuperAdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [users, setUsers] = useState([]);

  const selectedPortal =
    localStorage.getItem("selected_portal") || "Super Admin Portal";

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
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

  const handleSettings = () => {
    setActiveView("settings");
  };

  const DashboardView = () => (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-white p-8 lg:p-10 shadow-premium border border-slate-200/60 group">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-50 rounded-full blur-[120px] -mr-48 -mt-48 opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-50 rounded-full blur-[80px] -ml-32 -mb-32 opacity-40"></div>

        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                  <p className="text-emerald-600 text-[10px] font-black uppercase tracking-[0.2em]">
                    System Status: Operational
                  </p>
                </div>
              </div>
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mb-4 leading-tight">
              Welcome Back,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-600">
                {user?.name || "Super Admin"}
              </span>
            </h2>
            <p className="text-slate-500 text-base font-medium leading-relaxed max-w-xl">
              The platform is performing optimally across all nodes. All
              background orchestration workers are synchronized and processing
              metrics in real-time.
            </p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setActiveView("user-management")}
              className="group/btn relative px-8 py-4 bg-brand-500 text-white rounded-2xl hover:bg-brand-600 shadow-xl shadow-brand-500/20 transition-all duration-300 font-black text-xs uppercase tracking-widest active:scale-95 flex items-center gap-3 overflow-hidden"
            >
              <div className="relative z-10 flex items-center gap-3">
                <UserPlus size={18} strokeWidth={2.5} />
                <span>Expand System Access</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions Card */}
      <QuickActionsCard
        onUserManagement={() => setActiveView("user-management")}
        onSystemLogs={() => setActiveView("system-logs")}
      />
    </div>
  );

  const Header = () => (
    <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200/60 h-16 flex items-center px-5 sm:px-6 gap-4 sticky top-0 z-40 shadow-xs">
      <div className="flex-1 flex items-center gap-1.5 min-w-0">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden p-2 hover:bg-slate-100 rounded-lg text-slate-500 mr-1"
        >
          <Menu size={18} />
        </button>

        {/* Desktop Toggle Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex p-2 rounded-xl text-slate-400 hover:text-violet-600 hover:bg-violet-50 transition-all duration-200 border border-transparent hover:border-violet-100 mr-2"
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>

        <div className="w-px h-5 bg-slate-200 hidden lg:block mx-1 mr-2" />

        <div className="hidden lg:flex items-center gap-1 text-sm">
          <span className="text-slate-400 font-medium">Super Admin</span>
          <span className="text-slate-300 mx-0.5">/</span>
          <span className="font-semibold text-slate-900">
            {activeView === "dashboard"
              ? "Dashboard"
              : activeView === "user-management"
                ? "User Management"
                : activeView === "system-logs"
                  ? "System Logs"
                  : activeView === "automation-jobs"
                    ? "Automation Jobs"
                    : activeView === "settings"
                      ? "Settings"
                      : "Panel"}
          </span>
        </div>
        <div className="flex lg:hidden items-center">
          <span className="text-sm font-semibold text-slate-900">
            {activeView === "dashboard"
              ? "Dashboard"
              : activeView === "user-management"
                ? "Users"
                : activeView === "system-logs"
                  ? "Logs"
                  : activeView === "automation-jobs"
                    ? "Automation"
                    : activeView === "settings"
                      ? "Settings"
                      : "Panel"}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        <ProfileDropdown
          user={user}
          selectedPortal={selectedPortal}
          onSwitchPortal={handlePortalSelect}
          onSettings={handleSettings}
          onLogout={handleLogout}
        />
      </div>
    </header>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-surface-1">
      <SidebarSuperAdmin
        activeView={activeView}
        setActiveView={setActiveView}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      <main className="flex-1 min-w-0 flex flex-col overflow-hidden">
        <Header />
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 lg:p-5">
          {activeView === "dashboard" && <DashboardView />}
          {activeView === "user-management" && <SuperAdminManagement />}
          {activeView === "system-logs" && <SystemLogs />}
          {activeView === "automation-jobs" && <AutomationJobs />}
          {activeView === "settings" && <Settings />}
        </div>
      </main>
    </div>
  );
};

export default SuperAdminDashboard;
