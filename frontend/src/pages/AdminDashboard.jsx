import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Check, 
  AlertCircle, 
  Download, 
  Users, 
  Building, 
  BarChart3, 
  Settings as SettingsIcon,
  Globe,
  Menu,
  TrendingUp,
  Activity,
  Target,
  Zap,
  Clock,
  Smile,
  Search,
  Filter,
  Upload,
  Edit,
  Plus,
  Eye,
  Trash2,
  MoreHorizontal,
  Mail,
  Phone,
  MapPin,
  Database,
  RefreshCw,
  FileText,
  Calendar,
  User as UserIcon,
  DownloadCloud,
  History,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  WholeWord,
  ChevronDown,
  ChevronRightIcon,
  LogOut,
  Crown,
  Info
} from 'lucide-react';
import SidebarAdmin from './SidebarAdmin';
import { adminServices } from '../services/admin';
import Settings from './user/Settings';

// Design system tokens (unused now that we use index.css classes, but kept for logic if needed)
const colorScheme = {
  primary: 'bg-brand-50 text-brand-700 border-brand-100',
  secondary: 'bg-indigo-50 text-indigo-700 border-indigo-100',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  warning: 'bg-amber-50 text-amber-700 border-amber-100',
  info: 'bg-cyan-50 text-cyan-700 border-cyan-100',
  light: 'bg-slate-50 text-slate-700 border-slate-100'
};

// Profile Dropdown Component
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
              <UserIcon size={16} className="text-white" />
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
                  <UserIcon size={20} className="text-white" />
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
                <SettingsIcon size={16} className="text-green-600" />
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

// Custom CSS-based Chart Component for Industry Distribution (No external dependencies)
const IndustryPieChart = ({ data }) => {
  const [industryData, setIndustryData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (data && data.companies && Array.isArray(data.companies)) {
      const totalCount = data.companies.reduce((sum, i) => sum + (i.count || 0), 0);
      const formattedData = data.companies.map((item, index) => ({
        id: index,
        value: totalCount > 0 ? Math.round(((item.count || 0) / totalCount) * 100) : 0,
        label: item.name || 'Unknown',
        color: ['#3B82F6','#10B981','#8B5CF6','#F59E0B','#EF4444','#06B6D4','#6B7280','#F472B6','#34D399', '#6366F1','#EAB308','#FB923C','#EC4899','#0EA5E9','#A855F7','#F87171','#14B8A6','#60A5FA','#4B5563','#22C55E'][index % 20]
      })).filter(item => item.value > 0).sort((a, b) => b.value - a.value); // Sort for better visualization
      
      setIndustryData(formattedData);
      setLoading(false);
    } else {
      setIndustryData([]);
      setLoading(false);
    }
  }, [data]);

  if (loading) {
    return (
      <div className="card p-6">
        <h3 className="text-sm font-semibold text-slate-900 mb-4">Industry Distribution</h3>
        <div className="flex items-center justify-center h-64">
          <RefreshCw className="animate-spin h-6 w-6 text-brand-500" />
        </div>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">Industry Distribution</h3>
      <div className="flex flex-col gap-6 w-full">
        {industryData.length > 0 ? (
          <>
            {/* Visual Stacked Bar representation instead of Pie to save dependency */}
            <div className="w-full h-8 flex rounded-xl overflow-hidden shadow-inner border border-slate-100">
              {industryData.map((sector) => (
                <div 
                  key={sector.id}
                  style={{ 
                    width: `${sector.value}%`, 
                    backgroundColor: sector.color 
                  }}
                  className="h-full transition-all hover:opacity-80"
                  title={`${sector.label}: ${sector.value}%`}
                />
              ))}
            </div>
            
            {/* Legend ListView */}
            <div className="w-full">
              <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {industryData.map((sector) => (
                  <div key={sector.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                    <div className="w-4 h-4 rounded-md flex-shrink-0 shadow-sm" style={{ backgroundColor: sector.color }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">{sector.label}</p>
                    </div>
                    <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded-md tracking-tight">
                      {sector.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-8 w-full">
            <BarChart3 className="mx-auto h-8 w-8 text-slate-300" />
            <p className="text-slate-500 mt-2 text-sm">No industry data available</p>
          </div>
        )}
      </div>
    </div>
  );
};

const GrowthBarChart = ({ data, dataType = 'contacts' }) => {
  const [timePeriod, setTimePeriod] = useState('month');
  const [currentDataType, setCurrentDataType] = useState(dataType);
  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);
  const [isDataTypeDropdownOpen, setIsDataTypeDropdownOpen] = useState(false);

  const timePeriods = [
    { value: 'day', label: 'Daily' },
    { value: 'week', label: 'Weekly' },
    { value: 'month', label: 'Monthly' },
    { value: 'year', label: 'Yearly' }
  ];

  const dataTypes = [
    { value: 'contacts', label: 'Contacts' },
    { value: 'companies', label: 'Companies' }
  ];

  const getCurrentData = () => {
    if (!data) return [];
    
    const sourceData = currentDataType === 'contacts' ? data.contacts : data.companies;
    
    // Add null checks to prevent the error
    if (!sourceData || !Array.isArray(sourceData)) return [];
    
    return sourceData.map(item => ({
      period: item.period || 'Unknown',
      new: (currentDataType === 'contacts' ? item.new_contacts : item.new_companies) || 0,
      existing: 0 // You might want to calculate existing based on your business logic
    }));
  };

  const currentData = getCurrentData();
  const maxValue = currentData.length > 0 ? Math.max(...currentData.map(d => d.new + d.existing)) : 0;

  const getPeriodLabel = (period) => {
    const periodObj = timePeriods.find(p => p.value === timePeriod);
    return periodObj ? periodObj.label : 'Monthly';
  };

  const getDataTypeLabel = (type) => {
    const typeObj = dataTypes.find(t => t.value === currentDataType);
    return typeObj ? typeObj.label : 'Contacts';
  };

  if (!data) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
        <div className="flex items-center justify-center h-64">
          <RefreshCw className="animate-spin h-8 w-8 text-blue-500" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3 sm:gap-0">
        <h3 className="text-lg font-semibold text-gray-900">Growth</h3>
        
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          {/* Data Type Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsDataTypeDropdownOpen(!isDataTypeDropdownOpen)}
              className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-xl bg-white hover:bg-gray-50 transition-colors duration-200 text-sm font-medium text-gray-700 min-w-[120px] justify-between"
            >
              <span>{getDataTypeLabel(currentDataType)}</span>
              <ChevronDown size={16} className={`transition-transform duration-200 ${isDataTypeDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isDataTypeDropdownOpen && (
              <div className="absolute right-0 mt-1 w-40 bg-white border border-gray-200 rounded-xl shadow-lg z-20 py-1">
                {dataTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => {
                      setCurrentDataType(type.value);
                      setIsDataTypeDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors duration-200 ${
                      currentDataType === type.value 
                        ? 'bg-blue-50 text-blue-600 font-medium' 
                        : 'text-gray-700'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Time Period Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsTimeDropdownOpen(!isTimeDropdownOpen)}
              className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-xl bg-white hover:bg-gray-50 transition-colors duration-200 text-sm font-medium text-gray-700 min-w-[120px] justify-between"
            >
              <span>{getPeriodLabel(timePeriod)}</span>
              <ChevronDown size={16} className={`transition-transform duration-200 ${isTimeDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isTimeDropdownOpen && (
              <div className="absolute right-0 mt-1 w-40 bg-white border border-gray-200 rounded-xl shadow-lg z-10 py-1">
                {timePeriods.map((period) => (
                  <button
                    key={period.value}
                    onClick={() => {
                      setTimePeriod(period.value);
                      setIsTimeDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors duration-200 ${
                      timePeriod === period.value 
                        ? 'bg-blue-50 text-blue-600 font-medium' 
                        : 'text-gray-700'
                    }`}
                  >
                    {period.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-3 sm:space-y-4">
        {currentData.length > 0 ? (
          currentData.map((item, index) => (
            <div key={index} className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <span className="text-sm font-medium text-gray-700">{item.period}</span>
                <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
                  <span className="text-xs text-gray-500 whitespace-nowrap">
                    New: {item.new.toLocaleString()}
                  </span>
                  <span className="text-xs text-gray-500 whitespace-nowrap">
                    Existing: {item.existing.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="flex h-4 sm:h-6 bg-gray-100 rounded-lg overflow-hidden">
                <div 
                  className="bg-blue-500 transition-all duration-500"
                  style={{ width: `${maxValue > 0 ? (item.new / maxValue) * 100 : 0}%` }}
                  title={`New: ${item.new}`}
                />
                <div 
                  className="bg-green-500 transition-all duration-500"
                  style={{ width: `${maxValue > 0 ? (item.existing / maxValue) * 100 : 0}%` }}
                  title={`Existing: ${item.existing}`}
                />
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <BarChart3 className="mx-auto h-8 w-8 text-gray-400" />
            <p className="text-gray-500 mt-2">No growth data available</p>
          </div>
        )}
      </div>
      
      {currentData.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span className="text-xs text-gray-600">New {currentDataType === 'contacts' ? 'Contacts' : 'Companies'}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span className="text-xs text-gray-600">Existing {currentDataType === 'contacts' ? 'Contacts' : 'Companies'}</span>
          </div>
        </div>
      )}
    </div>
  );
};

const IndustryTreemap = ({ data }) => {
  const [selectedType, setSelectedType] = useState('companies');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dataTypes = [
    { value: 'companies', label: 'Companies' },
    { value: 'contacts', label: 'Contacts' }
  ];

  const getTreemapData = () => {
    if (!data) return [];
    
    const sourceData = selectedType === 'companies' ? data.companies : data.contacts;
    if (!sourceData || !Array.isArray(sourceData)) return [];
    
    const colors = ['bg-blue-50', 'bg-green-50', 'bg-purple-50', 'bg-yellow-50', 'bg-red-50', 'bg-cyan-50'];
    const borders = ['border-blue-200', 'border-green-200', 'border-purple-200', 'border-yellow-200', 'border-red-200', 'border-cyan-200'];
    
    return sourceData.slice(0, 6).map((item, index) => ({
      name: item.name || 'Unknown',
      value: item.count || 0,
      color: colors[index % colors.length],
      border: borders[index % borders.length]
    }));
  };

  const currentData = getTreemapData();
  const totalValue = currentData.reduce((sum, item) => sum + item.value, 0);

  const getDataTypeLabel = (type) => {
    const typeObj = dataTypes.find(t => t.value === selectedType);
    return typeObj ? typeObj.label : 'Companies';
  };

  if (!data) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
        <div className="flex items-center justify-center h-64">
          <RefreshCw className="animate-spin h-8 w-8 text-blue-500" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3 sm:gap-0">
        <h3 className="text-lg font-semibold text-gray-900">Industry Market Share</h3>
        
         
      </div>

      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-3">
        {currentData.length > 0 ? (
          currentData.map((industry, index) => (
            <div 
              key={industry.name}
              className={`p-3 sm:p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 cursor-pointer ${industry.color} ${industry.border}`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-gray-900 text-sm sm:text-base">{industry.name}</span>
                <span className="text-xs sm:text-sm font-bold text-gray-700">
                  {totalValue > 0 ? ((industry.value / totalValue) * 100).toFixed(1) : 0}%
                </span>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-gray-900">
                {industry.value.toLocaleString()}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-8">
            <BarChart3 className="mx-auto h-8 w-8 text-gray-400" />
            <p className="text-gray-500 mt-2">No industry data available</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Fixed StatCard component
const StatCard = ({ icon: Icon, title, value, subtitle, gradient }) => (
  <div className={`card p-4 transition-all duration-300 transform-gpu hover:z-10 relative overflow-hidden group`}>
    <div className={`absolute top-0 left-0 w-1 h-full bg-brand-500 rounded-r opacity-80`} />
    <div className="flex items-center justify-between">
      <div className="min-w-0 flex-1">
        <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">{title}</p>
        <p className="text-2xl font-bold text-slate-900 tracking-tight">{value}</p>
        {subtitle && <p className="text-slate-400 text-xs mt-1 truncate">{subtitle}</p>}
      </div>
      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-brand-600 transition-colors duration-200">
        <Icon size={20} strokeWidth={1.5} />
      </div>
    </div>
  </div>
);

// Enhanced Pagination Component
const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  totalItems, 
  itemsPerPage,
  onItemsPerPageChange 
}) => {
  const pages = [];
  const maxVisiblePages = 5;
  
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
  
  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
      {/* Items per page selector */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-700 whitespace-nowrap">Show</span>
        <select
          value={itemsPerPage}
          onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
          className="px-2 sm:px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
        </select>
        <span className="text-sm text-gray-700 whitespace-nowrap">per page</span>
      </div>

      {/* Page info */}
      <div className="text-sm text-gray-700 text-center sm:text-left">
        Showing <span className="font-semibold">{startItem}-{endItem}</span> of{' '}
        <span className="font-semibold">{totalItems.toLocaleString()}</span> results
      </div>

      {/* Pagination controls */}
      <div className="flex items-center gap-1">
        {/* First page */}
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronsLeft size={14} className="sm:w-4 sm:h-4" />
        </button>

        {/* Previous page */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={14} className="sm:w-4 sm:h-4" />
        </button>

        {/* Page numbers */}
        {pages.map(page => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`min-w-[2rem] sm:min-w-[2.5rem] px-2 sm:px-3 py-1.5 sm:py-2 text-sm font-medium rounded-lg border transition-all duration-200 ${
              currentPage === page
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            {page}
          </button>
        ))}

        {/* Next page */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight size={14} className="sm:w-4 sm:h-4" />
        </button>

        {/* Last page */}
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronsRight size={14} className="sm:w-4 sm:h-4" />
        </button>
      </div>
    </div>
  );
};

// Upload Logs Component
const UploadLogsModal = ({ isOpen, onClose, uploadData }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 truncate">Upload Details</h3>
            <p className="text-sm text-gray-600 mt-1 truncate">{uploadData?.file_name || 'Upload details'}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0 ml-4"
          >
            <Trash2 size={20} className="text-gray-400" />
          </button>
        </div>
        
        <div className="p-4 sm:p-6 overflow-y-auto">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-700">File Name</p>
                <p className="text-sm text-gray-900">{uploadData?.file_name || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Upload Type</p>
                <p className="text-sm text-gray-900 capitalize">{uploadData?.upload_type || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Status</p>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  uploadData?.status === 'completed' 
                    ? 'bg-green-100 text-green-800'
                    : uploadData?.status === 'processing'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {uploadData?.status || 'Unknown'}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Action Type</p>
                <p className="text-sm text-gray-900 capitalize">{uploadData?.action_type || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Total Records</p>
                <p className="text-sm text-gray-900">{uploadData?.total_records || 0}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Valid Records</p>
                <p className="text-sm text-gray-900">{uploadData?.valid_records || 0}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Duplicate Records</p>
                <p className="text-sm text-gray-900">{uploadData?.duplicate_records || 0}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Started At</p>
                <p className="text-sm text-gray-900">{uploadData?.started_at ? new Date(uploadData.started_at).toLocaleString() : 'N/A'}</p>
              </div>
            </div>
            {uploadData?.error_message && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm font-medium text-red-800">Error Message</p>
                <p className="text-sm text-red-600 mt-1">{uploadData.error_message}</p>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex justify-end p-4 sm:p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const CONTACT_MATCHABLE_COLUMNS = [
  { value: "id",            label: "ID (safest when available)" },
  { value: "email_address", label: "Email address" },
  { value: "linkedin_url",  label: "LinkedIn URL" },
  { value: "direct_dial",   label: "Direct dial" },
  { value: "full_name",     label: "Full name" },
  { value: "company_name",  label: "Company name" },
  { value: "website",       label: "Website" },
  { value: "domain",        label: "Domain" },
];
// Data Upload Component with Insert and Update modes - UPDATED
const DataUploadSection = ({ type, onUploadComplete }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [validationResult, setValidationResult] = useState(null);
  const [duplicateStrategy, setDuplicateStrategy] = useState('skip');
  const [operationType, setOperationType] = useState('insert');
  const [uploadError, setUploadError] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState(null);

  // matching config (mainly for contacts + update)
  const [matchColumns, setMatchColumns] = useState([]);
  const [isMatchDropdownOpen, setIsMatchDropdownOpen] = useState(false);

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setValidationResult(null);
    setUploadError(null);
    setUploadSuccess(null);

    // Simulate file validation
    setTimeout(() => {
      setValidationResult({
        isValid: true,
        errors: [],
        warnings:
          operationType === 'insert'
            ? ['3 rows have missing email addresses']
            : ['2 records will be updated with new information'],
        totalRows: 1567,
        validRows: 1564,
        duplicateRows: operationType === 'insert' ? 23 : 0,
        updateRows: operationType === 'update' ? 45 : 0,
        previewData: Array(5)
          .fill()
          .map((_, i) => ({
            id: i + 1,
            ...(type === 'companies'
              ? {
                  name: `Company ${i + 1}`,
                  industry: 'Technology',
                  employeeCount: Math.floor(Math.random() * 1000) + 50,
                  revenue: Math.floor(Math.random() * 10000000) + 1000000,
                  company_website: `https://company${i + 1}.com`,
                }
              : {
                  firstName: `John`,
                  lastName: `Doe ${i + 1}`,
                  position: 'Manager',
                  company_name: `Company ${i + 1}`,
                  email: `john.doe${i + 1}@company.com`,
                  phone: `+1-555-01${i.toString().padStart(2, '0')}`,
                  email_status: 'valid',
                  last_verified: new Date().toISOString(),
                  linkedin_url: `https://linkedin.com/in/johndoe${i + 1}`,
                  middle_name: i % 2 === 0 ? 'Michael' : '',
                  linkedin_connections: Math.floor(Math.random() * 5000),
                  gender: i % 2 === 0 ? 'male' : 'female',
                  experience: Math.floor(Math.random() * 20),
                  updated_date: new Date().toISOString(),
                }),
          })),
      });
    }, 1500);
  };

  // ---------- matching helpers ----------
  const toggleMatchColumn = (value) => {
    setMatchColumns((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value]
    );
  };

  const isMatchConfigValid = () => {
    if (type !== 'contacts' || operationType !== 'update') return true;
    if (!matchColumns.length) return false;

    const only = (name) => matchColumns.length === 1 && matchColumns[0] === name;
    if (only('website') || only('domain') || only('company_name')) return false;

    return true;
  };

  const selectedMatchLabels = CONTACT_MATCHABLE_COLUMNS
    .filter((opt) => matchColumns.includes(opt.value))
    .map((opt) => opt.label);

  const handleUpload = async () => {
    if (!selectedFile || !validationResult?.isValid) return;

    // guard for bad match config
    if (type === 'contacts' && operationType === 'update' && !isMatchConfigValid()) {
      setUploadError({
        message: 'Invalid match configuration',
        details:
          'Please select at least one strong identifier (Email, ID, LinkedIn URL, Direct Dial, or a combination like Full name + Company). Matching only by Website / Domain / Company name is not allowed.',
      });
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);
    setUploadError(null);
    setUploadSuccess(null);

    try {
      let response;

      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 300);

      if (operationType === 'insert') {
        // For insert operations, use upload endpoints with action_type
        if (type === 'companies') {
          response = await adminServices.uploadCompanies(selectedFile, 'insert');
        } else {
          response = await adminServices.uploadContacts(selectedFile, 'insert');
        }
      } else {
        // For update operations, use update endpoints
        if (type === 'companies') {
          response = await adminServices.updateCompanies(selectedFile);
        } else {
          // send selected matchColumns for contacts update
          response = await adminServices.updateContacts(selectedFile, matchColumns);
        }
      }

      clearInterval(progressInterval);
      setUploadProgress(100);

      setUploadSuccess({
        message: `${
          type === 'companies' ? 'Companies' : 'Contacts'
        } ${operationType === 'insert' ? 'inserted' : 'updated'} successfully!`,
        details: response,
      });

      setTimeout(() => {
        setSelectedFile(null);
        setValidationResult(null);
        setIsUploading(false);
        setUploadProgress(0);
        onUploadComplete?.();
      }, 2000);
    } catch (error) {
      console.error('Upload error:', error);
      setUploadError({
        message: `Failed to ${operationType} ${
          type === 'companies' ? 'companies' : 'contacts'
        }`,
        details: error?.response?.data?.message || error.message || 'Unknown error occurred',
      });
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 hover:shadow-xl transition-all duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 gap-3 sm:gap-0">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Upload size={20} />
          <span className="truncate">
            {operationType === "insert" ? "Insert Data" : "Update Data"} -{" "}
            {type === "companies" ? "Companies" : "Contacts"}
          </span>
        </h3>

        {/* Operation Type Toggle */}
        <div className="flex bg-gray-100 rounded-xl p-1 self-start">
          <button
            onClick={() => setOperationType("insert")}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg transition-all duration-200 text-xs sm:text-sm ${
              operationType === "insert"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Database size={14} className="sm:w-4 sm:h-4" />
            <span className="whitespace-nowrap">Insert Data</span>
          </button>
          <button
            onClick={() => setOperationType("update")}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg transition-all duration-200 text-xs sm:text-sm ${
              operationType === "update"
                ? "bg-white text-green-600 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <RefreshCw size={14} className="sm:w-4 sm-h-4" />
            <span className="whitespace-nowrap">Update Data</span>
          </button>
        </div>
      </div>

      {/* Operation Description */}
      <div
        className={`mb-4 sm:mb-6 p-3 sm:p-4 rounded-xl border ${
          operationType === "insert"
            ? "bg-blue-50 border-blue-200"
            : "bg-green-50 border-green-200"
        }`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`p-2 rounded-lg flex-shrink-0 ${
              operationType === "insert" ? "bg-blue-100" : "bg-green-100"
            }`}
          >
            {operationType === "insert" ? (
              <Database className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            ) : (
              <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <h4
              className={`font-semibold text-sm sm:text-base ${
                operationType === "insert" ? "text-blue-900" : "text-green-900"
              }`}
            >
              {operationType === "insert"
                ? "Insert New Records"
                : "Update Existing Records"}
            </h4>
            <p
              className={`text-xs sm:text-sm mt-1 ${
                operationType === "insert" ? "text-blue-700" : "text-green-700"
              }`}
            >
              {operationType === "insert"
                ? "Add new records to the database. Duplicate records will be handled according to your selected strategy."
                : "Update existing records in the database. For contacts, records will be matched using the fields you configure below (e.g. Email, ID, LinkedIn URL)."}
            </p>
          </div>
        </div>
      </div>

      {/* 🔽 Record Matching Dropdown – only for contacts + update */}
      {type === "contacts" && operationType === "update" && (
        <div className="mt-3 sm:mt-4 p-3 sm:p-4 rounded-xl border bg-purple-50 border-purple-200">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-purple-100 flex-shrink-0">
                <Target className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
              </div>
              <div className="min-w-0">
                <h4 className="font-semibold text-sm sm:text-base text-purple-900">
                  Record Matching Fields
                </h4>
                <p className="text-xs sm:text-sm text-purple-800 mt-1">
                  Choose how contacts should be matched to existing records.{" "}
                  <span className="font-medium">Recommended:</span> Email
                  address or ID. You can also combine fields (e.g. Full name +
                  Company name or website + linkedin URL or Domain + Company
                  Name).
                  <span className="font-medium text-yellow-600">
                    {" "}
                    Strictly avoid combinations of Website, Domain, and Company
                    Name.{" "}
                  </span>
                </p>
              </div>
            </div>
            {/* Dropdown button */}
            <div className="relative flex-shrink-0">
              <button
                type="button"
                onClick={() => setIsMatchDropdownOpen((o) => !o)}
                className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-purple-200 rounded-xl text-xs sm:text-sm font-medium text-purple-900 shadow-sm hover:shadow-md hover:border-purple-300 transition-all"
              >
                <Filter size={14} />
                <span className="hidden sm:inline">
                  {selectedMatchLabels.length === 0
                    ? "Select match fields"
                    : selectedMatchLabels.length === 1
                      ? selectedMatchLabels[0]
                      : `${selectedMatchLabels.length} fields selected`}
                </span>
                <span className="sm:hidden">
                  {selectedMatchLabels.length || 0} selected
                </span>
                <ChevronDown
                  size={14}
                  className={`transition-transform ${
                    isMatchDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isMatchDropdownOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white border border-gray-200 rounded-2xl shadow-lg z-30 overflow-hidden">
                  <div className="px-3 py-2 border-b border-gray-100 flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-700">
                      Match by fields
                    </span>
                    <button
                      className="text-[11px] text-gray-500 hover:text-purple-600"
                      type="button"
                      onClick={() => setMatchColumns([])}
                    >
                      Reset
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto py-1">
                    {CONTACT_MATCHABLE_COLUMNS.map((opt) => {
                      const checked = matchColumns.includes(opt.value);
                      return (
                        <label
                          key={opt.value}
                          className="flex items-center justify-between px-3 py-2 text-xs sm:text-sm hover:bg-gray-50 cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              className="h-3 w-3 sm:h-4 sm:w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                              checked={checked}
                              onChange={() => toggleMatchColumn(opt.value)}
                            />
                            <span className="text-gray-800">{opt.label}</span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {!isMatchConfigValid() && (
            <p className="mt-2 text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              Please choose at least one strong identifier (Email, ID, LinkedIn
              URL, Direct Dial, or a combination like Full name + Company).
              Matching by only Website / Domain / Company name is not allowed.
            </p>
          )}
        </div>
      )}

      {/* File Upload Area */}
      <div 
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          if (e.dataTransfer?.files?.[0]) {
            handleFileSelect(e.dataTransfer.files[0]);
          }
        }}
        className={`card overflow-hidden p-6 sm:p-8 text-center border-2 border-dashed transition-all duration-300 ${
        isDragging
          ? "border-brand-500 bg-brand-50/50 outline outline-4 outline-brand-500/10"
          : selectedFile
            ? "border-emerald-500 bg-emerald-50/30"
            : "border-slate-200 hover:border-brand-400 bg-slate-50/50"
      }`}>
        {!selectedFile ? (
          <div className="space-y-3 sm:space-y-4">
            {operationType === "insert" ? (
              <Upload className="mx-auto h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-gray-400" />
            ) : (
              <RefreshCw className="mx-auto h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-gray-400" />
            )}
            <div>
              <p className="text-base sm:text-lg font-medium text-gray-900">
                {operationType === "insert"
                  ? `Upload ${type === "companies" ? "Company" : "Contact"} Data to Insert`
                  : `Upload ${type === "companies" ? "Company" : "Contact"} Data to Update`}
              </p>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {operationType === "insert"
                  ? `Supports CSV, XLSX files with ${
                      type === "companies" ? "company" : "contact"
                    } information up to 50MB`
                  : `Supports CSV, XLSX files with ${
                      type === "companies" ? "company" : "contact"
                    } updates up to 50MB`}
              </p>
            </div>
            <label className="btn-primary cursor-pointer mt-2 inline-flex items-center gap-2">
              <Upload size={14} />
              Browse Files
              <input
                type="file"
                className="hidden"
                accept=".csv,.xlsx,.xls"
                onChange={(e) =>
                  e.target.files?.[0] && handleFileSelect(e.target.files[0])
                }
              />
            </label>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            <Check className="mx-auto h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-green-500" />
            <div>
              <p className="text-base sm:text-lg font-medium text-gray-900 truncate">
                {selectedFile.name}
              </p>
              <p className="text-xs sm:text-sm text-gray-500">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
              <p
                className={`text-xs sm:text-sm font-medium mt-1 ${
                  operationType === "insert"
                    ? "text-blue-600"
                    : "text-green-600"
                }`}
              >
                {operationType === "insert"
                  ? `${type === "companies" ? "Company" : "Contact"} Data File - Insert Mode`
                  : `${type === "companies" ? "Company" : "Contact"} Data File - Update Mode`}
              </p>
            </div>
            <button
              onClick={() => setSelectedFile(null)}
              className="text-xs font-semibold text-rose-600 hover:text-rose-700 mt-2 px-3 py-1 hover:bg-rose-50 rounded-lg transition-colors"
            >
              Choose different file
            </button>
          </div>
        )}
      </div>

      <div className="mt-6 card p-5 bg-brand-50/20 border-brand-100">
        <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Info size={16} className="text-brand-600" />
          Requirements for {operationType === "insert" ? "Inserting" : "Updating"} {type === "companies" ? "Companies" : "Contacts"}
        </h4>
        <ul className="text-xs sm:text-sm space-y-3 text-slate-600">
          {type === "companies" ? (
            operationType === "insert" ? (
              <>
                <li className="flex">
                  <span className="font-medium min-w-[140px]">
                    1. Required columns:
                  </span>
                  Website (required), Company Name
                </li>
                <li className="flex">
                  <span className="font-medium min-w-[140px]">
                    2. Optional columns:
                  </span>
                  Sub Industry, Industry, Founded Year, Company City, Company
                  State, Company Postal Code, Company Country, Company LinkedIn
                  URL, Twitter URL, Facebook URL, Locations Details, Number of
                  Locations, SIC Codes, NAICS, HQ, Associated Websites,
                  Associated Names, Technology Spent, Web Technology Spent, Tech
                  Stack, Ownership Type, Last Updated, Product Based, Industry
                  Served, Specialization, LinkedIn Employees, Actual Employee
                  Size, about
                </li>
                <li className="flex">
                  <span className="font-medium min-w-[140px]">
                    3. Unique identifier:
                  </span>
                  Website + Company Name
                </li>
                <li className="flex">
                  <span className="font-medium min-w-[140px]">
                    4. Date format:
                  </span>
                  DD-MM-YYYY or MM-DD-YYYY
                </li>
                <li className="flex">
                  <span className="font-medium min-w-[140px]">
                    5. File specifications:
                  </span>
                  Maximum file size: 50MB • Supported formats: CSV, XLSX
                </li>
              </>
            ) : (
              <>
                <li className="flex">
                  <span className="font-medium min-w-[140px]">
                    1. Required columns:
                  </span>
                  Website (required for matching)
                </li>
                <li className="flex">
                  <span className="font-medium min-w-[140px]">
                    2. Updateable columns:
                  </span>
                  Company Name, Sub Industry, Industry, Founded Year, Company
                  City, Company State, Company Postal Code, Company Country,
                  Company LinkedIn URL, Twitter URL, Facebook URL, Locations
                  Details, Number of Locations, SIC Codes, NAICS, HQ, Associated
                  Websites, Associated Names, Technology Spent, Web Technology
                  Spent, Tech Stack, Ownership Type, Last Updated, Product
                  Based, Industry Served, Specialization, LinkedIn Employees,
                  Actual Employee Size, about
                </li>
                <li className="flex">
                  <span className="font-medium min-w-[140px]">
                    3. Matching by:
                  </span>
                  Website field
                </li>
                <li className="flex">
                  <span className="font-medium min-w-[140px]">
                    4. Date format:
                  </span>
                  DD-MM-YYYY or MM-DD-YYYY
                </li>
                <li className="flex">
                  <span className="font-medium min-w-[140px]">
                    5. File specifications:
                  </span>
                  Supported formats: CSV, XLSX
                </li>
              </>
            )
          ) : operationType === "insert" ? (
            <>
              <li className="flex">
                <span className="font-medium min-w-[140px]">
                  1. Required columns:
                </span>
                Website, Email Address
              </li>
              <li className="flex">
                <span className="font-medium min-w-[140px]">
                  2. Optional columns:
                </span>
                domain, email status, last verified, full name, first name,
                middle name, last name, job title, direct dial, linkedin url,
                city, country, state, zip code, linkedin connections, gender,
                experience, updated date, years in current role, previous role
                1, previous company 1, previous role 2, previous company 2,
                previous role 3, previous company 3, previous role 4, previous
                company 4, previous role 5, previous company 5, company name
              </li>
              <li className="flex">
                <span className="font-medium min-w-[140px]">
                  3. Unique identifier:
                </span>
                Website + Email Address
              </li>
              <li className="flex">
                <span className="font-medium min-w-[140px]">
                  4. Date format:
                </span>
                DD-MM-YYYY or MM-DD-YYYY
              </li>
              <li className="flex">
                <span className="font-medium min-w-[140px]">
                  5. File specifications:
                </span>
                Supported formats: CSV, XLSX
              </li>
            </>
          ) : (
            <>
              <li className="flex">
                <span className="font-medium min-w-[140px]">
                  1. Updateable columns:
                </span>
                email address, website, domain, email status, last verified,
                full name, first name, middle name, last name, job title, direct
                dial, linkedin url, city, country, state, zip code, linkedin
                connections, gender, experience, updated date, years in current
                role, previous role 1, previous company 1, previous role 2,
                previous company 2, previous role 3, previous company 3,
                previous role 4, previous company 4, previous role 5, previous
                company 5, company name
              </li>
              <li className="flex">
                <span className="font-medium min-w-[140px]">
                  2. Matching by:
                </span>
                Website field
              </li>
              <li className="flex">
                <span className="font-medium min-w-[140px]">
                  3. Date format:
                </span>
                DD-MM-YYYY or MM-DD-YYYY
              </li>
              <li className="flex">
                <span className="font-medium min-w-[140px]">
                  4. File specifications:
                </span>
                Supported formats: CSV, XLSX
              </li>
            </>
          )}
        </ul>
      </div>

      {/* Upload Success Message */}
      {uploadSuccess && (
        <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-green-50 border border-green-200 rounded-xl">
          <div className="flex items-center">
            <Check className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 mr-2 flex-shrink-0" />
            <span className="text-green-800 font-medium text-sm sm:text-base">
              {uploadSuccess.message}
            </span>
          </div>
          {uploadSuccess.details && (
            <p className="text-xs sm:text-sm text-green-700 mt-1">
              {uploadSuccess.details.message}
            </p>
          )}
        </div>
      )}

      {/* Upload Error Message */}
      {uploadError && (
        <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-red-50 border border-red-200 rounded-xl">
          <div className="flex items-center">
            <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 text-red-600 mr-2 flex-shrink-0" />
            <span className="text-red-800 font-medium text-sm sm:text-base">
              {uploadError.message}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-red-700 mt-1">
            {uploadError.details}
          </p>
        </div>
      )}

      {validationResult && (
        <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4">
          {operationType === "insert" && (
            <div
              className={`bg-gradient-to-br ${colorScheme.light} rounded-xl p-3 sm:p-4 border border-gray-200`}
            >
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Duplicate Handling Strategy
              </label>
              <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-2 sm:space-y-0">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="skip"
                    checked={duplicateStrategy === "skip"}
                    onChange={(e) => setDuplicateStrategy(e.target.value)}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-xs sm:text-sm text-gray-700">
                    Skip duplicates
                  </span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="override"
                    checked={duplicateStrategy === "override"}
                    onChange={(e) => setDuplicateStrategy(e.target.value)}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-xs sm:text-sm text-gray-700">
                    Override duplicates
                  </span>
                </label>
              </div>
            </div>
          )}

          <button
            onClick={handleUpload}
            disabled={
              isUploading || !validationResult?.isValid || !isMatchConfigValid()
            }
            className={`w-full text-white py-2 sm:py-3 px-4 rounded-xl font-medium disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:scale-105 transform-gpu text-sm sm:text-base ${
              operationType === "insert"
                ? "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                : "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
            }`}
          >
            {isUploading
              ? `${operationType === "insert" ? "Inserting" : "Updating"} ${type}... ${uploadProgress}%`
              : `${operationType === "insert" ? "Insert" : "Update"} ${
                  type === "companies" ? "Companies" : "Contacts"
                }`}
          </button>

          {isUploading && (
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  operationType === "insert"
                    ? "bg-gradient-to-r from-blue-500 to-blue-600"
                    : "bg-gradient-to-r from-green-500 to-green-600"
                }`}
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const selectedPortal = localStorage.getItem('selected_portal');

  const [activeTab, setActiveTab] = useState('companies');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [logsModalOpen, setLogsModalOpen] = useState(false);
  const [selectedUpload, setSelectedUpload] = useState(null);
  
  // API data states
  const [dashboardStats, setDashboardStats] = useState(null);
  const [uploadHistory, setUploadHistory] = useState([]);
  const [industryData, setIndustryData] = useState(null);
  const [growthData, setGrowthData] = useState(null);
  const [uploadSummary, setUploadSummary] = useState(null);
  const [loading, setLoading] = useState({
    stats: false,
    uploads: false,
    industry: false,
    growth: false,
    summary: false
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [pagination, setPagination] = useState({
    total: 0,
    totalPages: 0
  });

  // Fetch dashboard stats
  const fetchDashboardStats = async () => {
    setLoading(prev => ({ ...prev, stats: true }));
    try {
      const response = await adminServices.getStats();
      if (response.success) {
        setDashboardStats(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error);
    } finally {
      setLoading(prev => ({ ...prev, stats: false }));
    }
  };

  // Fetch upload history
  const fetchUploadHistory = async (page = 1, limit = 50) => {
    setLoading(prev => ({ ...prev, uploads: true }));
    try {
      const response = await adminServices.listUploads(page, limit);
      if (response.success) {
        setUploadHistory(response.data);
        setPagination({
          total: response.pagination.total,
          totalPages: response.pagination.totalPages
        });
      }
    } catch (error) {
      console.error('Failed to fetch upload history:', error);
    } finally {
      setLoading(prev => ({ ...prev, uploads: false }));
    }
  };

  // Fetch industry distribution
  const fetchIndustryDistribution = async () => {
    setLoading(prev => ({ ...prev, industry: true }));
    try {
      const response = await adminServices.getIndustryDistribution();
      if (response.success) {
        setIndustryData(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch industry distribution:', error);
    } finally {
      setLoading(prev => ({ ...prev, industry: false }));
    }
  };

  // Fetch growth performance
  const fetchGrowthPerformance = async () => {
    setLoading(prev => ({ ...prev, growth: true }));
    try {
      const response = await adminServices.getGrowthPerformance();
      if (response.success) {
        setGrowthData(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch growth performance:', error);
    } finally {
      setLoading(prev => ({ ...prev, growth: false }));
    }
  };

  // Fetch user upload summary
  const fetchUserUploadSummary = async () => {
    setLoading(prev => ({ ...prev, summary: true }));
    try {
      const response = await adminServices.getUserUploadSummary();
      if (response.success) {
        setUploadSummary(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch user upload summary:', error);
    } finally {
      setLoading(prev => ({ ...prev, summary: false }));
    }
  };

  // Load data based on active tab
  useEffect(() => {
    fetchDashboardStats();
    
    if (activeTab === 'recent-uploads') {
      fetchUploadHistory(currentPage, itemsPerPage);
      fetchUserUploadSummary();
    } else if (activeTab === 'analytics') {
      fetchIndustryDistribution();
      fetchGrowthPerformance();
    }
  }, [activeTab, currentPage, itemsPerPage]);

  // Handle download
  const handleDownload = async (upload) => {
    try {
      const blob = await adminServices.downloadUpload(upload.id);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = upload.file_name;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Failed to download file');
    }
  };

  // Handle view logs
  const handleViewLogs = (upload) => {
    setSelectedUpload(upload);
    setLogsModalOpen(true);
  };

  // Filter uploads based on search and filters
  const filteredUploads = uploadHistory.filter(upload => {
    const matchesSearch = upload.file_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || upload.upload_type === selectedType;
    const matchesStatus = selectedStatus === 'all' || upload.status === selectedStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  // Calculate stats for recent uploads section using API data
  const totalUploads = uploadSummary?.total_uploads || pagination.total;
  const successfulUploads = uploadSummary?.successful_uploads || uploadHistory.filter(u => u.status === 'completed').length;
  const totalCompanyRecords = uploadSummary?.total_company_records || uploadHistory
    .filter(u => u.upload_type === 'companies')
    .reduce((sum, upload) => sum + (upload.total_records || 0), 0);
  const totalContactRecords = uploadSummary?.total_contact_records || uploadHistory
    .filter(u => u.upload_type === 'contacts')
    .reduce((sum, upload) => sum + (upload.total_records || 0), 0);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedType, selectedStatus]);

  // Enhanced table row with better styling
  const TableRow = ({ upload }) => (
    <tr className="group hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-25 transition-all duration-200 border-b border-gray-100 last:border-b-0">
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className={`p-1.5 sm:p-2 rounded-lg flex-shrink-0 ${
            upload.upload_type === 'companies' ? 'bg-blue-100' : 'bg-purple-100'
          }`}>
            {upload.upload_type === 'companies' ? (
              <Building size={14} className="sm:w-4 sm:h-4 text-blue-600" />
            ) : (
              <UserIcon size={14} className="sm:w-4 sm:h-4 text-purple-600" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-gray-900 group-hover:text-blue-900 transition-colors truncate text-sm sm:text-base">
              {upload.file_name}
            </p>
            <div className="flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
              <p className="text-xs text-gray-500">{upload.file_type}</p>
              <span className="text-gray-300 hidden sm:inline">•</span>
              <div className="flex items-center gap-1">
                <Clock size={10} className="sm:w-3 sm:h-3 text-gray-400" />
                <p className="text-xs text-gray-500">
                  {upload.completed_at 
                    ? new Date(upload.started_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    : 'Processing...'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </td>
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <span className={`inline-flex items-center px-2 sm:px-2.5 py-1 rounded-full text-xs font-medium ${
          upload.upload_type === 'companies' 
            ? 'bg-blue-100 text-blue-800 border border-blue-200' 
            : 'bg-purple-100 text-purple-800 border border-purple-200'
        }`}>
          {upload.upload_type === 'companies' ? 'Companies' : 'Contacts'}
        </span>
      </td>
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <div>
          <p className="text-sm font-medium text-gray-900">{upload.total_records?.toLocaleString() || 0}</p>
          <div className="flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
            <div className="flex items-center gap-1">
              <Check size={10} className="sm:w-3 sm:h-3 text-green-500" />
              <p className="text-xs text-gray-500">{upload.valid_records || 0} valid</p>
            </div>
            {upload.duplicate_records > 0 && (
              <>
                <span className="text-gray-300 hidden sm:inline">•</span>
                <div className="flex items-center gap-1">
                  <AlertCircle size={10} className="sm:w-3 sm:h-3 text-yellow-500" />
                  <p className="text-xs text-gray-500">{upload.duplicate_records || 0} dupes</p>
                </div>
              </>
            )}
          </div>
        </div>
      </td>
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <div className="flex flex-col gap-1">
          <span className={`inline-flex items-center px-2 sm:px-2.5 py-1 rounded-full text-xs font-medium ${
            upload.status === 'completed' 
              ? 'bg-green-100 text-green-800 border border-green-200'
              : upload.status === 'processing'
              ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}>
            {upload.status === 'completed' && <Check size={10} className="sm:w-3 sm:h-3 mr-1" />}
            {upload.status === 'processing' && <RefreshCw size={10} className="sm:w-3 sm:h-3 mr-1 animate-spin" />}
            {upload.status === 'failed' && <AlertCircle size={10} className="sm:w-3 sm:h-3 mr-1" />}
            <span className="truncate">{upload.status?.charAt(0).toUpperCase() + upload.status?.slice(1) || 'Unknown'}</span>
          </span>
          {upload.error_message && (
            <p className="text-xs text-red-600 truncate max-w-[100px] sm:max-w-[120px]" title={upload.error_message}>
              {upload.error_message}
            </p>
          )}
        </div>
      </td>
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <div>
          <p className="text-sm font-medium text-gray-900 whitespace-nowrap">
            {upload.started_at ? new Date(upload.started_at).toLocaleDateString() : 'N/A'}
          </p>
          <p className="text-xs text-gray-500 whitespace-nowrap">
            {upload.started_at ? new Date(upload.started_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'}
          </p>
        </div>
      </td>
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <div className="flex items-center space-x-1">
          <button
            onClick={() => handleDownload(upload)}
            className="p-1.5 sm:p-2 hover:bg-blue-50 rounded-lg transition-all duration-200 text-blue-600 hover:scale-110 hover:shadow-sm group/action"
            title="Download file"
          >
            <DownloadCloud size={14} className="sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={() => handleViewLogs(upload)}
            className="p-1.5 sm:p-2 hover:bg-gray-50 rounded-lg transition-all duration-200 text-gray-600 hover:scale-110 hover:shadow-sm group/action"
            title="View details"
          >
            <Eye size={14} className="sm:w-4 sm:h-4" />
          </button>
        </div>
      </td>
    </tr>
  );

  // Render Recent Uploads Section with Enhanced Table and Pagination
  const renderRecentUploadsSection = () => (
    <div className="space-y-4 sm:space-y-6">
      {/* Stats Overview - Using getUserUploadSummary API data */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className={`bg-gradient-to-br ${colorScheme.primary} rounded-xl p-3 sm:p-4 border border-blue-200`}>
          <p className="text-xs sm:text-sm text-gray-700 font-medium">Total Uploads</p>
          <p className="text-lg sm:text-xl font-bold text-gray-900">{totalUploads}</p>
          <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">All time</p>
        </div>
        <div className={`bg-gradient-to-br ${colorScheme.success} rounded-xl p-3 sm:p-4 border border-green-200`}>
          <p className="text-xs sm:text-sm text-gray-700 font-medium">Successful</p>
          <p className="text-lg sm:text-xl font-bold text-gray-900">{successfulUploads}</p>
          <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">Uploads</p>
        </div>
        <div className={`bg-gradient-to-br ${colorScheme.secondary} rounded-xl p-3 sm:p-4 border border-purple-200`}>
          <p className="text-xs sm:text-sm text-gray-700 font-medium">Total Company Records</p>
          <p className="text-lg sm:text-xl font-bold text-gray-900">{totalCompanyRecords.toLocaleString()}</p>
          <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">Imported</p>
        </div>
        <div className={`bg-gradient-to-br ${colorScheme.info} rounded-xl p-3 sm:p-4 border border-cyan-200`}>
          <p className="text-xs sm:text-sm text-gray-700 font-medium">Total Contact Records</p>
          <p className="text-lg sm:text-xl font-bold text-gray-900">{totalContactRecords.toLocaleString()}</p>
          <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">Imported</p>
        </div>
      </div>

      {/* Additional Upload Summary Stats if available */}
      {uploadSummary && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {uploadSummary.imported_companies > 0 && (
            <div className={`bg-gradient-to-br ${colorScheme.warning} rounded-xl p-3 sm:p-4 border border-yellow-200`}>
              <p className="text-xs sm:text-sm text-gray-700 font-medium">Imported Companies</p>
              <p className="text-lg sm:text-xl font-bold text-gray-900">{uploadSummary.imported_companies?.toLocaleString() || '0'}</p>
            </div>
          )}
          {uploadSummary.imported_contacts > 0 && (
            <div className={`bg-gradient-to-br ${colorScheme.info} rounded-xl p-3 sm:p-4 border border-cyan-200`}>
              <p className="text-xs sm:text-sm text-gray-700 font-medium">Imported Contacts</p>
              <p className="text-lg sm:text-xl font-bold text-gray-900">{uploadSummary.imported_contacts?.toLocaleString() || '0'}</p>
            </div>
          )}
          {uploadSummary.failed_uploads > 0 && (
            <div className={`bg-gradient-to-br ${colorScheme.warning} rounded-xl p-3 sm:p-4 border border-red-200`}>
              <p className="text-xs sm:text-sm text-gray-700 font-medium">Failed Uploads</p>
              <p className="text-lg sm:text-xl font-bold text-gray-900">{uploadSummary.failed_uploads || '0'}</p>
            </div>
          )}
        </div>
      )}

      {/* Upload History Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between p-4 sm:p-6 border-b border-gray-200 gap-3 sm:gap-0">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-gray-900">Recent Uploads</h3>
            <p className="text-sm text-gray-600 mt-1 truncate">Manage and monitor your data uploads</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
            {/* Search */}
            <div className="relative w-full sm:w-48 lg:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search uploads..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
              />
            </div>
            
            {/* Filters */}
            <div className="flex gap-2">
              <select 
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-sm flex-1 sm:flex-none"
              >
                <option value="all">All Types</option>
                <option value="companies">Companies</option>
                <option value="contacts">Contacts</option>
              </select>
              
              <select 
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-sm flex-1 sm:flex-none"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="processing">Processing</option>
                <option value="failed">Failed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table Container - Added relative for centered loading overlay */}
        <div className="overflow-x-auto relative min-h-[200px]">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left py-3 sm:py-4 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  File Details
                </th>
                <th className="text-left py-3 sm:py-4 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Type
                </th>
                <th className="text-left py-3 sm:py-4 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Records
                </th>
                <th className="text-left py-3 sm:py-4 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left py-3 sm:py-4 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="text-left py-3 sm:py-4 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {loading.uploads ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center">
                    <RefreshCw className="animate-spin h-8 w-8 text-blue-500 mx-auto" />
                    <p className="text-sm text-gray-500 mt-2">Loading uploads...</p>
                  </td>
                </tr>
              ) : filteredUploads.length > 0 ? (
                filteredUploads.map((upload) => (
                  <TableRow key={upload.id} upload={upload} />
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-8 text-center">
                    <FileText className="mx-auto h-8 w-8 sm:h-12 sm:w-12 text-gray-400" />
                    <h3 className="mt-2 sm:mt-4 text-base sm:text-lg font-medium text-gray-900">No uploads found</h3>
                    <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-gray-500">
                      No uploads match your current search and filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Centered Loading Overlay for Table - Ensures it shows in middle during navigation */}
          {loading.uploads && filteredUploads.length > 0 && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/60 backdrop-blur-[1px]">
              <div className="text-center">
                <RefreshCw className="animate-spin h-8 w-8 text-blue-500 mx-auto" />
                <p className="text-sm text-gray-600 mt-2 font-semibold">Updating history...</p>
              </div>
            </div>
          )}
        </div>

        {/* Pagination */}
        {filteredUploads.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={pagination.totalPages}
            onPageChange={setCurrentPage}
            totalItems={pagination.total}
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={(newItemsPerPage) => {
              setItemsPerPage(newItemsPerPage);
              setCurrentPage(1);
            }}
          />
        )}
      </div>

      {/* Upload Logs Modal */}
      <UploadLogsModal 
        isOpen={logsModalOpen}
        onClose={() => setLogsModalOpen(false)}
        uploadData={selectedUpload}
      />
    </div>
  );

  // Update activeNavItem to include all sections
  const activeNavItem = [
    { id: 'companies', label: 'Companies', description: 'Manage company data and uploads' },
    { id: 'contacts', label: 'Contacts', description: 'Manage contact data and uploads' },
    { id: 'recent-uploads', label: 'Recent Uploads', description: 'View recent upload history' },
    { id: 'analytics', label: 'Analytics', description: 'View system analytics and reports' }
  ].find(item => item.id === activeTab);

  // Handler functions for profile dropdown
  const handleSwitchPortal = () => {
    navigate('/portal-select');
  };

  const handleSettings = () => {
    setActiveTab('settings');
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const Header = () => (
    <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200/60 h-16 flex items-center px-4 sm:px-6 gap-4 sticky top-0 z-40 shadow-xs">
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
          className="hidden lg:flex p-2 rounded-xl text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-200 border border-transparent hover:border-emerald-100 mr-2"
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>

        <div className="w-px h-5 bg-slate-200 hidden lg:block mx-1 mr-2" />

        <div className="hidden lg:flex items-center gap-1 text-sm">
          <span className="text-slate-400 font-medium">Administration</span>
          <span className="text-slate-300 mx-0.5">/</span>
          <span className="font-semibold text-slate-900">
            {activeTab === 'settings' ? 'Settings' : activeNavItem?.label || "Dashboard"}
          </span>
        </div>
        <div className="flex lg:hidden items-center">
          <span className="text-sm font-semibold text-slate-900 truncate">
             {activeTab === 'settings' ? 'Settings' : activeNavItem?.label || "Admin"}
          </span>
        </div>
      </div>
      
      {/* Search hint centered */}
      {/* <div className="hidden md:flex items-center flex-1 justify-center px-4">
        <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-100/80 hover:bg-slate-200/80 border border-slate-200/50 rounded-xl text-slate-400 text-[13px] transition-all duration-150 w-full max-w-[280px]">
          <Search size={14} />
          <span className="flex-1 text-left">Quick search...</span>
          <span className="kbd">⌘K</span>
        </button>
      </div> */}

      <div className="flex items-center gap-1.5 flex-shrink-0">
        <ProfileDropdown 
          user={user}
          selectedPortal={selectedPortal}
          onSwitchPortal={handleSwitchPortal}
          onSettings={handleSettings}
          onLogout={handleLogout}
        />
      </div>
    </header>
  );

  // Format dashboard stats for display
  const formattedDashboardStats = dashboardStats ? [
    { 
      label: 'Total Companies', 
      value: dashboardStats.total_companies?.toLocaleString() || '0', 
      icon: Building,  
      description: 'Registered companies',
      gradient: colorScheme.primary
    },
    { 
      label: 'Total Contacts', 
      value: dashboardStats.total_contacts?.toLocaleString() || '0', 
      icon: Users, 
      description: 'Individual contacts',
      gradient: colorScheme.secondary
    },
    { 
      label: 'Total Industries', 
      value: dashboardStats.total_industries?.toLocaleString() || '0', 
      icon: Building,  
      description: 'Verified data',
      gradient: colorScheme.success
    },
    { 
      label: 'Total Countries', 
      value: dashboardStats.total_countries?.toLocaleString() || '0', 
      icon: Globe,
      description: 'All over world',
      gradient: colorScheme.info
    }
  ] : [];

  return (
    <div className="flex h-screen overflow-hidden bg-surface-1">
      <SidebarAdmin
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />
      
      <main className="flex-1 min-w-0 flex flex-col overflow-hidden">
        <Header />
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-4 lg:p-6">
          {/* Stats Section - Only show for non-settings tabs */}
          {activeTab !== 'settings' && !loading.stats && dashboardStats && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
              {formattedDashboardStats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <StatCard 
                    key={index}
                    icon={IconComponent}
                    title={stat.label}
                    value={stat.value}
                    subtitle={stat.description}
                    gradient={stat.gradient}
                  />
                );
              })}
            </div>
          )}

          {/* Loading state for stats - Only show for non-settings tabs */}
          {activeTab !== 'settings' && loading.stats && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          )}

          {/* Main Content */}
          <main>
            {activeTab === 'companies' && (
              <div className="space-y-4 sm:space-y-6">
                <DataUploadSection 
                  type="companies"
                  onUploadComplete={() => {
                    fetchDashboardStats();
                    if (activeTab === 'recent-uploads') {
                      fetchUploadHistory(currentPage, itemsPerPage);
                      fetchUserUploadSummary();
                    }
                  }}
                />
              </div>
            )}
            {activeTab === 'contacts' && (
              <div className="space-y-4 sm:space-y-6">
                <DataUploadSection 
                  type="contacts"
                  onUploadComplete={() => {
                    fetchDashboardStats();
                    if (activeTab === 'recent-uploads') {
                      fetchUploadHistory(currentPage, itemsPerPage);
                      fetchUserUploadSummary();
                    }
                  }}
                />
              </div>
            )}
           
            {activeTab === 'recent-uploads' && renderRecentUploadsSection()}
            {activeTab === 'analytics' && (
              <div className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                  <IndustryPieChart data={industryData} />
                  <GrowthBarChart data={growthData} />
                </div>
                
                <IndustryTreemap data={industryData} />

                {/* Additional Analytics Insights */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Insights & Trends</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    <div className="p-3 sm:p-4 bg-blue-50 rounded-xl border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                        <span className="font-semibold text-blue-900 text-sm sm:text-base">Top Performer</span>
                      </div>
                      <p className="text-xs sm:text-sm text-blue-800">Monitor your top performing industries and sectors</p>
                    </div>
                    <div className="p-3 sm:p-4 bg-green-50 rounded-xl border border-green-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                        <span className="font-semibold text-green-900 text-sm sm:text-base">Growth Opportunity</span>
                      </div>
                      <p className="text-xs sm:text-sm text-green-800">Identify sectors with high growth potential</p>
                    </div>
                    <div className="p-3 sm:p-4 bg-purple-50 rounded-xl border border-purple-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
                        <span className="font-semibold text-purple-900 text-sm sm:text-base">Market Shift</span>
                      </div>
                      <p className="text-xs sm:text-sm text-purple-800">Track emerging trends and market changes</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {/* Settings Tab */}
            {activeTab === 'settings' && <Settings />}
          </main>
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;