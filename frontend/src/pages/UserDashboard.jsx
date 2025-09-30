import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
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
  Search,
  ChevronDown,
  Database,
  MapPin,
  Hash,
} from 'lucide-react';

const UserDashboard = () => { // Changed from AdminDashboard to UserDashboard
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const selectedPortal = localStorage.getItem('selected_portal') || 'Default Portal';
  const [activeView, setActiveView] = useState('dashboard');

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handlePortalSelect = () => {
    navigate('/portal-select');
  };

  const CompanySearchView = () => (
    <div className="flex h-full">
      {/* Left Sidebar - Filters */}
      <div className="w-80 bg-white shadow-sm border-r overflow-y-auto">
        <div className="p-4 border-b">
          <div className="flex gap-2 mb-4">
            <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium">
              Company Search
            </button>
            <button
              onClick={() => setActiveView('people')}
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded text-sm font-medium hover:bg-gray-200"
            >
              People Search
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search Filters"
              className="w-full pl-10 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-gray-900">Filters</h3>
            <div className="flex gap-2">
              <button className="p-1 hover:bg-gray-100 rounded">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <button className="p-1 hover:bg-gray-100 rounded">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m0 0H3" />
                </svg>
              </button>
              <button className="p-1 hover:bg-gray-100 rounded">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </button>
            </div>
          </div>
          <div className="space-y-2">
            {[
              { icon: List, label: 'In & Exclude Lists' },
              { icon: Building2, label: 'Company Info' },
              { icon: Search, label: 'Company Search' },
              { icon: Users, label: 'Employee Size' },
              { icon: MapPin, label: 'Location' },
              { icon: Hash, label: 'Keywords' },
            ].map((filter, index) => (
              <button
                key={index}
                className="flex items-center justify-between w-full px-3 py-2 text-left hover:bg-gray-50 rounded"
              >
                <div className="flex items-center gap-3">
                  <filter.icon size={16} className="text-gray-600" />
                  <span className="text-sm text-gray-700">{filter.label}</span>
                </div>
                <ChevronDown size={16} className="text-gray-400" />
              </button>
            ))}
          </div>
          <button className="w-full mt-4 py-2 text-blue-600 text-sm font-medium hover:bg-blue-50 rounded">
            More Filters
          </button>
        </div>
      </div>
      {/* Right Content Area */}
      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center gap-4 mb-8">
            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">&gt;</span>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">∞</span>
            </div>
          </div>
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold text-gray-800 mb-3">
              Find Your Company <span className="text-blue-600">Lookalikes</span> Here
            </h1>
            <p className="text-gray-600">
              Discover lookalike companies using input or use filters for standard search.
            </p>
          </div>
          <div className="flex gap-4 mb-8">
            <div className="flex-1 relative">
              <Database className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="e.g. Nike, nike.com, linkedin.com/company/nike"
                className="w-full pl-12 pr-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
              <Search size={16} />
              Search
            </button>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Database size={16} className="text-blue-600" />
                </div>
                <span className="text-sm text-gray-600">Total Records</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">69M</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                </div>
                <span className="text-sm text-gray-600">Net New Records</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">69M</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <Bookmark size={16} className="text-green-600" />
                    </div>
                    <span className="text-sm text-gray-600">Saved Records</span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">25</p>
                </div>
                <button className="text-blue-600 text-sm font-medium hover:underline">
                  View →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg flex flex-col">
        <div className="px-6 py-4 border-b">
          <img src="/image.png" alt="Company Logo" className="h-8 w-auto mb-2" />
          <p className="text-xs text-gray-500">User</p> {/* Changed from Admin to User */}
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveView('dashboard')}
            className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
          >
            <Home size={18} /> Home
          </button>
          <button
            onClick={() => setActiveView('company')}
            className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
          >
            <Building2 size={18} /> Company Search
          </button>
          <button
            onClick={() => setActiveView('people')}
            className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
          >
            <Users size={18} /> People Search
          </button>
          <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">
            <Bookmark size={18} /> Saved Search
          </button>
          <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">
            <List size={18} /> List Management
          </button>
          <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">
            <Tag size={18} /> Label Management
          </button>
          <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">
            <Download size={18} /> Exports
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
            Welcome, {user?.name || 'User'} {/* Changed from Admin to User */}
          </h2>
          <button
            onClick={handlePortalSelect}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Select Portal
          </button>
        </div>

        {/* Conditional Rendering Based on Active View */}
        {activeView === 'dashboard' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-purple-50 p-6 rounded-lg shadow">
                <h3 className="font-semibold text-purple-900">User Information</h3> {/* Changed from Admin */}
                <p className="text-gray-700">Role: <span className="font-medium">{user?.role || 'User'}</span></p>
                <p className="text-gray-700">Portal: <span className="font-medium">{selectedPortal}</span></p>
              </div>
              <div className="bg-yellow-50 p-6 rounded-lg shadow">
                <h3 className="font-semibold text-yellow-900">Search Tools</h3> {/* Changed from Admin Tools */}
                <p className="text-gray-700">Company and people search functionality</p>
              </div>
              <div className="bg-red-50 p-6 rounded-lg shadow">
                <h3 className="font-semibold text-red-900">Your Statistics</h3> {/* Changed from Statistics */}
                <p className="text-gray-700">Your search history and saved records</p>
              </div>
            </div>
            <p className="text-gray-600">
              This is your User dashboard. You have access to search for companies and people, manage your saved searches, and export data.
            </p> {/* Updated welcome message */}
          </>
        )}
        {activeView === 'company' && <CompanySearchView />}
      </main>
    </div>
  );
};

export default UserDashboard; // This matches the component name now