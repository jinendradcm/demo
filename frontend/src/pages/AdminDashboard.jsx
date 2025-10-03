import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { PieChart } from '@mui/x-charts/PieChart';
import { 
  Check, 
  AlertCircle, 
  Download, 
  Users, 
  Building, 
  BarChart3, 
  Settings, 
  Bell,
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
  User,
  DownloadCloud,
  History,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  WholeWord,
  ChevronDown
} from 'lucide-react';
import SidebarAdmin from './SidebarAdmin';
import { adminServices } from '../services/admin';

// Unified light color scheme
const colorScheme = {
  primary: 'from-blue-100 to-blue-200',
  secondary: 'from-purple-100 to-purple-200',
  success: 'from-green-100 to-green-200',
  warning: 'from-yellow-100 to-yellow-200',
  info: 'from-cyan-100 to-cyan-200',
  light: 'from-gray-100 to-gray-200'
};

// Material-UI Pie Chart Component for Industry Distribution
const IndustryPieChart = () => {
  const industryData = [
    { id: 0, value: 28, label: 'Technology', color: '#3B82F6' },
    { id: 1, value: 22, label: 'Healthcare', color: '#10B981' },
    { id: 2, value: 18, label: 'Finance', color: '#8B5CF6' },
    { id: 3, value: 12, label: 'Manufacturing', color: '#F59E0B' },
    { id: 4, value: 10, label: 'Retail', color: '#EF4444' },
    { id: 5, value: 6, label: 'Energy', color: '#06B6D4' },
    { id: 6, value: 4, label: 'Other', color: '#6B7280' }
  ];

  const settings = {
    margin: { right: 5 },
    width: 300,
    height: 300,
    slotProps: {
      legend: {
        direction: 'column',
        position: { vertical: 'middle', horizontal: 'right' },
        padding: 0,
        labelStyle: {
          fontSize: 14,
          fontWeight: 500,
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Industry Distribution</h3>
      <div className="flex flex-col lg:flex-row items-center justify-center gap-4 sm:gap-6">
        <PieChart
          series={[
            { 
              data: industryData,
              innerRadius: 50,
              outerRadius: 100,
              arcLabel: (item) => `${item.value}%`,
              arcLabelMinAngle: 20,
              cornerRadius: 5,
              paddingAngle: 1,
              highlightScope: { fade: 'global', highlight: 'item' },
              faded: { innerRadius: 30, additionalRadius: -10, color: 'gray' },
            }
          ]}
          {...settings}
        />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {industryData.map((sector) => (
          <div key={sector.id} className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-full flex-shrink-0" 
              style={{ backgroundColor: sector.color }}
            />
            <span className="text-sm text-gray-700 truncate">{sector.label}</span>
            <span className="text-sm font-semibold text-gray-900 ml-auto">{sector.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const GrowthBarChart = () => {
  const [timePeriod, setTimePeriod] = useState('month');
  const [dataType, setDataType] = useState('contacts');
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

  // Sample data for different time periods and data types
  const growthData = {
    contacts: {
      day: [
        { period: 'Mon', new: 45, existing: 180 },
        { period: 'Tue', new: 52, existing: 195 },
        { period: 'Wed', new: 48, existing: 190 },
        { period: 'Thu', new: 61, existing: 210 },
        { period: 'Fri', new: 55, existing: 205 },
        { period: 'Sat', new: 38, existing: 165 },
        { period: 'Sun', new: 42, existing: 175 }
      ],
      week: [
        { period: 'Week 1', new: 320, existing: 1250 },
        { period: 'Week 2', new: 380, existing: 1350 },
        { period: 'Week 3', new: 350, existing: 1300 },
        { period: 'Week 4', new: 410, existing: 1450 }
      ],
      month: [
        { period: 'Jan', new: 1200, existing: 4500 },
        { period: 'Feb', new: 1350, existing: 4700 },
        { period: 'Mar', new: 980, existing: 4900 },
        { period: 'Apr', new: 1650, existing: 5100 },
        { period: 'May', new: 1420, existing: 5300 },
        { period: 'Jun', new: 1890, existing: 5600 }
      ],
      year: [
        { period: '2020', new: 8500, existing: 32000 },
        { period: '2021', new: 11200, existing: 38000 },
        { period: '2022', new: 14500, existing: 45000 },
        { period: '2023', new: 18900, existing: 52000 },
        { period: '2024', new: 22500, existing: 58000 }
      ]
    },
    companies: {
      day: [
        { period: 'Mon', new: 12, existing: 45 },
        { period: 'Tue', new: 15, existing: 48 },
        { period: 'Wed', new: 11, existing: 47 },
        { period: 'Thu', new: 18, existing: 52 },
        { period: 'Fri', new: 14, existing: 50 },
        { period: 'Sat', new: 8, existing: 42 },
        { period: 'Sun', new: 10, existing: 44 }
      ],
      week: [
        { period: 'Week 1', new: 85, existing: 320 },
        { period: 'Week 2', new: 95, existing: 350 },
        { period: 'Week 3', new: 88, existing: 340 },
        { period: 'Week 4', new: 105, existing: 380 }
      ],
      month: [
        { period: 'Jan', new: 320, existing: 1200 },
        { period: 'Feb', new: 380, existing: 1250 },
        { period: 'Mar', new: 290, existing: 1180 },
        { period: 'Apr', new: 420, existing: 1350 },
        { period: 'May', new: 360, existing: 1300 },
        { period: 'Jun', new: 480, existing: 1450 }
      ],
      year: [
        { period: '2020', new: 2800, existing: 8500 },
        { period: '2021', new: 3200, existing: 9800 },
        { period: '2022', new: 3800, existing: 11200 },
        { period: '2023', new: 4500, existing: 12800 },
        { period: '2024', new: 5200, existing: 14500 }
      ]
    }
  };

  const currentData = growthData[dataType]?.[timePeriod] || growthData.contacts.month;
  const maxValue = Math.max(...currentData.map(d => d.new + d.existing));

  const getPeriodLabel = (period) => {
    const periodObj = timePeriods.find(p => p.value === timePeriod);
    return periodObj ? periodObj.label : 'Monthly';
  };

  const getDataTypeLabel = (type) => {
    const typeObj = dataTypes.find(t => t.value === dataType);
    return typeObj ? typeObj.label : 'Contacts';
  };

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
              <span>{getDataTypeLabel(dataType)}</span>
              <ChevronDown size={16} className={`transition-transform duration-200 ${isDataTypeDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isDataTypeDropdownOpen && (
              <div className="absolute right-0 mt-1 w-40 bg-white border border-gray-200 rounded-xl shadow-lg z-20 py-1">
                {dataTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => {
                      setDataType(type.value);
                      setIsDataTypeDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors duration-200 ${
                      dataType === type.value 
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
        {currentData.map((item) => (
          <div key={item.period} className="space-y-2">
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
                style={{ width: `${(item.new / maxValue) * 100}%` }}
                title={`New: ${item.new}`}
              />
              <div 
                className="bg-green-500 transition-all duration-500"
                style={{ width: `${(item.existing / maxValue) * 100}%` }}
                title={`Existing: ${item.existing}`}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded"></div>
          <span className="text-xs text-gray-600">New {dataType === 'contacts' ? 'Contacts' : 'Companies'}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span className="text-xs text-gray-600">Existing {dataType === 'contacts' ? 'Contacts' : 'Companies'}</span>
        </div>
      </div>
    </div>
  );
};

const IndustryTreemap = () => {
  const [selectedType, setSelectedType] = useState('companies');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dataTypes = [
    { value: 'companies', label: 'Companies' },
    { value: 'contacts', label: 'Contacts' }
  ];

  const treemapData = {
    companies: [
      { name: 'Technology', value: 3500, color: 'bg-blue-50', border: 'border-blue-200' },
      { name: 'Healthcare', value: 2800, color: 'bg-green-50', border: 'border-green-200' },
      { name: 'Finance', value: 2200, color: 'bg-purple-50', border: 'border-purple-200' },
      { name: 'Manufacturing', value: 1800, color: 'bg-yellow-50', border: 'border-yellow-200' },
      { name: 'Retail', value: 1500, color: 'bg-red-50', border: 'border-red-200' },
      { name: 'Energy', value: 1200, color: 'bg-cyan-50', border: 'border-cyan-200' }
    ],
    contacts: [
      { name: 'Technology', value: 12500, color: 'bg-blue-50', border: 'border-blue-200' },
      { name: 'Healthcare', value: 9800, color: 'bg-green-50', border: 'border-green-200' },
      { name: 'Finance', value: 8500, color: 'bg-purple-50', border: 'border-purple-200' },
      { name: 'Manufacturing', value: 7200, color: 'bg-yellow-50', border: 'border-yellow-200' },
      { name: 'Retail', value: 6800, color: 'bg-red-50', border: 'border-red-200' },
      { name: 'Energy', value: 5200, color: 'bg-cyan-50', border: 'border-cyan-200' }
    ]
  };

  const currentData = treemapData[selectedType] || treemapData.companies;
  const totalValue = currentData.reduce((sum, item) => sum + item.value, 0);

  const getDataTypeLabel = (type) => {
    const typeObj = dataTypes.find(t => t.value === selectedType);
    return typeObj ? typeObj.label : 'Companies';
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3 sm:gap-0">
        <h3 className="text-lg font-semibold text-gray-900">Industry Market Share</h3>
        
        {/* Data Type Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-xl bg-white hover:bg-gray-50 transition-colors duration-200 text-sm font-medium text-gray-700 min-w-[120px] justify-between"
          >
            <span>{getDataTypeLabel(selectedType)}</span>
            <ChevronDown size={16} className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {isDropdownOpen && (
            <div className="absolute right-0 mt-1 w-40 bg-white border border-gray-200 rounded-xl shadow-lg z-10 py-1">
              {dataTypes.map((type) => (
                <button
                  key={type.value}
                  onClick={() => {
                    setSelectedType(type.value);
                    setIsDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors duration-200 ${
                    selectedType === type.value 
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
      </div>

      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-3">
        {currentData.map((industry, index) => (
          <div 
            key={industry.name}
            className={`p-3 sm:p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 cursor-pointer ${industry.color} ${industry.border}`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-gray-900 text-sm sm:text-base">{industry.name}</span>
              <span className="text-xs sm:text-sm font-bold text-gray-700">
                {((industry.value / totalValue) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-gray-900">
              {industry.value.toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Fixed StatCard component
const StatCard = ({ icon: Icon, title, value, subtitle, gradient }) => (
  <div className={`bg-gradient-to-br ${gradient} p-4 rounded-2xl shadow-lg border border-white border-opacity-50 backdrop-blur-sm hover:scale-105 transition-transform duration-300 transform-gpu hover:shadow-2xl hover:z-10 relative`}>
    <div className="flex items-center justify-between">
      <div className="min-w-0 flex-1">
        <p className="text-gray-700 text-sm font-medium truncate">{title}</p>
        <p className="text-xl sm:text-2xl font-bold text-gray-900 mt-1 truncate">{value}</p>
        {subtitle && <p className="text-gray-600 text-xs mt-1 truncate">{subtitle}</p>}
      </div>
      <div className="p-2 rounded-2xl bg-white bg-opacity-50 ml-3 flex-shrink-0">
        <Icon size={20} className="text-gray-700 sm:w-6 sm:h-6" />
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

  const logs = [
    { id: 1, timestamp: '2024-01-15 10:30:23', action: 'File validated', status: 'success' },
    { id: 2, timestamp: '2024-01-15 10:30:25', action: 'Data processing started', status: 'success' },
    { id: 3, timestamp: '2024-01-15 10:31:10', action: '3 duplicate records found', status: 'warning' },
    { id: 4, timestamp: '2024-01-15 10:31:45', action: 'Data import completed', status: 'success' },
    { id: 5, timestamp: '2024-01-15 10:31:46', action: '1564 records imported successfully', status: 'success' }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 truncate">Upload Logs</h3>
            <p className="text-sm text-gray-600 mt-1 truncate">{uploadData?.fileName || 'Upload details'}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0 ml-4"
          >
            <Trash2 size={20} className="text-gray-400" />
          </button>
        </div>
        
        <div className="p-4 sm:p-6 overflow-y-auto">
          <div className="space-y-3 sm:space-y-4">
            {logs.map((log) => (
              <div key={log.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  log.status === 'success' ? 'bg-green-500' : 
                  log.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                }`} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-gray-900 break-words">{log.action}</p>
                  <p className="text-xs text-gray-500 mt-1">{log.timestamp}</p>
                </div>
              </div>
            ))}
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

// Data Upload Component with Insert and Update modes
const DataUploadSection = ({ type, onUploadComplete }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [validationResult, setValidationResult] = useState(null);
  const [duplicateStrategy, setDuplicateStrategy] = useState('skip');
  const [operationType, setOperationType] = useState('insert');
  const [uploadError, setUploadError] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState(null);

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
        warnings: operationType === 'insert' 
          ? ['3 rows have missing email addresses'] 
          : ['2 records will be updated with new information'],
        totalRows: 1567,
        validRows: 1564,
        duplicateRows: operationType === 'insert' ? 23 : 0,
        updateRows: operationType === 'update' ? 45 : 0,
        previewData: Array(5).fill().map((_, i) => ({
          id: i + 1,
          ...(type === 'companies' ? {
            name: `Company ${i + 1}`,
            industry: 'Technology',
            employeeCount: Math.floor(Math.random() * 1000) + 50,
            revenue: Math.floor(Math.random() * 10000000) + 1000000,
            website: `https://company${i + 1}.com`
          } : {
            firstName: `John`,
            lastName: `Doe ${i + 1}`,
            position: 'Manager',
            company: `Company ${i + 1}`,
            email: `john.doe${i + 1}@company.com`,
            phone: `+1-555-01${i.toString().padStart(2, '0')}`
          })
        }))
      });
    }, 1500);
  };

  const handleUpload = async () => {
    if (!selectedFile || !validationResult?.isValid) return;

    setIsUploading(true);
    setUploadProgress(0);
    setUploadError(null);
    setUploadSuccess(null);

    try {
      let response;
      
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) { // Stop at 90% to wait for API response
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 300);

      // Call the appropriate API based on type
      if (type === 'companies') {
        response = await adminServices.uploadCompanies(selectedFile);
      } else {
        response = await adminServices.uploadContacts(selectedFile);
      }

      clearInterval(progressInterval);
      setUploadProgress(100);
      
      // Handle successful upload
      setUploadSuccess({
        message: `${type === 'companies' ? 'Companies' : 'Contacts'} uploaded successfully!`,
        details: response.data || response
      });

      // Reset form after successful upload
      setTimeout(() => {
        setSelectedFile(null);
        setValidationResult(null);
        setIsUploading(false);
        setUploadProgress(0);
        onUploadComplete?.();
      }, 2000);

    } catch (error) {
      setUploadError({
        message: `Failed to upload ${type === 'companies' ? 'companies' : 'contacts'}`,
        details: error.response?.data?.message || error.message || 'Unknown error occurred'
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
          <span className="truncate">{operationType === 'insert' ? 'Insert Data' : 'Update Data'} - {type === 'companies' ? 'Companies' : 'Contacts'}</span>
        </h3>
        
        {/* Operation Type Toggle */}
        <div className="flex bg-gray-100 rounded-xl p-1 self-start">
          <button
            onClick={() => setOperationType('insert')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg transition-all duration-200 text-xs sm:text-sm ${
              operationType === 'insert'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Database size={14} className="sm:w-4 sm:h-4" />
            <span className="whitespace-nowrap">Insert Data</span>
          </button>
          <button
            onClick={() => setOperationType('update')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg transition-all duration-200 text-xs sm:text-sm ${
              operationType === 'update'
                ? 'bg-white text-green-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <RefreshCw size={14} className="sm:w-4 sm:h-4" />
            <span className="whitespace-nowrap">Update Data</span>
          </button>
        </div>
      </div>

      {/* Operation Description */}
      <div className={`mb-4 sm:mb-6 p-3 sm:p-4 rounded-xl border ${
        operationType === 'insert' 
          ? 'bg-blue-50 border-blue-200' 
          : 'bg-green-50 border-green-200'
      }`}>
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-lg flex-shrink-0 ${
            operationType === 'insert' ? 'bg-blue-100' : 'bg-green-100'
          }`}>
            {operationType === 'insert' ? (
              <Database className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            ) : (
              <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <h4 className={`font-semibold text-sm sm:text-base ${
              operationType === 'insert' ? 'text-blue-900' : 'text-green-900'
            }`}>
              {operationType === 'insert' ? 'Insert New Records' : 'Update Existing Records'}
            </h4>
            <p className={`text-xs sm:text-sm mt-1 ${
              operationType === 'insert' ? 'text-blue-700' : 'text-green-700'
            }`}>
              {operationType === 'insert' 
                ? 'Add new records to the database. Duplicate records will be handled according to your selected strategy.'
                : 'Update existing records in the database. Records will be matched based on unique identifiers.'
              }
            </p>
          </div>
        </div>
      </div>

      {/* File Upload Area */}
      <div className={`border-2 border-dashed rounded-2xl p-4 sm:p-6 md:p-8 text-center transition-all duration-200 ${
        selectedFile 
          ? operationType === 'insert' ? 'border-green-300 bg-green-50' : 'border-blue-300 bg-blue-50'
          : 'border-gray-300 hover:border-blue-400 bg-gray-50'
      }`}>
        {!selectedFile ? (
          <div className="space-y-3 sm:space-y-4">
            {operationType === 'insert' ? (
              <Upload className="mx-auto h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-gray-400" />
            ) : (
              <RefreshCw className="mx-auto h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-gray-400" />
            )}
            <div>
              <p className="text-base sm:text-lg font-medium text-gray-900">
                {operationType === 'insert' 
                  ? `Upload ${type === 'companies' ? 'Company' : 'Contact'} Data to Insert`
                  : `Upload ${type === 'companies' ? 'Company' : 'Contact'} Data to Update`
                }
              </p>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {operationType === 'insert'
                  ? `Supports CSV, XLSX files with ${type === 'companies' ? 'company' : 'contact'} information up to 50MB`
                  : `Supports CSV, XLSX files with ${type === 'companies' ? 'company' : 'contact'} updates up to 50MB`
                }
              </p>
            </div>
            <label className={`inline-flex items-center px-3 sm:px-4 py-2 rounded-xl cursor-pointer hover:shadow-lg transition-all duration-300 text-xs sm:text-sm ${
              operationType === 'insert'
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700'
                : 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700'
            }`}>
              <Upload className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
              Browse Files
              <input
                type="file"
                className="hidden"
                accept=".csv,.xlsx,.xls"
                onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
              />
            </label>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            <Check className="mx-auto h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-green-500" />
            <div>
              <p className="text-base sm:text-lg font-medium text-gray-900 truncate">{selectedFile.name}</p>
              <p className="text-xs sm:text-sm text-gray-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
              <p className={`text-xs sm:text-sm font-medium mt-1 ${
                operationType === 'insert' ? 'text-blue-600' : 'text-green-600'
              }`}>
                {operationType === 'insert' 
                  ? `${type === 'companies' ? 'Company' : 'Contact'} Data File - Insert Mode`
                  : `${type === 'companies' ? 'Company' : 'Contact'} Data File - Update Mode`
                }
              </p>
            </div>
            <button
              onClick={() => setSelectedFile(null)}
              className="text-xs sm:text-sm text-red-600 hover:text-red-700"
            >
              Choose different file
            </button>
          </div>
        )}
      </div>

      {/* File Requirements */}
      <div className={`mt-3 sm:mt-4 p-3 sm:p-4 rounded-xl border ${
        operationType === 'insert' ? 'bg-blue-50 border-blue-200' : 'bg-green-50 border-green-200'
      }`}>
        <h4 className={`font-medium mb-2 text-sm sm:text-base ${
          operationType === 'insert' ? 'text-blue-900' : 'text-green-900'
        }`}>
          File Requirements for {operationType === 'insert' ? 'Inserting' : 'Updating'} {type === 'companies' ? 'Companies' : 'Contacts'}:
        </h4>
        <ul className={`text-xs sm:text-sm space-y-1 ${
          operationType === 'insert' ? 'text-blue-800' : 'text-green-800'
        }`}>
          {type === 'companies' ? (
            operationType === 'insert' ? (
              <>
                <li>• Required columns: Company Name, Industry, Website</li>
                <li>• Optional columns: Employee Count, Revenue, Contact Email</li>
                <li>• Unique identifier: Company Name + Website</li>
                <li>• Maximum file size: 50MB • Supported formats: CSV, XLSX</li>
              </>
            ) : (
              <>
                <li>• Required columns: Company ID (or Company Name + Website)</li>
                <li>• Updateable columns: Industry, Employee Count, Revenue, Contact Email</li>
                <li>• Records will be matched by Company ID or unique combination</li>
                <li>• Maximum file size: 50MB • Supported formats: CSV, XLSX</li>
              </>
            )
          ) : (
            operationType === 'insert' ? (
              <>
                <li>• Required columns: First Name, Last Name, Email</li>
                <li>• Optional columns: Phone, Company, Position</li>
                <li>• Unique identifier: Email address</li>
                <li>• Maximum file size: 50MB • Supported formats: CSV, XLSX</li>
              </>
            ) : (
              <>
                <li>• Required columns: Contact ID (or Email address)</li>
                <li>• Updateable columns: First Name, Last Name, Phone, Company, Position</li>
                <li>• Records will be matched by Contact ID or Email address</li>
                <li>• Maximum file size: 50MB • Supported formats: CSV, XLSX</li>
              </>
            )
          )}
        </ul>
      </div>

      {/* Upload Success Message */}
      {uploadSuccess && (
        <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-green-50 border border-green-200 rounded-xl">
          <div className="flex items-center">
            <Check className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 mr-2 flex-shrink-0" />
            <span className="text-green-800 font-medium text-sm sm:text-base">{uploadSuccess.message}</span>
          </div>
          {uploadSuccess.details && (
            <p className="text-xs sm:text-sm text-green-700 mt-1">{JSON.stringify(uploadSuccess.details)}</p>
          )}
        </div>
      )}

      {/* Upload Error Message */}
      {uploadError && (
        <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-red-50 border border-red-200 rounded-xl">
          <div className="flex items-center">
            <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 text-red-600 mr-2 flex-shrink-0" />
            <span className="text-red-800 font-medium text-sm sm:text-base">{uploadError.message}</span>
          </div>
          <p className="text-xs sm:text-sm text-red-700 mt-1">{uploadError.details}</p>
        </div>
      )}

      {validationResult && (
        <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <div className={`bg-gradient-to-br ${colorScheme.info} rounded-xl p-3 sm:p-4 border border-blue-200`}>
              <p className="text-xs sm:text-sm text-gray-700 font-medium">Total Rows</p>
              <p className="text-lg sm:text-xl font-bold text-gray-900">{validationResult.totalRows}</p>
            </div>
            <div className={`bg-gradient-to-br ${colorScheme.success} rounded-xl p-3 sm:p-4 border border-green-200`}>
              <p className="text-xs sm:text-sm text-gray-700 font-medium">
                {operationType === 'insert' ? 'Valid Rows' : 'Rows to Update'}
              </p>
              <p className="text-lg sm:text-xl font-bold text-gray-900">
                {operationType === 'insert' ? validationResult.validRows : validationResult.updateRows}
              </p>
            </div>
            <div className={`bg-gradient-to-br ${
              operationType === 'insert' ? colorScheme.warning : colorScheme.secondary
            } rounded-xl p-3 sm:p-4 border ${
              operationType === 'insert' ? 'border-yellow-200' : 'border-purple-200'
            }`}>
              <p className="text-xs sm:text-sm text-gray-700 font-medium">
                {operationType === 'insert' ? 'Duplicates Found' : 'Records Matched'}
              </p>
              <p className="text-lg sm:text-xl font-bold text-gray-900">
                {operationType === 'insert' ? validationResult.duplicateRows : validationResult.updateRows}
              </p>
            </div>
          </div>

          {validationResult.warnings.length > 0 && (
            <div className={`bg-gradient-to-br ${
              operationType === 'insert' ? colorScheme.warning : colorScheme.info
            } border ${
              operationType === 'insert' ? 'border-yellow-200' : 'border-blue-200'
            } rounded-xl p-3 sm:p-4`}>
              <div className="flex items-center">
                <AlertCircle className={`h-4 w-4 sm:h-5 sm:w-5 mr-2 ${
                  operationType === 'insert' ? 'text-yellow-600' : 'text-blue-600'
                }`} />
                <span className="text-gray-700 font-medium text-sm sm:text-base">
                  {operationType === 'insert' ? 'Validation Warnings' : 'Update Preview'}
                </span>
              </div>
              <ul className="mt-2 text-xs sm:text-sm text-gray-600 list-disc list-inside space-y-1">
                {validationResult.warnings.map((warning, index) => (
                  <li key={index}>{warning}</li>
                ))}
              </ul>
            </div>
          )}

          {operationType === 'insert' && (
            <div className={`bg-gradient-to-br ${colorScheme.light} rounded-xl p-3 sm:p-4 border border-gray-200`}>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Duplicate Handling Strategy</label>
              <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-2 sm:space-y-0">
                <label className="flex items-center">
                  <input 
                    type="radio" 
                    value="skip" 
                    checked={duplicateStrategy === 'skip'} 
                    onChange={(e) => setDuplicateStrategy(e.target.value)} 
                    className="text-blue-600 focus:ring-blue-500" 
                  />
                  <span className="ml-2 text-xs sm:text-sm text-gray-700">Skip duplicates</span>
                </label>
                <label className="flex items-center">
                  <input 
                    type="radio" 
                    value="override" 
                    checked={duplicateStrategy === 'override'} 
                    onChange={(e) => setDuplicateStrategy(e.target.value)} 
                    className="text-blue-600 focus:ring-blue-500" 
                  />
                  <span className="ml-2 text-xs sm:text-sm text-gray-700">Override duplicates</span>
                </label>
              </div>
            </div>
          )}

          <button
            onClick={handleUpload}
            disabled={isUploading || !validationResult?.isValid}
            className={`w-full text-white py-2 sm:py-3 px-4 rounded-xl font-medium disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:scale-105 transform-gpu text-sm sm:text-base ${
              operationType === 'insert'
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700'
                : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700'
            }`}
          >
            {isUploading 
              ? `${operationType === 'insert' ? 'Inserting' : 'Updating'} ${type}... ${uploadProgress}%` 
              : `${operationType === 'insert' ? 'Insert' : 'Update'} ${type === 'companies' ? 'Companies' : 'Contacts'}`
            }
          </button>

          {isUploading && (
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${
                  operationType === 'insert'
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600'
                    : 'bg-gradient-to-r from-green-500 to-green-600'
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
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [logsModalOpen, setLogsModalOpen] = useState(false);
  const [selectedUpload, setSelectedUpload] = useState(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Sample data for upload history
  const [uploadHistory, setUploadHistory] = useState([
    {
      id: 1,
      fileName: 'companies_q1_2024.csv',
      type: 'company',
      records: 1567,
      status: 'completed',
      date: '2024-01-15 10:30:45',
      uploadedBy: 'John Smith',
      fileSize: '2.4 MB',
      validRecords: 1564,
      duplicateRecords: 3,
      duration: '45s'
    },
    {
      id: 2,
      fileName: 'contacts_january.csv',
      type: 'contact',
      records: 2345,
      status: 'completed',
      date: '2024-01-14 14:22:18',
      uploadedBy: 'Sarah Johnson',
      fileSize: '3.1 MB',
      validRecords: 2310,
      duplicateRecords: 35,
      duration: '1m 23s'
    },
    {
      id: 3,
      fileName: 'company_updates.xlsx',
      type: 'company',
      records: 450,
      status: 'processing',
      date: '2024-01-15 09:15:33',
      uploadedBy: 'Mike Chen',
      fileSize: '1.2 MB',
      validRecords: 445,
      duplicateRecords: 5,
      duration: 'Processing...'
    },
    {
      id: 4,
      fileName: 'new_contacts.csv',
      type: 'contact',
      records: 1200,
      status: 'failed',
      date: '2024-01-13 16:45:12',
      uploadedBy: 'Emily Davis',
      fileSize: '2.8 MB',
      validRecords: 0,
      duplicateRecords: 0,
      error: 'Invalid file format',
      duration: '12s'
    },
    {
      id: 5,
      fileName: 'enterprise_companies.csv',
      type: 'company',
      records: 890,
      status: 'completed',
      date: '2024-01-12 11:30:22',
      uploadedBy: 'Alex Wilson',
      fileSize: '1.9 MB',
      validRecords: 890,
      duplicateRecords: 0,
      duration: '28s'
    },
    {
      id: 6,
      fileName: 'global_contacts_update.csv',
      type: 'contact',
      records: 5678,
      status: 'completed',
      date: '2024-01-11 08:15:09',
      uploadedBy: 'Maria Garcia',
      fileSize: '4.2 MB',
      validRecords: 5645,
      duplicateRecords: 33,
      duration: '2m 15s'
    },
    {
      id: 7,
      fileName: 'startup_companies.xlsx',
      type: 'company',
      records: 234,
      status: 'completed',
      date: '2024-01-10 15:40:33',
      uploadedBy: 'David Kim',
      fileSize: '0.8 MB',
      validRecords: 234,
      duplicateRecords: 0,
      duration: '18s'
    }
  ]);

  // Dashboard stats data - Only 4 cards as requested
  const dashboardStats = [
    { 
      label: 'Total Companies', 
      value: '12,458', 
      icon: Building,  
      description: 'Registered companies',
      gradient: colorScheme.primary
    },
    { 
      label: 'Total Contacts', 
      value: '89,234', 
      icon: Users, 
      description: 'Individual contacts',
      gradient: colorScheme.secondary
    },
    { 
      label: 'Total Industries', 
      value: '98,456', 
      icon: Building,  
      description: 'Verified data',
      gradient: colorScheme.success
    },
    { 
      label: 'Total Countries', 
      value: '96.7', 
      icon: Globe,
      description: 'All over world',
      gradient: colorScheme.info
    }
  ];

  // Analytics stats data - Only 4 cards as requested
  const analyticsStats = [
    { 
      label: 'Total Companies', 
      value: '12,458', 
      icon: Building,  
      description: 'Registered companies',
      gradient: colorScheme.primary
    },
    { 
      label: 'Total Contacts', 
      value: '89,234', 
      icon: Users, 
      description: 'Individual contacts',
      gradient: colorScheme.secondary
    },
    { 
      label: 'Total Industries', 
      value: '98,456', 
      icon: Building,  
      description: 'Verified data',
      gradient: colorScheme.success
    },
    { 
      label: 'Total Countries', 
      value: '96.7', 
      icon: Globe,
      description: 'All over world',
      gradient: colorScheme.info
    }
  ];

  // Handle download
  const handleDownload = (upload) => {
    // Simulate download
    console.log('Downloading:', upload.fileName);
    // In real implementation, this would trigger file download
  };

  // Handle view logs
  const handleViewLogs = (upload) => {
    setSelectedUpload(upload);
    setLogsModalOpen(true);
  };

  // Filter uploads based on search and filters
  const filteredUploads = uploadHistory.filter(upload => {
    const matchesSearch = upload.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         upload.uploadedBy.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || upload.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || upload.status === selectedStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  // Calculate stats for recent uploads section
  const totalUploads = uploadHistory.length;
  const successfulUploads = uploadHistory.filter(u => u.status === 'completed').length;
  const totalCompanyRecords = uploadHistory
    .filter(u => u.type === 'company')
    .reduce((sum, upload) => sum + upload.records, 0);
  const totalContactRecords = uploadHistory
    .filter(u => u.type === 'contact')
    .reduce((sum, upload) => sum + upload.records, 0);

  // Pagination calculations
  const totalItems = filteredUploads.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredUploads.slice(startIndex, startIndex + itemsPerPage);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedType, selectedStatus]);

  // Enhanced table row with better styling - Only download action
  const TableRow = ({ upload }) => (
    <tr className="group hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-25 transition-all duration-200 border-b border-gray-100 last:border-b-0">
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className={`p-1.5 sm:p-2 rounded-lg flex-shrink-0 ${
            upload.type === 'company' ? 'bg-blue-100' : 'bg-purple-100'
          }`}>
            {upload.type === 'company' ? (
              <Building size={14} className="sm:w-4 sm:h-4 text-blue-600" />
            ) : (
              <User size={14} className="sm:w-4 sm:h-4 text-purple-600" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-gray-900 group-hover:text-blue-900 transition-colors truncate text-sm sm:text-base">
              {upload.fileName}
            </p>
            <div className="flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
              <p className="text-xs text-gray-500">{upload.fileSize}</p>
              <span className="text-gray-300 hidden sm:inline">•</span>
              <div className="flex items-center gap-1">
                <Clock size={10} className="sm:w-3 sm:h-3 text-gray-400" />
                <p className="text-xs text-gray-500">{upload.duration}</p>
              </div>
            </div>
          </div>
        </div>
      </td>
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <span className={`inline-flex items-center px-2 sm:px-2.5 py-1 rounded-full text-xs font-medium ${
          upload.type === 'company' 
            ? 'bg-blue-100 text-blue-800 border border-blue-200' 
            : 'bg-purple-100 text-purple-800 border border-purple-200'
        }`}>
          {upload.type === 'company' ? 'Companies' : 'Contacts'}
        </span>
      </td>
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <div>
          <p className="text-sm font-medium text-gray-900">{upload.records.toLocaleString()}</p>
          <div className="flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
            <div className="flex items-center gap-1">
              <Check size={10} className="sm:w-3 sm:h-3 text-green-500" />
              <p className="text-xs text-gray-500">{upload.validRecords} valid</p>
            </div>
            {upload.duplicateRecords > 0 && (
              <>
                <span className="text-gray-300 hidden sm:inline">•</span>
                <div className="flex items-center gap-1">
                  <AlertCircle size={10} className="sm:w-3 sm:h-3 text-yellow-500" />
                  <p className="text-xs text-gray-500">{upload.duplicateRecords} dupes</p>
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
            <span className="truncate">{upload.status.charAt(0).toUpperCase() + upload.status.slice(1)}</span>
          </span>
          {upload.error && (
            <p className="text-xs text-red-600 truncate max-w-[100px] sm:max-w-[120px]" title={upload.error}>
              {upload.error}
            </p>
          )}
        </div>
      </td>
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <div>
          <p className="text-sm font-medium text-gray-900 whitespace-nowrap">
            {new Date(upload.date).toLocaleDateString()}
          </p>
          <p className="text-xs text-gray-500 whitespace-nowrap">
            {new Date(upload.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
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
        </div>
      </td>
    </tr>
  );

  // Render Recent Uploads Section with Enhanced Table and Pagination
  const renderRecentUploadsSection = () => (
    <div className="space-y-4 sm:space-y-6">
      {/* Stats Overview - Only 4 cards as requested */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className={`bg-gradient-to-br ${colorScheme.primary} rounded-xl p-3 sm:p-4 border border-blue-200`}>
          <p className="text-xs sm:text-sm text-gray-700 font-medium">Total Uploads</p>
          <p className="text-lg sm:text-xl font-bold text-gray-900">{totalUploads}</p>
          <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">This month</p>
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
                <option value="company">Companies</option>
                <option value="contact">Contacts</option>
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

        {/* Table Container */}
        <div className="overflow-x-auto">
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
                  File Download
                </th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((upload) => (
                <TableRow key={upload.id} upload={upload} />
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredUploads.length === 0 && (
          <div className="text-center py-8 sm:py-12">
            <FileText className="mx-auto h-8 w-8 sm:h-12 sm:w-12 text-gray-400" />
            <h3 className="mt-2 sm:mt-4 text-base sm:text-lg font-medium text-gray-900">No uploads found</h3>
            <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-gray-500">
              No uploads match your current search and filters.
            </p>
          </div>
        )}

        {/* Pagination */}
        {filteredUploads.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={totalItems}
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
    { id: 'analytics', label: 'Analytics', description: 'View system analytics and reports' },
    { id: 'settings', label: 'Settings', description: 'Configure system settings' }
  ].find(item => item.id === activeTab);

  const Header = () => (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30 backdrop-blur-sm bg-white/95">
      <div className="flex items-center justify-between px-3 sm:px-4 lg:px-6 py-2 lg:py-3">
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-1.5 sm:p-2 hover:bg-gray-100 rounded-xl hover:scale-105 transition-all duration-200 flex-shrink-0"
          >
            <Menu size={18} className="sm:w-5 sm:h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 truncate">
              {activeNavItem?.label || "Admin Dashboard"}
            </h1>
            <p className="text-gray-600 hidden lg:block text-sm truncate">{activeNavItem?.description}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <div className="relative">
            <button 
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-xl relative hover:scale-105 transition-all duration-200"
            >
              <Bell size={18} className="sm:w-5 sm:h-5" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>

          <div className="text-xs sm:text-sm text-gray-700 bg-gray-100 px-2 sm:px-3 py-1 rounded-lg hidden sm:block">
            <span className="font-medium">Portal:</span> {selectedPortal}
          </div>

          <button
            onClick={() => navigate('/portal-select')}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 sm:px-4 py-1.5 sm:py-2.5 rounded-xl hover:from-blue-600 hover:to-blue-700 hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-1 sm:gap-2 text-xs sm:text-sm"
          >
            <Globe size={14} className="sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">Switch Portal</span>
          </button>
        </div>
      </div>
    </header>
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <SidebarAdmin 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
      
      <main className="flex-1 lg:ml-0 min-w-0">
        <Header />
        <div className="p-3 sm:p-4 lg:p-6">
          {/* Stats Section - Show different stats for analytics */}
          {activeTab !== 'analytics' && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
              {dashboardStats.map((stat, index) => {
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

          {/* Analytics-specific stats */}
          {activeTab === 'analytics' && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
              {analyticsStats.map((stat, index) => {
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

          {/* Main Content */}
          <main>
            {activeTab === 'companies' && (
              <div className="space-y-4 sm:space-y-6">
                {/* Upload Companies Section */}
                <DataUploadSection 
                  type="companies"
                  onUploadComplete={() => {
                    console.log('Companies upload completed');
                    // You can add additional logic here like refreshing the upload history
                  }}
                />
              </div>
            )}
            {activeTab === 'contacts' && (
              <div className="space-y-4 sm:space-y-6">
                {/* Upload Contacts Section */}
                <DataUploadSection 
                  type="contacts"
                  onUploadComplete={() => {
                    console.log('Contacts upload completed');
                    // You can add additional logic here like refreshing the upload history
                  }}
                />
              </div>
            )}
           
            {activeTab === 'recent-uploads' && renderRecentUploadsSection()}
            {activeTab === 'analytics' && (
              <div className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                  <IndustryPieChart />
                  <GrowthBarChart />
                </div>
                
                <IndustryTreemap />

                {/* Additional Analytics Insights */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Insights & Trends</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    <div className="p-3 sm:p-4 bg-blue-50 rounded-xl border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                        <span className="font-semibold text-blue-900 text-sm sm:text-base">Top Performer</span>
                      </div>
                      <p className="text-xs sm:text-sm text-blue-800">Technology sector shows 25% growth with high new contact acquisition</p>
                    </div>
                    <div className="p-3 sm:p-4 bg-green-50 rounded-xl border border-green-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                        <span className="font-semibold text-green-900 text-sm sm:text-base">Growth Opportunity</span>
                      </div>
                      <p className="text-xs sm:text-sm text-green-800">Healthcare sector has 94% retention rate with steady expansion</p>
                    </div>
                    <div className="p-3 sm:p-4 bg-purple-50 rounded-xl border border-purple-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
                        <span className="font-semibold text-purple-900 text-sm sm:text-base">Market Shift</span>
                      </div>
                      <p className="text-xs sm:text-sm text-purple-800">Energy sector shows emerging potential with 150 new enterprise contacts</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">System Settings</h3>
                <p className="text-gray-600 text-sm sm:text-base">System configuration and settings interface coming soon...</p>
              </div>
            )}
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