// src/pages/SuperAdminDashboard.jsx
import React from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Home,
  Users,
  Building2,
  List,
  Settings,
  LogOut,
  FileText,
  BarChart2,
} from "lucide-react";

const SuperAdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const selectedPortal = localStorage.getItem("selected_portal");

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const handlePortalSelect = () => {
    navigate("/portal-select");
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg flex flex-col">
        <div className="px-6 py-4 border-b">
          <h1 className="text-2xl font-bold text-blue-600">AI Ark</h1>
          <p className="text-xs text-gray-500">Super Admin</p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">
            <Home size={18} /> Dashboard
          </button>
          <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">
            <Users size={18} /> Users
          </button>
          <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">
            <Building2 size={18} /> Portals
          </button>
          <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">
            <List size={18} /> Audit Logs
          </button>
          <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">
            <BarChart2 size={18} /> Reports
          </button>
          <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">
            <FileText size={18} /> Docs
          </button>
          <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">
            <Settings size={18} /> Settings
          </button>
        </nav>
        <div className="p-4 border-t">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-red-600 hover:bg-red-50 transition"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">
            Welcome, {user?.name || "Super Admin"}
          </h2>
          <button
            onClick={handlePortalSelect}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Select Portal
          </button>
        </div>

        {/* Dashboard Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-indigo-50 p-6 rounded-lg shadow">
            <h3 className="font-semibold text-indigo-900">Role</h3>
            <p className="text-gray-700">{user?.role}</p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg shadow">
            <h3 className="font-semibold text-green-900">Portal</h3>
            <p className="text-gray-700">{selectedPortal}</p>
          </div>
          <div className="bg-orange-50 p-6 rounded-lg shadow">
            <h3 className="font-semibold text-orange-900">System Control</h3>
            <p className="text-gray-700">Full Access</p>
          </div>
          <div className="bg-pink-50 p-6 rounded-lg shadow">
            <h3 className="font-semibold text-pink-900">Audit Logs</h3>
            <p className="text-gray-700">Monitoring Enabled</p>
          </div>
        </div>

        <p className="text-gray-600">
          This is your Super Admin dashboard. You have full access to manage
          users, portals, logs, and system configurations.
        </p>
      </main>
    </div>
  );
};

export default SuperAdminDashboard;
