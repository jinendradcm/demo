import React, { useState, useEffect } from "react";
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
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: Home,
    to: "/user/dashboard",
    match: ["/user/dashboard"],
  },
  {
    id: "company",
    label: "Companies",
    icon: Building2,
    to: "/user/company-search",
    match: ["/user/company-search"],
  },
  {
    id: "people",
    label: "People",
    icon: Users,
    to: "/user/people-search",
    match: ["/user/people-search"],
  },
  {
    id: "saved",
    label: "Saved Lists",
    icon: Bookmark,
    to: "/user/saved-search",
    match: ["/user/saved-search"],
  },
  {
    id: "exports",
    label: "Exports",
    icon: Download,
    to: "/user/exports",
    match: ["/user/exports"],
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

  const isActive = (item) =>
    item.match.some((path) => location.pathname.startsWith(path));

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
        className={`relative group flex items-center gap-3 w-full rounded-lg transition-all duration-150 ${
          collapsed ? "px-0 py-3 justify-center" : "px-3 py-2.5"
        } ${
          active
            ? "bg-indigo-600/10 text-indigo-400 sidebar-item-active"
            : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
        }`}
      >
        <Icon
          size={18}
          className={`flex-shrink-0 transition-colors ${
            active
              ? "text-indigo-400"
              : "text-slate-500 group-hover:text-slate-300"
          }`}
        />
        {!collapsed && (
          <span
            className={`text-sm font-medium truncate transition-all ${
              active ? "text-indigo-300" : ""
            }`}
          >
            {item.label}
          </span>
        )}

        {/* Tooltip for collapsed state */}
        {collapsed && (
          <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-slate-800 text-slate-200 text-xs font-medium rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 shadow-lg border border-slate-700">
            {item.label}
          </div>
        )}
      </Link>
    );
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => toggleSidebar(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 bottom-0 z-50 flex flex-col
          bg-slate-800 border-r border-slate-800
          sidebar-transition
          ${isCollapsed ? "w-16" : "w-60"}
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          lg:sticky lg:top-0 lg:h-screen lg:flex-shrink-0
        `}
      >
        {/* Logo */}
        <div
          className={`flex items-center h-14 flex-shrink-0 border-b border-slate-800 ${
            isCollapsed ? "justify-center px-4" : "px-4 gap-3"
          }`}
        >
          <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-brand-sm">
            <Building2 size={15} className="text-white" />
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-100 truncate leading-tight">
                DCM
              </p>
              <p className="text-2xs text-slate-500 truncate leading-tight">
                B2B Intelligence
              </p>
            </div>
          )}
          {/* Mobile close */}
          <button
            onClick={() => toggleSidebar(false)}
            className="lg:hidden p-1 rounded text-slate-400 hover:text-slate-200 flex-shrink-0"
          >
            <X size={16} />
          </button>
        </div>

        {/* Nav Items */}
        <nav
          className={`flex-1 overflow-y-auto sidebar-scroll py-3 ${isCollapsed ? "px-2" : "px-3"}`}
        >
          <div className="space-y-0.5">
            {navItems.map((item) => (
              <NavItem key={item.id} item={item} collapsed={isCollapsed} />
            ))}
          </div>

          <div className={`my-3 border-t border-slate-800`} />

          <div className="space-y-0.5">
            {bottomItems.map((item) => (
              <NavItem key={item.id} item={item} collapsed={isCollapsed} />
            ))}
          </div>
        </nav>

        {/* Collapse Toggle */}
        <div className="hidden lg:flex items-center justify-end px-3 py-3 border-t border-slate-800">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-all duration-150"
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? (
              <ChevronRight size={16} />
            ) : (
              <ChevronLeft size={16} />
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Toggle Button */}
      {!isSidebarOpen && (
        <button
          onClick={() => toggleSidebar(true)}
          className="lg:hidden fixed top-3.5 left-4 z-40 p-2 bg-slate-900 text-slate-300 rounded-lg shadow-md border border-slate-700"
        >
          <Menu size={18} />
        </button>
      )}
    </>
  );
};

export default SidebarUser;
