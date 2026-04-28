import React, { useState, useRef, useEffect } from "react";
import {
  ChevronDown,
  User,
  LogOut,
  Crown,
  Globe,
  Settings as SettingsIcon,
  Bell,
  Search,
  Command,
  ChevronLeft,
  ChevronRight,
  Menu,
  PanelRightClose,
  PanelLeftClose,
} from "lucide-react";
import { authService } from "../services/auth";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";

const pageTitles = {
  "/user/dashboard": "Dashboard",
  "/user/company-search": "Companies",
  "/user/people-search": "People",
  "/user/saved-search": "Saved Lists",
  "/user/exports": "Exports",
  "/user/settings": "Settings",
};

const breadcrumbs = {
  "/user/dashboard": [{ label: "Dashboard" }],
  "/user/company-search": [{ label: "Search" }, { label: "Companies" }],
  "/user/people-search": [{ label: "Search" }, { label: "People" }],
  "/user/saved-search": [{ label: "Lists" }, { label: "Saved" }],
  "/user/exports": [{ label: "Data" }, { label: "Exports" }],
  "/user/settings": [{ label: "Account" }, { label: "Settings" }],
};

const ProfileDropdown = ({ user, onSwitchPortal, onSettings, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const getUserRoleDisplay = () => {
    if (user?.role === "superadmin") return "Super Admin";
    if (user?.role === "admin") return "Admin";
    return "Member";
  };

  const getRoleBadgeColor = () => {
    if (user?.role === "superadmin") return "bg-amber-100 text-amber-700";
    if (user?.role === "admin") return "bg-violet-100 text-violet-700";
    return "bg-brand-50 text-brand-700";
  };

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 pl-1 pr-2.5 py-1.5 rounded-xl hover:bg-slate-100 transition-all duration-150 group"
      >
        {/* Avatar */}
        <div className="w-7 h-7 bg-gradient-to-br from-brand-500 to-brand-700 rounded-lg flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0 shadow-brand-sm">
          {user?.role === "superadmin" ? (
            <Crown size={13} className="text-white" />
          ) : (
            <span>{initials}</span>
          )}
        </div>
        {/* Name */}
        <div className="text-left hidden sm:block">
          <p className="text-[13px] font-semibold text-slate-800 leading-tight max-w-[110px] truncate">
            {user?.name || "User"}
          </p>
        </div>
        <ChevronDown
          size={13}
          className={`text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 dropdown-menu z-[100] animate-scale-in">
          {/* Profile Header */}
          <div className="px-4 py-3.5 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-brand-sm">
                {user?.role === "superadmin" ? (
                  <Crown size={18} />
                ) : ( 
                  <span>{initials}</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-900 text-sm truncate">
                  {user?.name || "User"}
                </p>
                <p className="text-xs text-slate-500 truncate mb-1">
                  {user?.email || ""}
                </p>
                <span
                  className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-semibold ${getRoleBadgeColor()}`}
                >
                  {getUserRoleDisplay()}
                </span>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-1">
            {(user?.role === "admin" || user?.role === "superadmin") && (
              <button
                onClick={() => {
                  onSwitchPortal();
                  setIsOpen(false);
                }}
                className="dropdown-item"
              >
                <Globe size={15} className="text-brand-500" />
                <span>Switch Portal</span>
              </button>
            )}

            <button
              onClick={() => {
                onSettings();
                setIsOpen(false);
              }}
              className="dropdown-item"
            >
              <SettingsIcon size={15} className="text-slate-400" />
              <span>Settings</span>
            </button>

            <div className="dropdown-divider" />

            <button
              onClick={() => {
                onLogout();
                setIsOpen(false);
              }}
              className="dropdown-item-danger"
            >
              <LogOut size={15} />
              <span>Log out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const Navbar = ({
  onLogout,
  isCollapsed,
  setIsCollapsed,
  setIsSidebarOpen,
  sidebarOpen,
}) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const currentPageTitle = pageTitles[location.pathname] || "Dashboard";
  const currentBreadcrumbs = breadcrumbs[location.pathname] || [
    { label: currentPageTitle },
  ];

  const handleLogout = async () => {
    try {
      await authService.logout();
      if (logout) logout();
      localStorage.removeItem("ACCESS_TOKEN");
      localStorage.removeItem("user");
      navigate("/login", { replace: true });
      if (onLogout) onLogout();
    } catch (error) {
      console.error("Logout failed:", error);
      localStorage.removeItem("ACCESS_TOKEN");
      localStorage.removeItem("user");
      if (logout) logout();
      navigate("/login", { replace: true });
      if (onLogout) onLogout();
    }
  };

  return (
    <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200/60 h-16 flex items-center px-5 sm:px-6 gap-4 sticky top-0 z-[50] shadow-xs">
      {/* Left: Sidebar Toggle + Breadcrumb */}
      <div className="flex-1 flex items-center gap-2 sm:gap-3 min-w-0">
        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsSidebarOpen((pre) => !pre)}
          className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-all duration-200"
        >
          {isCollapsed ? <PanelRightClose  /> : <PanelLeftClose />}
        </button>

        {/* Desktop Toggle Button */}
        <button
          onClick={() => setIsCollapsed?.(!isCollapsed)}
          className="hidden lg:flex p-2 rounded-xl text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-all duration-200 border border-transparent hover:border-brand-100"
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? <PanelRightClose /> : <PanelLeftClose />}
        </button>

        <div className="w-px h-5 bg-slate-200 hidden lg:block mx-1" />

        {/* Desktop: breadcrumb */}
        <div className="hidden lg:flex items-center gap-1 text-sm">
          {currentBreadcrumbs.map((crumb, i) => (
            <React.Fragment key={i}>
              {i > 0 && <span className="text-slate-300 mx-0.5">/</span>}
              <span
                className={
                  i === currentBreadcrumbs.length - 1
                    ? "font-semibold text-slate-900"
                    : "text-slate-400 font-medium"
                }
              >
                {crumb.label}
              </span>
            </React.Fragment>
          ))}
        </div>
        {/* Mobile: page title */}
        <div className="flex lg:hidden items-center gap-2">
          <span className="text-sm font-semibold text-slate-900">
            {currentPageTitle}
          </span>
        </div>
      </div>

      {/* Center: Search Hint */}
      <button
        className="hidden md:flex items-center gap-2.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-200/80 rounded-xl text-sm text-slate-500 transition-all duration-150 group min-w-[200px] max-w-[260px]"
        onClick={() => {
          // Could open a command palette — for now navigate to search
          navigate("/user/company-search");
        }}
        title="Search (Ctrl+K)"
      >
        <Search size={14} className="text-slate-400 flex-shrink-0" />
        <span className="flex-1 text-left text-xs font-medium">
          Search anything...
        </span>
        <span className="kbd flex-shrink-0">⌘K</span>
      </button>

      {/* Right Actions */}
      <div className="flex items-center gap-1.5">
        {/* Notification Bell */}
        <button
          className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-all duration-150"
          title="Notifications"
        >
          <Bell size={17} strokeWidth={1.8} />
          <span className="notification-badge" />
        </button>

        {/* Divider */}
        <div className="w-px h-5 bg-slate-200 mx-1" />

        <ProfileDropdown
          user={user}
          onSwitchPortal={() => navigate("/portal-select")}
          onSettings={() => navigate("/user/settings")}
          onLogout={handleLogout}
        />
      </div>
    </header>
  );
};

export default Navbar;
