import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import SystemLogs from "./SystemLogs";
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
  X,
  Search,
  Filter,
  Save,
  Building,
  List,
  Tag,
  Calendar,
  PieChart,
  BarChart,
  LineChart,
  DownloadCloud,
  Eye,
  FileDown,
  RefreshCw,
  Shield,
  Key,
  User,
  LogOut,
  Crown,
  ChevronDown
} from "lucide-react";
import SuperAdminManagement from "./SuperAdminManagement";
import SidebarSuperAdmin from "./SidebarSuperAdmin";

// Unified light color scheme
const colorScheme = {
  primary: "bg-gradient-to-br from-blue-50 to-blue-100",       // light blue
  secondary: "bg-gradient-to-br from-purple-50 to-purple-100", // light purple
  success: "bg-gradient-to-br from-green-50 to-green-100",     // light green
  info: "bg-gradient-to-br from-cyan-50 to-cyan-100",          // light cyan
  warning: "bg-gradient-to-br from-yellow-100 to-yellow-200",  // light yellow
  light: "bg-gradient-to-br from-gray-100 to-gray-200"         // light gray
};

// Enhanced Profile Dropdown Component
const ProfileDropdown = ({ user, selectedPortal, onSwitchPortal, onSettings, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const getUserRoleDisplay = () => {
    if (user?.roles?.includes('superadmin') || user?.role === 'superadmin') {
      return 'Super Admin';
    } else if (user?.roles?.includes('admin') || user?.role === 'admin') {
      return 'Admin';
    }
    return 'User';
  };

  const getUserEmail = () => {
    return user?.email || 'superadmin@example.com';
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md transition-all duration-200"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
            {user?.roles?.includes('superadmin') || user?.role === 'superadmin' ? (
              <Crown size={16} className="text-white" />
            ) : (
              <User size={16} className="text-white" />
            )}
          </div>
          <div className="text-left hidden lg:block">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900 text-sm">{getUserRoleDisplay()}</span>
              {user?.roles?.includes('superadmin') || user?.role === 'superadmin' ? (
                <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full font-medium">SA</span>
              ) : null}
            </div>
            <span className="text-xs text-gray-500 block">{getUserEmail()}</span>
          </div>
        </div>
        <ChevronDown 
          size={16} 
          className={`text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
          {/* Profile Header */}
          <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-purple-50 to-indigo-50">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                {user?.roles?.includes('superadmin') || user?.role === 'superadmin' ? (
                  <Crown size={20} className="text-white" />
                ) : (
                  <User size={20} className="text-white" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-gray-900 text-sm truncate">{getUserRoleDisplay()}</h3>
                  {user?.roles?.includes('superadmin') || user?.role === 'superadmin' ? (
                    <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full font-medium border border-purple-200">
                      Super Admin
                    </span>
                  ) : null}
                </div>
                <p className="text-xs text-gray-600 truncate">{getUserEmail()}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Globe size={12} className="text-gray-400" />
                  <span className="text-xs text-gray-500">Portal: {selectedPortal}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Dropdown Menu Items */}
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
                <div className="text-xs text-gray-500">Change to different portal</div>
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
                <Settings size={16} className="text-green-600" />
              </div>
              <div className="text-left">
                <div className="font-medium">Settings</div>
                <div className="text-xs text-gray-500">Manage your preferences</div>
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
                  <div className="text-xs text-red-500">Sign out from system</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ icon: Icon, title, value, subtitle, trend, gradient }) => (
  <div className={`bg-gradient-to-br ${gradient} p-4 rounded-xl shadow-lg border border-white border-opacity-50 backdrop-blur-sm hover:scale-105 transition-transform duration-300 transform-gpu hover:shadow-2xl hover:z-10 relative`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-700 text-sm font-medium">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        {subtitle && <p className="text-gray-600 text-xs mt-1">{subtitle}</p>}
        {trend && (
          <div className="flex items-center gap-1 mt-1">
            <TrendingUp size={12} className="text-gray-700" />
            <p className="text-gray-700 text-xs font-medium">{trend}</p>
          </div>
        )}
      </div>
      <div className="p-2 rounded-xl bg-white bg-opacity-50">
        <Icon size={24} className="text-gray-700" />
      </div>
    </div>
  </div>
);

const SystemHealthCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-xl hover:scale-105 transition-all duration-300 transform-gpu hover:border-blue-200 hover:z-10 relative">
    <div className="flex items-center justify-between mb-2">
      <span className="text-sm font-medium text-gray-600">{title}</span>
      <Icon size={18} className={color} />
    </div>
    <div className="flex items-end justify-between">
      <span className="text-xl font-bold text-gray-900">{value}</span>
      <div className="w-14 bg-gray-200 rounded-full h-1.5">
        <div 
          className={`h-1.5 rounded-full ${color.replace('text', 'bg')}`}
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  </div>
);

// Saved Search Component
const SavedSearch = () => {
  const [searchType, setSearchType] = useState('all');
  const [selectedUsers, setSelectedUsers] = useState('all');
  const [selectedTypes, setSelectedTypes] = useState(['People']);
  const [searchQuery, setSearchQuery] = useState('');

  const userOptions = [
    { id: 'all', label: 'All Users' },
    { id: 'mine', label: 'Mine' },
    { id: 'shared', label: 'Shared' }
  ];

  const typeOptions = [
    { id: 'company', label: 'Company' },
    { id: 'people', label: 'People' }
  ];

  const toggleTypeSelection = (typeId) => {
    setSelectedTypes(prev => 
      prev.includes(typeId) 
        ? prev.filter(id => id !== typeId)
        : [...prev, typeId]
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 max-w-2xl mx-auto">
      <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
        <Search size={20} />
        Saved Search
      </h2>
      
      {/* Users Section */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Users</h3>
        <div className="space-y-2">
          {userOptions.map(option => (
            <label key={option.id} className="flex items-center cursor-pointer group">
              <input
                type="radio"
                name="users"
                value={option.id}
                checked={selectedUsers === option.id}
                onChange={(e) => setSelectedUsers(e.target.value)}
                className="sr-only"
              />
              <div className={`w-4 h-4 border-2 rounded-full mr-3 flex items-center justify-center transition-all duration-200 ${
                selectedUsers === option.id 
                  ? 'border-blue-500 bg-blue-500' 
                  : 'border-gray-300 group-hover:border-gray-400'
              }`}>
                {selectedUsers === option.id && (
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                )}
              </div>
              <span className="text-gray-700 group-hover:text-gray-900">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Search Type Section */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Search Type</h3>
        <div className="space-y-2">
          <label className="flex items-center cursor-pointer group">
            <input
              type="radio"
              name="searchType"
              value="all"
              checked={searchType === 'all'}
              onChange={(e) => setSearchType(e.target.value)}
              className="sr-only"
            />
            <div className={`w-4 h-4 border-2 rounded-full mr-3 flex items-center justify-center transition-all duration-200 ${
              searchType === 'all' 
                ? 'border-blue-500 bg-blue-500' 
                : 'border-gray-300 group-hover:border-gray-400'
            }`}>
              {searchType === 'all' && (
                <div className="w-2 h-2 bg-white rounded-full"></div>
              )}
            </div>
            <span className="text-gray-700 group-hover:text-gray-900">All Types</span>
          </label>

          <label className="flex items-center cursor-pointer group">
            <input
              type="radio"
              name="searchType"
              value="specific"
              checked={searchType === 'specific'}
              onChange={(e) => setSearchType(e.target.value)}
              className="sr-only"
            />
            <div className={`w-4 h-4 border-2 rounded-full mr-3 flex items-center justify-center transition-all duration-200 ${
              searchType === 'specific' 
                ? 'border-blue-500 bg-blue-500' 
                : 'border-gray-300 group-hover:border-gray-400'
            }`}>
              {searchType === 'specific' && (
                <div className="w-2 h-2 bg-white rounded-full"></div>
              )}
            </div>
            <span className="text-gray-700 group-hover:text-gray-900">Type To Search ...</span>
          </label>
        </div>
      </div>

      {/* Types Section - Only show when specific search type is selected */}
      {searchType === 'specific' && (
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Types</h3>
          <div className="space-y-2">
            {typeOptions.map(option => (
              <label key={option.id} className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(option.id)}
                  onChange={() => toggleTypeSelection(option.id)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 border-2 rounded mr-3 flex items-center justify-center transition-all duration-200 ${
                  selectedTypes.includes(option.id)
                    ? 'border-blue-500 bg-blue-500' 
                    : 'border-gray-300 group-hover:border-gray-400'
                }`}>
                  {selectedTypes.includes(option.id) && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className="text-gray-700 group-hover:text-gray-900">{option.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Search Input */}
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Type to search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700 placeholder-gray-400"
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <Search className="w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div>

      {/* No Results Message */}
      <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-xl">
        <div className="text-gray-300 mb-3">
          <Filter size={48} className="mx-auto" />
        </div>
        <p className="text-gray-500 text-lg font-medium">No Result Found</p>
        <p className="text-gray-400 text-sm mt-1">Try adjusting your search criteria</p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6">
        <button className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-4 rounded-xl font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg">
          Search
        </button>
        <button className="flex-1 border border-gray-300 text-gray-700 py-3 px-4 rounded-xl font-medium hover:bg-gray-50 transition-colors">
          Clear Filters
        </button>
      </div>
    </div>
  );
};

// Reports Components
const ReportCard = ({ title, description, icon: Icon, onGenerate, onView, type, lastGenerated }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:scale-105 transform-gpu">
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 rounded-lg">
          <Icon size={20} className="text-blue-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600 mt-1">{description}</p>
        </div>
      </div>
    </div>
    
    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
      <span>Last generated: {lastGenerated || 'Never'}</span>
    </div>
    
    <div className="flex gap-2">
      <button
        onClick={onGenerate}
        className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center justify-center gap-1"
      >
        <DownloadCloud size={14} />
        Generate
      </button>
      <button
        onClick={onView}
        className="flex-1 border border-gray-300 text-gray-700 py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium flex items-center justify-center gap-1"
      >
        <Eye size={14} />
        View
      </button>
    </div>
  </div>
);

const ReportSection = ({ title, description, children }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
    <div className="mb-6">
      <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      <p className="text-gray-600 text-sm mt-1">{description}</p>
    </div>
    {children}
  </div>
);

const ReportStats = ({ stats }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
    {stats.map((stat, index) => (
      <div key={index} className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-900">{stat.value}</div>
          <div className="text-sm text-blue-700 mt-1">{stat.label}</div>
        </div>
      </div>
    ))}
  </div>
);

const ReportsView = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('last-30-days');
  const [reportType, setReportType] = useState('all');
  const [generatingReport, setGeneratingReport] = useState(null);

  const periodOptions = [
    { value: 'last-7-days', label: 'Last 7 Days' },
    { value: 'last-30-days', label: 'Last 30 Days' },
    { value: 'last-90-days', label: 'Last 90 Days' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const reportTypes = [
    { value: 'all', label: 'All Reports' },
    { value: 'user', label: 'User Reports' },
    { value: 'admin', label: 'Admin Reports' },
    { value: 'analytics', label: 'Analytics Reports' }
  ];

  const reportStats = [
    { label: 'Total Reports Generated', value: '156' },
    { label: 'Active Users This Month', value: '1,234' },
    { label: 'System Uptime', value: '99.9%' },
    { label: 'Data Accuracy', value: '98.5%' }
  ];

  const userReports = [
    {
      id: 1,
      title: 'User Activity Report',
      description: 'Detailed analysis of user login patterns and system usage',
      icon: Users,
      type: 'user',
      lastGenerated: '2 hours ago'
    },
    {
      id: 2,
      title: 'User Growth Analysis',
      description: 'New user registrations and growth trends over time',
      icon: TrendingUp,
      type: 'user',
      lastGenerated: '1 day ago'
    },
    {
      id: 3,
      title: 'User Permission Audit',
      description: 'Comprehensive review of user roles and permissions',
      icon: ShieldCheck,
      type: 'user',
      lastGenerated: '3 days ago'
    }
  ];

  const adminReports = [
    {
      id: 4,
      title: 'Admin Activity Log',
      description: 'Administrator actions and system changes tracking',
      icon: Shield,
      type: 'admin',
      lastGenerated: '30 minutes ago'
    },
    {
      id: 5,
      title: 'Admin Performance Report',
      description: 'Administrator productivity and task completion metrics',
      icon: Activity,
      type: 'admin',
      lastGenerated: '6 hours ago'
    },
    {
      id: 6,
      title: 'Admin Access Review',
      description: 'Administrator access patterns and security audit',
      icon: FileText,
      type: 'admin',
      lastGenerated: '1 day ago'
    },
    {
      id: 7,
      title: 'Admin Task Completion',
      description: 'Administrative task completion rates and efficiency',
      icon: CheckCircle,
      type: 'admin',
      lastGenerated: '12 hours ago'
    }
  ];

  const analyticsReports = [
    {
      id: 8,
      title: 'Data Analytics Overview',
      description: 'Comprehensive data analytics and insights',
      icon: BarChart3,
      type: 'analytics',
      lastGenerated: '3 hours ago'
    },
    {
      id: 9,
      title: 'Usage Statistics',
      description: 'Feature usage and adoption rates',
      icon: PieChart,
      type: 'analytics',
      lastGenerated: '12 hours ago'
    },
    {
      id: 10,
      title: 'Performance Metrics',
      description: 'System performance and response times',
      icon: Zap,
      type: 'analytics',
      lastGenerated: '4 hours ago'
    }
  ];

  const allReports = [...userReports, ...adminReports, ...analyticsReports];

  const filteredReports = reportType === 'all' 
    ? allReports 
    : allReports.filter(report => report.type === reportType);

  const handleGenerateReport = async (reportId) => {
    setGeneratingReport(reportId);
    // Simulate API call
    setTimeout(() => {
      setGeneratingReport(null);
      // In real implementation, this would trigger download
      console.log(`Generated report ${reportId}`);
    }, 2000);
  };

  const handleViewReport = (reportId) => {
    console.log(`Viewing report ${reportId}`);
    // In real implementation, this would open report viewer
  };

  const handleExportAll = () => {
    console.log('Exporting all reports');
    // In real implementation, this would trigger bulk export
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Reports Dashboard</h2>
          <p className="text-gray-600 text-sm mt-1">Generate and analyze system reports</p>
        </div>
        <div className="flex gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          >
            {periodOptions.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          <button
            onClick={handleExportAll}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 flex items-center gap-2 text-sm"
          >
            <Download size={16} />
            Export All
          </button>
        </div>
      </div>

      {/* Report Stats */}
      <ReportStats stats={reportStats} />

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex gap-4">
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              {reportTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
          </div>
          <div className="text-sm text-gray-600">
            Showing {filteredReports.length} reports
          </div>
        </div>
      </div>

      {/* User Reports */}
      {(reportType === 'all' || reportType === 'user') && (
        <ReportSection 
          title="User Reports" 
          description="Reports related to user activity and management"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {userReports.map(report => (
              <ReportCard
                key={report.id}
                title={report.title}
                description={report.description}
                icon={report.icon}
                type={report.type}
                lastGenerated={report.lastGenerated}
                onGenerate={() => handleGenerateReport(report.id)}
                onView={() => handleViewReport(report.id)}
              />
            ))}
          </div>
        </ReportSection>
      )}

      {/* Admin Reports */}
      {(reportType === 'all' || reportType === 'admin') && (
        <ReportSection 
          title="Admin Reports" 
          description="Administrator activity, performance, and security reports"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {adminReports.map(report => (
              <ReportCard
                key={report.id}
                title={report.title}
                description={report.description}
                icon={report.icon}
                type={report.type}
                lastGenerated={report.lastGenerated}
                onGenerate={() => handleGenerateReport(report.id)}
                onView={() => handleViewReport(report.id)}
              />
            ))}
          </div>
        </ReportSection>
      )}

      {/* Analytics Reports */}
      {(reportType === 'all' || reportType === 'analytics') && (
        <ReportSection 
          title="Analytics Reports" 
          description="Data analytics and business intelligence reports"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {analyticsReports.map(report => (
              <ReportCard
                key={report.id}
                title={report.title}
                description={report.description}
                icon={report.icon}
                type={report.type}
                lastGenerated={report.lastGenerated}
                onGenerate={() => handleGenerateReport(report.id)}
                onView={() => handleViewReport(report.id)}
              />
            ))}
          </div>
        </ReportSection>
      )}

      {/* Loading Overlay */}
      {generatingReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 flex items-center gap-3">
            <RefreshCw size={20} className="animate-spin text-blue-600" />
            <span>Generating report...</span>
          </div>
        </div>
      )}
    </div>
  );
};

const SuperAdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const selectedPortal = localStorage.getItem('selected_portal') || 'Super Admin Portal';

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

  const handleSettings = () => {
    setActiveView("settings");
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const DashboardView = () => (
    <div className="space-y-4">
      {/* Welcome Banner */}
      <div className={`bg-gradient-to-br ${colorScheme.primary} rounded-xl p-6 text-gray-900 shadow-xl hover:shadow-2xl transition-all duration-300`}>
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold mb-1">
              Welcome back, {user?.name || "Super Admin"}! 
            </h2>
            <p className="text-gray-700 text-base">
              Here's what's happening with your system today.
            </p>
          </div>
          <div className="flex gap-2">
            <button className="bg-white bg-opacity-50 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-opacity-70 hover:scale-105 transition-all duration-300 flex items-center gap-2 text-gray-700 text-sm">
              <Download size={16} />
              Export Report
            </button>
            <button 
              onClick={() => setActiveView("user-management")}
              className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 hover:scale-105 transition-all duration-300 flex items-center gap-2 font-medium text-sm"
            >
              <UserPlus size={16} />
              Add User
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={Users}
          title="Total Users"
          value={users.length}
          subtitle="Active users"
          trend="+12% this month"
          gradient={colorScheme.primary}
        />
        <StatCard 
          icon={ShieldCheck}
          title="Admins"
          value={users.filter(u => u.role === 'Admin').length}
          subtitle="Administrators"
          gradient={colorScheme.secondary}
        />
        <StatCard 
          icon={Activity}
          title="Active Sessions"
          value="24"
          subtitle="Current users"
          trend="+5 today"
          gradient={colorScheme.success}
        />
        <StatCard 
          icon={Zap}
          title="System Health"
          value="100%"
          subtitle="Uptime"
          gradient={colorScheme.info}
        />
      </div>

      {/* System Health and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300">
          <h3 className="font-semibold text-gray-900 mb-4 text-base">System Health</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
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
        
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300">
          <h3 className="font-semibold text-gray-900 mb-4 text-base">Quick Actions</h3>
          <div className="space-y-2">
            <button 
              onClick={() => setActiveView("user-management")}
              className="w-full p-2 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 hover:scale-105 transition-all duration-200 text-left flex items-center gap-2"
            >
              <Users className="text-blue-600" size={18} />
              <div>
                <p className="font-medium text-gray-900 text-sm">Manage Users</p>
                <p className="text-xs text-gray-600">Add, edit, or remove users</p>
              </div>
            </button>
            <button 
              onClick={() => setActiveView("settings")}
              className="w-full p-2 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 hover:scale-105 transition-all duration-200 text-left flex items-center gap-2"
            >
              <Settings className="text-green-600" size={18} />
              <div>
                <p className="font-medium text-gray-900 text-sm">System Settings</p>
                <p className="text-xs text-gray-600">Configure system options</p>
              </div>
            </button>
            <button className="w-full p-3 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 hover:scale-105 transition-all duration-200 text-left flex items-center gap-2">
              <Database className="text-purple-600" size={18} />
              <div>
                <p className="font-medium text-gray-900 text-sm">Backup Data</p>
                <p className="text-xs text-gray-600">Create system backup</p>
              </div>
            </button>
            <button 
              onClick={() => setActiveView("reports")}
              className="w-full p-3 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 hover:scale-105 transition-all duration-200 text-left flex items-center gap-2"
            >
              <BarChart3 className="text-orange-600" size={18} />
              <div>
                <p className="font-medium text-gray-900 text-sm">View Reports</p>
                <p className="text-xs text-gray-600">Analytics dashboard</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Recent Activity and Top Administrators */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300">
          <h3 className="font-semibold text-gray-900 mb-4 text-base">Recent Activity</h3>
          <div className="space-y-3">
            {users.slice(0, 4).map(user => (
              <div key={user.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors duration-200 hover:scale-105 transform-gpu">
                <div className={`w-8 h-8 bg-gradient-to-br ${colorScheme.primary} rounded-full flex items-center justify-center`}>
                  <span className="font-bold text-blue-600 text-xs">{user.avatar}</span>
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
        
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300">
          <h3 className="font-semibold text-gray-900 mb-4 text-base">Top Administrators</h3>
          <div className="space-y-3">
            {users.filter(u => u.role === 'Admin').slice(0, 3).map(user => (
              <div key={user.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors duration-200 hover:scale-105 transform-gpu">
                <div className={`w-10 h-10 bg-gradient-to-br ${colorScheme.secondary} rounded-full flex items-center justify-center`}>
                  <span className="font-bold text-purple-600 text-xs">{user.avatar}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{user.firstName} {user.lastName}</p>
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
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Analytics Dashboard</h2>
          <p className="text-gray-600 text-sm">Comprehensive overview of system usage and performance</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 hover:scale-105 transition-all duration-300 shadow flex items-center gap-2 text-sm">
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={Users}
          title="Total Visits"
          value={analyticsData.totalVisits.toLocaleString()}
          subtitle="All time visits"
          trend="+8.2% this month"
          gradient={colorScheme.primary}
        />
        <StatCard 
          icon={UserCheck}
          title="Unique Visitors"
          value={analyticsData.uniqueVisitors.toLocaleString()}
          subtitle="Distinct users"
          trend="+5.7% this month"
          gradient={colorScheme.success}
        />
        <StatCard 
          icon={TrendingUp}
          title="Bounce Rate"
          value={`${analyticsData.bounceRate}%`}
          subtitle="Single page visits"
          trend="-2.1% improvement"
          gradient={colorScheme.secondary}
        />
        <StatCard 
          icon={Clock}
          title="Avg. Session"
          value={analyticsData.avgSessionDuration}
          subtitle="Average duration"
          trend="+00:23 longer"
          gradient={colorScheme.info}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4 text-base">Top Pages</h3>
          <div className="space-y-3">
            {analyticsData.topPages.map((page, index) => (
              <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 bg-gradient-to-br ${colorScheme.primary} rounded-lg flex items-center justify-center`}>
                    <FileText size={14} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{page.page}</p>
                    <p className="text-xs text-gray-500">{page.visits.toLocaleString()} visits</p>
                  </div>
                </div>
                <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                  {page.conversion}% conversion
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4 text-base">Traffic Sources</h3>
          <div className="space-y-3">
            {Object.entries(analyticsData.trafficSources).map(([source, percentage]) => (
              <div key={source} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700 text-sm capitalize">{source}</span>
                  <span className="text-gray-900 font-semibold text-sm">{percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div 
                    className="h-1.5 rounded-full bg-blue-500"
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

  // Saved Search View
  const SavedSearchView = () => (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Saved Search</h2>
          <p className="text-gray-600 text-sm">Manage and execute your saved search queries</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 hover:scale-105 transition-all duration-300 shadow flex items-center gap-2 text-sm">
            <Save size={16} />
            New Search
          </button>
        </div>
      </div>
      
      <SavedSearch />
    </div>
  );

  const Header = () => (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30 backdrop-blur-sm bg-white/95">
      <div className="flex items-center justify-between px-4 py-2 lg:px-6 lg:py-3">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg hover:scale-105 transition-all duration-200"
          >
            <Menu size={18} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">
            {activeView === "dashboard" ? "Dashboard Overview" : 
             activeView === "user-management" ? "User Management" :
             activeView === "analytics" ? "Analytics Dashboard" :
             activeView === "saved-search" ? "Saved Search" :
             activeView === "reports" ? "Reports Dashboard" :
             activeView === "system-logs" ? "System Logs" :
             activeView === "settings" ? "System Settings" : "SuperAdmin Panel"}
          </h1>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <div className="relative">
            <button 
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg relative hover:scale-105 transition-all duration-200"
            >
              <Bell size={18} />
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
              )}
            </button>
            
            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-gray-200 z-40">
                <div className="p-3 border-b border-gray-100 flex justify-between items-center">
                  <h3 className="font-semibold text-gray-900 text-sm">Notifications</h3>
                  <button 
                    onClick={markAllNotificationsAsRead}
                    className="text-xs text-blue-600 hover:text-blue-800"
                  >
                    Mark all as read
                  </button>
                </div>
                <div className="max-h-48 overflow-y-auto">
                  {notifications.map(notification => (
                    <div key={notification.id} className={`p-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                      !notification.read ? 'bg-blue-50' : ''
                    }`}>
                      <div className="flex items-start gap-2">
                        <div className={`p-1 rounded-full ${
                          notification.type === 'info' ? 'bg-blue-100' :
                          notification.type === 'warning' ? 'bg-yellow-100' :
                          'bg-red-100'
                        }`}>
                          {notification.type === 'info' && <CheckCircle size={14} className="text-blue-600" />}
                          {notification.type === 'warning' && <AlertTriangle size={14} className="text-yellow-600" />}
                          {notification.type === 'error' && <AlertTriangle size={14} className="text-red-600" />}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 text-sm">{notification.title}</p>
                          <p className="text-xs text-gray-600 mt-1">{notification.message}</p>
                          <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-2 text-center">
                  <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <ProfileDropdown 
            user={user}
            selectedPortal={selectedPortal}
            onSwitchPortal={handlePortalSelect}
            onSettings={handleSettings}
            onLogout={handleLogout}
          />
        </div>
      </div>
    </header>
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Sidebar Component */}
      <SidebarSuperAdmin 
        activeView={activeView}
        setActiveView={setActiveView}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      <main className="flex-1 lg:ml-0 min-w-0">
        <Header />
        <div className="p-4 lg:p-4">
          {activeView === "dashboard" && <DashboardView />}
          {activeView === "user-management" && <SuperAdminManagement />}
          {activeView === "analytics" && <AnalyticsView />}
          {activeView === "saved-search" && <SavedSearchView />}
          {activeView === "reports" && <ReportsView />}
          {activeView === "system-logs" && <SystemLogs />}
          {activeView === "settings" && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">System Settings</h2>
              <p className="text-gray-600">System configuration interface coming soon...</p>
            </div>
          )}
        </div>
      </main>

      {(isNotificationsOpen) && (
        <div 
          className="fixed inset-0 z-30"
          onClick={() => {
            setIsNotificationsOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default SuperAdminDashboard;