import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Home, Users, Database, X, Zap, ChevronLeft, ChevronRight,
  Sparkles, LogOut, Crown, Menu, Shield
} from "lucide-react";
import { authService } from "../services/auth";

const menuItems = [
  { id: "dashboard",        label: "Dashboard",        icon: Home,     shortcut: "G D" },
  { id: "user-management",  label: "User Management",  icon: Users,    shortcut: "G U" },
  { id: "system-logs",      label: "System Logs",      icon: Database, shortcut: "G L" },
  { id: "automation-jobs",  label: "Automation Jobs",  icon: Zap,      shortcut: "G A" },
];

const SidebarSuperAdmin = ({ activeView, setActiveView, isSidebarOpen, setIsSidebarOpen }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (!setActiveView || !setIsSidebarOpen) return null;

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "SA";

  const handleNav = (id) => {
    setActiveView(id);
    setIsSidebarOpen(false);
  };

  const handleLogout = async () => {
    try { await authService.logout(); } catch {}
    if (logout) logout();
    localStorage.removeItem("ACCESS_TOKEN");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <>
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 bottom-0 z-50 flex flex-col
          bg-slate-900 border-r border-white/[0.06]
          sidebar-transition
          ${isCollapsed ? "w-[68px]" : "w-[248px]"}
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          lg:sticky lg:top-0 lg:h-screen lg:flex-shrink-0
        `}
      >
        {/* Logo */}
        <div className={`flex items-center h-14 flex-shrink-0 border-b border-white/[0.06] ${isCollapsed ? "justify-center px-3" : "px-4 gap-3"}`}>
          <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-violet-700 rounded-lg flex items-center justify-center flex-shrink-0 shadow-brand-sm">
            <Shield size={15} className="text-white" />
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate leading-tight tracking-tight">Super Admin</p>
              <p className="text-[10px] text-slate-500 truncate leading-tight font-medium tracking-wide uppercase">DCM Control Center</p>
            </div>
          )}
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:text-slate-300 flex-shrink-0">
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav className={`flex-1 overflow-y-auto sidebar-scroll py-4 ${isCollapsed ? "px-2" : "px-3"}`}>
          {!isCollapsed && (
            <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-widest px-3 mb-2">Control</p>
          )}
          <div className="space-y-0.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  title={isCollapsed ? item.label : undefined}
                  className={`relative group flex items-center gap-3 w-full rounded-lg transition-all duration-150 ${isCollapsed ? "px-0 py-2.5 justify-center" : "px-3 py-2.5"} ${active ? "bg-white/[0.08] text-white sidebar-item-active" : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-200"}`}
                >
                  <Icon size={18} strokeWidth={1.8} className={`flex-shrink-0 transition-all duration-150 ${active ? "text-violet-400" : "text-slate-500 group-hover:text-slate-300"}`} />
                  {!isCollapsed && (
                    <>
                      <span className={`text-[13px] font-medium truncate flex-1 ${active ? "text-white" : ""}`}>{item.label}</span>
                      {item.shortcut && !active && (
                        <span className="text-[10px] text-slate-700 font-mono opacity-0 group-hover:opacity-100 transition-opacity">{item.shortcut}</span>
                      )}
                    </>
                  )}
                  {isCollapsed && (
                    <div className="tooltip left-full ml-3">{item.label}</div>
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* User Section */}
        <div className="sidebar-user-section">
          {isCollapsed ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center rounded-lg flex-shrink-0 font-bold text-white shadow-sm bg-gradient-to-br from-violet-500 to-violet-700 text-xs" title={user?.name || "Super Admin"}>
                <Crown size={13} />
              </div>
              <button onClick={handleLogout} title="Log out" className="p-1.5 rounded-lg text-slate-600 hover:text-rose-400 hover:bg-rose-500/10 transition-all">
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 flex items-center justify-center rounded-lg flex-shrink-0 font-bold text-white shadow-sm bg-gradient-to-br from-violet-500 to-violet-700 text-xs">
                <Crown size={13} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-200 truncate leading-tight">{user?.name || "Super Admin"}</p>
                <p className="text-[10px] text-violet-400 truncate leading-tight font-medium">Super Admin</p>
              </div>
              <button onClick={handleLogout} title="Log out" className="p-1.5 rounded-lg text-slate-600 hover:text-rose-400 hover:bg-rose-500/10 transition-all flex-shrink-0">
                <LogOut size={14} />
              </button>
            </div>
          )}
        </div>

        {/* Collapse Toggle */}
        <div className="hidden lg:flex items-center justify-end px-3 py-3 border-t border-white/[0.06]">
          <button onClick={() => setIsCollapsed(!isCollapsed)} className="p-1.5 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] transition-all">
            {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>
      </aside>

      {/* Mobile Toggle */}
      {!isSidebarOpen && (
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden fixed top-3.5 left-4 z-40 p-2 bg-slate-900 text-slate-300 rounded-xl shadow-elevated border border-slate-700/50 hover:bg-slate-800 transition-colors"
        >
          <Menu size={18} />
        </button>
      )}
    </>
  );
};

export default SidebarSuperAdmin;
