import React from "react";
import {
  Home,
  Building2,
  Users,
  Download,
  X,
  Menu,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Settings,
  Sparkles,
  LogOut,
  Crown,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { authService } from "../services/auth";
import { useNavigate } from "react-router-dom";

const navItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: Home,
    to: "/user/dashboard",
    match: ["/user/dashboard"],
    shortcut: "G D",
  },
  {
    id: "company",
    label: "Companies",
    icon: Building2,
    to: "/user/company-search",
    match: ["/user/company-search"],
    shortcut: "G C",
  },
  {
    id: "people",
    label: "People",
    icon: Users,
    to: "/user/people-search",
    match: ["/user/people-search"],
    shortcut: "G P",
  },
  {
    id: "saved",
    label: "Saved Lists",
    icon: Bookmark,
    to: "/user/saved-search",
    match: ["/user/saved-search"],
    shortcut: "G S",
  },
  {
    id: "exports",
    label: "Exports",
    icon: Download,
    to: "/user/exports",
    match: ["/user/exports"],
    shortcut: "G E",
  },
];

const bottomItems = [
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    to: "/user/settings",
    match: ["/user/settings"],
  },
];

const SidebarUser = ({
  isSidebarOpen,
  toggleSidebar,
  isCollapsed,
  setIsCollapsed,
}) => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const isActive = (item) =>
    item.match.some((path) => location.pathname.startsWith(path));

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "U";

  const handleLogout = async () => {
    try {
      await authService.logout();
      if (logout) logout();
      localStorage.removeItem("ACCESS_TOKEN");
      localStorage.removeItem("user");
      navigate("/login", { replace: true });
    } catch (error) {
      localStorage.removeItem("ACCESS_TOKEN");
      localStorage.removeItem("user");
      if (logout) logout();
      navigate("/login", { replace: true });
    }
  };

  const NavItem = ({ item, collapsed }) => {
    const Icon = item.icon;
    const active = isActive(item);

    return (
      <Link
        to={item.to}
        onClick={() => {
          if (window.innerWidth < 1024) toggleSidebar(false);
        }}
        title={collapsed ? item.label : undefined}
        className={`relative group flex items-center gap-3 w-full rounded-xl transition-all duration-200 ${
          collapsed ? "px-0 py-2.5 justify-center" : "px-3 py-2.5"
        } ${
          active
            ? "bg-blue-50 text-blue-700 shadow-sm border border-blue-100/50"
            : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
        }`}
      >
        <Icon
          size={18}
          strokeWidth={active ? 2 : 1.8}
          className={`flex-shrink-0 transition-all duration-200 ${
            active
              ? "text-blue-600"
              : "text-slate-400 group-hover:text-blue-500"
          } ${!active ? "group-hover:scale-110" : ""}`}
        />
        {!collapsed && (
          <span
            className={`text-[13px] font-bold truncate transition-colors flex-1 ${
              active ? "text-blue-700" : "text-slate-600"
            }`}
          >
            {item.label}
          </span>
        )}

        {/* Tooltip for collapsed */}
        {collapsed && (
          <div className="tooltip left-full ml-3 flex items-center gap-2">
            {item.label}
            {item.shortcut && (
              <span className="text-slate-500 text-[10px]">{item.shortcut}</span>
            )}
          </div>
        )}

        {/* Keyboard shortcut hint (expanded mode) */}
        {!collapsed && item.shortcut && !active && (
          <span className="text-[10px] text-slate-700 font-mono opacity-0 group-hover:opacity-100 transition-opacity ml-auto">
            {item.shortcut}
          </span>
        )}
      </Link>
    );
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => toggleSidebar(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 bottom-0 z-50 flex flex-col
          bg-white/80 backdrop-blur-xl border-r border-slate-200/60
          sidebar-transition shadow-lg shadow-blue-900/5
          ${isCollapsed ? "w-[68px]" : "w-[248px]"}
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          lg:sticky lg:top-0 lg:h-screen lg:flex-shrink-0
        `}
      >
        {/* Logo Area */}
        <div
          className={`flex items-center h-16 flex-shrink-0 border-b border-slate-100 ${
            isCollapsed ? "justify-center px-3" : "px-5 gap-3"
          }`}
        >
          <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/20">
            <Sparkles size={16} className="text-white" />
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-gray-900 truncate leading-tight tracking-tight">
                DCM Intelligence
              </p>
              <p className="text-[10px] text-blue-600/70 truncate leading-tight font-bold tracking-wider uppercase">
                B2B Data Platform
              </p>
            </div>
          )}
          {/* Mobile close */}
          <button
            onClick={() => toggleSidebar(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/[0.05] flex-shrink-0 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Navigation */}
        <nav
          className={`flex-1 overflow-y-auto sidebar-scroll py-4 ${
            isCollapsed ? "px-2" : "px-3"
          }`}
        >
          {/* Main Section Label */}
          {!isCollapsed && (
            <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-widest px-3 mb-2">
              Main
            </p>
          )}
          <div className="space-y-0.5">
            {navItems.map((item) => (
              <NavItem key={item.id} item={item} collapsed={isCollapsed} />
            ))}
          </div>

          <div className="my-4 mx-3 border-t border-slate-100" />

          {!isCollapsed && (
            <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-widest px-3 mb-2">
              System
            </p>
          )}
          <div className="space-y-0.5">
            {bottomItems.map((item) => (
              <NavItem key={item.id} item={item} collapsed={isCollapsed} />
            ))}
          </div>
        </nav>

        {/* User Section */}
        <div className="sidebar-user-section">
          {isCollapsed ? (
            /* Collapsed: just avatar + logout */
            <div className="flex flex-col items-center gap-2">
              <div
                className="w-8 h-8 user-avatar text-xs flex-shrink-0"
                title={user?.name || "User"}
              >
                {user?.role === "superadmin" ? (
                  <Crown size={14} />
                ) : (
                  <span>{initials}</span>
                )}
              </div>
              <button
                onClick={handleLogout}
                title="Log out"
                className="p-1.5 rounded-lg text-slate-600 hover:text-rose-400 hover:bg-rose-500/10 transition-all duration-150"
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            /* Expanded: full user card */
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 user-avatar text-xs flex-shrink-0">
                {user?.role === "superadmin" ? (
                  <Crown size={14} />
                ) : (
                  <span>{initials}</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-900 truncate leading-tight">
                  {user?.name || "User"}
                </p>
                <p className="text-[10px] text-slate-500 truncate leading-tight capitalize font-medium">
                  {user?.role || "member"}
                </p>
              </div>
              <button
                onClick={handleLogout}
                title="Log out"
                className="p-1.5 rounded-lg text-slate-600 hover:text-rose-400 hover:bg-rose-500/10 transition-all duration-150 flex-shrink-0"
              >
                <LogOut size={14} />
              </button>
            </div>
          )}
        </div>

        {/* Bottom: Collapse Toggle */}
        <div className="hidden lg:flex items-center justify-center px-3 py-4 border-t border-slate-100">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-xl text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? (
              <ChevronRight size={18} />
            ) : (
              <ChevronLeft size={18} />
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Toggle Button */}
      {!isSidebarOpen && (
        <button
          onClick={() => toggleSidebar(true)}
          className="lg:hidden fixed top-3.5 left-4 z-40 p-2.5 bg-white text-blue-600 rounded-xl shadow-xl border border-blue-100 hover:bg-blue-50 transition-all"
        >
          <Menu size={20} />
        </button>
      )}
    </>
  );
};

export default SidebarUser;
