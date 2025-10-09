import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import ExportService from '../services/exportService';
import SearchService from '../services/searchService';
import {
  Search,
  ChevronDown,
  Database,
  MapPin,
  Hash,
  List,
  Building2,
  Users,
  Bookmark,
  Home,
  Tag,
  Download,
  Settings,
  LogOut,
  FileText,
  BarChart2,
  Plus,
  Filter,
  MoreHorizontal,
  Mail,
  Phone,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Edit,
  Trash2,
  Eye,
  Calendar,
  User,
  Briefcase,
  Globe,
  PhoneCall,
  MailIcon,
  Map,
  Star,
  TrendingUp,
  Target,
  Zap,
  CheckCircle,
  XCircle,
  MoreVertical,
  Save,
  Folder,
  FolderOpen,
  File,
  PieChart,
  BarChart,
  LineChart,
  HelpCircle,
  Shield,
  CreditCard,
  UserPlus,
  DownloadCloud,
  Upload,
  EyeOff,
  Share2,
  Copy,
  Archive,
  RefreshCw,
  Play,
  Pause,
  StopCircle,
  Calendar as CalendarIcon,
  Clock,
  AlertCircle,
  CheckSquare,
  Square,
  Filter as FilterIcon,
  SortAsc,
  SortDesc,
  Grid,
  Table,
  Layout,
  MoreHorizontal as MoreHorizontalIcon,
  GraduationCap,
  Briefcase as BriefcaseIcon,
  Award,
  Languages,
  Code,
  Eye as EyeIcon,
  Download as DownloadIcon,
  FileCode,
  BookOpen,
  Shield as ShieldIcon,
  CreditCard as CreditCardIcon,
  Menu,
  X,
  Check,
  Lock,
  Key,
  Database as DatabaseIcon,
  Monitor,
  Palette,
  Globe as GlobeIcon,
  Volume2,
  EyeOff as EyeOffIcon,
  Globe2,
  Link2,
  UserCheck,
  MapPinned,
  Building,
  ChevronUp,
  ChevronRight as ChevronRightIcon,
  Twitter,
  Facebook,
  Link,
  Phone as PhoneIcon
} from 'lucide-react';

// Export Modal Component
const ExportModal = ({ 
  isOpen, 
  onClose, 
  selectedCount,
  type = "companies",
  onExport,
  exportData
}) => {
  const [fileName, setFileName] = useState('');
  const [includeHeaders, setIncludeHeaders] = useState(true);

  useEffect(() => {
    if (isOpen) {
      const defaultName = `${type}_export_${new Date().toISOString().split('T')[0]}`;
      setFileName(defaultName);
    }
  }, [isOpen, type]);

  const handleExport = () => {
    if (!fileName.trim()) {
      alert('Please enter a file name');
      return;
    }

    const finalFileName = fileName.endsWith('.csv') ? fileName : `${fileName}.csv`;
    onExport(finalFileName, includeHeaders, exportData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-auto animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Download size={20} className="text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Export {selectedCount} {type}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>
        
        {/* Body */}
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              File Name
            </label>
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter file name"
            />
            <p className="text-xs text-gray-500 mt-1">File will be saved as CSV format</p>
          </div>
          
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="includeHeaders"
              checked={includeHeaders}
              onChange={(e) => setIncludeHeaders(e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="includeHeaders" className="text-sm text-gray-700">
              Include column headers
            </label>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </div>
    </div>
  );
};

// Success Popup Component
const SuccessPopup = ({ 
  isOpen, 
  onClose, 
  title, 
  message, 
  action = "OK",
  onAction 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full mx-auto animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle size={20} className="text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>
        
        {/* Body */}
        <div className="p-6">
          <p className="text-gray-600 text-center">{message}</p>
        </div>
        
        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={onAction || onClose}
            className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2"
          >
            <Check size={16} />
            {action}
          </button>
        </div>
      </div>
    </div>
  );
};

// Export Success Popup Component
const ExportSuccessPopup = ({ 
  isOpen, 
  onClose, 
  count,
  fileName,
  type = "companies"
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full mx-auto animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Download size={20} className="text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Export Successful</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>
        
        {/* Body */}
        <div className="p-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-green-600" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">
              Successfully exported {count} {type}!
            </h4>
            <p className="text-gray-600 mb-2">
              File: <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">{fileName}</span>
            </p>
            <p className="text-gray-600 text-sm">
              The export has been added to your exports page.
            </p>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Close
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
          >
            <Download size={16} />
            View Exports
          </button>
        </div>
      </div>
    </div>
  );
};

// Unified light color scheme
const colorScheme = {
  primary: "bg-gradient-to-br from-blue-50 to-blue-100",
  secondary: "bg-gradient-to-br from-purple-50 to-purple-100",
  success: "bg-gradient-to-br from-green-50 to-green-100",
  info: "bg-gradient-to-br from-cyan-50 to-cyan-100",
  warning: "bg-gradient-to-br from-yellow-100 to-yellow-200",
  light: "bg-gradient-to-br from-gray-100 to-gray-200"
};

// Creative Loading Component with Shapes
const CreativeLoading = ({ message = "Searching..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative">
        {/* Animated Shapes */}
        <div className="relative w-24 h-24">
          {/* Rotating Triangle */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
          
          {/* Pulsing Circle */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-pulse shadow-lg shadow-blue-500/50"></div>
          </div>
          
          {/* Floating Squares */}
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-400 rounded-lg animate-bounce shadow-md shadow-blue-400/50 rotate-45"></div>
          <div className="absolute -bottom-2 -left-2 w-5 h-5 bg-purple-400 rounded-lg animate-bounce shadow-md shadow-purple-400/50 rotate-45" style={{ animationDelay: '0.3s' }}></div>
          <div className="absolute -top-2 -left-2 w-4 h-4 bg-cyan-400 rounded-lg animate-bounce shadow-md shadow-cyan-400/50 rotate-45" style={{ animationDelay: '0.6s' }}></div>
          <div className="absolute -bottom-2 -right-2 w-5 h-5 bg-green-400 rounded-lg animate-bounce shadow-md shadow-green-400/50 rotate-45" style={{ animationDelay: '0.9s' }}></div>
        </div>
        
        {/* Orbiting Dots */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative w-32 h-32">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-blue-500 rounded-full animate-orbit"></div>
            <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-purple-500 rounded-full animate-orbit" style={{ animationDelay: '0.2s' }}></div>
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-cyan-500 rounded-full animate-orbit" style={{ animationDelay: '0.4s' }}></div>
            <div className="absolute top-1/2 left-0 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-green-500 rounded-full animate-orbit" style={{ animationDelay: '0.6s' }}></div>
          </div>
        </div>
      </div>
      
      <div className="mt-8 text-center">
        <h3 className="text-xl font-bold text-gray-900 mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          {message}
        </h3>
        <p className="text-gray-600 text-sm mb-4">Analyzing millions of records to find perfect matches</p>
        
        {/* Progress Dots */}
        <div className="flex justify-center space-x-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            ></div>
          ))}
        </div>
      </div>
      
      <style jsx>{`
        @keyframes orbit {
          0% { transform: rotate(0deg) translateX(20px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(20px) rotate(-360deg); }
        }
        .animate-orbit {
          animation: orbit 2s linear infinite;
        }
      `}</style>
    </div>
  );
};

// Enhanced Filter Dropdown Component with improved positioning and click handling
const EnhancedFilterDropdown = ({ 
  title, 
  options, 
  value, 
  onChange, 
  icon: Icon,
  color = "blue",
  isMulti = false,
  searchable = false,
  isOpen,
  onToggle,
  dropdownId
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);
  
  const colorSchemes = {
    blue: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      text: "text-blue-700",
      hover: "hover:bg-blue-100",
      active: "bg-blue-100",
      checkbox: "border-blue-500 text-blue-600"
    },
    green: {
      bg: "bg-green-50",
      border: "border-green-200",
      text: "text-green-700",
      hover: "hover:bg-green-100",
      active: "bg-green-100",
      checkbox: "border-green-500 text-green-600"
    },
    purple: {
      bg: "bg-purple-50",
      border: "border-purple-200",
      text: "text-purple-700",
      hover: "hover:bg-purple-100",
      active: "bg-purple-100",
      checkbox: "border-purple-500 text-purple-600"
    },
    orange: {
      bg: "bg-orange-50",
      border: "border-orange-200",
      text: "text-orange-700",
      hover: "hover:bg-orange-100",
      active: "bg-orange-100",
      checkbox: "border-orange-500 text-orange-600"
    },
    cyan: {
      bg: "bg-cyan-50",
      border: "border-cyan-200",
      text: "text-cyan-700",
      hover: "hover:bg-cyan-100",
      active: "bg-cyan-100",
      checkbox: "border-cyan-500 text-cyan-600"
    }
  };

  const scheme = colorSchemes[color];
  
  const filteredOptions = options.filter(option =>
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOptionClick = (optionValue) => {
    if (isMulti) {
      const currentValues = value || [];
      const newValues = currentValues.includes(optionValue)
        ? currentValues.filter(v => v !== optionValue)
        : [...currentValues, optionValue];
      onChange(newValues);
    } else {
      onChange(optionValue);
      onToggle(dropdownId, false);
      setSearchTerm('');
    }
  };

  const selectedLabel = isMulti 
    ? value?.length > 0 ? `${value.length} selected` : `All ${title}`
    : value || `All ${title}`;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onToggle(dropdownId, false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownId, onToggle]);

  return (
    <div className="space-y-2 relative" ref={dropdownRef}>
      <label className="text-xs font-semibold text-gray-700 flex items-center gap-2">
        <Icon size={14} className={scheme.text} />
        {title}
      </label>
      <div className="relative">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggle(dropdownId, !isOpen);
          }}
          className={`w-full flex items-center justify-between px-3 py-2.5 ${scheme.bg} border ${scheme.border} rounded-xl text-sm text-gray-700 hover:shadow-sm transition-all duration-200`}
        >
          <span className="truncate">{selectedLabel}</span>
          <ChevronDown 
            size={16} 
            className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {isOpen && (
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-80 overflow-auto top-full">
            {searchable && (
              <div className="p-2 border-b border-gray-100 sticky top-0 bg-white z-10">
                <div className="relative">
                  <Search size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={`Search ${title}...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>
            )}
            
            <div className="max-h-64 overflow-y-auto">
              {filteredOptions.map((option, index) => {
                const isSelected = isMulti 
                  ? value?.includes(option)
                  : value === option;
                
                return (
                  <div
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOptionClick(option);
                    }}
                    className={`flex items-center gap-3 px-3 py-2 text-sm cursor-pointer transition-all duration-150 ${
                      isSelected 
                        ? `${scheme.active} ${scheme.text} font-medium`
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {/* Checkbox for multi-select */}
                    <div className={`flex items-center justify-center w-4 h-4 border rounded ${
                      isSelected 
                        ? `${scheme.checkbox} bg-current`
                        : 'border-gray-300'
                    }`}>
                      {isSelected && (
                        <Check size={12} className="text-white" />
                      )}
                    </div>
                    <span className="flex-1">{option}</span>
                    {!isMulti && isSelected && (
                      <CheckCircle size={14} className={scheme.text} />
                    )}
                  </div>
                );
              })}
            </div>

            {isMulti && (
              <div className="p-2 border-t border-gray-100 bg-gray-50 flex justify-between sticky bottom-0">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onChange([]);
                    setSearchTerm('');
                  }}
                  className="text-xs text-gray-600 hover:text-gray-800 py-1 transition"
                >
                  Clear all
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggle(dropdownId, false);
                  }}
                  className="text-xs text-blue-600 hover:text-blue-800 py-1 transition font-medium"
                >
                  Apply
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Collapsible Filter Section Component with improved dropdown handling and spacing
const CollapsibleFilterSection = ({ title, icon: Icon, isOpen, onToggle, children, color = "blue" }) => {
  const colorSchemes = {
    blue: { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700" },
    green: { bg: "bg-green-50", border: "border-green-200", text: "text-green-700" },
    purple: { bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-700" },
    orange: { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-700" },
    cyan: { bg: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-700" }
  };

  const scheme = colorSchemes[color];

  return (
    <div className={`border ${scheme.border} rounded-xl overflow-visible transition-all duration-300 mb-3 ${isOpen ? 'shadow-sm' : ''}`}>
      <button
        onClick={onToggle}
        className={`w-full flex items-center justify-between px-4 py-3 ${scheme.bg} hover:opacity-90 transition-all duration-200 rounded-t-xl ${isOpen ? 'rounded-b-none' : ''}`}
      >
        <div className="flex items-center gap-3">
          <Icon size={18} className={scheme.text} />
          <span className="font-semibold text-gray-900 text-sm">{title}</span>
        </div>
        <ChevronDown 
          size={18} 
          className={`text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      
      <div className={`transition-all duration-300 overflow-visible ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-4 space-y-4 bg-white border-t border-gray-100 relative z-10 rounded-b-xl">
          {children}
        </div>
      </div>
    </div>
  );
};

// Enhanced Company Search Filters with improved dropdown positioning
const CompanySearchFilters = ({ filters, setFilters, onApplyFilters }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openSections, setOpenSections] = useState({
    basicInfo: false,
    industry: false,
    sizeScale: false,
    companyType: false,
    geography: false,
    socialMedia: false,
    associatedInfo: false
  });

  // Filter options based on requested sections - Reduced by 25%
  const industries = [
    'Technology', 'Healthcare', 'Finance', 'Manufacturing', 'Retail', 
    'Education', 'Real Estate', 'Energy', 'Transportation'
  ];

  const subIndustries = [
    'Software Development', 'Hardware Manufacturing', 'IT Services', 'Cloud Computing',
    'Digital Marketing', 'Medical Devices', 'Insurance', 'Investment Banking'
  ];

  const ownershipTypes = [
    'Public', 'Private', 'Non-profit', 'Partnership', 'Sole Proprietorship',
    'LLC', 'Corporation', 'Startup'
  ];

  const countries = [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France',
    'Australia', 'Japan', 'China', 'India'
  ];

  const states = [
    'California', 'New York', 'Texas', 'Florida', 'Illinois',
    'Washington', 'Massachusetts', 'Georgia'
  ];

  const employeeRanges = [
    '1-10', '11-50', '51-200', '201-500', '501-1000', 
    '1001-5000', '5000+'
  ];

  const handleToggleDropdown = (dropdownId, isOpen) => {
    setOpenDropdown(isOpen ? dropdownId : null);
  };

  const toggleSection = (section) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const updateFilter = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
  };

  const handleApply = () => {
    setFilters(localFilters);
    onApplyFilters(localFilters);
    setOpenDropdown(null);
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    const resetFilters = {
      // Basic Info
      company_name: '',
      website: '',
      hq: '',
      
      // Industry
      industry: [],
      sub_industry: [],
      industry_served: [],
      specialization: [],
      sic_codes: [],
      naics: [],
      
      // Size & Scale
      linkedin_employees_min: '',
      linkedin_employees_max: '',
      employee_size_min: '',
      employee_size_max: '',
      
      // Company Type & Ownership
      ownership_type: [],
      product_based: '',
      founded_year_min: '',
      founded_year_max: '',
      
      // Geography
      company_country: [],
      company_state: [],
      company_city: '',
      company_postal_code: '',
      locations_details: '',
      
      // Social Media Presence
      company_linkedin_url: '',
      
      // Associated Info
      associated_names: '',
      associated_websites: ''
    };
    setLocalFilters(resetFilters);
    setFilters(resetFilters);
    setOpenDropdown(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Filter className="h-5 w-5 text-blue-600" />
          Company Filters
        </h3>
        <button
          onClick={handleReset}
          className="text-sm text-gray-600 hover:text-gray-800 transition"
        >
          Reset All
        </button>
      </div>

      <div className="space-y-3 min-h-[200px] relative">
        {/* 1) Basic Info Section */}
        <CollapsibleFilterSection
          title="Basic Info"
          icon={Building2}
          isOpen={openSections.basicInfo}
          onToggle={() => toggleSection('basicInfo')}
          color="blue"
        >
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Company Name</label>
              <input
                type="text"
                placeholder="Enter company name"
                value={localFilters.company_name}
                onChange={(e) => updateFilter('company_name', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
            
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Website</label>
              <input
                type="text"
                placeholder="e.g., company.com"
                value={localFilters.website}
                onChange={(e) => updateFilter('website', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
            
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">HQ Location</label>
              <input
                type="text"
                placeholder="Headquarters location"
                value={localFilters.hq}
                onChange={(e) => updateFilter('hq', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
          </div>
        </CollapsibleFilterSection>

        {/* 2) Industry Section */}
        <CollapsibleFilterSection
          title="Industry"
          icon={BarChart2}
          isOpen={openSections.industry}
          onToggle={() => toggleSection('industry')}
          color="green"
        >
          <div className="space-y-3">
            <EnhancedFilterDropdown
              title="Industry"
              options={industries}
              value={localFilters.industry}
              onChange={(value) => updateFilter('industry', value)}
              icon={Building2}
              color="green"
              searchable={true}
              isMulti={true}
              isOpen={openDropdown === 'industry'}
              onToggle={handleToggleDropdown}
              dropdownId="industry"
            />

            <EnhancedFilterDropdown
              title="Sub Industry"
              options={subIndustries}
              value={localFilters.sub_industry}
              onChange={(value) => updateFilter('sub_industry', value)}
              icon={Tag}
              color="green"
              searchable={true}
              isMulti={true}
              isOpen={openDropdown === 'sub_industry'}
              onToggle={handleToggleDropdown}
              dropdownId="sub_industry"
            />

            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Specialization</label>
              <input
                type="text"
                placeholder="Company specialization"
                value={localFilters.specialization}
                onChange={(e) => updateFilter('specialization', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
          </div>
        </CollapsibleFilterSection>

        {/* 3) Size & Scale Section */}
        <CollapsibleFilterSection
          title="Size & Scale"
          icon={Users}
          isOpen={openSections.sizeScale}
          onToggle={() => toggleSection('sizeScale')}
          color="purple"
        >
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Employees Min</label>
                <input
                  type="number"
                  placeholder="Min"
                  value={localFilters.employee_size_min}
                  onChange={(e) => updateFilter('employee_size_min', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Employees Max</label>
                <input
                  type="number"
                  placeholder="Max"
                  value={localFilters.employee_size_max}
                  onChange={(e) => updateFilter('employee_size_max', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                />
              </div>
            </div>

            <EnhancedFilterDropdown
              title="Employee Range"
              options={employeeRanges}
              value={localFilters.linkedin_employees_min}
              onChange={(value) => updateFilter('linkedin_employees_min', value)}
              icon={Database}
              color="purple"
              isMulti={false}
              isOpen={openDropdown === 'employee_range'}
              onToggle={handleToggleDropdown}
              dropdownId="employee_range"
            />
          </div>
        </CollapsibleFilterSection>

        {/* 4) Company Type & Ownership Section */}
        <CollapsibleFilterSection
          title="Company Type & Ownership"
          icon={Building}
          isOpen={openSections.companyType}
          onToggle={() => toggleSection('companyType')}
          color="orange"
        >
          <div className="space-y-3">
            <EnhancedFilterDropdown
              title="Ownership Type"
              options={ownershipTypes}
              value={localFilters.ownership_type}
              onChange={(value) => updateFilter('ownership_type', value)}
              icon={Shield}
              color="orange"
              isMulti={true}
              isOpen={openDropdown === 'ownership_type'}
              onToggle={handleToggleDropdown}
              dropdownId="ownership_type"
            />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Founded Year Min</label>
                <input
                  type="number"
                  placeholder="e.g., 2000"
                  value={localFilters.founded_year_min}
                  onChange={(e) => updateFilter('founded_year_min', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Founded Year Max</label>
                <input
                  type="number"
                  placeholder="e.g., 2023"
                  value={localFilters.founded_year_max}
                  onChange={(e) => updateFilter('founded_year_max', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                />
              </div>
            </div>
          </div>
        </CollapsibleFilterSection>

        {/* 5) Geography Section */}
        <CollapsibleFilterSection
          title="Geography"
          icon={MapPinned}
          isOpen={openSections.geography}
          onToggle={() => toggleSection('geography')}
          color="cyan"
        >
          <div className="space-y-3">
            <EnhancedFilterDropdown
              title="Country"
              options={countries}
              value={localFilters.company_country}
              onChange={(value) => updateFilter('company_country', value)}
              icon={Globe2}
              color="cyan"
              searchable={true}
              isMulti={true}
              isOpen={openDropdown === 'company_country'}
              onToggle={handleToggleDropdown}
              dropdownId="company_country"
            />

            <EnhancedFilterDropdown
              title="State"
              options={states}
              value={localFilters.company_state}
              onChange={(value) => updateFilter('company_state', value)}
              icon={Map}
              color="cyan"
              searchable={true}
              isMulti={true}
              isOpen={openDropdown === 'company_state'}
              onToggle={handleToggleDropdown}
              dropdownId="company_state"
            />

            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">City</label>
              <input
                type="text"
                placeholder="Enter city"
                value={localFilters.company_city}
                onChange={(e) => updateFilter('company_city', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
          </div>
        </CollapsibleFilterSection>

        {/* 6) Social Media Presence */}
        <CollapsibleFilterSection
          title="Social Media Presence"
          icon={Link2}
          isOpen={openSections.socialMedia}
          onToggle={() => toggleSection('socialMedia')}
          color="blue"
        >
          <div>
            <label className="text-xs font-semibold text-gray-700 mb-2 block">LinkedIn URL</label>
            <input
              type="text"
              placeholder="LinkedIn company page URL"
              value={localFilters.company_linkedin_url}
              onChange={(e) => updateFilter('company_linkedin_url', e.target.value)}
              className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
            />
          </div>
        </CollapsibleFilterSection>

        {/* 7) Associated Info */}
        <CollapsibleFilterSection
          title="Associated Info"
          icon={FileText}
          isOpen={openSections.associatedInfo}
          onToggle={() => toggleSection('associatedInfo')}
          color="purple"
        >
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Associated Names</label>
              <input
                type="text"
                placeholder="Other company names"
                value={localFilters.associated_names}
                onChange={(e) => updateFilter('associated_names', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
            
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Associated Websites</label>
              <input
                type="text"
                placeholder="Other company websites"
                value={localFilters.associated_websites}
                onChange={(e) => updateFilter('associated_websites', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
          </div>
        </CollapsibleFilterSection>
      </div>

      <button
        onClick={handleApply}
        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 mt-4"
      >
        <Filter size={16} />
        Apply Filters
      </button>
    </div>
  );
};

// Enhanced People Search Filters with improved dropdown positioning
const PeopleSearchFilters = ({ filters, setFilters, onApplyFilters }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openSections, setOpenSections] = useState({
    peopleInfo: false,
    professionalInfo: false,
    employmentHistory: false,
    location: false,
    companyLevel: false
  });

  // Filter options based on requested sections - Reduced by 25%
  const jobTitles = [
    'CEO', 'CTO', 'CFO', 'VP Engineering', 'Director', 'Manager',
    'Senior Engineer', 'Software Engineer', 'Product Manager',
    'Marketing Manager', 'Sales Director'
  ];

  const experienceRanges = [
    '0-2 years', '3-5 years', '6-10 years', '11-15 years', '15+ years'
  ];

  const connectionRanges = [
    '0-100', '101-500', '501-1000', '1001-5000', '5000+'
  ];

  const countries = [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France',
    'Australia', 'Japan', 'China'
  ];

  const states = [
    'California', 'New York', 'Texas', 'Florida', 'Illinois',
    'Washington', 'Massachusetts'
  ];

  const industries = [
    'Technology', 'Healthcare', 'Finance', 'Manufacturing', 'Retail',
    'Education', 'Marketing', 'Sales'
  ];

  const ownershipTypes = [
    'Public', 'Private', 'Non-profit', 'Startup', 'Enterprise'
  ];

  const handleToggleDropdown = (dropdownId, isOpen) => {
    setOpenDropdown(isOpen ? dropdownId : null);
  };

  const toggleSection = (section) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const updateFilter = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
  };

  const handleApply = () => {
    setFilters(localFilters);
    onApplyFilters(localFilters);
    setOpenDropdown(null);
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    const resetFilters = {
      // People Info
      full_name: '',
      linkedin_url: '',
      
      // Professional Info
      job_title: [],
      experience: [],
      years_in_current_role_min: '',
      years_in_current_role_max: '',
      linkedin_connections_min: '',
      linkedin_connections_max: '',
      
      // Employment History
      previous_company: '',
      previous_role: '',
      company_id: '',
      
      // Location
      country: [],
      state: [],
      city: '',
      zip_code: '',
      
      // Company-Level
      company_industry: [],
      company_country: [],
      employee_size_min: '',
      ownership_type: []
    };
    setLocalFilters(resetFilters);
    setFilters(resetFilters);
    setOpenDropdown(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Filter className="h-5 w-5 text-green-600" />
          People Filters
        </h3>
        <button
          onClick={handleReset}
          className="text-sm text-gray-600 hover:text-gray-800 transition"
        >
          Reset All
        </button>
      </div>

      <div className="space-y-3 min-h-[200px] relative">
        {/* 1) People Info Section */}
        <CollapsibleFilterSection
          title="People Info"
          icon={UserCheck}
          isOpen={openSections.peopleInfo}
          onToggle={() => toggleSection('peopleInfo')}
          color="blue"
        >
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Full Name</label>
              <input
                type="text"
                placeholder="Enter full name"
                value={localFilters.full_name}
                onChange={(e) => updateFilter('full_name', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
            
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">LinkedIn URL</label>
              <input
                type="text"
                placeholder="LinkedIn profile URL"
                value={localFilters.linkedin_url}
                onChange={(e) => updateFilter('linkedin_url', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
          </div>
        </CollapsibleFilterSection>

        {/* 2) Professional Info Section */}
        <CollapsibleFilterSection
          title="Professional Info"
          icon={BriefcaseIcon}
          isOpen={openSections.professionalInfo}
          onToggle={() => toggleSection('professionalInfo')}
          color="green"
        >
          <div className="space-y-3">
            <EnhancedFilterDropdown
              title="Job Title"
              options={jobTitles}
              value={localFilters.job_title}
              onChange={(value) => updateFilter('job_title', value)}
              icon={BriefcaseIcon}
              color="green"
              searchable={true}
              isMulti={true}
              isOpen={openDropdown === 'job_title'}
              onToggle={handleToggleDropdown}
              dropdownId="job_title"
            />

            <EnhancedFilterDropdown
              title="Experience Level"
              options={experienceRanges}
              value={localFilters.experience}
              onChange={(value) => updateFilter('experience', value)}
              icon={Award}
              color="green"
              isMulti={true}
              isOpen={openDropdown === 'experience'}
              onToggle={handleToggleDropdown}
              dropdownId="experience"
            />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Years in Role Min</label>
                <input
                  type="number"
                  placeholder="Min years"
                  value={localFilters.years_in_current_role_min}
                  onChange={(e) => updateFilter('years_in_current_role_min', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Years in Role Max</label>
                <input
                  type="number"
                  placeholder="Max years"
                  value={localFilters.years_in_current_role_max}
                  onChange={(e) => updateFilter('years_in_current_role_max', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                />
              </div>
            </div>

            <EnhancedFilterDropdown
              title="LinkedIn Connections"
              options={connectionRanges}
              value={localFilters.linkedin_connections_min}
              onChange={(value) => updateFilter('linkedin_connections_min', value)}
              icon={Users}
              color="green"
              isMulti={false}
              isOpen={openDropdown === 'connections'}
              onToggle={handleToggleDropdown}
              dropdownId="connections"
            />
          </div>
        </CollapsibleFilterSection>

        {/* 3) Employment History Section */}
        <CollapsibleFilterSection
          title="Employment History"
          icon={Calendar}
          isOpen={openSections.employmentHistory}
          onToggle={() => toggleSection('employmentHistory')}
          color="purple"
        >
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Previous Company</label>
              <input
                type="text"
                placeholder="Previous employer"
                value={localFilters.previous_company}
                onChange={(e) => updateFilter('previous_company', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
            
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Previous Role</label>
              <input
                type="text"
                placeholder="Previous job title"
                value={localFilters.previous_role}
                onChange={(e) => updateFilter('previous_role', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
          </div>
        </CollapsibleFilterSection>

        {/* 4) Location Section */}
        <CollapsibleFilterSection
          title="Location"
          icon={MapPinned}
          isOpen={openSections.location}
          onToggle={() => toggleSection('location')}
          color="orange"
        >
          <div className="space-y-3">
            <EnhancedFilterDropdown
              title="Country"
              options={countries}
              value={localFilters.country}
              onChange={(value) => updateFilter('country', value)}
              icon={Globe2}
              color="orange"
              searchable={true}
              isMulti={true}
              isOpen={openDropdown === 'country'}
              onToggle={handleToggleDropdown}
              dropdownId="country"
            />

            <EnhancedFilterDropdown
              title="State"
              options={states}
              value={localFilters.state}
              onChange={(value) => updateFilter('state', value)}
              icon={Map}
              color="orange"
              searchable={true}
              isMulti={true}
              isOpen={openDropdown === 'state'}
              onToggle={handleToggleDropdown}
              dropdownId="state"
            />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">City</label>
                <input
                  type="text"
                  placeholder="Enter city"
                  value={localFilters.city}
                  onChange={(e) => updateFilter('city', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">ZIP Code</label>
                <input
                  type="text"
                  placeholder="ZIP code"
                  value={localFilters.zip_code}
                  onChange={(e) => updateFilter('zip_code', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                />
              </div>
            </div>
          </div>
        </CollapsibleFilterSection>

        {/* 5) Company-Level Section */}
        <CollapsibleFilterSection
          title="Company-Level"
          icon={Building2}
          isOpen={openSections.companyLevel}
          onToggle={() => toggleSection('companyLevel')}
          color="cyan"
        >
          <div className="space-y-3">
            <EnhancedFilterDropdown
              title="Company Industry"
              options={industries}
              value={localFilters.company_industry}
              onChange={(value) => updateFilter('company_industry', value)}
              icon={Building2}
              color="cyan"
              searchable={true}
              isMulti={true}
              isOpen={openDropdown === 'company_industry'}
              onToggle={handleToggleDropdown}
              dropdownId="company_industry"
            />

            <EnhancedFilterDropdown
              title="Company Country"
              options={countries}
              value={localFilters.company_country}
              onChange={(value) => updateFilter('company_country', value)}
              icon={Globe2}
              color="cyan"
              searchable={true}
              isMulti={true}
              isOpen={openDropdown === 'company_country'}
              onToggle={handleToggleDropdown}
              dropdownId="company_country"
            />

            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Employee Size Min</label>
              <input
                type="number"
                placeholder="Minimum employees"
                value={localFilters.employee_size_min}
                onChange={(e) => updateFilter('employee_size_min', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>

            <EnhancedFilterDropdown
              title="Ownership Type"
              options={ownershipTypes}
              value={localFilters.ownership_type}
              onChange={(value) => updateFilter('ownership_type', value)}
              icon={Shield}
              color="cyan"
              isMulti={true}
              isOpen={openDropdown === 'ownership_type'}
              onToggle={handleToggleDropdown}
              dropdownId="ownership_type"
            />
          </div>
        </CollapsibleFilterSection>
      </div>

      <button
        onClick={handleApply}
        className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 font-medium flex items-center justify-center gap-2 shadow-lg shadow-green-500/25 mt-4"
      >
        <Filter size={16} />
        Apply Filters
      </button>
    </div>
  );
};

// Add the missing History icon component
const History = (props) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M12 7v5l4 2" />
  </svg>
);

// Horizontal Scrollable Table Component with Selection
const ScrollableTable = ({ 
  children, 
  onScrollLeft, 
  onScrollRight, 
  canScrollLeft, 
  canScrollRight,
  selectedCount,
  totalCount,
  onSelectAll,
  allSelected,
  onClearSelection,
  onSaveSelected,
  onExportSelected
}) => {
  return (
    <div className="relative">
      {/* Selection Actions Bar */}
      {selectedCount > 0 && (
        <div className="absolute top-0 left-0 right-0 bg-blue-50 border border-blue-200 rounded-t-lg p-3 z-30 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-blue-700 font-medium">
              {selectedCount} of {totalCount} selected
            </span>
            <button
              onClick={onClearSelection}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Clear selection
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={onSaveSelected}
              className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
            >
              <Bookmark size={14} />
              Save Selected
            </button>
            <button 
              onClick={onExportSelected}
              className="px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition flex items-center gap-2"
            >
              <Download size={14} />
              Export Selected
            </button>
          </div>
        </div>
      )}

      {/* Left Scroll Button */}
      {canScrollLeft && (
        <button
          onClick={onScrollLeft}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white border border-gray-300 rounded-full p-2 shadow-lg hover:bg-gray-50 transition-all"
          style={{ top: selectedCount > 0 ? 'calc(50% + 20px)' : '50%' }}
        >
          <ChevronLeft size={16} className="text-gray-600" />
        </button>
      )}
      
      {/* Right Scroll Button */}
      {canScrollRight && (
        <button
          onClick={onScrollRight}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white border border-gray-300 rounded-full p-2 shadow-lg hover:bg-gray-50 transition-all"
          style={{ top: selectedCount > 0 ? 'calc(50% + 20px)' : '50%' }}
        >
          <ChevronRight size={16} className="text-gray-600" />
        </button>
      )}
      
      <div 
        className={`overflow-x-auto scrollbar-hide ${selectedCount > 0 ? 'pt-16' : ''}`}
        style={{ marginTop: selectedCount > 0 ? '0' : '0' }}
      >
        {children}
      </div>
    </div>
  );
};

// Simple Sidebar Component
const SidebarUser = ({ activeView, setActiveView, handleLogout, isSidebarOpen, toggleSidebar }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'company', label: 'Company Search', icon: Building2 },
    { id: 'people', label: 'People Search', icon: Users },
    { id: 'saved-search', label: 'Saved Search', icon: Bookmark },
    { id: 'exports', label: 'Exports', icon: Download },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleMenuItemClick = (itemId) => {
    setActiveView(itemId);
    if (itemId === 'company' || itemId === 'people') {
      toggleSidebar(false);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => toggleSidebar(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed h-full bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg flex flex-col z-50
        transition-all duration-300 ease-in-out
        ${isSidebarOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full lg:translate-x-0 lg:w-20'}
      `}>
        {/* Header */}
        <div className="px-6 py-4 border-b border-blue-200 flex items-center justify-between">
          {isSidebarOpen ? (
            <>
              <img src="/image.png" alt="Company Logo" className="h-30 w-30 mb-2" />
              <button 
                onClick={() => toggleSidebar(false)}
                className="lg:hidden p-2 hover:bg-white rounded-md transition"
              >
                <X size={20} className="text-gray-600" />
              </button>
            </>
          ) : (
            <div className="w-full flex justify-center">
              <button 
                onClick={() => toggleSidebar(true)}
                className="p-2 hover:bg-white rounded-md transition"
              >
                <Menu size={20} className="text-gray-600" />
              </button>
            </div>
          )}
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleMenuItemClick(item.id)}
                className={`flex items-center gap-3 px-3 py-2 w-full rounded-md transition ${
                  activeView === item.id
                    ? 'bg-white text-blue-600 shadow-sm border border-blue-200'
                    : 'text-gray-700 hover:bg-white hover:text-blue-600 hover:shadow-sm'
                } ${!isSidebarOpen ? 'justify-center' : ''}`}
                title={!isSidebarOpen ? item.label : ''}
              >
                <Icon size={18} />
                {isSidebarOpen && item.label}
              </button>
            );
          })}
        </nav>
        
        {/* Logout */}
        <div className="p-4 border-t border-blue-200">
          <button
            onClick={handleLogout}
            className={`flex items-center gap-3 px-3 py-2 w-full rounded-md text-red-600 hover:bg-white hover:shadow-sm transition ${
              !isSidebarOpen ? 'justify-center' : ''
            }`}
            title={!isSidebarOpen ? 'Logout' : ''}
          >
            <LogOut size={18} />
            {isSidebarOpen && 'Logout'}
          </button>
        </div>
      </aside>
    </>
  );
};

// Dashboard View Component
const DashboardView = ({ setActiveView }) => {
  const stats = [
    { 
      title: 'Total Companies', 
      value: '2.4M', 
      change: '+12.4%', 
      icon: Building2, 
      color: colorScheme.primary,
      iconColor: 'text-blue-600'
    },
    { 
      title: 'Active Contacts', 
      value: '184K', 
      change: '+8.2%', 
      icon: Users, 
      color: colorScheme.success,
      iconColor: 'text-green-600'
    },
    { 
      title: 'Saved Lists', 
      value: '24', 
      change: '+3.1%', 
      icon: Bookmark, 
      color: colorScheme.secondary,
      iconColor: 'text-purple-600'
    },
    { 
      title: 'Exports Used', 
      value: '156/200', 
      change: '78%', 
      icon: Download, 
      color: colorScheme.warning,
      iconColor: 'text-orange-600'
    }
  ];

  const recentActivities = [
    { action: 'Company Search', details: 'Technology sector in California', time: '2 min ago', icon: Search },
    { action: 'List Created', details: 'Enterprise Companies Q4', time: '1 hour ago', icon: List },
    { action: 'Export Completed', details: '500 companies exported', time: '3 hours ago', icon: Download },
    { action: 'Contact Saved', details: 'Added to Sales Prospects', time: '5 hours ago', icon: Bookmark }
  ];

  const quickActions = [
    { label: 'New Company Search', icon: Building2, view: 'company', color: colorScheme.primary },
    { label: 'Find People', icon: Users, view: 'people', color: colorScheme.success },
    { label: 'Create List', icon: List, view: 'saved-search', color: colorScheme.secondary },
    { label: 'Generate Export', icon: Download, view: 'exports', color: colorScheme.warning }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className={`${colorScheme.primary} rounded-2xl p-6 text-gray-800 border border-blue-200`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome back, John!</h1>
            <p className="text-gray-600">Ready to discover your next business opportunity? You have 156 new company matches.</p>
          </div>
          <button className="mt-4 lg:mt-0 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:shadow-md transition-all transform hover:scale-105 border border-blue-200">
            View New Matches
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={`${stat.color} rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-green-600 text-sm font-medium mt-1">{stat.change}</p>
                </div>
                <div className="p-3 rounded-xl bg-white bg-opacity-50">
                  <Icon size={24} className={stat.iconColor} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              onClick={() => setActiveView(action.view)}
              className={`${action.color} text-gray-800 p-4 rounded-xl transition-all transform hover:scale-105 flex items-center gap-3 border border-gray-200 hover:shadow-md`}
            >
              <Icon size={20} />
              <span className="font-medium text-sm">{action.label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={index} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition border border-gray-100">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Icon size={18} className="text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.details}</p>
                  </div>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Search Performance</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Search Accuracy</span>
                <span>94%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '94%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Data Coverage</span>
                <span>87%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '87%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Export Success</span>
                <span>98%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '98%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Enhanced Company Search View with API Integration
const CompanySearchView = ({ setActiveView, toggleSidebar }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    // Basic Info
    company_name: '',
    website: '',
    hq: '',
    
    // Industry
    industry: [],
    sub_industry: [],
    industry_served: [],
    specialization: [],
    sic_codes: [],
    naics: [],
    
    // Size & Scale
    linkedin_employees_min: '',
    linkedin_employees_max: '',
    employee_size_min: '',
    employee_size_max: '',
    
    // Company Type & Ownership
    ownership_type: [],
    product_based: '',
    founded_year_min: '',
    founded_year_max: '',
    
    // Geography
    company_country: [],
    company_state: [],
    company_city: '',
    company_postal_code: '',
    locations_details: '',
    
    // Social Media Presence
    company_linkedin_url: '',
    
    // Associated Info
    associated_names: '',
    associated_websites: ''
  });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [activeFilters, setActiveFilters] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [selectedCompanies, setSelectedCompanies] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  const [showExportSuccess, setShowExportSuccess] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [saveCount, setSaveCount] = useState(0);
  const [exportCount, setExportCount] = useState(0);
  const [exportFileName, setExportFileName] = useState('');
  const [exportProgress, setExportProgress] = useState(0);
  const [isExporting, setIsExporting] = useState(false);

  // API-based search function
  const handleSearch = async () => {
    setIsSearching(true);
    setHasSearched(true);
    
    try {
      const searchFilters = {
        ...filters,
        search: searchQuery,
        limit: 50,
        page: 1
      };
      
      const response = await SearchService.searchCompanies(searchFilters);
      
      if (response.success) {
        setSearchResults(response.data || []);
      } else {
        console.error('Search failed:', response.message);
        setSearchResults([]);
      }
    } catch (error) {
      console.error('Error searching companies:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
      setSelectedCompanies(new Set());
      setSelectAll(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // API-based export function
  const handleExport = async (fileName, includeHeaders, exportData) => {
    const selectedCompanyData = exportData || searchResults.filter(company => 
      selectedCompanies.has(company.id)
    );

    if (selectedCompanyData.length === 0) {
      alert('No data to export');
      return;
    }

    setIsExporting(true);
    setExportProgress(0);

    try {
      // Create export job
      const exportJob = await ExportService.createExport({
        tableName: 'companies',
        selectedIds: selectedCompanyData.map(company => company.id),
        exportName: fileName,
        includeHeaders: includeHeaders
      });

      if (exportJob.success) {
        const exportId = exportJob.data.id;
        
        // Poll for progress
        await ExportService.pollExportProgress(exportId, 2000, 300000);
        
        // Download the file
        const downloadResponse = await ExportService.downloadExport(exportId);
        ExportService.handleFileDownload(downloadResponse, fileName);
        
        setExportFileName(fileName);
        setShowExportSuccess(true);
        setSelectedCompanies(new Set());
        setSelectAll(false);
        
        // Save to exports history
        const exportRecord = {
          id: Date.now(),
          searchType: 'Company',
          team: 'Nihal Ahmed',
          records: selectedCompanyData.length,
          search: `Selected ${selectedCompanyData.length} companies`,
          lastModified: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
          file: fileName,
          action: '...'
        };
        
        const existingExports = JSON.parse(localStorage.getItem('userExports') || '[]');
        existingExports.unshift(exportRecord);
        localStorage.setItem('userExports', JSON.stringify(existingExports));
      }
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed: ' + error.message);
    } finally {
      setIsExporting(false);
      setExportProgress(0);
    }
  };

  // Selection handlers
  const handleSelectCompany = (companyId) => {
    const newSelected = new Set(selectedCompanies);
    if (newSelected.has(companyId)) {
      newSelected.delete(companyId);
    } else {
      newSelected.add(companyId);
    }
    setSelectedCompanies(newSelected);
    setSelectAll(newSelected.size === searchResults.length);
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedCompanies(new Set());
    } else {
      const allIds = new Set(searchResults.map(company => company.id));
      setSelectedCompanies(allIds);
    }
    setSelectAll(!selectAll);
  };

  const handleClearSelection = () => {
    setSelectedCompanies(new Set());
    setSelectAll(false);
  };

  // Save selected companies
  const handleSaveSelected = () => {
    const selectedCompanyData = searchResults.filter(company => 
      selectedCompanies.has(company.id)
    );
    
    console.log('Saving selected companies:', selectedCompanyData);
    setSaveCount(selectedCompanyData.length);
    setShowSaveSuccess(true);
  };

  // Export selected companies
  const handleExportSelected = () => {
    const selectedCompanyData = searchResults.filter(company => 
      selectedCompanies.has(company.id)
    );
    
    if (selectedCompanyData.length === 0) {
      alert('Please select at least one company to export');
      return;
    }
    
    setExportCount(selectedCompanyData.length);
    setShowExportModal(true);
  };

  const handleApplyFilters = (newFilters) => {
    const active = Object.entries(newFilters)
      .filter(([key, value]) => {
        if (Array.isArray(value)) {
          return value.length > 0;
        }
        return value && value.length > 0;
      })
      .map(([key, value]) => ({ key, value }));
    setActiveFilters(active);
    handleSearch();
  };

  const removeFilter = (filterKey) => {
    const newFilters = { ...filters, [filterKey]: Array.isArray(filters[filterKey]) ? [] : '' };
    setFilters(newFilters);
    handleApplyFilters(newFilters);
  };

  const scrollTable = (direction) => {
    const table = document.getElementById('company-table');
    if (table) {
      const scrollAmount = 300;
      const newPosition = direction === 'left' 
        ? Math.max(0, scrollPosition - scrollAmount)
        : scrollPosition + scrollAmount;
      
      table.scrollLeft = newPosition;
      setScrollPosition(newPosition);
    }
  };

  const canScrollLeft = scrollPosition > 0;
  const canScrollRight = scrollPosition < 1000;

  // Social Media Icons Component
  const SocialMediaIcons = ({ company }) => (
    <div className="flex items-center gap-2">
      {company.company_linkedin_url && (
        <a href={`https://${company.company_linkedin_url}`} target="_blank" rel="noopener noreferrer" 
           className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200" title="LinkedIn">
          <LinkedIn size={14} />
        </a>
      )}
      {company.twitter_url && (
        <a href={`https://${company.twitter_url}`} target="_blank" rel="noopener noreferrer"
           className="p-1.5 bg-blue-400 text-white rounded hover:bg-blue-500 transition" title="Twitter">
          <Twitter size={14} />
        </a>
      )}
      {company.facebook_url && (
        <a href={`https://${company.facebook_url}`} target="_blank" rel="noopener noreferrer"
           className="p-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition" title="Facebook">
          <Facebook size={14} />
        </a>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        selectedCount={selectedCompanies.size}
        type="companies"
        onExport={handleExport}
        exportData={searchResults.filter(company => selectedCompanies.has(company.id))}
      />

      {/* Export Progress */}
      {isExporting && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-auto p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Download size={20} className="text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Exporting Data</h3>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${exportProgress}%` }}
              ></div>
            </div>
            <p className="text-center text-gray-600 mt-2">{exportProgress}% Complete</p>
          </div>
        </div>
      )}

      {/* Success Popups */}
      <SuccessPopup
        isOpen={showSaveSuccess}
        onClose={() => setShowSaveSuccess(false)}
        title="Save Successful"
        message={`Successfully saved ${saveCount} companies to your contacts!`}
        action="OK"
        onAction={() => setShowSaveSuccess(false)}
      />

      <ExportSuccessPopup
        isOpen={showExportSuccess}
        onClose={() => setShowExportSuccess(false)}
        count={exportCount}
        fileName={exportFileName}
        type="companies"
      />

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white shadow-lg z-30 p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <button
            onClick={() => toggleSidebar(true)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <Menu size={20} className="text-gray-600" />
          </button>
          <div class="w-full text-left mb-8">
            <h1 class="inline-block text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Company Search
            </h1>
        </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="p-2 hover:bg-gray-100 rounded-lg transition lg:hidden"
            >
              <Filter size={20} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      <div className="pt-16 lg:pt-0 flex flex-col lg:flex-row">
        {/* Mobile Filters Overlay */}
        {showFilters && (
          <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40">
            <div className="absolute right-0 top-0 h-full w-80 bg-white overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Filters</h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X size={20} />
                </button>
              </div>
              <CompanySearchFilters 
                filters={filters}
                setFilters={setFilters}
                onApplyFilters={(newFilters) => {
                  handleApplyFilters(newFilters);
                  setShowFilters(false);
                }}
              />
            </div>
          </div>
        )}

        {/* Left Sidebar Filters - Desktop */}
        <div className="w-full lg:w-80 bg-white border-b lg:border-r border-gray-200 p-4 lg:block lg:overflow-y-auto lg:h-[calc(100vh-2rem)] lg:sticky lg:top-4">
          <div className="lg:sticky lg:top-4">
            <CompanySearchFilters 
              filters={filters}
              setFilters={setFilters}
              onApplyFilters={handleApplyFilters}
            />
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          {/* Search Header */}
          <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
            <div className="max-w-4xl mxauto px-0.1 sm:px-0.5 lg:px-0.5 py-0.75">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
                <div className="flex-1 flex flex-col items-start text-left">
                  <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Company Search
                  </h1>
                  <p className="text-gray-600">
                    Discover companies that match your investment 
                  </p>
                </div>
                
                {/* Main Search Bar */}
                <div className="flex-1 max-w-2xl">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search companies by name, industry, location..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-32 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm"
                    />
                    <button
                      onClick={handleSearch}
                      disabled={isSearching}
                      className="absolute right-1 top-1 px-4 py-1.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm rounded-lg hover:from-blue-700 hover:to-blue-800 transition flex items-center gap-1 disabled:opacity-50 shadow-lg shadow-blue-500/25"
                    >
                      {isSearching ? (
                        <div className="animate-spin rounded-full h-3 w-3 border-2 border-white border-t-transparent"></div>
                      ) : (
                        <Search size={14} />
                      )}
                      Search
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              {activeFilters.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeFilters.map((filter, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-1 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 px-3 py-1.5 rounded-full text-sm border border-blue-200"
                    >
                      <span className="font-medium">
                        {filter.key}: {Array.isArray(filter.value) ? filter.value.join(', ') : filter.value}
                      </span>
                      <button
                        onClick={() => removeFilter(filter.key)}
                        className="hover:text-blue-900 transition ml-1"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => {
                      const resetFilters = Object.keys(filters).reduce((acc, key) => {
                        acc[key] = Array.isArray(filters[key]) ? [] : '';
                        return acc;
                      }, {});
                      setFilters(resetFilters);
                      setActiveFilters([]);
                    }}
                    className="text-sm text-gray-600 hover:text-gray-800 transition px-3 py-1.5"
                  >
                    Clear All
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Results Container */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {/* Compact Row Format Results */}
            {searchResults.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Building2 size={24} className="text-blue-600" />
                    Found {searchResults.length} Companies
                  </h3>
                  
                </div>

                {/* Excel-like Table Design */}
                <div className="bg-white rounded-lg border border-gray-300 overflow-hidden shadow-sm">
                  <ScrollableTable
                    onScrollLeft={() => scrollTable('left')}
                    onScrollRight={() => scrollTable('right')}
                    canScrollLeft={canScrollLeft}
                    canScrollRight={canScrollRight}
                    selectedCount={selectedCompanies.size}
                    totalCount={searchResults.length}
                    onSelectAll={handleSelectAll}
                    allSelected={selectAll}
                    onClearSelection={handleClearSelection}
                    onSaveSelected={handleSaveSelected}
                    onExportSelected={handleExportSelected}
                  >
                    <table id="company-table" className="w-full min-w-max" style={{ width: '80%' }}>
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-300">
                          {/* Selection Column */}
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 sticky left-0 bg-gray-50 z-20 min-w-[50px]">
                            <div className="flex items-center">
                              <input
                                type="checkbox"
                                checked={selectAll}
                                onChange={handleSelectAll}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                              />
                            </div>
                          </th>
                          {/* Fixed First Column - Company Info */}
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 sticky left-[50px] bg-gray-50 z-20 min-w-[200px]">
                            Company Info
                          </th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Sub Industry</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Industry</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Founded Year</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Company City</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Company State</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Company Postal Code</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Company Country</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Social Media</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Locations</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">SIC Codes</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">NAICS</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">HQ</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Associated Websites</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Associated Names</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Tech Spend</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Web Tech Spend</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Tech Stack</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Ownership</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Last Updated</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Product Based</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Industry Served</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Specialization</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">LinkedIn Employees</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Actual Employees</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-300">
                        {searchResults.map((company, index) => (
                          <tr 
                            key={company.id} 
                            className={`hover:bg-gray-50 transition-colors ${
                              selectedCompanies.has(company.id) ? 'bg-blue-50' : ''
                            }`}
                          >
                            {/* Selection Checkbox */}
                            <td className="px-3 py-2 border-r border-gray-300 sticky left-0 bg-white z-10">
                              <input
                                type="checkbox"
                                checked={selectedCompanies.has(company.id)}
                                onChange={() => handleSelectCompany(company.id)}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                              />
                            </td>
                            {/* Fixed First Column - Company Info */}
                            <td className="px-3 py-2 border-r border-gray-300 sticky left-[50px] bg-white z-10 min-w-[200px]">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                                  {company.website?.split('.')[0]?.charAt(0)?.toUpperCase() || 'C'}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="font-semibold text-gray-900 truncate" title={company.company_name}>
                                    {company.company_name}
                                  </div>
                                  <a href={`https://${company.website}`} target="_blank" rel="noopener noreferrer" 
                                     className="text-blue-600 hover:underline text-sm truncate block" title={company.website}>
                                    {company.website}
                                  </a>
                                </div>
                              </div>
                            </td>

                            {/* Sub Industry */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.sub_industry}
                            </td>

                            {/* Industry */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.industry}
                            </td>

                            {/* Founded Year */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.founded_year}
                            </td>

                            {/* Company City */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.company_city}
                            </td>

                            {/* Company State */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.company_state}
                            </td>

                            {/* Company Postal Code */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.company_postal_code}
                            </td>

                            {/* Company Country */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.company_country}
                            </td>

                            {/* Social Media - All in one cell */}
                            <td className="px-3 py-2 border-r border-gray-300">
                              <SocialMediaIcons company={company} />
                            </td>

                            {/* Locations */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              <div>
                                <span className="font-medium">{company.number_of_locations}</span>
                                <div className="text-xs text-gray-500">{company.locations_details}</div>
                              </div>
                            </td>

                            {/* SIC Codes */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.sic_codes}
                            </td>

                            {/* NAICS */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.naics}
                            </td>

                            {/* HQ */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.hq}
                            </td>

                            {/* Associated Websites */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.associated_websites}
                            </td>

                            {/* Associated Names */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.associated_names}
                            </td>

                            {/* Technology Spend */}
                            <td className="px-3 py-2 text-sm text-green-600 font-medium border-r border-gray-300">
                              {company.technology_spent}
                            </td>

                            {/* Web Technology Spend */}
                            <td className="px-3 py-2 text-sm text-green-600 border-r border-gray-300">
                              {company.web_technology_spent}
                            </td>

                            {/* Tech Stack */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.tech_stack}
                            </td>

                            {/* Ownership Type */}
                            <td className="px-3 py-2 text-sm border-r border-gray-300">
                              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                company.ownership_type === 'Public' ? 'bg-green-100 text-green-800' :
                                company.ownership_type === 'Private' ? 'bg-blue-100 text-blue-800' :
                                'bg-purple-100 text-purple-800'
                              }`}>
                                {company.ownership_type}
                              </span>
                            </td>

                            {/* Last Updated */}
                            <td className="px-3 py-2 text-sm text-gray-500 border-r border-gray-300">
                              {company.last_updated}
                            </td>

                            {/* Product Based */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.product_based}
                            </td>

                            {/* Industry Served */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.industry_served}
                            </td>

                            {/* Specialization */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.specialization}
                            </td>

                            {/* LinkedIn Employees */}
                            <td className="px-3 py-2 text-sm text-gray-900 border-r border-gray-300">
                              {company.linkedin_employees}
                            </td>

                            {/* Actual Employees */}
                            <td className="px-3 py-2 text-sm font-semibold text-gray-900 border-r border-gray-300">
                              {company.actual_employee_size}
                            </td>

                            {/* Actions */}
                            <td className="px-3 py-2 text-sm">
                              <div className="flex items-center gap-1">
                                <button className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200">
                                  <Eye size={14} />
                                </button>
                                <button className="p-1.5 bg-green-50 text-green-600 rounded hover:bg-green-100 transition border border-green-200">
                                  <Bookmark size={14} />
                                </button>
                                <button className="p-1.5 bg-purple-50 text-purple-600 rounded hover:bg-purple-100 transition border border-purple-200">
                                  <Share2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </ScrollableTable>

                  {/* Table Footer */}
                  <div className="px-6 py-4 border-t border-gray-300 bg-gray-50 flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      Showing {searchResults.length} companies
                      {selectedCompanies.size > 0 && (
                        <span className="ml-2 text-blue-600 font-medium">
                          ({selectedCompanies.size} selected)
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 transition">
                        <ChevronLeft size={16} className="text-gray-600" />
                      </button>
                      <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded">1</span>
                      <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 transition">
                        <ChevronRight size={16} className="text-gray-600" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {searchResults.length === 0 && !isSearching && hasSearched && (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-blue-200">
                  <Building2 className="h-10 w-10 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">No companies found</h3>
                <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
                  Try adjusting your search criteria or filters to find matching companies
                </p>
                <button 
                  onClick={() => {
                    const resetFilters = Object.keys(filters).reduce((acc, key) => {
                      acc[key] = Array.isArray(filters[key]) ? [] : '';
                      return acc;
                    }, {});
                    setFilters(resetFilters);
                    setActiveFilters([]);
                    setHasSearched(false);
                  }}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition text-base font-medium shadow-lg shadow-blue-500/25"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {searchResults.length === 0 && !isSearching && !hasSearched && (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-blue-200">
                  <Building2 className="h-10 w-10 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Ready to discover companies</h3>
                <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
                  Use the search bar and filters to find companies that match your criteria
                </p>
                <button 
                  onClick={handleSearch}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition text-base font-medium shadow-lg shadow-blue-500/25"
                >
                  Explore All Companies
                </button>
              </div>
            )}

            {isSearching && (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 shadow-sm">
                <CreativeLoading message="Discovering companies..." />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Enhanced People Search View with API Integration
const PeopleSearchView = ({ setActiveView, toggleSidebar }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    // People Info
    full_name: '',
    linkedin_url: '',
    
    // Professional Info
    job_title: [],
    experience: [],
    years_in_current_role_min: '',
    years_in_current_role_max: '',
    linkedin_connections_min: '',
    linkedin_connections_max: '',
    
    // Employment History
    previous_company: '',
    previous_role: '',
    company_id: '',
    
    // Location
    country: [],
    state: [],
    city: '',
    zip_code: '',
    
    // Company-Level
    company_industry: [],
    company_country: [],
    employee_size_min: '',
    ownership_type: []
  });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [activeFilters, setActiveFilters] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [selectedPeople, setSelectedPeople] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  const [showExportSuccess, setShowExportSuccess] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [saveCount, setSaveCount] = useState(0);
  const [exportCount, setExportCount] = useState(0);
  const [exportFileName, setExportFileName] = useState('');
  const [exportProgress, setExportProgress] = useState(0);
  const [isExporting, setIsExporting] = useState(false);

  // API-based search function
  const handleSearch = async () => {
    setIsSearching(true);
    setHasSearched(true);
    
    try {
      const searchFilters = {
        ...filters,
        search: searchQuery,
        limit: 50,
        page: 1
      };
      
      const response = await SearchService.searchPeople(searchFilters);
      
      if (response.success) {
        setSearchResults(response.data || []);
      } else {
        console.error('Search failed:', response.message);
        setSearchResults([]);
      }
    } catch (error) {
      console.error('Error searching people:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
      setSelectedPeople(new Set());
      setSelectAll(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // API-based export function
  const handleExport = async (fileName, includeHeaders, exportData) => {
    const selectedPeopleData = exportData || searchResults.filter(person => 
      selectedPeople.has(person.id)
    );

    if (selectedPeopleData.length === 0) {
      alert('No data to export');
      return;
    }

    setIsExporting(true);
    setExportProgress(0);

    try {
      // Create export job
      const exportJob = await ExportService.createExport({
        tableName: 'contacts',
        selectedIds: selectedPeopleData.map(person => person.id),
        exportName: fileName,
        includeHeaders: includeHeaders
      });

      if (exportJob.success) {
        const exportId = exportJob.data.id;
        
        // Poll for progress
        await ExportService.pollExportProgress(exportId, 2000, 300000);
        
        // Download the file
        const downloadResponse = await ExportService.downloadExport(exportId);
        ExportService.handleFileDownload(downloadResponse, fileName);
        
        setExportFileName(fileName);
        setShowExportSuccess(true);
        setSelectedPeople(new Set());
        setSelectAll(false);
        
        // Save to exports history
        const exportRecord = {
          id: Date.now(),
          searchType: 'People',
          team: 'Nihal Ahmed',
          records: selectedPeopleData.length,
          search: `Selected ${selectedPeopleData.length} people`,
          lastModified: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
          file: fileName,
          action: '...'
        };
        
        const existingExports = JSON.parse(localStorage.getItem('userExports') || '[]');
        existingExports.unshift(exportRecord);
        localStorage.setItem('userExports', JSON.stringify(existingExports));
      }
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed: ' + error.message);
    } finally {
      setIsExporting(false);
      setExportProgress(0);
    }
  };

  // Selection handlers
  const handleSelectPerson = (personId) => {
    const newSelected = new Set(selectedPeople);
    if (newSelected.has(personId)) {
      newSelected.delete(personId);
    } else {
      newSelected.add(personId);
    }
    setSelectedPeople(newSelected);
    setSelectAll(newSelected.size === searchResults.length);
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedPeople(new Set());
    } else {
      const allIds = new Set(searchResults.map(person => person.id));
      setSelectedPeople(allIds);
    }
    setSelectAll(!selectAll);
  };

  const handleClearSelection = () => {
    setSelectedPeople(new Set());
    setSelectAll(false);
  };

  // Save selected people
  const handleSaveSelected = () => {
    const selectedPeopleData = searchResults.filter(person => 
      selectedPeople.has(person.id)
    );
    
    console.log('Saving selected people:', selectedPeopleData);
    setSaveCount(selectedPeopleData.length);
    setShowSaveSuccess(true);
  };

  // Export selected people
  const handleExportSelected = () => {
    const selectedPeopleData = searchResults.filter(person => 
      selectedPeople.has(person.id)
    );
    
    if (selectedPeopleData.length === 0) {
      alert('Please select at least one person to export');
      return;
    }
    
    setExportCount(selectedPeopleData.length);
    setShowExportModal(true);
  };

  const handleApplyFilters = (newFilters) => {
    const active = Object.entries(newFilters)
      .filter(([key, value]) => {
        if (Array.isArray(value)) {
          return value.length > 0;
        }
        return value && value.length > 0;
      })
      .map(([key, value]) => ({ key, value }));
    setActiveFilters(active);
    handleSearch();
  };

  const removeFilter = (filterKey) => {
    const newFilters = { ...filters, [filterKey]: Array.isArray(filters[filterKey]) ? [] : '' };
    setFilters(newFilters);
    handleApplyFilters(newFilters);
  };

  const scrollTable = (direction) => {
    const table = document.getElementById('people-table');
    if (table) {
      const scrollAmount = 300;
      const newPosition = direction === 'left' 
        ? Math.max(0, scrollPosition - scrollAmount)
        : scrollPosition + scrollAmount;
      
      table.scrollLeft = newPosition;
      setScrollPosition(newPosition);
    }
  };

  const canScrollLeft = scrollPosition > 0;
  const canScrollRight = scrollPosition < 1000;

  // Social Media Icons Component for People
  const PeopleSocialMediaIcons = ({ person }) => (
    <div className="flex items-center gap-2">
      {person.linkedin_url && (
        <a href={`https://${person.linkedin_url}`} target="_blank" rel="noopener noreferrer" 
           className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200" title="LinkedIn">
          <LinkedIn size={14} />
        </a>
      )}
      {person.email && (
        <a href={`mailto:${person.email}`} 
           className="p-1.5 bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition border border-gray-300" title="Email">
          <Mail size={14} />
        </a>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50/30">
      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        selectedCount={selectedPeople.size}
        type="people"
        onExport={handleExport}
        exportData={searchResults.filter(person => selectedPeople.has(person.id))}
      />

      {/* Export Progress */}
      {isExporting && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-auto p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <Download size={20} className="text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Exporting Data</h3>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${exportProgress}%` }}
              ></div>
            </div>
            <p className="text-center text-gray-600 mt-2">{exportProgress}% Complete</p>
          </div>
        </div>
      )}

      {/* Success Popups */}
      <SuccessPopup
        isOpen={showSaveSuccess}
        onClose={() => setShowSaveSuccess(false)}
        title="Save Successful"
        message={`Successfully saved ${saveCount} people to your contacts!`}
        action="OK"
        onAction={() => setShowSaveSuccess(false)}
      />

      <ExportSuccessPopup
        isOpen={showExportSuccess}
        onClose={() => setShowExportSuccess(false)}
        count={exportCount}
        fileName={exportFileName}
        type="people"
      />

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white shadow-lg z-30 p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <button
            onClick={() => toggleSidebar(true)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <Menu size={20} className="text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-800">People Search</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="p-2 hover:bg-gray-100 rounded-lg transition lg:hidden"
            >
              <Filter size={20} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      <div className="pt-16 lg:pt-0 flex flex-col lg:flex-row">
        {/* Mobile Filters Overlay */}
        {showFilters && (
          <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40">
            <div className="absolute right-0 top-0 h-full w-80 bg-white overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Filters</h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X size={20} />
                </button>
              </div>
              <PeopleSearchFilters 
                filters={filters}
                setFilters={setFilters}
                onApplyFilters={(newFilters) => {
                  handleApplyFilters(newFilters);
                  setShowFilters(false);
                }}
              />
            </div>
          </div>
        )}

        {/* Left Sidebar Filters - Desktop */}
        <div className="w-full lg:w-80 bg-white border-b lg:border-r border-gray-200 p-4 lg:block lg:overflow-y-auto lg:h-[calc(100vh-2rem)] lg:sticky lg:top-4">
          <div className="lg:sticky lg:top-4">
            <PeopleSearchFilters 
              filters={filters}
              setFilters={setFilters}
              onApplyFilters={handleApplyFilters}
            />
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          {/* Search Header */}
          <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-0.1 sm:px-0.5 lg:px-0.5 py-0.75">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1 text-left">
                  <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    People Search
                  </h1>
                  <p className="text-gray-600">
                    Find professionals with the right skills and experience
                  </p>
                </div>
                
                {/* Main Search Bar */}
                <div className="flex-1 max-w-2xl">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-5 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search people by name, title, skills, company..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-32 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 bg-white shadow-sm"
                    />
                    <button
                      onClick={handleSearch}
                      disabled={isSearching}
                      className="absolute right-1 top-1 px-4 py-1.5 bg-gradient-to-r from-green-600 to-green-700 text-white text-sm rounded-lg hover:from-green-700 hover:to-green-800 transition flex items-center gap-1 disabled:opacity-50 shadow-lg shadow-green-500/25"
                    >
                      {isSearching ? (
                        <div className="animate-spin rounded-full h-3 w-3 border-2 border-white border-t-transparent"></div>
                      ) : (
                        <Search size={14} />
                      )}
                      Search
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              {activeFilters.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeFilters.map((filter, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-1 bg-gradient-to-r from-green-100 to-blue-100 text-green-800 px-3 py-1.5 rounded-full text-sm border border-green-200"
                    >
                      <span className="font-medium">
                        {filter.key}: {Array.isArray(filter.value) ? filter.value.join(', ') : filter.value}
                      </span>
                      <button
                        onClick={() => removeFilter(filter.key)}
                        className="hover:text-green-900 transition ml-1"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => {
                      const resetFilters = Object.keys(filters).reduce((acc, key) => {
                        acc[key] = Array.isArray(filters[key]) ? [] : '';
                        return acc;
                      }, {});
                      setFilters(resetFilters);
                      setActiveFilters([]);
                    }}
                    className="text-sm text-gray-600 hover:text-gray-800 transition px-3 py-1.5"
                  >
                    Clear All
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Results Container */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {/* Compact Row Format Results */}
            {searchResults.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Users size={24} className="text-green-600" />
                    Found {searchResults.length} Professionals
                  </h3>
                  
                </div>

                {/* Excel-like Table Design */}
                <div className="bg-white rounded-lg border border-gray-300 overflow-hidden shadow-sm">
                  <ScrollableTable
                    onScrollLeft={() => scrollTable('left')}
                    onScrollRight={() => scrollTable('right')}
                    canScrollLeft={canScrollLeft}
                    canScrollRight={canScrollRight}
                    selectedCount={selectedPeople.size}
                    totalCount={searchResults.length}
                    onSelectAll={handleSelectAll}
                    allSelected={selectAll}
                    onClearSelection={handleClearSelection}
                    onSaveSelected={handleSaveSelected}
                    onExportSelected={handleExportSelected}
                  >
                    <table 
                      id="people-table" 
                      className="w-full min-w-max" 
                      style={{ width: '100%', marginTop: '0' }}
                    >
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-300">
                          {/* Selection Column */}
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 sticky left-0 bg-gray-50 z-20 min-w-[50px]">
                            <div className="flex items-center">
                              <input
                                type="checkbox"
                                checked={selectAll}
                                onChange={handleSelectAll}
                                className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                              />
                            </div>
                          </th>
                          {/* Fixed First Column - Person Info */}
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 sticky left-[50px] bg-gray-50 z-20 min-w-[200px]">
                            Person Info
                          </th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Domain</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Email Status</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Last Verified</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">First Name</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Middle Name</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Last Name</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Job Title</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Direct Dial</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Social Media</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">City</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Country</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">State</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Zip Code</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Connections</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Gender</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Experience</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Updated Date</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Years in Role</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Previous Role 1</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Previous Company 1</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Previous Role 2</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-300">
                        {searchResults.map((person, index) => (
                          <tr 
                            key={person.id} 
                            className={`hover:bg-gray-50 transition-colors ${
                              selectedPeople.has(person.id) ? 'bg-green-50' : ''
                            }`}
                          >
                            {/* Selection Checkbox */}
                            <td className="px-3 py-2 border-r border-gray-300 sticky left-0 bg-white z-10">
                              <input
                                type="checkbox"
                                checked={selectedPeople.has(person.id)}
                                onChange={() => handleSelectPerson(person.id)}
                                className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                              />
                            </td>
                            {/* Fixed First Column - Person Info */}
                            <td className="px-3 py-2 border-r border-gray-300 sticky left-[50px] bg-white z-10 min-w-[200px]">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                  {person.first_name?.charAt(0)}{person.last_name?.charAt(0)}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="font-semibold text-gray-900 truncate" title={person.full_name}>
                                    {person.full_name}
                                  </div>
                                  <a href={`mailto:${person.email}`} 
                                     className="text-blue-600 hover:underline text-sm truncate block" title={person.email}>
                                    {person.email}
                                  </a>
                                </div>
                              </div>
                            </td>

                            {/* Domain */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {person.domain}
                            </td>

                            {/* Email Status */}
                            <td className="px-3 py-2 text-sm border-r border-gray-300">
                              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                person.email_status === 'Verified' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {person.email_status}
                              </span>
                            </td>

                            {/* Last Verified */}
                            <td className="px-3 py-2 text-sm text-gray-500 border-r border-gray-300">
                              {person.last_verified}
                            </td>

                            {/* First Name */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {person.first_name}
                            </td>

                            {/* Middle Name */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {person.middle_name || '-'}
                            </td>

                            {/* Last Name */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {person.last_name}
                            </td>

                            {/* Job Title */}
                            <td className="px-3 py-2 text-sm border-r border-gray-300">
                              <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                                {person.job_title}
                              </span>
                            </td>

                            {/* Direct Dial */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {person.direct_dial}
                            </td>

                            {/* Social Media - All in one cell */}
                            <td className="px-3 py-2 border-r border-gray-300">
                              <PeopleSocialMediaIcons person={person} />
                            </td>

                            {/* City */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {person.city}
                            </td>

                            {/* Country */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {person.country}
                            </td>

                            {/* State */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {person.state}
                            </td>

                            {/* Zip Code */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {person.zip_code}
                            </td>

                            {/* Connections */}
                            <td className="px-3 py-2 text-sm font-medium text-gray-900 border-r border-gray-300">
                              {person.linkedin_connections}
                            </td>

                            {/* Gender */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {person.gender}
                            </td>

                            {/* Experience */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {person.experience}
                            </td>

                            {/* Updated Date */}
                            <td className="px-3 py-2 text-sm text-gray-500 border-r border-gray-300">
                              {person.updated_date}
                            </td>

                            {/* Years in Role */}
                            <td className="px-3 py-2 text-sm font-semibold text-gray-900 border-r border-gray-300">
                              {person.years_in_current_role}
                            </td>

                            {/* Previous Role 1 */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {person.previous_role_1 || '-'}
                            </td>

                            {/* Previous Company 1 */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {person.previous_company_1 || '-'}
                            </td>

                            {/* Previous Role 2 */}
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {person.previous_role_2 || '-'}
                            </td>

                            {/* Actions */}
                            <td className="px-3 py-2 text-sm">
                              <div className="flex items-center gap-1">
                                <button className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200">
                                  <Eye size={14} />
                                </button>
                                <button className="p-1.5 bg-green-50 text-green-600 rounded hover:bg-green-100 transition border border-green-200">
                                  <Bookmark size={14} />
                                </button>
                                <button className="p-1.5 bg-purple-50 text-purple-600 rounded hover:bg-purple-100 transition border border-purple-200">
                                  <Mail size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </ScrollableTable>

                  {/* Table Footer */}
                  <div className="px-6 py-4 border-t border-gray-300 bg-gray-50 flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      Showing {searchResults.length} professionals
                      {selectedPeople.size > 0 && (
                        <span className="ml-2 text-green-600 font-medium">
                          ({selectedPeople.size} selected)
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 transition">
                        <ChevronLeft size={16} className="text-gray-600" />
                      </button>
                      <span className="px-3 py-1 bg-green-600 text-white text-sm rounded">1</span>
                      <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 transition">
                        <ChevronRight size={16} className="text-gray-600" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {searchResults.length === 0 && !isSearching && hasSearched && (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm">
                <div className="w-20 h-20 bg-gradient-to-br from-green-50 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-200">
                  <Users className="h-10 w-10 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">No professionals found</h3>
                <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
                  Try adjusting your search criteria or filters to find matching professionals
                </p>
                <button 
                  onClick={() => {
                    const resetFilters = Object.keys(filters).reduce((acc, key) => {
                      acc[key] = Array.isArray(filters[key]) ? [] : '';
                      return acc;
                    }, {});
                    setFilters(resetFilters);
                    setActiveFilters([]);
                    setHasSearched(false);
                  }}
                  className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition text-base font-medium shadow-lg shadow-green-500/25"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {searchResults.length === 0 && !isSearching && !hasSearched && (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm">
                <div className="w-20 h-20 bg-gradient-to-br from-green-50 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-200">
                  <Users className="h-10 w-10 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Find the right professionals</h3>
                <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
                  Use the search bar and filters to find candidates that match your requirements
                </p>
                <button 
                  onClick={handleSearch}
                  className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition text-base font-medium shadow-lg shadow-green-500/25"
                >
                  Explore All Professionals
                </button>
              </div>
            )}

            {isSearching && (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 shadow-sm">
                <CreativeLoading message="Finding professionals..." />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Add LinkedIn icon component
const LinkedIn = (props) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

// Fixed Saved Search View
const SavedSearchView = () => {
  const [savedSearches, setSavedSearches] = useState([]);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    setSavedSearches([
      {
        id: 1,
        name: 'Tech Companies Bay Area',
        type: 'Company Search',
        criteria: 'Industry: Technology, Location: San Francisco, Employee Size: 50-500',
        results: 2450,
        lastRun: '2024-03-20',
        nextRun: '2024-03-27',
        status: 'active',
        schedule: 'weekly',
        created: '2024-01-15'
      },
      {
        id: 2,
        name: 'Healthcare Executives',
        type: 'People Search',
        criteria: 'Industry: Healthcare, Title: Director+, Experience: 10+ years',
        results: 890,
        lastRun: '2024-03-19',
        nextRun: '2024-03-26',
        status: 'active',
        schedule: 'weekly',
        created: '2024-02-10'
      }
    ]);
  }, []);

  const handleRunSearch = (searchId) => {
    console.log('Running search:', searchId);
  };

  const handleEditSearch = (searchId) => {
    console.log('Editing search:', searchId);
  };

  const handleDeleteSearch = (searchId) => {
    if (window.confirm('Are you sure you want to delete this saved search?')) {
      setSavedSearches(savedSearches.filter(search => search.id !== searchId));
    }
  };

  const handleToggleStatus = (searchId) => {
    setSavedSearches(savedSearches.map(search => 
      search.id === searchId 
        ? { ...search, status: search.status === 'active' ? 'paused' : 'active' }
        : search
    ));
  };

  const filteredSearches = savedSearches.filter(search => 
    activeTab === 'all' || search.status === activeTab
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Saved Searches</h2>
          <p className="text-gray-600 mt-1">Manage your automated and saved search queries</p>
        </div>
        <button className="mt-4 lg:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
          <Plus size={16} />
          New Saved Search
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Bookmark size={20} className="text-blue-600" />
            </div>
            <span className="text-sm text-gray-600">Total Saved</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{savedSearches.length}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Play size={20} className="text-green-600" />
            </div>
            <span className="text-sm text-gray-600">Active</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {savedSearches.filter(s => s.status === 'active').length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar size={20} className="text-purple-600" />
            </div>
            <span className="text-sm text-gray-600">Weekly</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {savedSearches.filter(s => s.schedule === 'weekly').length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <BarChart2 size={20} className="text-orange-600" />
            </div>
            <span className="text-sm text-gray-600">Monthly</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {savedSearches.filter(s => s.schedule === 'monthly').length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            {['all', 'active', 'paused'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-6 text-sm font-medium border-b-2 transition ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)} ({tab === 'all' ? savedSearches.length : savedSearches.filter(s => s.status === tab).length})
              </button>
            ))}
          </nav>
        </div>

        {/* Saved Searches List */}
        <div className="divide-y divide-gray-200">
          {filteredSearches.map((search) => (
            <div key={search.id} className="p-6 hover:bg-gray-50 transition">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-semibold text-gray-900 text-lg">{search.name}</h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      search.status === 'active' 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {search.status === 'active' ? 'Active' : 'Paused'}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {search.schedule.charAt(0).toUpperCase() + search.schedule.slice(1)}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      {search.type}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{search.criteria}</p>
                  <div className="flex gap-6 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Database size={14} />
                      {search.results.toLocaleString()} results
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      Last run: {search.lastRun}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      Next run: {search.nextRun}
                    </span>
                    <span className="flex items-center gap-1">
                      <CalendarIcon size={14} />
                      Created: {search.created}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <button
                    onClick={() => handleRunSearch(search.id)}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                  >
                    <Play size={14} />
                    Run
                  </button>
                  <button
                    onClick={() => handleToggleStatus(search.id)}
                    className={`px-3 py-2 rounded-lg transition flex items-center gap-2 ${
                      search.status === 'active'
                        ? 'bg-gray-600 text-white hover:bg-gray-700'
                        : 'bg-green-600 text-white hover:bg-green-700'
                    }`}
                  >
                    {search.status === 'active' ? <Pause size={14} /> : <Play size={14} />}
                    {search.status === 'active' ? 'Pause' : 'Activate'}
                  </button>
                  <button
                    onClick={() => handleEditSearch(search.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition"
                  >
                    <Edit size={16} className="text-gray-600" />
                  </button>
                  <button
                    onClick={() => handleDeleteSearch(search.id)}
                    className="p-2 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 size={16} className="text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSearches.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No saved searches found</h3>
            <p className="text-gray-500">
              {activeTab === 'all' 
                ? "You haven't created any saved searches yet."
                : `No ${activeTab} saved searches found.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// Updated Exports View with attractive table design and dynamic data
const ExportsView = () => {
  const [exports, setExports] = useState([]);

  useEffect(() => {
    // Load exports from localStorage
    const userExports = JSON.parse(localStorage.getItem('userExports') || '[]');
    
    // If no user exports, use default data
    if (userExports.length === 0) {
      setExports([
        {
          id: 1,
          searchType: 'People',
          team: 'Nihal Ahmed',
          records: 832,
          search: 'Current Job Location: San Francisco',
          lastModified: '19 Sep 2025',
          file: 'people_export_2024-01-15.csv',
          action: '...'
        },
        {
          id: 2,
          searchType: 'People',
          team: 'Nihal Ahmed',
          records: 830,
          search: 'Labels: Engineering, Senior Level',
          lastModified: '19 Sep 2025',
          file: 'engineering_seniors.csv',
          action: '...'
        },
        {
          id: 3,
          searchType: 'People',
          team: 'Nihal Ahmed',
          records: 250,
          search: 'Contact Includes: Email Verified',
          lastModified: '15 Sep 2025',
          file: 'verified_contacts.csv',
          action: '...'
        },
        {
          id: 4,
          searchType: 'People',
          team: 'Nihal Ahmed',
          records: 250,
          search: 'Contact Includes: Phone Number',
          lastModified: '15 Sep 2025',
          file: 'phone_contacts.csv',
          action: '...'
        },
        {
          id: 5,
          searchType: 'Company',
          team: 'Nihal Ahmed',
          records: 25,
          search: 'Company HQ Location: Bay Area',
          lastModified: '13 Sep 2025',
          file: 'bay_area_companies.csv',
          action: '...'
        },
        {
          id: 6,
          searchType: 'People',
          team: 'Nihal Ahmed',
          records: 30,
          search: 'Saved Search: Sales Prospects',
          lastModified: '13 Sep 2025',
          file: 'sales_prospects.csv',
          action: '...'
        }
      ]);
    } else {
      setExports(userExports);
    }
  }, []);

  // Light color scheme for exports table
  const tableColors = {
    header: "bg-gradient-to-r from-blue-50 to-cyan-50",
    rowEven: "bg-white",
    rowOdd: "bg-gray-50",
    typePeople: "bg-green-100 text-green-800",
    typeCompany: "bg-blue-100 text-blue-800"
  };

  const handleDownload = (fileName) => {
    // Simulate download
    alert(`Downloading: ${fileName}`);
  };

  const handleDeleteExport = (exportId) => {
    if (window.confirm('Are you sure you want to delete this export?')) {
      const updatedExports = exports.filter(exp => exp.id !== exportId);
      setExports(updatedExports);
      localStorage.setItem('userExports', JSON.stringify(updatedExports));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Exports</h2>
          <p className="text-gray-600 mt-1">Manage your data exports and download history</p>
        </div>
        <div className="flex items-center gap-2 mt-4 lg:mt-0">
          <button 
            onClick={() => {
              const blob = new Blob([exports.map(exp => 
                `${exp.searchType},${exp.records},${exp.search},${exp.lastModified},${exp.file}`
              ).join('\n')], { type: 'text/csv' });
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'all_exports.csv';
              a.click();
            }}
            className="px-4 py-2 text-sm bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2"
          >
            <Download size={16} />
            Export All
          </button>
        </div>
      </div>

      {/* Enhanced Exports Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-50 to-cyan-50">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Download size={20} className="text-blue-600" />
            Export History ({exports.length})
          </h3>
          <div className="text-sm text-gray-600">
            Last updated: {new Date().toLocaleDateString()}
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={tableColors.header}>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Search Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Team
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Records
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Search Criteria
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Last Modified
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  File
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {exports.map((exportItem, index) => (
                <tr 
                  key={exportItem.id} 
                  className={`transition-all duration-200 hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 ${
                    index % 2 === 0 ? tableColors.rowEven : tableColors.rowOdd
                  }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      exportItem.searchType === 'Company' ? tableColors.typeCompany : tableColors.typePeople
                    }`}>
                      {exportItem.searchType}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-900 font-medium">{exportItem.team}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-900 font-semibold">{exportItem.records.toLocaleString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-700 text-sm max-w-xs truncate" title={exportItem.search}>
                      {exportItem.search}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-600 text-sm">{exportItem.lastModified}</p>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => handleDownload(exportItem.file)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1 transition"
                    >
                      <Download size={14} />
                      {exportItem.file}
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <button 
                        className="p-2 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all border border-blue-200 shadow-sm"
                        title="View Details"
                        onClick={() => alert(`Export Details:\nType: ${exportItem.searchType}\nRecords: ${exportItem.records}\nFile: ${exportItem.file}`)}
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        className="p-2 bg-gradient-to-br from-green-50 to-green-100 text-green-600 rounded-lg hover:from-green-100 hover:to-green-200 transition-all border border-green-200 shadow-sm"
                        title="Download"
                        onClick={() => handleDownload(exportItem.file)}
                      >
                        <Download size={16} />
                      </button>
                      <button 
                        className="p-2 bg-gradient-to-br from-red-50 to-red-100 text-red-600 rounded-lg hover:from-red-100 hover:to-red-200 transition-all border border-red-200 shadow-sm"
                        title="Delete"
                        onClick={() => handleDeleteExport(exportItem.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {exports.length} of {exports.length} exports
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 transition">
              <ChevronLeft size={16} className="text-gray-600" />
            </button>
            <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg">1</span>
            <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 transition">
              <ChevronRight size={16} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {exports.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-200">
            <Download className="h-8 w-8 text-blue-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No exports yet</h3>
          <p className="text-gray-500">Your export history will appear here after you export data from company or people search.</p>
        </div>
      )}
    </div>
  );
};

// Settings View Component
const SettingsView = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Settings</h2>
        <p className="text-gray-600 mt-1">Manage your account settings and preferences</p>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input 
              type="email" 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              defaultValue="user@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notification Preferences</label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" defaultChecked />
                <span className="ml-2 text-sm text-gray-700">Email notifications</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" defaultChecked />
                <span className="ml-2 text-sm text-gray-700">Export completion alerts</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main UserDashboard Component
const UserDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const selectedPortal = localStorage.getItem('selected_portal') || 'Default Portal';
  const [activeView, setActiveView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = (open) => {
    setIsSidebarOpen(open);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handlePortalSelect = () => {
    navigate('/portal-select');
  };

  // Render different views based on activeView state
  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView setActiveView={setActiveView} />;
      case 'company':
        return <CompanySearchView setActiveView={setActiveView} toggleSidebar={toggleSidebar} />;
      case 'people':
        return <PeopleSearchView setActiveView={setActiveView} toggleSidebar={toggleSidebar} />;
      case 'saved-search':
        return <SavedSearchView />;
      case 'exports':
        return <ExportsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView setActiveView={setActiveView} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SidebarUser 
        activeView={activeView}
        setActiveView={setActiveView}
        handleLogout={handleLogout}
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
      />

      <main className={`
        flex-1 overflow-auto transition-all duration-300
        ${isSidebarOpen ? 'ml-0 lg:ml-64' : 'ml-0 lg:ml-20'}
      `}>
        {/* Main Content - No header for saved searches, exports, and settings */}
        <div className={activeView === 'dashboard' || activeView === 'saved-search' || activeView === 'exports' || activeView === 'settings' ? 'p-6 lg:p-8' : ''}>
          {renderActiveView()}
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;


// import React, { useState, useEffect, useRef } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { useNavigate } from 'react-router-dom';
// import {
//   Search,
//   ChevronDown,
//   Database,
//   MapPin,
//   Hash,
//   List,
//   Building2,
//   Users,
//   Bookmark,
//   Home,
//   Tag,
//   Download,
//   Settings,
//   LogOut,
//   FileText,
//   BarChart2,
//   Plus,
//   Filter,
//   MoreHorizontal,
//   Mail,
//   Phone,
//   ChevronLeft,
//   ChevronRight,
//   ChevronsLeft,
//   ChevronsRight,
//   Edit,
//   Trash2,
//   Eye,
//   Calendar,
//   User,
//   Briefcase,
//   Globe,
//   PhoneCall,
//   MailIcon,
//   Map,
//   Star,
//   TrendingUp,
//   Target,
//   Zap,
//   CheckCircle,
//   XCircle,
//   MoreVertical,
//   Save,
//   Folder,
//   FolderOpen,
//   File,
//   PieChart,
//   BarChart,
//   LineChart,
//   HelpCircle,
//   Shield,
//   CreditCard,
//   UserPlus,
//   DownloadCloud,
//   Upload,
//   EyeOff,
//   Share2,
//   Copy,
//   Archive,
//   RefreshCw,
//   Play,
//   Pause,
//   StopCircle,
//   Calendar as CalendarIcon,
//   Clock,
//   AlertCircle,
//   CheckSquare,
//   Square,
//   Filter as FilterIcon,
//   SortAsc,
//   SortDesc,
//   Grid,
//   Table,
//   Layout,
//   MoreHorizontal as MoreHorizontalIcon,
//   GraduationCap,
//   Briefcase as BriefcaseIcon,
//   Award,
//   Languages,
//   Code,
//   Eye as EyeIcon,
//   Download as DownloadIcon,
//   FileCode,
//   BookOpen,
//   Shield as ShieldIcon,
//   CreditCard as CreditCardIcon,
//   Menu,
//   X,
//   Check,
//   Lock,
//   Key,
//   Database as DatabaseIcon,
//   Monitor,
//   Palette,
//   Globe as GlobeIcon,
//   Volume2,
//   EyeOff as EyeOffIcon,
//   Globe2,
//   Link2,
//   UserCheck,
//   MapPinned,
//   Building,
//   ChevronUp,
//   ChevronRight as ChevronRightIcon,
//   Twitter,
//   Facebook,
//   Link,
//   Phone as PhoneIcon
// } from 'lucide-react';

// // Export Modal Component
// const ExportModal = ({ 
//   isOpen, 
//   onClose, 
//   selectedCount,
//   type = "companies",
//   onExport,
//   exportData
// }) => {
//   const [fileName, setFileName] = useState('');
//   const [includeHeaders, setIncludeHeaders] = useState(true);

//   useEffect(() => {
//     if (isOpen) {
//       const defaultName = `${type}_export_${new Date().toISOString().split('T')[0]}`;
//       setFileName(defaultName);
//     }
//   }, [isOpen, type]);

//   const handleExport = () => {
//     if (!fileName.trim()) {
//       alert('Please enter a file name');
//       return;
//     }

//     const finalFileName = fileName.endsWith('.csv') ? fileName : `${fileName}.csv`;
//     onExport(finalFileName, includeHeaders, exportData);
//     onClose();
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-auto animate-scale-in">
//         {/* Header */}
//         <div className="flex items-center justify-between p-6 border-b border-gray-100">
//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
//               <Download size={20} className="text-blue-600" />
//             </div>
//             <h3 className="text-lg font-semibold text-gray-900">Export {selectedCount} {type}</h3>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
//           >
//             <X size={20} className="text-gray-500" />
//           </button>
//         </div>
        
//         {/* Body */}
//         <div className="p-6 space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               File Name
//             </label>
//             <input
//               type="text"
//               value={fileName}
//               onChange={(e) => setFileName(e.target.value)}
//               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="Enter file name"
//             />
//             <p className="text-xs text-gray-500 mt-1">File will be saved as CSV format</p>
//           </div>
          
//           <div className="flex items-center gap-2">
//             <input
//               type="checkbox"
//               id="includeHeaders"
//               checked={includeHeaders}
//               onChange={(e) => setIncludeHeaders(e.target.checked)}
//               className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//             />
//             <label htmlFor="includeHeaders" className="text-sm text-gray-700">
//               Include column headers
//             </label>
//           </div>
//         </div>
        
//         {/* Footer */}
//         <div className="flex gap-3 p-6 border-t border-gray-100">
//           <button
//             onClick={onClose}
//             className="flex-1 px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleExport}
//             className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
//           >
//             <Download size={16} />
//             Export CSV
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Success Popup Component
// const SuccessPopup = ({ 
//   isOpen, 
//   onClose, 
//   title, 
//   message, 
//   action = "OK",
//   onAction 
// }) => {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full mx-auto animate-scale-in">
//         {/* Header */}
//         <div className="flex items-center justify-between p-6 border-b border-gray-100">
//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
//               <CheckCircle size={20} className="text-green-600" />
//             </div>
//             <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
//           >
//             <X size={20} className="text-gray-500" />
//           </button>
//         </div>
        
//         {/* Body */}
//         <div className="p-6">
//           <p className="text-gray-600 text-center">{message}</p>
//         </div>
        
//         {/* Footer */}
//         <div className="flex gap-3 p-6 border-t border-gray-100">
//           <button
//             onClick={onClose}
//             className="flex-1 px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={onAction || onClose}
//             className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2"
//           >
//             <Check size={16} />
//             {action}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Export Success Popup Component
// const ExportSuccessPopup = ({ 
//   isOpen, 
//   onClose, 
//   count,
//   fileName,
//   type = "companies"
// }) => {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full mx-auto animate-scale-in">
//         {/* Header */}
//         <div className="flex items-center justify-between p-6 border-b border-gray-100">
//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
//               <Download size={20} className="text-blue-600" />
//             </div>
//             <h3 className="text-lg font-semibold text-gray-900">Export Successful</h3>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
//           >
//             <X size={20} className="text-gray-500" />
//           </button>
//         </div>
        
//         {/* Body */}
//         <div className="p-6">
//           <div className="text-center">
//             <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
//               <CheckCircle size={32} className="text-green-600" />
//             </div>
//             <h4 className="text-xl font-bold text-gray-900 mb-2">
//               Successfully exported {count} {type}!
//             </h4>
//             <p className="text-gray-600 mb-2">
//               File: <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">{fileName}</span>
//             </p>
//             <p className="text-gray-600 text-sm">
//               The export has been added to your exports page.
//             </p>
//           </div>
//         </div>
        
//         {/* Footer */}
//         <div className="flex gap-3 p-6 border-t border-gray-100">
//           <button
//             onClick={onClose}
//             className="flex-1 px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
//           >
//             Close
//           </button>
//           <button
//             onClick={onClose}
//             className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
//           >
//             <Download size={16} />
//             View Exports
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Unified light color scheme
// const colorScheme = {
//   primary: "bg-gradient-to-br from-blue-50 to-blue-100",
//   secondary: "bg-gradient-to-br from-purple-50 to-purple-100",
//   success: "bg-gradient-to-br from-green-50 to-green-100",
//   info: "bg-gradient-to-br from-cyan-50 to-cyan-100",
//   warning: "bg-gradient-to-br from-yellow-100 to-yellow-200",
//   light: "bg-gradient-to-br from-gray-100 to-gray-200"
// };

// // Creative Loading Component with Shapes
// const CreativeLoading = ({ message = "Searching..." }) => {
//   return (
//     <div className="flex flex-col items-center justify-center py-16">
//       <div className="relative">
//         {/* Animated Shapes */}
//         <div className="relative w-24 h-24">
//           {/* Rotating Triangle */}
//           <div className="absolute inset-0 flex items-center justify-center">
//             <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
//           </div>
          
//           {/* Pulsing Circle */}
//           <div className="absolute inset-0 flex items-center justify-center">
//             <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-pulse shadow-lg shadow-blue-500/50"></div>
//           </div>
          
//           {/* Floating Squares */}
//           <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-400 rounded-lg animate-bounce shadow-md shadow-blue-400/50 rotate-45"></div>
//           <div className="absolute -bottom-2 -left-2 w-5 h-5 bg-purple-400 rounded-lg animate-bounce shadow-md shadow-purple-400/50 rotate-45" style={{ animationDelay: '0.3s' }}></div>
//           <div className="absolute -top-2 -left-2 w-4 h-4 bg-cyan-400 rounded-lg animate-bounce shadow-md shadow-cyan-400/50 rotate-45" style={{ animationDelay: '0.6s' }}></div>
//           <div className="absolute -bottom-2 -right-2 w-5 h-5 bg-green-400 rounded-lg animate-bounce shadow-md shadow-green-400/50 rotate-45" style={{ animationDelay: '0.9s' }}></div>
//         </div>
        
//         {/* Orbiting Dots */}
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
//           <div className="relative w-32 h-32">
//             <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-blue-500 rounded-full animate-orbit"></div>
//             <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-purple-500 rounded-full animate-orbit" style={{ animationDelay: '0.2s' }}></div>
//             <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-cyan-500 rounded-full animate-orbit" style={{ animationDelay: '0.4s' }}></div>
//             <div className="absolute top-1/2 left-0 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-green-500 rounded-full animate-orbit" style={{ animationDelay: '0.6s' }}></div>
//           </div>
//         </div>
//       </div>
      
//       <div className="mt-8 text-center">
//         <h3 className="text-xl font-bold text-gray-900 mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//           {message}
//         </h3>
//         <p className="text-gray-600 text-sm mb-4">Analyzing millions of records to find perfect matches</p>
        
//         {/* Progress Dots */}
//         <div className="flex justify-center space-x-2">
//           {[0, 1, 2, 3, 4].map((i) => (
//             <div
//               key={i}
//               className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"
//               style={{ animationDelay: `${i * 0.2}s` }}
//             ></div>
//           ))}
//         </div>
//       </div>
      
//       <style jsx>{`
//         @keyframes orbit {
//           0% { transform: rotate(0deg) translateX(20px) rotate(0deg); }
//           100% { transform: rotate(360deg) translateX(20px) rotate(-360deg); }
//         }
//         .animate-orbit {
//           animation: orbit 2s linear infinite;
//         }
//       `}</style>
//     </div>
//   );
// };

// // Enhanced Filter Dropdown Component with improved positioning and click handling
// const EnhancedFilterDropdown = ({ 
//   title, 
//   options, 
//   value, 
//   onChange, 
//   icon: Icon,
//   color = "blue",
//   isMulti = false,
//   searchable = false,
//   isOpen,
//   onToggle,
//   dropdownId
// }) => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const dropdownRef = useRef(null);
  
//   const colorSchemes = {
//     blue: {
//       bg: "bg-blue-50",
//       border: "border-blue-200",
//       text: "text-blue-700",
//       hover: "hover:bg-blue-100",
//       active: "bg-blue-100",
//       checkbox: "border-blue-500 text-blue-600"
//     },
//     green: {
//       bg: "bg-green-50",
//       border: "border-green-200",
//       text: "text-green-700",
//       hover: "hover:bg-green-100",
//       active: "bg-green-100",
//       checkbox: "border-green-500 text-green-600"
//     },
//     purple: {
//       bg: "bg-purple-50",
//       border: "border-purple-200",
//       text: "text-purple-700",
//       hover: "hover:bg-purple-100",
//       active: "bg-purple-100",
//       checkbox: "border-purple-500 text-purple-600"
//     },
//     orange: {
//       bg: "bg-orange-50",
//       border: "border-orange-200",
//       text: "text-orange-700",
//       hover: "hover:bg-orange-100",
//       active: "bg-orange-100",
//       checkbox: "border-orange-500 text-orange-600"
//     },
//     cyan: {
//       bg: "bg-cyan-50",
//       border: "border-cyan-200",
//       text: "text-cyan-700",
//       hover: "hover:bg-cyan-100",
//       active: "bg-cyan-100",
//       checkbox: "border-cyan-500 text-cyan-600"
//     }
//   };

//   const scheme = colorSchemes[color];
  
//   const filteredOptions = options.filter(option =>
//     option.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleOptionClick = (optionValue) => {
//     if (isMulti) {
//       const currentValues = value || [];
//       const newValues = currentValues.includes(optionValue)
//         ? currentValues.filter(v => v !== optionValue)
//         : [...currentValues, optionValue];
//       onChange(newValues);
//     } else {
//       onChange(optionValue);
//       onToggle(dropdownId, false);
//       setSearchTerm('');
//     }
//   };

//   const selectedLabel = isMulti 
//     ? value?.length > 0 ? `${value.length} selected` : `All ${title}`
//     : value || `All ${title}`;

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         onToggle(dropdownId, false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, [dropdownId, onToggle]);

//   return (
//     <div className="space-y-2 relative" ref={dropdownRef}>
//       <label className="text-xs font-semibold text-gray-700 flex items-center gap-2">
//         <Icon size={14} className={scheme.text} />
//         {title}
//       </label>
//       <div className="relative">
//         <button
//           onClick={(e) => {
//             e.stopPropagation();
//             onToggle(dropdownId, !isOpen);
//           }}
//           className={`w-full flex items-center justify-between px-3 py-2.5 ${scheme.bg} border ${scheme.border} rounded-xl text-sm text-gray-700 hover:shadow-sm transition-all duration-200`}
//         >
//           <span className="truncate">{selectedLabel}</span>
//           <ChevronDown 
//             size={16} 
//             className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
//           />
//         </button>

//         {isOpen && (
//           <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-80 overflow-auto top-full">
//             {searchable && (
//               <div className="p-2 border-b border-gray-100 sticky top-0 bg-white z-10">
//                 <div className="relative">
//                   <Search size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
//                   <input
//                     type="text"
//                     placeholder={`Search ${title}...`}
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
//                     onClick={(e) => e.stopPropagation()}
//                   />
//                 </div>
//               </div>
//             )}
            
//             <div className="max-h-64 overflow-y-auto">
//               {filteredOptions.map((option, index) => {
//                 const isSelected = isMulti 
//                   ? value?.includes(option)
//                   : value === option;
                
//                 return (
//                   <div
//                     key={index}
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       handleOptionClick(option);
//                     }}
//                     className={`flex items-center gap-3 px-3 py-2 text-sm cursor-pointer transition-all duration-150 ${
//                       isSelected 
//                         ? `${scheme.active} ${scheme.text} font-medium`
//                         : 'text-gray-700 hover:bg-gray-50'
//                     }`}
//                   >
//                     {/* Checkbox for multi-select */}
//                     <div className={`flex items-center justify-center w-4 h-4 border rounded ${
//                       isSelected 
//                         ? `${scheme.checkbox} bg-current`
//                         : 'border-gray-300'
//                     }`}>
//                       {isSelected && (
//                         <Check size={12} className="text-white" />
//                       )}
//                     </div>
//                     <span className="flex-1">{option}</span>
//                     {!isMulti && isSelected && (
//                       <CheckCircle size={14} className={scheme.text} />
//                     )}
//                   </div>
//                 );
//               })}
//             </div>

//             {isMulti && (
//               <div className="p-2 border-t border-gray-100 bg-gray-50 flex justify-between sticky bottom-0">
//                 <button
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     onChange([]);
//                     setSearchTerm('');
//                   }}
//                   className="text-xs text-gray-600 hover:text-gray-800 py-1 transition"
//                 >
//                   Clear all
//                 </button>
//                 <button
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     onToggle(dropdownId, false);
//                   }}
//                   className="text-xs text-blue-600 hover:text-blue-800 py-1 transition font-medium"
//                 >
//                   Apply
//                 </button>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// // Collapsible Filter Section Component with improved dropdown handling and spacing
// const CollapsibleFilterSection = ({ title, icon: Icon, isOpen, onToggle, children, color = "blue" }) => {
//   const colorSchemes = {
//     blue: { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700" },
//     green: { bg: "bg-green-50", border: "border-green-200", text: "text-green-700" },
//     purple: { bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-700" },
//     orange: { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-700" },
//     cyan: { bg: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-700" }
//   };

//   const scheme = colorSchemes[color];

//   return (
//     <div className={`border ${scheme.border} rounded-xl overflow-visible transition-all duration-300 mb-3 ${isOpen ? 'shadow-sm' : ''}`}>
//       <button
//         onClick={onToggle}
//         className={`w-full flex items-center justify-between px-4 py-3 ${scheme.bg} hover:opacity-90 transition-all duration-200 rounded-t-xl ${isOpen ? 'rounded-b-none' : ''}`}
//       >
//         <div className="flex items-center gap-3">
//           <Icon size={18} className={scheme.text} />
//           <span className="font-semibold text-gray-900 text-sm">{title}</span>
//         </div>
//         <ChevronDown 
//           size={18} 
//           className={`text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
//         />
//       </button>
      
//       <div className={`transition-all duration-300 overflow-visible ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
//         <div className="p-4 space-y-4 bg-white border-t border-gray-100 relative z-10 rounded-b-xl">
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// };

// // Enhanced Company Search Filters with improved dropdown positioning
// const CompanySearchFilters = ({ filters, setFilters, onApplyFilters }) => {
//   const [localFilters, setLocalFilters] = useState(filters);
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [openSections, setOpenSections] = useState({
//     basicInfo: false,
//     industry: false,
//     sizeScale: false,
//     companyType: false,
//     geography: false,
//     socialMedia: false,
//     associatedInfo: false
//   });

//   // Filter options based on requested sections - Reduced by 25%
//   const industries = [
//     'Technology', 'Healthcare', 'Finance', 'Manufacturing', 'Retail', 
//     'Education', 'Real Estate', 'Energy', 'Transportation'
//   ];

//   const subIndustries = [
//     'Software Development', 'Hardware Manufacturing', 'IT Services', 'Cloud Computing',
//     'Digital Marketing', 'Medical Devices', 'Insurance', 'Investment Banking'
//   ];

//   const ownershipTypes = [
//     'Public', 'Private', 'Non-profit', 'Partnership', 'Sole Proprietorship',
//     'LLC', 'Corporation', 'Startup'
//   ];

//   const countries = [
//     'United States', 'Canada', 'United Kingdom', 'Germany', 'France',
//     'Australia', 'Japan', 'China', 'India'
//   ];

//   const states = [
//     'California', 'New York', 'Texas', 'Florida', 'Illinois',
//     'Washington', 'Massachusetts', 'Georgia'
//   ];

//   const employeeRanges = [
//     '1-10', '11-50', '51-200', '201-500', '501-1000', 
//     '1001-5000', '5000+'
//   ];

//   const handleToggleDropdown = (dropdownId, isOpen) => {
//     setOpenDropdown(isOpen ? dropdownId : null);
//   };

//   const toggleSection = (section) => {
//     setOpenSections(prev => ({
//       ...prev,
//       [section]: !prev[section]
//     }));
//   };

//   const updateFilter = (key, value) => {
//     const newFilters = { ...localFilters, [key]: value };
//     setLocalFilters(newFilters);
//   };

//   const handleApply = () => {
//     setFilters(localFilters);
//     onApplyFilters(localFilters);
//     setOpenDropdown(null);
//     // Scroll to top
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleReset = () => {
//     const resetFilters = {
//       // Basic Info
//       company_name: '',
//       website: '',
//       hq: '',
      
//       // Industry
//       industry: [],
//       sub_industry: [],
//       industry_served: [],
//       specialization: [],
//       sic_codes: [],
//       naics: [],
      
//       // Size & Scale
//       linkedin_employees_min: '',
//       linkedin_employees_max: '',
//       employee_size_min: '',
//       employee_size_max: '',
      
//       // Company Type & Ownership
//       ownership_type: [],
//       product_based: '',
//       founded_year_min: '',
//       founded_year_max: '',
      
//       // Geography
//       company_country: [],
//       company_state: [],
//       company_city: '',
//       company_postal_code: '',
//       locations_details: '',
      
//       // Social Media Presence
//       company_linkedin_url: '',
      
//       // Associated Info
//       associated_names: '',
//       associated_websites: ''
//     };
//     setLocalFilters(resetFilters);
//     setFilters(resetFilters);
//     setOpenDropdown(null);
//   };

//   return (
//     <div className="space-y-4">
//       <div className="flex items-center justify-between">
//         <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
//           <Filter className="h-5 w-5 text-blue-600" />
//           Company Filters
//         </h3>
//         <button
//           onClick={handleReset}
//           className="text-sm text-gray-600 hover:text-gray-800 transition"
//         >
//           Reset All
//         </button>
//       </div>

//       <div className="space-y-3 min-h-[200px] relative">
//         {/* 1) Basic Info Section */}
//         <CollapsibleFilterSection
//           title="Basic Info"
//           icon={Building2}
//           isOpen={openSections.basicInfo}
//           onToggle={() => toggleSection('basicInfo')}
//           color="blue"
//         >
//           <div className="space-y-3">
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Company Name</label>
//               <input
//                 type="text"
//                 placeholder="Enter company name"
//                 value={localFilters.company_name}
//                 onChange={(e) => updateFilter('company_name', e.target.value)}
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//               />
//             </div>
            
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Website</label>
//               <input
//                 type="text"
//                 placeholder="e.g., company.com"
//                 value={localFilters.website}
//                 onChange={(e) => updateFilter('website', e.target.value)}
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//               />
//             </div>
            
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">HQ Location</label>
//               <input
//                 type="text"
//                 placeholder="Headquarters location"
//                 value={localFilters.hq}
//                 onChange={(e) => updateFilter('hq', e.target.value)}
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//               />
//             </div>
//           </div>
//         </CollapsibleFilterSection>

//         {/* 2) Industry Section */}
//         <CollapsibleFilterSection
//           title="Industry"
//           icon={BarChart2}
//           isOpen={openSections.industry}
//           onToggle={() => toggleSection('industry')}
//           color="green"
//         >
//           <div className="space-y-3">
//             <EnhancedFilterDropdown
//               title="Industry"
//               options={industries}
//               value={localFilters.industry}
//               onChange={(value) => updateFilter('industry', value)}
//               icon={Building2}
//               color="green"
//               searchable={true}
//               isMulti={true}
//               isOpen={openDropdown === 'industry'}
//               onToggle={handleToggleDropdown}
//               dropdownId="industry"
//             />

//             <EnhancedFilterDropdown
//               title="Sub Industry"
//               options={subIndustries}
//               value={localFilters.sub_industry}
//               onChange={(value) => updateFilter('sub_industry', value)}
//               icon={Tag}
//               color="green"
//               searchable={true}
//               isMulti={true}
//               isOpen={openDropdown === 'sub_industry'}
//               onToggle={handleToggleDropdown}
//               dropdownId="sub_industry"
//             />

//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Specialization</label>
//               <input
//                 type="text"
//                 placeholder="Company specialization"
//                 value={localFilters.specialization}
//                 onChange={(e) => updateFilter('specialization', e.target.value)}
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//               />
//             </div>
//           </div>
//         </CollapsibleFilterSection>

//         {/* 3) Size & Scale Section */}
//         <CollapsibleFilterSection
//           title="Size & Scale"
//           icon={Users}
//           isOpen={openSections.sizeScale}
//           onToggle={() => toggleSection('sizeScale')}
//           color="purple"
//         >
//           <div className="space-y-3">
//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">Employees Min</label>
//                 <input
//                   type="number"
//                   placeholder="Min"
//                   value={localFilters.employee_size_min}
//                   onChange={(e) => updateFilter('employee_size_min', e.target.value)}
//                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">Employees Max</label>
//                 <input
//                   type="number"
//                   placeholder="Max"
//                   value={localFilters.employee_size_max}
//                   onChange={(e) => updateFilter('employee_size_max', e.target.value)}
//                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//                 />
//               </div>
//             </div>

//             <EnhancedFilterDropdown
//               title="Employee Range"
//               options={employeeRanges}
//               value={localFilters.linkedin_employees_min}
//               onChange={(value) => updateFilter('linkedin_employees_min', value)}
//               icon={Database}
//               color="purple"
//               isMulti={false}
//               isOpen={openDropdown === 'employee_range'}
//               onToggle={handleToggleDropdown}
//               dropdownId="employee_range"
//             />
//           </div>
//         </CollapsibleFilterSection>

//         {/* 4) Company Type & Ownership Section */}
//         <CollapsibleFilterSection
//           title="Company Type & Ownership"
//           icon={Building}
//           isOpen={openSections.companyType}
//           onToggle={() => toggleSection('companyType')}
//           color="orange"
//         >
//           <div className="space-y-3">
//             <EnhancedFilterDropdown
//               title="Ownership Type"
//               options={ownershipTypes}
//               value={localFilters.ownership_type}
//               onChange={(value) => updateFilter('ownership_type', value)}
//               icon={Shield}
//               color="orange"
//               isMulti={true}
//               isOpen={openDropdown === 'ownership_type'}
//               onToggle={handleToggleDropdown}
//               dropdownId="ownership_type"
//             />

//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">Founded Year Min</label>
//                 <input
//                   type="number"
//                   placeholder="e.g., 2000"
//                   value={localFilters.founded_year_min}
//                   onChange={(e) => updateFilter('founded_year_min', e.target.value)}
//                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">Founded Year Max</label>
//                 <input
//                   type="number"
//                   placeholder="e.g., 2023"
//                   value={localFilters.founded_year_max}
//                   onChange={(e) => updateFilter('founded_year_max', e.target.value)}
//                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//                 />
//               </div>
//             </div>
//           </div>
//         </CollapsibleFilterSection>

//         {/* 5) Geography Section */}
//         <CollapsibleFilterSection
//           title="Geography"
//           icon={MapPinned}
//           isOpen={openSections.geography}
//           onToggle={() => toggleSection('geography')}
//           color="cyan"
//         >
//           <div className="space-y-3">
//             <EnhancedFilterDropdown
//               title="Country"
//               options={countries}
//               value={localFilters.company_country}
//               onChange={(value) => updateFilter('company_country', value)}
//               icon={Globe2}
//               color="cyan"
//               searchable={true}
//               isMulti={true}
//               isOpen={openDropdown === 'company_country'}
//               onToggle={handleToggleDropdown}
//               dropdownId="company_country"
//             />

//             <EnhancedFilterDropdown
//               title="State"
//               options={states}
//               value={localFilters.company_state}
//               onChange={(value) => updateFilter('company_state', value)}
//               icon={Map}
//               color="cyan"
//               searchable={true}
//               isMulti={true}
//               isOpen={openDropdown === 'company_state'}
//               onToggle={handleToggleDropdown}
//               dropdownId="company_state"
//             />

//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">City</label>
//               <input
//                 type="text"
//                 placeholder="Enter city"
//                 value={localFilters.company_city}
//                 onChange={(e) => updateFilter('company_city', e.target.value)}
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//               />
//             </div>
//           </div>
//         </CollapsibleFilterSection>

//         {/* 6) Social Media Presence */}
//         <CollapsibleFilterSection
//           title="Social Media Presence"
//           icon={Link2}
//           isOpen={openSections.socialMedia}
//           onToggle={() => toggleSection('socialMedia')}
//           color="blue"
//         >
//           <div>
//             <label className="text-xs font-semibold text-gray-700 mb-2 block">LinkedIn URL</label>
//             <input
//               type="text"
//               placeholder="LinkedIn company page URL"
//               value={localFilters.company_linkedin_url}
//               onChange={(e) => updateFilter('company_linkedin_url', e.target.value)}
//               className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//             />
//           </div>
//         </CollapsibleFilterSection>

//         {/* 7) Associated Info */}
//         <CollapsibleFilterSection
//           title="Associated Info"
//           icon={FileText}
//           isOpen={openSections.associatedInfo}
//           onToggle={() => toggleSection('associatedInfo')}
//           color="purple"
//         >
//           <div className="space-y-3">
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Associated Names</label>
//               <input
//                 type="text"
//                 placeholder="Other company names"
//                 value={localFilters.associated_names}
//                 onChange={(e) => updateFilter('associated_names', e.target.value)}
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//               />
//             </div>
            
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Associated Websites</label>
//               <input
//                 type="text"
//                 placeholder="Other company websites"
//                 value={localFilters.associated_websites}
//                 onChange={(e) => updateFilter('associated_websites', e.target.value)}
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//               />
//             </div>
//           </div>
//         </CollapsibleFilterSection>
//       </div>

//       <button
//         onClick={handleApply}
//         className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 mt-4"
//       >
//         <Filter size={16} />
//         Apply Filters
//       </button>
//     </div>
//   );
// };

// // Enhanced People Search Filters with improved dropdown positioning
// const PeopleSearchFilters = ({ filters, setFilters, onApplyFilters }) => {
//   const [localFilters, setLocalFilters] = useState(filters);
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [openSections, setOpenSections] = useState({
//     peopleInfo: false,
//     professionalInfo: false,
//     employmentHistory: false,
//     location: false,
//     companyLevel: false
//   });

//   // Filter options based on requested sections - Reduced by 25%
//   const jobTitles = [
//     'CEO', 'CTO', 'CFO', 'VP Engineering', 'Director', 'Manager',
//     'Senior Engineer', 'Software Engineer', 'Product Manager',
//     'Marketing Manager', 'Sales Director'
//   ];

//   const experienceRanges = [
//     '0-2 years', '3-5 years', '6-10 years', '11-15 years', '15+ years'
//   ];

//   const connectionRanges = [
//     '0-100', '101-500', '501-1000', '1001-5000', '5000+'
//   ];

//   const countries = [
//     'United States', 'Canada', 'United Kingdom', 'Germany', 'France',
//     'Australia', 'Japan', 'China'
//   ];

//   const states = [
//     'California', 'New York', 'Texas', 'Florida', 'Illinois',
//     'Washington', 'Massachusetts'
//   ];

//   const industries = [
//     'Technology', 'Healthcare', 'Finance', 'Manufacturing', 'Retail',
//     'Education', 'Marketing', 'Sales'
//   ];

//   const ownershipTypes = [
//     'Public', 'Private', 'Non-profit', 'Startup', 'Enterprise'
//   ];

//   const handleToggleDropdown = (dropdownId, isOpen) => {
//     setOpenDropdown(isOpen ? dropdownId : null);
//   };

//   const toggleSection = (section) => {
//     setOpenSections(prev => ({
//       ...prev,
//       [section]: !prev[section]
//     }));
//   };

//   const updateFilter = (key, value) => {
//     const newFilters = { ...localFilters, [key]: value };
//     setLocalFilters(newFilters);
//   };

//   const handleApply = () => {
//     setFilters(localFilters);
//     onApplyFilters(localFilters);
//     setOpenDropdown(null);
//     // Scroll to top
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleReset = () => {
//     const resetFilters = {
//       // People Info
//       full_name: '',
//       linkedin_url: '',
      
//       // Professional Info
//       job_title: [],
//       experience: [],
//       years_in_current_role_min: '',
//       years_in_current_role_max: '',
//       linkedin_connections_min: '',
//       linkedin_connections_max: '',
      
//       // Employment History
//       previous_company: '',
//       previous_role: '',
//       company_id: '',
      
//       // Location
//       country: [],
//       state: [],
//       city: '',
//       zip_code: '',
      
//       // Company-Level
//       company_industry: [],
//       company_country: [],
//       employee_size_min: '',
//       ownership_type: []
//     };
//     setLocalFilters(resetFilters);
//     setFilters(resetFilters);
//     setOpenDropdown(null);
//   };

//   return (
//     <div className="space-y-4">
//       <div className="flex items-center justify-between">
//         <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
//           <Filter className="h-5 w-5 text-green-600" />
//           People Filters
//         </h3>
//         <button
//           onClick={handleReset}
//           className="text-sm text-gray-600 hover:text-gray-800 transition"
//         >
//           Reset All
//         </button>
//       </div>

//       <div className="space-y-3 min-h-[200px] relative">
//         {/* 1) People Info Section */}
//         <CollapsibleFilterSection
//           title="People Info"
//           icon={UserCheck}
//           isOpen={openSections.peopleInfo}
//           onToggle={() => toggleSection('peopleInfo')}
//           color="blue"
//         >
//           <div className="space-y-3">
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Full Name</label>
//               <input
//                 type="text"
//                 placeholder="Enter full name"
//                 value={localFilters.full_name}
//                 onChange={(e) => updateFilter('full_name', e.target.value)}
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//               />
//             </div>
            
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">LinkedIn URL</label>
//               <input
//                 type="text"
//                 placeholder="LinkedIn profile URL"
//                 value={localFilters.linkedin_url}
//                 onChange={(e) => updateFilter('linkedin_url', e.target.value)}
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//               />
//             </div>
//           </div>
//         </CollapsibleFilterSection>

//         {/* 2) Professional Info Section */}
//         <CollapsibleFilterSection
//           title="Professional Info"
//           icon={BriefcaseIcon}
//           isOpen={openSections.professionalInfo}
//           onToggle={() => toggleSection('professionalInfo')}
//           color="green"
//         >
//           <div className="space-y-3">
//             <EnhancedFilterDropdown
//               title="Job Title"
//               options={jobTitles}
//               value={localFilters.job_title}
//               onChange={(value) => updateFilter('job_title', value)}
//               icon={BriefcaseIcon}
//               color="green"
//               searchable={true}
//               isMulti={true}
//               isOpen={openDropdown === 'job_title'}
//               onToggle={handleToggleDropdown}
//               dropdownId="job_title"
//             />

//             <EnhancedFilterDropdown
//               title="Experience Level"
//               options={experienceRanges}
//               value={localFilters.experience}
//               onChange={(value) => updateFilter('experience', value)}
//               icon={Award}
//               color="green"
//               isMulti={true}
//               isOpen={openDropdown === 'experience'}
//               onToggle={handleToggleDropdown}
//               dropdownId="experience"
//             />

//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">Years in Role Min</label>
//                 <input
//                   type="number"
//                   placeholder="Min years"
//                   value={localFilters.years_in_current_role_min}
//                   onChange={(e) => updateFilter('years_in_current_role_min', e.target.value)}
//                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">Years in Role Max</label>
//                 <input
//                   type="number"
//                   placeholder="Max years"
//                   value={localFilters.years_in_current_role_max}
//                   onChange={(e) => updateFilter('years_in_current_role_max', e.target.value)}
//                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//                 />
//               </div>
//             </div>

//             <EnhancedFilterDropdown
//               title="LinkedIn Connections"
//               options={connectionRanges}
//               value={localFilters.linkedin_connections_min}
//               onChange={(value) => updateFilter('linkedin_connections_min', value)}
//               icon={Users}
//               color="green"
//               isMulti={false}
//               isOpen={openDropdown === 'connections'}
//               onToggle={handleToggleDropdown}
//               dropdownId="connections"
//             />
//           </div>
//         </CollapsibleFilterSection>

//         {/* 3) Employment History Section */}
//         <CollapsibleFilterSection
//           title="Employment History"
//           icon={Calendar}
//           isOpen={openSections.employmentHistory}
//           onToggle={() => toggleSection('employmentHistory')}
//           color="purple"
//         >
//           <div className="space-y-3">
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Previous Company</label>
//               <input
//                 type="text"
//                 placeholder="Previous employer"
//                 value={localFilters.previous_company}
//                 onChange={(e) => updateFilter('previous_company', e.target.value)}
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//               />
//             </div>
            
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Previous Role</label>
//               <input
//                 type="text"
//                 placeholder="Previous job title"
//                 value={localFilters.previous_role}
//                 onChange={(e) => updateFilter('previous_role', e.target.value)}
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//               />
//             </div>
//           </div>
//         </CollapsibleFilterSection>

//         {/* 4) Location Section */}
//         <CollapsibleFilterSection
//           title="Location"
//           icon={MapPinned}
//           isOpen={openSections.location}
//           onToggle={() => toggleSection('location')}
//           color="orange"
//         >
//           <div className="space-y-3">
//             <EnhancedFilterDropdown
//               title="Country"
//               options={countries}
//               value={localFilters.country}
//               onChange={(value) => updateFilter('country', value)}
//               icon={Globe2}
//               color="orange"
//               searchable={true}
//               isMulti={true}
//               isOpen={openDropdown === 'country'}
//               onToggle={handleToggleDropdown}
//               dropdownId="country"
//             />

//             <EnhancedFilterDropdown
//               title="State"
//               options={states}
//               value={localFilters.state}
//               onChange={(value) => updateFilter('state', value)}
//               icon={Map}
//               color="orange"
//               searchable={true}
//               isMulti={true}
//               isOpen={openDropdown === 'state'}
//               onToggle={handleToggleDropdown}
//               dropdownId="state"
//             />

//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">City</label>
//                 <input
//                   type="text"
//                   placeholder="Enter city"
//                   value={localFilters.city}
//                   onChange={(e) => updateFilter('city', e.target.value)}
//                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">ZIP Code</label>
//                 <input
//                   type="text"
//                   placeholder="ZIP code"
//                   value={localFilters.zip_code}
//                   onChange={(e) => updateFilter('zip_code', e.target.value)}
//                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//                 />
//               </div>
//             </div>
//           </div>
//         </CollapsibleFilterSection>

//         {/* 5) Company-Level Section */}
//         <CollapsibleFilterSection
//           title="Company-Level"
//           icon={Building2}
//           isOpen={openSections.companyLevel}
//           onToggle={() => toggleSection('companyLevel')}
//           color="cyan"
//         >
//           <div className="space-y-3">
//             <EnhancedFilterDropdown
//               title="Company Industry"
//               options={industries}
//               value={localFilters.company_industry}
//               onChange={(value) => updateFilter('company_industry', value)}
//               icon={Building2}
//               color="cyan"
//               searchable={true}
//               isMulti={true}
//               isOpen={openDropdown === 'company_industry'}
//               onToggle={handleToggleDropdown}
//               dropdownId="company_industry"
//             />

//             <EnhancedFilterDropdown
//               title="Company Country"
//               options={countries}
//               value={localFilters.company_country}
//               onChange={(value) => updateFilter('company_country', value)}
//               icon={Globe2}
//               color="cyan"
//               searchable={true}
//               isMulti={true}
//               isOpen={openDropdown === 'company_country'}
//               onToggle={handleToggleDropdown}
//               dropdownId="company_country"
//             />

//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Employee Size Min</label>
//               <input
//                 type="number"
//                 placeholder="Minimum employees"
//                 value={localFilters.employee_size_min}
//                 onChange={(e) => updateFilter('employee_size_min', e.target.value)}
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
//               />
//             </div>

//             <EnhancedFilterDropdown
//               title="Ownership Type"
//               options={ownershipTypes}
//               value={localFilters.ownership_type}
//               onChange={(value) => updateFilter('ownership_type', value)}
//               icon={Shield}
//               color="cyan"
//               isMulti={true}
//               isOpen={openDropdown === 'ownership_type'}
//               onToggle={handleToggleDropdown}
//               dropdownId="ownership_type"
//             />
//           </div>
//         </CollapsibleFilterSection>
//       </div>

//       <button
//         onClick={handleApply}
//         className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 font-medium flex items-center justify-center gap-2 shadow-lg shadow-green-500/25 mt-4"
//       >
//         <Filter size={16} />
//         Apply Filters
//       </button>
//     </div>
//   );
// };

// // Add the missing History icon component
// const History = (props) => (
//   <svg
//     {...props}
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
//     <path d="M3 3v5h5" />
//     <path d="M12 7v5l4 2" />
//   </svg>
// );

// // Horizontal Scrollable Table Component with Selection
// const ScrollableTable = ({ 
//   children, 
//   onScrollLeft, 
//   onScrollRight, 
//   canScrollLeft, 
//   canScrollRight,
//   selectedCount,
//   totalCount,
//   onSelectAll,
//   allSelected,
//   onClearSelection,
//   onSaveSelected,
//   onExportSelected
// }) => {
//   return (
//     <div className="relative">
//       {/* Selection Actions Bar */}
//       {selectedCount > 0 && (
//         <div className="absolute top-0 left-0 right-0 bg-blue-50 border border-blue-200 rounded-t-lg p-3 z-30 flex items-center justify-between">
//           <div className="flex items-center gap-4">
//             <span className="text-blue-700 font-medium">
//               {selectedCount} of {totalCount} selected
//             </span>
//             <button
//               onClick={onClearSelection}
//               className="text-blue-600 hover:text-blue-800 text-sm font-medium"
//             >
//               Clear selection
//             </button>
//           </div>
//           <div className="flex items-center gap-2">
//             <button 
//               onClick={onSaveSelected}
//               className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
//             >
//               <Bookmark size={14} />
//               Save Selected
//             </button>
//             <button 
//               onClick={onExportSelected}
//               className="px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition flex items-center gap-2"
//             >
//               <Download size={14} />
//               Export Selected
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Left Scroll Button */}
//       {canScrollLeft && (
//         <button
//           onClick={onScrollLeft}
//           className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white border border-gray-300 rounded-full p-2 shadow-lg hover:bg-gray-50 transition-all"
//           style={{ top: selectedCount > 0 ? 'calc(50% + 20px)' : '50%' }}
//         >
//           <ChevronLeft size={16} className="text-gray-600" />
//         </button>
//       )}
      
//       {/* Right Scroll Button */}
//       {canScrollRight && (
//         <button
//           onClick={onScrollRight}
//           className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white border border-gray-300 rounded-full p-2 shadow-lg hover:bg-gray-50 transition-all"
//           style={{ top: selectedCount > 0 ? 'calc(50% + 20px)' : '50%' }}
//         >
//           <ChevronRight size={16} className="text-gray-600" />
//         </button>
//       )}
      
//       <div 
//         className={`overflow-x-auto scrollbar-hide ${selectedCount > 0 ? 'pt-16' : ''}`}
//         style={{ marginTop: selectedCount > 0 ? '0' : '0' }}
//       >
//         {children}
//       </div>
//     </div>
//   );
// };

// // Simple Sidebar Component
// const SidebarUser = ({ activeView, setActiveView, handleLogout, isSidebarOpen, toggleSidebar }) => {
//   const menuItems = [
//     { id: 'dashboard', label: 'Home', icon: Home },
//     { id: 'company', label: 'Company Search', icon: Building2 },
//     { id: 'people', label: 'People Search', icon: Users },
//     { id: 'saved-search', label: 'Saved Search', icon: Bookmark },
//     { id: 'exports', label: 'Exports', icon: Download },
//     { id: 'settings', label: 'Settings', icon: Settings },
//   ];

//   const handleMenuItemClick = (itemId) => {
//     setActiveView(itemId);
//     if (itemId === 'company' || itemId === 'people') {
//       toggleSidebar(false);
//     }
//   };

//   return (
//     <>
//       {/* Mobile Overlay */}
//       {isSidebarOpen && (
//         <div 
//           className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
//           onClick={() => toggleSidebar(false)}
//         />
//       )}

//       {/* Sidebar */}
//       <aside className={`
//         fixed h-full bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg flex flex-col z-50
//         transition-all duration-300 ease-in-out
//         ${isSidebarOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full lg:translate-x-0 lg:w-20'}
//       `}>
//         {/* Header */}
//         <div className="px-6 py-4 border-b border-blue-200 flex items-center justify-between">
//           {isSidebarOpen ? (
//             <>
//               <img src="/image.png" alt="Company Logo" className="h-30 w-30 mb-2" />
//               <button 
//                 onClick={() => toggleSidebar(false)}
//                 className="lg:hidden p-2 hover:bg-white rounded-md transition"
//               >
//                 <X size={20} className="text-gray-600" />
//               </button>
//             </>
//           ) : (
//             <div className="w-full flex justify-center">
//               <button 
//                 onClick={() => toggleSidebar(true)}
//                 className="p-2 hover:bg-white rounded-md transition"
//               >
//                 <Menu size={20} className="text-gray-600" />
//               </button>
//             </div>
//           )}
//         </div>
        
//         {/* Navigation */}
//         <nav className="flex-1 p-4 space-y-2">
//           {menuItems.map((item) => {
//             const Icon = item.icon;
//             return (
//               <button
//                 key={item.id}
//                 onClick={() => handleMenuItemClick(item.id)}
//                 className={`flex items-center gap-3 px-3 py-2 w-full rounded-md transition ${
//                   activeView === item.id
//                     ? 'bg-white text-blue-600 shadow-sm border border-blue-200'
//                     : 'text-gray-700 hover:bg-white hover:text-blue-600 hover:shadow-sm'
//                 } ${!isSidebarOpen ? 'justify-center' : ''}`}
//                 title={!isSidebarOpen ? item.label : ''}
//               >
//                 <Icon size={18} />
//                 {isSidebarOpen && item.label}
//               </button>
//             );
//           })}
//         </nav>
        
//         {/* Logout */}
//         <div className="p-4 border-t border-blue-200">
//           <button
//             onClick={handleLogout}
//             className={`flex items-center gap-3 px-3 py-2 w-full rounded-md text-red-600 hover:bg-white hover:shadow-sm transition ${
//               !isSidebarOpen ? 'justify-center' : ''
//             }`}
//             title={!isSidebarOpen ? 'Logout' : ''}
//           >
//             <LogOut size={18} />
//             {isSidebarOpen && 'Logout'}
//           </button>
//         </div>
//       </aside>
//     </>
//   );
// };

// // Dashboard View Component
// const DashboardView = ({ setActiveView }) => {
//   const stats = [
//     { 
//       title: 'Total Companies', 
//       value: '2.4M', 
//       change: '+12.4%', 
//       icon: Building2, 
//       color: colorScheme.primary,
//       iconColor: 'text-blue-600'
//     },
//     { 
//       title: 'Active Contacts', 
//       value: '184K', 
//       change: '+8.2%', 
//       icon: Users, 
//       color: colorScheme.success,
//       iconColor: 'text-green-600'
//     },
//     { 
//       title: 'Saved Lists', 
//       value: '24', 
//       change: '+3.1%', 
//       icon: Bookmark, 
//       color: colorScheme.secondary,
//       iconColor: 'text-purple-600'
//     },
//     { 
//       title: 'Exports Used', 
//       value: '156/200', 
//       change: '78%', 
//       icon: Download, 
//       color: colorScheme.warning,
//       iconColor: 'text-orange-600'
//     }
//   ];

//   const recentActivities = [
//     { action: 'Company Search', details: 'Technology sector in California', time: '2 min ago', icon: Search },
//     { action: 'List Created', details: 'Enterprise Companies Q4', time: '1 hour ago', icon: List },
//     { action: 'Export Completed', details: '500 companies exported', time: '3 hours ago', icon: Download },
//     { action: 'Contact Saved', details: 'Added to Sales Prospects', time: '5 hours ago', icon: Bookmark }
//   ];

//   const quickActions = [
//     { label: 'New Company Search', icon: Building2, view: 'company', color: colorScheme.primary },
//     { label: 'Find People', icon: Users, view: 'people', color: colorScheme.success },
//     { label: 'Create List', icon: List, view: 'saved-search', color: colorScheme.secondary },
//     { label: 'Generate Export', icon: Download, view: 'exports', color: colorScheme.warning }
//   ];

//   return (
//     <div className="space-y-6">
//       {/* Welcome Banner */}
//       <div className={`${colorScheme.primary} rounded-2xl p-6 text-gray-800 border border-blue-200`}>
//         <div className="flex flex-col lg:flex-row lg:items-center justify-between">
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome back, John!</h1>
//             <p className="text-gray-600">Ready to discover your next business opportunity? You have 156 new company matches.</p>
//           </div>
//           <button className="mt-4 lg:mt-0 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:shadow-md transition-all transform hover:scale-105 border border-blue-200">
//             View New Matches
//           </button>
//         </div>
//       </div>

//       {/* Stats Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {stats.map((stat, index) => {
//           const Icon = stat.icon;
//           return (
//             <div key={index} className={`${stat.color} rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow`}>
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
//                   <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
//                   <p className="text-green-600 text-sm font-medium mt-1">{stat.change}</p>
//                 </div>
//                 <div className="p-3 rounded-xl bg-white bg-opacity-50">
//                   <Icon size={24} className={stat.iconColor} />
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Quick Actions */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//         {quickActions.map((action, index) => {
//           const Icon = action.icon;
//           return (
//             <button
//               key={index}
//               onClick={() => setActiveView(action.view)}
//               className={`${action.color} text-gray-800 p-4 rounded-xl transition-all transform hover:scale-105 flex items-center gap-3 border border-gray-200 hover:shadow-md`}
//             >
//               <Icon size={20} />
//               <span className="font-medium text-sm">{action.label}</span>
//             </button>
//           );
//         })}
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Recent Activity */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
//             <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
//           </div>
//           <div className="space-y-4">
//             {recentActivities.map((activity, index) => {
//               const Icon = activity.icon;
//               return (
//                 <div key={index} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition border border-gray-100">
//                   <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
//                     <Icon size={18} className="text-blue-600" />
//                   </div>
//                   <div className="flex-1">
//                     <p className="font-medium text-gray-900">{activity.action}</p>
//                     <p className="text-sm text-gray-600">{activity.details}</p>
//                   </div>
//                   <span className="text-xs text-gray-500">{activity.time}</span>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Performance Metrics */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//           <h3 className="text-lg font-semibold text-gray-900 mb-6">Search Performance</h3>
//           <div className="space-y-4">
//             <div>
//               <div className="flex justify-between text-sm text-gray-600 mb-2">
//                 <span>Search Accuracy</span>
//                 <span>94%</span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div className="bg-green-500 h-2 rounded-full" style={{ width: '94%' }}></div>
//               </div>
//             </div>
//             <div>
//               <div className="flex justify-between text-sm text-gray-600 mb-2">
//                 <span>Data Coverage</span>
//                 <span>87%</span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div className="bg-blue-500 h-2 rounded-full" style={{ width: '87%' }}></div>
//               </div>
//             </div>
//             <div>
//               <div className="flex justify-between text-sm text-gray-600 mb-2">
//                 <span>Export Success</span>
//                 <span>98%</span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div className="bg-purple-500 h-2 rounded-full" style={{ width: '98%' }}></div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Enhanced Company Search View with All Fields and Excel-like Design
// const CompanySearchView = ({ setActiveView, toggleSidebar }) => {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [filters, setFilters] = useState({
//     // Basic Info
//     company_name: '',
//     website: '',
//     hq: '',
    
//     // Industry
//     industry: [],
//     sub_industry: [],
//     industry_served: [],
//     specialization: [],
//     sic_codes: [],
//     naics: [],
    
//     // Size & Scale
//     linkedin_employees_min: '',
//     linkedin_employees_max: '',
//     employee_size_min: '',
//     employee_size_max: '',
    
//     // Company Type & Ownership
//     ownership_type: [],
//     product_based: '',
//     founded_year_min: '',
//     founded_year_max: '',
    
//     // Geography
//     company_country: [],
//     company_state: [],
//     company_city: '',
//     company_postal_code: '',
//     locations_details: '',
    
//     // Social Media Presence
//     company_linkedin_url: '',
    
//     // Associated Info
//     associated_names: '',
//     associated_websites: ''
//   });
//   const [searchResults, setSearchResults] = useState([]);
//   const [isSearching, setIsSearching] = useState(false);
//   const [activeFilters, setActiveFilters] = useState([]);
//   const [showFilters, setShowFilters] = useState(false);
//   const [hasSearched, setHasSearched] = useState(false);
//   const [scrollPosition, setScrollPosition] = useState(0);
//   const [selectedCompanies, setSelectedCompanies] = useState(new Set());
//   const [selectAll, setSelectAll] = useState(false);
//   const [showSaveSuccess, setShowSaveSuccess] = useState(false);
//   const [showExportSuccess, setShowExportSuccess] = useState(false);
//   const [showExportModal, setShowExportModal] = useState(false);
//   const [saveCount, setSaveCount] = useState(0);
//   const [exportCount, setExportCount] = useState(0);
//   const [exportFileName, setExportFileName] = useState('');

//   const dummyCompanies = [
//     {
//       id: 1,
//       website: 'techcorp.com',
//       company_name: 'TechCorp Innovations',
//       sub_industry: 'SaaS',
//       industry: 'Technology',
//       founded_year: 2015,
//       company_city: 'San Francisco',
//       company_state: 'California',
//       company_postal_code: '94105',
//       company_country: 'United States',
//       company_linkedin_url: 'linkedin.com/company/techcorp',
//       twitter_url: 'twitter.com/techcorp',
//       facebook_url: 'facebook.com/techcorp',
//       number_of_locations: 3,
//       locations_details: 'SF, NYC, Austin',
//       sic_codes: '7372',
//       naics: '511210',
//       hq: 'San Francisco, CA',
//       associated_websites: 'techcorp.io, techcorp.ai',
//       associated_names: 'TechCorp, TechCorp AI',
//       technology_spent: '$2.5M',
//       web_technology_spent: '$500K',
//       tech_stack: 'React, Node.js, AWS, Python',
//       ownership_type: 'Private',
//       last_updated: '2024-01-15',
//       product_based: 'SaaS Platform',
//       industry_served: 'Enterprise',
//       specialization: 'AI Solutions',
//       linkedin_employees: 245,
//       actual_employee_size: 250
//     },
//     {
//       id: 2,
//       website: 'healthplus.com',
//       company_name: 'HealthPlus Systems',
//       sub_industry: 'HealthTech',
//       industry: 'Healthcare',
//       founded_year: 2018,
//       company_city: 'Boston',
//       company_state: 'Massachusetts',
//       company_postal_code: '02108',
//       company_country: 'United States',
//       company_linkedin_url: 'linkedin.com/company/healthplus',
//       twitter_url: 'twitter.com/healthplus',
//       facebook_url: 'facebook.com/healthplus',
//       number_of_locations: 2,
//       locations_details: 'Boston, Chicago',
//       sic_codes: '8011',
//       naics: '621111',
//       hq: 'Boston, MA',
//       associated_websites: 'healthplus.ai',
//       associated_names: 'HealthPlus AI',
//       technology_spent: '$1.8M',
//       web_technology_spent: '$300K',
//       tech_stack: 'React Native, Python, Azure',
//       ownership_type: 'Private',
//       last_updated: '2024-01-10',
//       product_based: 'Healthcare Platform',
//       industry_served: 'Healthcare',
//       specialization: 'Digital Health',
//       linkedin_employees: 148,
//       actual_employee_size: 150
//     },
//     {
//       id: 3,
//       website: 'finsecure.com',
//       company_name: 'FinSecure Solutions',
//       sub_industry: 'FinTech',
//       industry: 'Finance',
//       founded_year: 2020,
//       company_city: 'New York',
//       company_state: 'New York',
//       company_postal_code: '10001',
//       company_country: 'United States',
//       company_linkedin_url: 'linkedin.com/company/finsecure',
//       twitter_url: 'twitter.com/finsecure',
//       facebook_url: 'facebook.com/finsecure',
//       number_of_locations: 1,
//       locations_details: 'New York',
//       sic_codes: '6211',
//       naics: '522320',
//       hq: 'New York, NY',
//       associated_websites: 'finsecure.ai',
//       associated_names: 'FinSecure AI',
//       technology_spent: '$1.2M',
//       web_technology_spent: '$250K',
//       tech_stack: 'Vue.js, Java, GCP',
//       ownership_type: 'VC-backed',
//       last_updated: '2024-01-08',
//       product_based: 'Financial Security',
//       industry_served: 'Banking',
//       specialization: 'Security Solutions',
//       linkedin_employees: 78,
//       actual_employee_size: 80
//     }
//   ];

//   // Selection handlers
//   const handleSelectCompany = (companyId) => {
//     const newSelected = new Set(selectedCompanies);
//     if (newSelected.has(companyId)) {
//       newSelected.delete(companyId);
//     } else {
//       newSelected.add(companyId);
//     }
//     setSelectedCompanies(newSelected);
//     setSelectAll(newSelected.size === searchResults.length);
//   };

//   const handleSelectAll = () => {
//     if (selectAll) {
//       setSelectedCompanies(new Set());
//     } else {
//       const allIds = new Set(searchResults.map(company => company.id));
//       setSelectedCompanies(allIds);
//     }
//     setSelectAll(!selectAll);
//   };

//   const handleClearSelection = () => {
//     setSelectedCompanies(new Set());
//     setSelectAll(false);
//   };

//   // Save selected companies
//   const handleSaveSelected = () => {
//     const selectedCompanyData = searchResults.filter(company => 
//       selectedCompanies.has(company.id)
//     );
    
//     console.log('Saving selected companies:', selectedCompanyData);
//     setSaveCount(selectedCompanyData.length);
//     setShowSaveSuccess(true);
//   };

//   // Export selected companies
//   const handleExportSelected = () => {
//     const selectedCompanyData = searchResults.filter(company => 
//       selectedCompanies.has(company.id)
//     );
    
//     if (selectedCompanyData.length === 0) {
//       alert('Please select at least one company to export');
//       return;
//     }
    
//     setExportCount(selectedCompanyData.length);
//     setShowExportModal(true);
//   };

//   // Handle actual export with file name
//   const handleExport = (fileName, includeHeaders, exportData) => {
//     const selectedCompanyData = exportData || searchResults.filter(company => 
//       selectedCompanies.has(company.id)
//     );

//     // Convert to CSV
//     const headers = includeHeaders ? Object.keys(selectedCompanyData[0]).join(',') + '\n' : '';
//     const csvData = selectedCompanyData.map(company => 
//       Object.values(company).map(value => 
//         typeof value === 'string' && value.includes(',') ? `"${value}"` : value
//       ).join(',')
//     ).join('\n');
    
//     const csvContent = headers + csvData;
    
//     // Create and download file
//     const blob = new Blob([csvContent], { type: 'text/csv' });
//     const url = window.URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = fileName;
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     window.URL.revokeObjectURL(url);
    
//     // Save to exports history
//     const exportRecord = {
//       id: Date.now(),
//       searchType: 'Company',
//       team: 'Nihal Ahmed',
//       records: selectedCompanyData.length,
//       search: `Selected ${selectedCompanyData.length} companies`,
//       lastModified: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
//       file: fileName,
//       action: '...'
//     };
    
//     // Save to localStorage for exports page
//     const existingExports = JSON.parse(localStorage.getItem('userExports') || '[]');
//     existingExports.unshift(exportRecord);
//     localStorage.setItem('userExports', JSON.stringify(existingExports));
    
//     setExportFileName(fileName);
//     setShowExportSuccess(true);
//     setSelectedCompanies(new Set());
//     setSelectAll(false);
//   };

//   const handleSearch = () => {
//     setIsSearching(true);
//     setHasSearched(true);
//     setTimeout(() => {
//       setSearchResults(dummyCompanies);
//       setIsSearching(false);
//       // Clear selection when new search is performed
//       setSelectedCompanies(new Set());
//       setSelectAll(false);
//       // Scroll to results
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }, 2000);
//   };

//   const handleApplyFilters = (newFilters) => {
//     const active = Object.entries(newFilters)
//       .filter(([key, value]) => {
//         if (Array.isArray(value)) {
//           return value.length > 0;
//         }
//         return value && value.length > 0;
//       })
//       .map(([key, value]) => ({ key, value }));
//     setActiveFilters(active);
//     handleSearch();
//   };

//   const removeFilter = (filterKey) => {
//     const newFilters = { ...filters, [filterKey]: Array.isArray(filters[filterKey]) ? [] : '' };
//     setFilters(newFilters);
//     handleApplyFilters(newFilters);
//   };

//   const scrollTable = (direction) => {
//     const table = document.getElementById('company-table');
//     if (table) {
//       const scrollAmount = 300;
//       const newPosition = direction === 'left' 
//         ? Math.max(0, scrollPosition - scrollAmount)
//         : scrollPosition + scrollAmount;
      
//       table.scrollLeft = newPosition;
//       setScrollPosition(newPosition);
//     }
//   };

//   const canScrollLeft = scrollPosition > 0;
//   const canScrollRight = scrollPosition < 1000;

//   // Social Media Icons Component
//   const SocialMediaIcons = ({ company }) => (
//     <div className="flex items-center gap-2">
//       {company.company_linkedin_url && (
//         <a href={`https://${company.company_linkedin_url}`} target="_blank" rel="noopener noreferrer" 
//            className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200" title="LinkedIn">
//           <LinkedIn size={14} />
//         </a>
//       )}
//       {company.twitter_url && (
//         <a href={`https://${company.twitter_url}`} target="_blank" rel="noopener noreferrer"
//            className="p-1.5 bg-blue-400 text-white rounded hover:bg-blue-500 transition" title="Twitter">
//           <Twitter size={14} />
//         </a>
//       )}
//       {company.facebook_url && (
//         <a href={`https://${company.facebook_url}`} target="_blank" rel="noopener noreferrer"
//            className="p-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition" title="Facebook">
//           <Facebook size={14} />
//         </a>
//       )}
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
//       {/* Export Modal */}
//       <ExportModal
//         isOpen={showExportModal}
//         onClose={() => setShowExportModal(false)}
//         selectedCount={selectedCompanies.size}
//         type="companies"
//         onExport={handleExport}
//         exportData={searchResults.filter(company => selectedCompanies.has(company.id))}
//       />

//       {/* Success Popups */}
//       <SuccessPopup
//         isOpen={showSaveSuccess}
//         onClose={() => setShowSaveSuccess(false)}
//         title="Save Successful"
//         message={`Successfully saved ${saveCount} companies to your contacts!`}
//         action="OK"
//         onAction={() => setShowSaveSuccess(false)}
//       />

//       <ExportSuccessPopup
//         isOpen={showExportSuccess}
//         onClose={() => setShowExportSuccess(false)}
//         count={exportCount}
//         fileName={exportFileName}
//         type="companies"
//       />

//       {/* Mobile Header */}
//       <div className="lg:hidden fixed top-0 left-0 right-0 bg-white shadow-lg z-30 p-4 border-b border-gray-200">
//         <div className="flex items-center justify-between">
//           <button
//             onClick={() => toggleSidebar(true)}
//             className="p-2 hover:bg-gray-100 rounded-lg transition"
//           >
//             <Menu size={20} className="text-gray-600" />
//           </button>
//           <div class="w-full text-left mb-8">
//             <h1 class="inline-block text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
//                 Company Search
//             </h1>
//         </div>


//           <div className="flex items-center gap-2">
//             <button
//               onClick={() => setShowFilters(!showFilters)}
//               className="p-2 hover:bg-gray-100 rounded-lg transition lg:hidden"
//             >
//               <Filter size={20} className="text-gray-600" />
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="pt-16 lg:pt-0 flex flex-col lg:flex-row">
//         {/* Mobile Filters Overlay */}
//         {showFilters && (
//           <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40">
//             <div className="absolute right-0 top-0 h-full w-80 bg-white overflow-y-auto p-6">
//               <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-lg font-semibold">Filters</h3>
//                 <button
//                   onClick={() => setShowFilters(false)}
//                   className="p-2 hover:bg-gray-100 rounded-lg"
//                 >
//                   <X size={20} />
//                 </button>
//               </div>
//               <CompanySearchFilters 
//                 filters={filters}
//                 setFilters={setFilters}
//                 onApplyFilters={(newFilters) => {
//                   handleApplyFilters(newFilters);
//                   setShowFilters(false);
//                 }}
//               />
//             </div>
//           </div>
//         )}

//         {/* Left Sidebar Filters - Desktop */}
//         <div className="w-full lg:w-80 bg-white border-b lg:border-r border-gray-200 p-4 lg:block lg:overflow-y-auto lg:h-[calc(100vh-2rem)] lg:sticky lg:top-4">
//           <div className="lg:sticky lg:top-4">
//             <CompanySearchFilters 
//               filters={filters}
//               setFilters={setFilters}
//               onApplyFilters={handleApplyFilters}
//             />
//           </div>
//         </div>
        
//         {/* Main Content Area */}
//         <div className="flex-1 min-w-0">
//           {/* Search Header */}
//           <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
//             <div className="max-w-4xl mxauto px-0.1 sm:px-0.5 lg:px-0.5 py-0.75">
//               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
//                 <div className="flex-1 flex flex-col items-start text-left">
//   <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//     Company Search
//   </h1>
//   <p className="text-gray-600">
//     Discover companies that match your investment 
//   </p>
// </div>

                
//                 {/* Main Search Bar */}
//                 <div className="flex-1 max-w-2xl">
//                   <div className="relative">
//                     <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
//                     <input
//                       type="text"
//                       placeholder="Search companies by name, industry, location..."
//                       value={searchQuery}
//                       onChange={(e) => setSearchQuery(e.target.value)}
//                       className="w-full pl-10 pr-32 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm"
//                     />
//                     <button
//                       onClick={handleSearch}
//                       disabled={isSearching}
//                       className="absolute right-1 top-1 px-4 py-1.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm rounded-lg hover:from-blue-700 hover:to-blue-800 transition flex items-center gap-1 disabled:opacity-50 shadow-lg shadow-blue-500/25"
//                     >
//                       {isSearching ? (
//                         <div className="animate-spin rounded-full h-3 w-3 border-2 border-white border-t-transparent"></div>
//                       ) : (
//                         <Search size={14} />
//                       )}
//                       Search
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Active Filters */}
//               {activeFilters.length > 0 && (
//                 <div className="mt-4 flex flex-wrap gap-2">
//                   {activeFilters.map((filter, index) => (
//                     <div
//                       key={index}
//                       className="flex items-center gap-1 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 px-3 py-1.5 rounded-full text-sm border border-blue-200"
//                     >
//                       <span className="font-medium">
//                         {filter.key}: {Array.isArray(filter.value) ? filter.value.join(', ') : filter.value}
//                       </span>
//                       <button
//                         onClick={() => removeFilter(filter.key)}
//                         className="hover:text-blue-900 transition ml-1"
//                       >
//                         <X size={14} />
//                       </button>
//                     </div>
//                   ))}
//                   <button
//                     onClick={() => {
//                       const resetFilters = Object.keys(filters).reduce((acc, key) => {
//                         acc[key] = Array.isArray(filters[key]) ? [] : '';
//                         return acc;
//                       }, {});
//                       setFilters(resetFilters);
//                       setActiveFilters([]);
//                     }}
//                     className="text-sm text-gray-600 hover:text-gray-800 transition px-3 py-1.5"
//                   >
//                     Clear All
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Results Container */}
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//             {/* Compact Row Format Results */}
//             {searchResults.length > 0 && (
//               <div className="space-y-6">
//                 <div className="flex items-center justify-between">
//                   <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
//                     <Building2 size={24} className="text-blue-600" />
//                     Found {searchResults.length} Companies
//                   </h3>
                  
//                 </div>

//                 {/* Excel-like Table Design */}
//                 <div className="bg-white rounded-lg border border-gray-300 overflow-hidden shadow-sm">
//                   <ScrollableTable
//                     onScrollLeft={() => scrollTable('left')}
//                     onScrollRight={() => scrollTable('right')}
//                     canScrollLeft={canScrollLeft}
//                     canScrollRight={canScrollRight}
//                     selectedCount={selectedCompanies.size}
//                     totalCount={searchResults.length}
//                     onSelectAll={handleSelectAll}
//                     allSelected={selectAll}
//                     onClearSelection={handleClearSelection}
//                     onSaveSelected={handleSaveSelected}
//                     onExportSelected={handleExportSelected}
//                   >
//                     <table id="company-table" className="w-full min-w-max" style={{ width: '80%' }}>
//                       <thead>
//                         <tr className="bg-gray-50 border-b border-gray-300">
//                           {/* Selection Column */}
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 sticky left-0 bg-gray-50 z-20 min-w-[50px]">
//                             <div className="flex items-center">
//                               <input
//                                 type="checkbox"
//                                 checked={selectAll}
//                                 onChange={handleSelectAll}
//                                 className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                               />
//                             </div>
//                           </th>
//                           {/* Fixed First Column - Company Info */}
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 sticky left-[50px] bg-gray-50 z-20 min-w-[200px]">
//                             Company Info
//                           </th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Sub Industry</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Industry</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Founded Year</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Company City</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Company State</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Company Postal Code</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Company Country</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Social Media</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Locations</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">SIC Codes</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">NAICS</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">HQ</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Associated Websites</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Associated Names</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Tech Spend</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Web Tech Spend</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Tech Stack</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Ownership</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Last Updated</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Product Based</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Industry Served</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Specialization</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">LinkedIn Employees</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Actual Employees</th>
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
//                         </tr>
//                       </thead>
//                       <tbody className="divide-y divide-gray-300">
//                         {searchResults.map((company, index) => (
//                           <tr 
//                             key={company.id} 
//                             className={`hover:bg-gray-50 transition-colors ${
//                               selectedCompanies.has(company.id) ? 'bg-blue-50' : ''
//                             }`}
//                           >
//                             {/* Selection Checkbox */}
//                             <td className="px-3 py-2 border-r border-gray-300 sticky left-0 bg-white z-10">
//                               <input
//                                 type="checkbox"
//                                 checked={selectedCompanies.has(company.id)}
//                                 onChange={() => handleSelectCompany(company.id)}
//                                 className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                               />
//                             </td>
//                             {/* Fixed First Column - Company Info */}
//                             <td className="px-3 py-2 border-r border-gray-300 sticky left-[50px] bg-white z-10 min-w-[200px]">
//                               <div className="flex items-center gap-3">
//                                 <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">
//                                   {company.website.split('.')[0].charAt(0).toUpperCase()}
//                                 </div>
//                                 <div className="flex-1 min-w-0">
//                                   <div className="font-semibold text-gray-900 truncate" title={company.company_name}>
//                                     {company.company_name}
//                                   </div>
//                                   <a href={`https://${company.website}`} target="_blank" rel="noopener noreferrer" 
//                                      className="text-blue-600 hover:underline text-sm truncate block" title={company.website}>
//                                     {company.website}
//                                   </a>
//                                 </div>
//                               </div>
//                             </td>

//                             {/* Sub Industry */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               {company.sub_industry}
//                             </td>

//                             {/* Industry */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               {company.industry}
//                             </td>

//                             {/* Founded Year */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               {company.founded_year}
//                             </td>

//                             {/* Company City */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               {company.company_city}
//                             </td>

//                             {/* Company State */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               {company.company_state}
//                             </td>

//                             {/* Company Postal Code */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               {company.company_postal_code}
//                             </td>

//                             {/* Company Country */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               {company.company_country}
//                             </td>

//                             {/* Social Media - All in one cell */}
//                             <td className="px-3 py-2 border-r border-gray-300">
//                               <SocialMediaIcons company={company} />
//                             </td>

//                             {/* Locations */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               <div>
//                                 <span className="font-medium">{company.number_of_locations}</span>
//                                 <div className="text-xs text-gray-500">{company.locations_details}</div>
//                               </div>
//                             </td>

//                             {/* SIC Codes */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               {company.sic_codes}
//                             </td>

//                             {/* NAICS */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               {company.naics}
//                             </td>

//                             {/* HQ */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               {company.hq}
//                             </td>

//                             {/* Associated Websites */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               {company.associated_websites}
//                             </td>

//                             {/* Associated Names */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               {company.associated_names}
//                             </td>

//                             {/* Technology Spend */}
//                             <td className="px-3 py-2 text-sm text-green-600 font-medium border-r border-gray-300">
//                               {company.technology_spent}
//                             </td>

//                             {/* Web Technology Spend */}
//                             <td className="px-3 py-2 text-sm text-green-600 border-r border-gray-300">
//                               {company.web_technology_spent}
//                             </td>

//                             {/* Tech Stack */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               {company.tech_stack}
//                             </td>

//                             {/* Ownership Type */}
//                             <td className="px-3 py-2 text-sm border-r border-gray-300">
//                               <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
//                                 company.ownership_type === 'Public' ? 'bg-green-100 text-green-800' :
//                                 company.ownership_type === 'Private' ? 'bg-blue-100 text-blue-800' :
//                                 'bg-purple-100 text-purple-800'
//                               }`}>
//                                 {company.ownership_type}
//                               </span>
//                             </td>

//                             {/* Last Updated */}
//                             <td className="px-3 py-2 text-sm text-gray-500 border-r border-gray-300">
//                               {company.last_updated}
//                             </td>

//                             {/* Product Based */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               {company.product_based}
//                             </td>

//                             {/* Industry Served */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               {company.industry_served}
//                             </td>

//                             {/* Specialization */}
//                             <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//                               {company.specialization}
//                             </td>

//                             {/* LinkedIn Employees */}
//                             <td className="px-3 py-2 text-sm text-gray-900 border-r border-gray-300">
//                               {company.linkedin_employees}
//                             </td>

//                             {/* Actual Employees */}
//                             <td className="px-3 py-2 text-sm font-semibold text-gray-900 border-r border-gray-300">
//                               {company.actual_employee_size}
//                             </td>

//                             {/* Actions */}
//                             <td className="px-3 py-2 text-sm">
//                               <div className="flex items-center gap-1">
//                                 <button className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200">
//                                   <Eye size={14} />
//                                 </button>
//                                 <button className="p-1.5 bg-green-50 text-green-600 rounded hover:bg-green-100 transition border border-green-200">
//                                   <Bookmark size={14} />
//                                 </button>
//                                 <button className="p-1.5 bg-purple-50 text-purple-600 rounded hover:bg-purple-100 transition border border-purple-200">
//                                   <Share2 size={14} />
//                                 </button>
//                               </div>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </ScrollableTable>

//                   {/* Table Footer */}
//                   <div className="px-6 py-4 border-t border-gray-300 bg-gray-50 flex items-center justify-between">
//                     <div className="text-sm text-gray-600">
//                       Showing {searchResults.length} of 2.4M companies
//                       {selectedCompanies.size > 0 && (
//                         <span className="ml-2 text-blue-600 font-medium">
//                           ({selectedCompanies.size} selected)
//                         </span>
//                       )}
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 transition">
//                         <ChevronLeft size={16} className="text-gray-600" />
//                       </button>
//                       <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded">1</span>
//                       <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 transition">
//                         <ChevronRight size={16} className="text-gray-600" />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {searchResults.length === 0 && !isSearching && hasSearched && (
//               <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm">
//                 <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-blue-200">
//                   <Building2 className="h-10 w-10 text-blue-400" />
//                 </div>
//                 <h3 className="text-2xl font-bold text-gray-900 mb-3">No companies found</h3>
//                 <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
//                   Try adjusting your search criteria or filters to find matching companies
//                 </p>
//                 <button 
//                   onClick={() => {
//                     const resetFilters = Object.keys(filters).reduce((acc, key) => {
//                       acc[key] = Array.isArray(filters[key]) ? [] : '';
//                       return acc;
//                     }, {});
//                     setFilters(resetFilters);
//                     setActiveFilters([]);
//                     setHasSearched(false);
//                   }}
//                   className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition text-base font-medium shadow-lg shadow-blue-500/25"
//                 >
//                   Clear All Filters
//                 </button>
//               </div>
//             )}

//             {searchResults.length === 0 && !isSearching && !hasSearched && (
//               <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm">
//                 <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-blue-200">
//                   <Building2 className="h-10 w-10 text-blue-400" />
//                 </div>
//                 <h3 className="text-2xl font-bold text-gray-900 mb-3">Ready to discover companies</h3>
//                 <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
//                   Use the search bar and filters to find companies that match your criteria across 2.4M+ records
//                 </p>
//                 <button 
//                   onClick={handleSearch}
//                   className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition text-base font-medium shadow-lg shadow-blue-500/25"
//                 >
//                   Explore All Companies
//                 </button>
//               </div>
//             )}

//             {isSearching && (
//               <div className="bg-white rounded-2xl border border-gray-200 p-12 shadow-sm">
//                 <CreativeLoading message="Discovering companies..." />
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Enhanced People Search View with All Fields and Excel-like Design
// const PeopleSearchView = ({ setActiveView, toggleSidebar }) => {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [filters, setFilters] = useState({
//     // People Info
//     full_name: '',
//     linkedin_url: '',
    
//     // Professional Info
//     job_title: [],
//     experience: [],
//     years_in_current_role_min: '',
//     years_in_current_role_max: '',
//     linkedin_connections_min: '',
//     linkedin_connections_max: '',
    
//     // Employment History
//     previous_company: '',
//     previous_role: '',
//     company_id: '',
    
//     // Location
//     country: [],
//     state: [],
//     city: '',
//     zip_code: '',
    
//     // Company-Level
//     company_industry: [],
//     company_country: [],
//     employee_size_min: '',
//     ownership_type: []
//   });
//   const [searchResults, setSearchResults] = useState([]);
//   const [isSearching, setIsSearching] = useState(false);
//   const [activeFilters, setActiveFilters] = useState([]);
//   const [showFilters, setShowFilters] = useState(false);
//   const [hasSearched, setHasSearched] = useState(false);
//   const [scrollPosition, setScrollPosition] = useState(0);
//   const [selectedPeople, setSelectedPeople] = useState(new Set());
//   const [selectAll, setSelectAll] = useState(false);
//   const [showSaveSuccess, setShowSaveSuccess] = useState(false);
//   const [showExportSuccess, setShowExportSuccess] = useState(false);
//   const [showExportModal, setShowExportModal] = useState(false);
//   const [saveCount, setSaveCount] = useState(0);
//   const [exportCount, setExportCount] = useState(0);
//   const [exportFileName, setExportFileName] = useState('');

//   const dummyPeople = [
//     {
//       id: 1,
//       email: 'sarah.johnson@techcorp.com',
//       domain: 'techcorp.com',
//       email_status: 'Verified',
//       last_verified: '2024-01-15',
//       full_name: 'Sarah Johnson',
//       first_name: 'Sarah',
//       middle_name: 'Marie',
//       last_name: 'Johnson',
//       job_title: 'Chief Technology Officer',
//       direct_dial: '+1-555-0101',
//       linkedin_url: 'linkedin.com/in/sarahjohnson',
//       city: 'San Francisco',
//       country: 'United States',
//       state: 'California',
//       zip_code: '94105',
//       linkedin_connections: '2500+',
//       gender: 'Female',
//       experience: '15 years',
//       updated_date: '2024-01-10',
//       years_in_current_role: 4,
//       previous_role_1: 'VP Engineering',
//       previous_company_1: 'Tech Innovations Inc',
//       previous_role_2: 'Senior Engineer',
//       previous_company_2: 'CodeCraft Inc',
//       previous_role_3: 'Software Engineer',
//       previous_company_3: 'DevTech Solutions',
//       previous_role_4: 'Junior Developer',
//       previous_company_4: 'StartUp Labs',
//       previous_role_5: 'Intern',
//       previous_company_5: 'Tech University'
//     },
//     {
//       id: 2,
//       email: 'michael.chen@datasystems.com',
//       domain: 'datasystems.com',
//       email_status: 'Verified',
//       last_verified: '2024-01-12',
//       full_name: 'Michael Chen',
//       first_name: 'Michael',
//       middle_name: '',
//       last_name: 'Chen',
//       job_title: 'Senior Product Manager',
//       direct_dial: '+1-555-0102',
//       linkedin_url: 'linkedin.com/in/michaelchen',
//       city: 'New York',
//       country: 'United States',
//       state: 'New York',
//       zip_code: '10001',
//       linkedin_connections: '1800+',
//       gender: 'Male',
//       experience: '8 years',
//       updated_date: '2024-01-08',
//       years_in_current_role: 2,
//       previous_role_1: 'Product Manager',
//       previous_company_1: 'Product Labs',
//       previous_role_2: 'Associate PM',
//       previous_company_2: 'Innovate Inc',
//       previous_role_3: 'Business Analyst',
//       previous_company_3: 'Data Insights Co',
//       previous_role_4: 'Marketing Intern',
//       previous_company_4: 'Digital Agency',
//       previous_role_5: '',
//       previous_company_5: ''
//     }
//   ];

//   // Selection handlers
//   const handleSelectPerson = (personId) => {
//     const newSelected = new Set(selectedPeople);
//     if (newSelected.has(personId)) {
//       newSelected.delete(personId);
//     } else {
//       newSelected.add(personId);
//     }
//     setSelectedPeople(newSelected);
//     setSelectAll(newSelected.size === searchResults.length);
//   };

//   const handleSelectAll = () => {
//     if (selectAll) {
//       setSelectedPeople(new Set());
//     } else {
//       const allIds = new Set(searchResults.map(person => person.id));
//       setSelectedPeople(allIds);
//     }
//     setSelectAll(!selectAll);
//   };

//   const handleClearSelection = () => {
//     setSelectedPeople(new Set());
//     setSelectAll(false);
//   };

//   // Save selected people
//   const handleSaveSelected = () => {
//     const selectedPeopleData = searchResults.filter(person => 
//       selectedPeople.has(person.id)
//     );
    
//     console.log('Saving selected people:', selectedPeopleData);
//     setSaveCount(selectedPeopleData.length);
//     setShowSaveSuccess(true);
//   };

//   // Export selected people
//   const handleExportSelected = () => {
//     const selectedPeopleData = searchResults.filter(person => 
//       selectedPeople.has(person.id)
//     );
    
//     if (selectedPeopleData.length === 0) {
//       alert('Please select at least one person to export');
//       return;
//     }
    
//     setExportCount(selectedPeopleData.length);
//     setShowExportModal(true);
//   };

//   // Handle actual export with file name
//   const handleExport = (fileName, includeHeaders, exportData) => {
//     const selectedPeopleData = exportData || searchResults.filter(person => 
//       selectedPeople.has(person.id)
//     );

//     // Convert to CSV
//     const headers = includeHeaders ? Object.keys(selectedPeopleData[0]).join(',') + '\n' : '';
//     const csvData = selectedPeopleData.map(person => 
//       Object.values(person).map(value => 
//         typeof value === 'string' && value.includes(',') ? `"${value}"` : value
//       ).join(',')
//     ).join('\n');
    
//     const csvContent = headers + csvData;
    
//     // Create and download file
//     const blob = new Blob([csvContent], { type: 'text/csv' });
//     const url = window.URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = fileName;
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     window.URL.revokeObjectURL(url);
    
//     // Save to exports history
//     const exportRecord = {
//       id: Date.now(),
//       searchType: 'People',
//       team: 'Nihal Ahmed',
//       records: selectedPeopleData.length,
//       search: `Selected ${selectedPeopleData.length} people`,
//       lastModified: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
//       file: fileName,
//       action: '...'
//     };
    
//     // Save to localStorage for exports page
//     const existingExports = JSON.parse(localStorage.getItem('userExports') || '[]');
//     existingExports.unshift(exportRecord);
//     localStorage.setItem('userExports', JSON.stringify(existingExports));
    
//     setExportFileName(fileName);
//     setShowExportSuccess(true);
//     setSelectedPeople(new Set());
//     setSelectAll(false);
//   };

//   const handleSearch = () => {
//     setIsSearching(true);
//     setHasSearched(true);
//     setTimeout(() => {
//       setSearchResults(dummyPeople);
//       setIsSearching(false);
//       // Clear selection when new search is performed
//       setSelectedPeople(new Set());
//       setSelectAll(false);
//       // Scroll to results
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }, 2000);
//   };

//   const handleApplyFilters = (newFilters) => {
//     const active = Object.entries(newFilters)
//       .filter(([key, value]) => {
//         if (Array.isArray(value)) {
//           return value.length > 0;
//         }
//         return value && value.length > 0;
//       })
//       .map(([key, value]) => ({ key, value }));
//     setActiveFilters(active);
//     handleSearch();
//   };

//   const removeFilter = (filterKey) => {
//     const newFilters = { ...filters, [filterKey]: Array.isArray(filters[filterKey]) ? [] : '' };
//     setFilters(newFilters);
//     handleApplyFilters(newFilters);
//   };

//   const scrollTable = (direction) => {
//     const table = document.getElementById('people-table');
//     if (table) {
//       const scrollAmount = 300;
//       const newPosition = direction === 'left' 
//         ? Math.max(0, scrollPosition - scrollAmount)
//         : scrollPosition + scrollAmount;
      
//       table.scrollLeft = newPosition;
//       setScrollPosition(newPosition);
//     }
//   };

//   const canScrollLeft = scrollPosition > 0;
//   const canScrollRight = scrollPosition < 1000;

//   // Social Media Icons Component for People
//   const PeopleSocialMediaIcons = ({ person }) => (
//     <div className="flex items-center gap-2">
//       {person.linkedin_url && (
//         <a href={`https://${person.linkedin_url}`} target="_blank" rel="noopener noreferrer" 
//            className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200" title="LinkedIn">
//           <LinkedIn size={14} />
//         </a>
//       )}
//       {person.email && (
//         <a href={`mailto:${person.email}`} 
//            className="p-1.5 bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition border border-gray-300" title="Email">
//           <Mail size={14} />
//         </a>
//       )}
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50/30">
//       {/* Export Modal */}
//       <ExportModal
//         isOpen={showExportModal}
//         onClose={() => setShowExportModal(false)}
//         selectedCount={selectedPeople.size}
//         type="people"
//         onExport={handleExport}
//         exportData={searchResults.filter(person => selectedPeople.has(person.id))}
//       />

//       {/* Success Popups */}
//       <SuccessPopup
//         isOpen={showSaveSuccess}
//         onClose={() => setShowSaveSuccess(false)}
//         title="Save Successful"
//         message={`Successfully saved ${saveCount} people to your contacts!`}
//         action="OK"
//         onAction={() => setShowSaveSuccess(false)}
//       />

//       <ExportSuccessPopup
//         isOpen={showExportSuccess}
//         onClose={() => setShowExportSuccess(false)}
//         count={exportCount}
//         fileName={exportFileName}
//         type="people"
//       />

//       {/* Mobile Header */}
//       <div className="lg:hidden fixed top-0 left-0 right-0 bg-white shadow-lg z-30 p-4 border-b border-gray-200">
//         <div className="flex items-center justify-between">
//           <button
//             onClick={() => toggleSidebar(true)}
//             className="p-2 hover:bg-gray-100 rounded-lg transition"
//           >
//             <Menu size={20} className="text-gray-600" />
//           </button>
//           <h1 className="text-lg font-semibold text-gray-800">People Search</h1>
//           <div className="flex items-center gap-2">
//             <button
//               onClick={() => setShowFilters(!showFilters)}
//               className="p-2 hover:bg-gray-100 rounded-lg transition lg:hidden"
//             >
//               <Filter size={20} className="text-gray-600" />
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="pt-16 lg:pt-0 flex flex-col lg:flex-row">
//         {/* Mobile Filters Overlay */}
//         {showFilters && (
//           <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40">
//             <div className="absolute right-0 top-0 h-full w-80 bg-white overflow-y-auto p-6">
//               <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-lg font-semibold">Filters</h3>
//                 <button
//                   onClick={() => setShowFilters(false)}
//                   className="p-2 hover:bg-gray-100 rounded-lg"
//                 >
//                   <X size={20} />
//                 </button>
//               </div>
//               <PeopleSearchFilters 
//                 filters={filters}
//                 setFilters={setFilters}
//                 onApplyFilters={(newFilters) => {
//                   handleApplyFilters(newFilters);
//                   setShowFilters(false);
//                 }}
//               />
//             </div>
//           </div>
//         )}

//         {/* Left Sidebar Filters - Desktop */}
//         <div className="w-full lg:w-80 bg-white border-b lg:border-r border-gray-200 p-4 lg:block lg:overflow-y-auto lg:h-[calc(100vh-2rem)] lg:sticky lg:top-4">
//           <div className="lg:sticky lg:top-4">
//             <PeopleSearchFilters 
//               filters={filters}
//               setFilters={setFilters}
//               onApplyFilters={handleApplyFilters}
//             />
//           </div>
//         </div>
        
//         {/* Main Content Area */}
//         <div className="flex-1 min-w-0">
//           {/* Search Header */}
//           <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
//             <div className="max-w-7xl mx-auto px-0.1 sm:px-0.5 lg:px-0.5 py-0.75">
//               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//                 <div className="flex-1 text-left">
//   <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
//     People Search
//   </h1>
//   <p className="text-gray-600">
//     Find professionals with the right skills and experience
//   </p>
// </div>

                
//                 {/* Main Search Bar */}
//                 <div className="flex-1 max-w-2xl">
//                   <div className="relative">
//                     <Search className="absolute left-3 top-3 h-5 w-4 text-gray-400" />
//                     <input
//                       type="text"
//                       placeholder="Search people by name, title, skills, company..."
//                       value={searchQuery}
//                       onChange={(e) => setSearchQuery(e.target.value)}
//                       className="w-full pl-10 pr-32 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 bg-white shadow-sm"
//                     />
//                     <button
//                       onClick={handleSearch}
//                       disabled={isSearching}
//                       className="absolute right-1 top-1 px-4 py-1.5 bg-gradient-to-r from-green-600 to-green-700 text-white text-sm rounded-lg hover:from-green-700 hover:to-green-800 transition flex items-center gap-1 disabled:opacity-50 shadow-lg shadow-green-500/25"
//                     >
//                       {isSearching ? (
//                         <div className="animate-spin rounded-full h-3 w-3 border-2 border-white border-t-transparent"></div>
//                       ) : (
//                         <Search size={14} />
//                       )}
//                       Search
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Active Filters */}
//               {activeFilters.length > 0 && (
//                 <div className="mt-4 flex flex-wrap gap-2">
//                   {activeFilters.map((filter, index) => (
//                     <div
//                       key={index}
//                       className="flex items-center gap-1 bg-gradient-to-r from-green-100 to-blue-100 text-green-800 px-3 py-1.5 rounded-full text-sm border border-green-200"
//                     >
//                       <span className="font-medium">
//                         {filter.key}: {Array.isArray(filter.value) ? filter.value.join(', ') : filter.value}
//                       </span>
//                       <button
//                         onClick={() => removeFilter(filter.key)}
//                         className="hover:text-green-900 transition ml-1"
//                       >
//                         <X size={14} />
//                       </button>
//                     </div>
//                   ))}
//                   <button
//                     onClick={() => {
//                       const resetFilters = Object.keys(filters).reduce((acc, key) => {
//                         acc[key] = Array.isArray(filters[key]) ? [] : '';
//                         return acc;
//                       }, {});
//                       setFilters(resetFilters);
//                       setActiveFilters([]);
//                     }}
//                     className="text-sm text-gray-600 hover:text-gray-800 transition px-3 py-1.5"
//                   >
//                     Clear All
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Results Container */}
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//             {/* Compact Row Format Results */}
//             {searchResults.length > 0 && (
//               <div className="space-y-6">
//                 <div className="flex items-center justify-between">
//                   <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
//                     <Users size={24} className="text-green-600" />
//                     Found {searchResults.length} Professionals
//                   </h3>
                  
//                 </div>

//                 {/* Excel-like Table Design */}
//                 <div className="bg-white rounded-lg border border-gray-300 overflow-hidden shadow-sm">
//                   <ScrollableTable
//                     onScrollLeft={() => scrollTable('left')}
//                     onScrollRight={() => scrollTable('right')}
//                     canScrollLeft={canScrollLeft}
//                     canScrollRight={canScrollRight}
//                     selectedCount={selectedPeople.size}
//                     totalCount={searchResults.length}
//                     onSelectAll={handleSelectAll}
//                     allSelected={selectAll}
//                     onClearSelection={handleClearSelection}
//                     onSaveSelected={handleSaveSelected}
//                     onExportSelected={handleExportSelected}
//                   >
//                     <table 
//   id="people-table" 
//   className="w-full min-w-max" 
//   style={{ width: '100%', marginTop: '0' }}
// >
//   <thead>
//     <tr className="bg-gray-50 border-b border-gray-300">
//       {/* Selection Column */}
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 sticky left-0 bg-gray-50 z-20 min-w-[50px]">
//         <div className="flex items-center">
//           <input
//             type="checkbox"
//             checked={selectAll}
//             onChange={handleSelectAll}
//             className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
//           />
//         </div>
//       </th>
//       {/* Fixed First Column - Person Info */}
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 sticky left-[50px] bg-gray-50 z-20 min-w-[200px]">
//         Person Info
//       </th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Domain</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Email Status</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Last Verified</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">First Name</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Middle Name</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Last Name</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Job Title</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Direct Dial</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Social Media</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">City</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Country</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">State</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Zip Code</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Connections</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Gender</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Experience</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Updated Date</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Years in Role</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Previous Role 1</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Previous Company 1</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Previous Role 2</th>
//       <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
//     </tr>
//   </thead>
//   <tbody className="divide-y divide-gray-300">
//     {searchResults.map((person, index) => (
//       <tr 
//         key={person.id} 
//         className={`hover:bg-gray-50 transition-colors ${
//           selectedPeople.has(person.id) ? 'bg-green-50' : ''
//         }`}
//       >
//         {/* Selection Checkbox */}
//         <td className="px-3 py-2 border-r border-gray-300 sticky left-0 bg-white z-10">
//           <input
//             type="checkbox"
//             checked={selectedPeople.has(person.id)}
//             onChange={() => handleSelectPerson(person.id)}
//             className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
//           />
//         </td>
//         {/* Fixed First Column - Person Info */}
//         <td className="px-3 py-2 border-r border-gray-300 sticky left-[50px] bg-white z-10 min-w-[200px]">
//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
//               {person.first_name.charAt(0)}{person.last_name.charAt(0)}
//             </div>
//             <div className="flex-1 min-w-0">
//               <div className="font-semibold text-gray-900 truncate" title={person.full_name}>
//                 {person.full_name}
//               </div>
//               <a href={`mailto:${person.email}`} 
//                  className="text-blue-600 hover:underline text-sm truncate block" title={person.email}>
//                 {person.email}
//               </a>
//             </div>
//           </div>
//         </td>

//         {/* Domain */}
//         <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//           {person.domain}
//         </td>

//         {/* Email Status */}
//         <td className="px-3 py-2 text-sm border-r border-gray-300">
//           <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
//             person.email_status === 'Verified' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
//           }`}>
//             {person.email_status}
//           </span>
//         </td>

//         {/* Last Verified */}
//         <td className="px-3 py-2 text-sm text-gray-500 border-r border-gray-300">
//           {person.last_verified}
//         </td>

//         {/* First Name */}
//         <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//           {person.first_name}
//         </td>

//         {/* Middle Name */}
//         <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//           {person.middle_name || '-'}
//         </td>

//         {/* Last Name */}
//         <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//           {person.last_name}
//         </td>

//         {/* Job Title */}
//         <td className="px-3 py-2 text-sm border-r border-gray-300">
//           <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
//             {person.job_title}
//           </span>
//         </td>

//         {/* Direct Dial */}
//         <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//           {person.direct_dial}
//         </td>

//         {/* Social Media - All in one cell */}
//         <td className="px-3 py-2 border-r border-gray-300">
//           <PeopleSocialMediaIcons person={person} />
//         </td>

//         {/* City */}
//         <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//           {person.city}
//         </td>

//         {/* Country */}
//         <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//           {person.country}
//         </td>

//         {/* State */}
//         <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//           {person.state}
//         </td>

//         {/* Zip Code */}
//         <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//           {person.zip_code}
//         </td>

//         {/* Connections */}
//         <td className="px-3 py-2 text-sm font-medium text-gray-900 border-r border-gray-300">
//           {person.linkedin_connections}
//         </td>

//         {/* Gender */}
//         <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//           {person.gender}
//         </td>

//         {/* Experience */}
//         <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//           {person.experience}
//         </td>

//         {/* Updated Date */}
//         <td className="px-3 py-2 text-sm text-gray-500 border-r border-gray-300">
//           {person.updated_date}
//         </td>

//         {/* Years in Role */}
//         <td className="px-3 py-2 text-sm font-semibold text-gray-900 border-r border-gray-300">
//           {person.years_in_current_role}
//         </td>

//         {/* Previous Role 1 */}
//         <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//           {person.previous_role_1 || '-'}
//         </td>

//         {/* Previous Company 1 */}
//         <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//           {person.previous_company_1 || '-'}
//         </td>

//         {/* Previous Role 2 */}
//         <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
//           {person.previous_role_2 || '-'}
//         </td>

//         {/* Actions */}
//         <td className="px-3 py-2 text-sm">
//           <div className="flex items-center gap-1">
//             <button className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200">
//               <Eye size={14} />
//             </button>
//             <button className="p-1.5 bg-green-50 text-green-600 rounded hover:bg-green-100 transition border border-green-200">
//               <Bookmark size={14} />
//             </button>
//             <button className="p-1.5 bg-purple-50 text-purple-600 rounded hover:bg-purple-100 transition border border-purple-200">
//               <Mail size={14} />
//             </button>
//           </div>
//         </td>
//       </tr>
//     ))}
//   </tbody>
// </table>
//                   </ScrollableTable>

//                   {/* Table Footer */}
//                   <div className="px-6 py-4 border-t border-gray-300 bg-gray-50 flex items-center justify-between">
//                     <div className="text-sm text-gray-600">
//                       Showing {searchResults.length} of 184K professionals
//                       {selectedPeople.size > 0 && (
//                         <span className="ml-2 text-green-600 font-medium">
//                           ({selectedPeople.size} selected)
//                         </span>
//                       )}
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 transition">
//                         <ChevronLeft size={16} className="text-gray-600" />
//                       </button>
//                       <span className="px-3 py-1 bg-green-600 text-white text-sm rounded">1</span>
//                       <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 transition">
//                         <ChevronRight size={16} className="text-gray-600" />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {searchResults.length === 0 && !isSearching && hasSearched && (
//               <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm">
//                 <div className="w-20 h-20 bg-gradient-to-br from-green-50 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-200">
//                   <Users className="h-10 w-10 text-green-400" />
//                 </div>
//                 <h3 className="text-2xl font-bold text-gray-900 mb-3">No professionals found</h3>
//                 <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
//                   Try adjusting your search criteria or filters to find matching professionals
//                 </p>
//                 <button 
//                   onClick={() => {
//                     const resetFilters = Object.keys(filters).reduce((acc, key) => {
//                       acc[key] = Array.isArray(filters[key]) ? [] : '';
//                       return acc;
//                     }, {});
//                     setFilters(resetFilters);
//                     setActiveFilters([]);
//                     setHasSearched(false);
//                   }}
//                   className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition text-base font-medium shadow-lg shadow-green-500/25"
//                 >
//                   Clear All Filters
//                 </button>
//               </div>
//             )}

//             {searchResults.length === 0 && !isSearching && !hasSearched && (
//               <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm">
//                 <div className="w-20 h-20 bg-gradient-to-br from-green-50 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-200">
//                   <Users className="h-10 w-10 text-green-400" />
//                 </div>
//                 <h3 className="text-2xl font-bold text-gray-900 mb-3">Find the right professionals</h3>
//                 <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
//                   Use the search bar and filters to find candidates that match your requirements across 184K+ professionals
//                 </p>
//                 <button 
//                   onClick={handleSearch}
//                   className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition text-base font-medium shadow-lg shadow-green-500/25"
//                 >
//                   Explore All Professionals
//                 </button>
//               </div>
//             )}

//             {isSearching && (
//               <div className="bg-white rounded-2xl border border-gray-200 p-12 shadow-sm">
//                 <CreativeLoading message="Finding professionals..." />
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Add LinkedIn icon component
// const LinkedIn = (props) => (
//   <svg
//     {...props}
//     viewBox="0 0 24 24"
//     fill="currentColor"
//   >
//     <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
//   </svg>
// );

// // Fixed Saved Search View
// const SavedSearchView = () => {
//   const [savedSearches, setSavedSearches] = useState([]);
//   const [activeTab, setActiveTab] = useState('all');

//   useEffect(() => {
//     setSavedSearches([
//       {
//         id: 1,
//         name: 'Tech Companies Bay Area',
//         type: 'Company Search',
//         criteria: 'Industry: Technology, Location: San Francisco, Employee Size: 50-500',
//         results: 2450,
//         lastRun: '2024-03-20',
//         nextRun: '2024-03-27',
//         status: 'active',
//         schedule: 'weekly',
//         created: '2024-01-15'
//       },
//       {
//         id: 2,
//         name: 'Healthcare Executives',
//         type: 'People Search',
//         criteria: 'Industry: Healthcare, Title: Director+, Experience: 10+ years',
//         results: 890,
//         lastRun: '2024-03-19',
//         nextRun: '2024-03-26',
//         status: 'active',
//         schedule: 'weekly',
//         created: '2024-02-10'
//       }
//     ]);
//   }, []);

//   const handleRunSearch = (searchId) => {
//     console.log('Running search:', searchId);
//   };

//   const handleEditSearch = (searchId) => {
//     console.log('Editing search:', searchId);
//   };

//   const handleDeleteSearch = (searchId) => {
//     if (window.confirm('Are you sure you want to delete this saved search?')) {
//       setSavedSearches(savedSearches.filter(search => search.id !== searchId));
//     }
//   };

//   const handleToggleStatus = (searchId) => {
//     setSavedSearches(savedSearches.map(search => 
//       search.id === searchId 
//         ? { ...search, status: search.status === 'active' ? 'paused' : 'active' }
//         : search
//     ));
//   };

//   const filteredSearches = savedSearches.filter(search => 
//     activeTab === 'all' || search.status === activeTab
//   );

//   return (
//     <div className="space-y-6">
//       <div className="flex flex-col lg:flex-row lg:items-center justify-between">
//         <div>
//           <h2 className="text-2xl font-bold text-gray-800">Saved Searches</h2>
//           <p className="text-gray-600 mt-1">Manage your automated and saved search queries</p>
//         </div>
//         <button className="mt-4 lg:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
//           <Plus size={16} />
//           New Saved Search
//         </button>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//         <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
//           <div className="flex items-center gap-3 mb-2">
//             <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
//               <Bookmark size={20} className="text-blue-600" />
//             </div>
//             <span className="text-sm text-gray-600">Total Saved</span>
//           </div>
//           <p className="text-2xl font-bold text-gray-900">{savedSearches.length}</p>
//         </div>
//         <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
//           <div className="flex items-center gap-3 mb-2">
//             <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
//               <Play size={20} className="text-green-600" />
//             </div>
//             <span className="text-sm text-gray-600">Active</span>
//           </div>
//           <p className="text-2xl font-bold text-gray-900">
//             {savedSearches.filter(s => s.status === 'active').length}
//           </p>
//         </div>
//         <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
//           <div className="flex items-center gap-3 mb-2">
//             <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
//               <Calendar size={20} className="text-purple-600" />
//             </div>
//             <span className="text-sm text-gray-600">Weekly</span>
//           </div>
//           <p className="text-2xl font-bold text-gray-900">
//             {savedSearches.filter(s => s.schedule === 'weekly').length}
//           </p>
//         </div>
//         <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
//           <div className="flex items-center gap-3 mb-2">
//             <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
//               <BarChart2 size={20} className="text-orange-600" />
//             </div>
//             <span className="text-sm text-gray-600">Monthly</span>
//           </div>
//           <p className="text-2xl font-bold text-gray-900">
//             {savedSearches.filter(s => s.schedule === 'monthly').length}
//           </p>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div className="bg-white rounded-xl shadow-sm border border-gray-200">
//         <div className="border-b border-gray-200">
//           <nav className="flex -mb-px">
//             {['all', 'active', 'paused'].map((tab) => (
//               <button
//                 key={tab}
//                 onClick={() => setActiveTab(tab)}
//                 className={`py-4 px-6 text-sm font-medium border-b-2 transition ${
//                   activeTab === tab
//                     ? 'border-blue-500 text-blue-600'
//                     : 'border-transparent text-gray-500 hover:text-gray-700'
//                 }`}
//               >
//                 {tab.charAt(0).toUpperCase() + tab.slice(1)} ({tab === 'all' ? savedSearches.length : savedSearches.filter(s => s.status === tab).length})
//               </button>
//             ))}
//           </nav>
//         </div>

//         {/* Saved Searches List */}
//         <div className="divide-y divide-gray-200">
//           {filteredSearches.map((search) => (
//             <div key={search.id} className="p-6 hover:bg-gray-50 transition">
//               <div className="flex items-start justify-between">
//                 <div className="flex-1">
//                   <div className="flex items-center gap-3 mb-2">
//                     <h4 className="font-semibold text-gray-900 text-lg">{search.name}</h4>
//                     <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                       search.status === 'active' 
//                         ? 'bg-green-100 text-green-800'
//                         : 'bg-gray-100 text-gray-800'
//                     }`}>
//                       {search.status === 'active' ? 'Active' : 'Paused'}
//                     </span>
//                     <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
//                       {search.schedule.charAt(0).toUpperCase() + search.schedule.slice(1)}
//                     </span>
//                     <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
//                       {search.type}
//                     </span>
//                   </div>
//                   <p className="text-gray-600 mb-3">{search.criteria}</p>
//                   <div className="flex gap-6 text-sm text-gray-500">
//                     <span className="flex items-center gap-1">
//                       <Database size={14} />
//                       {search.results.toLocaleString()} results
//                     </span>
//                     <span className="flex items-center gap-1">
//                       <Calendar size={14} />
//                       Last run: {search.lastRun}
//                     </span>
//                     <span className="flex items-center gap-1">
//                       <Clock size={14} />
//                       Next run: {search.nextRun}
//                     </span>
//                     <span className="flex items-center gap-1">
//                       <CalendarIcon size={14} />
//                       Created: {search.created}
//                     </span>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-2 ml-4">
//                   <button
//                     onClick={() => handleRunSearch(search.id)}
//                     className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
//                   >
//                     <Play size={14} />
//                     Run
//                   </button>
//                   <button
//                     onClick={() => handleToggleStatus(search.id)}
//                     className={`px-3 py-2 rounded-lg transition flex items-center gap-2 ${
//                       search.status === 'active'
//                         ? 'bg-gray-600 text-white hover:bg-gray-700'
//                         : 'bg-green-600 text-white hover:bg-green-700'
//                     }`}
//                   >
//                     {search.status === 'active' ? <Pause size={14} /> : <Play size={14} />}
//                     {search.status === 'active' ? 'Pause' : 'Activate'}
//                   </button>
//                   <button
//                     onClick={() => handleEditSearch(search.id)}
//                     className="p-2 hover:bg-gray-100 rounded-lg transition"
//                   >
//                     <Edit size={16} className="text-gray-600" />
//                   </button>
//                   <button
//                     onClick={() => handleDeleteSearch(search.id)}
//                     className="p-2 hover:bg-red-50 rounded-lg transition"
//                   >
//                     <Trash2 size={16} className="text-red-600" />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {filteredSearches.length === 0 && (
//           <div className="text-center py-12">
//             <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
//               <Search className="h-8 w-8 text-gray-400" />
//             </div>
//             <h3 className="text-lg font-medium text-gray-900 mb-2">No saved searches found</h3>
//             <p className="text-gray-500">
//               {activeTab === 'all' 
//                 ? "You haven't created any saved searches yet."
//                 : `No ${activeTab} saved searches found.`
//               }
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// // Updated Exports View with attractive table design and dynamic data
// const ExportsView = () => {
//   const [exports, setExports] = useState([]);

//   useEffect(() => {
//     // Load exports from localStorage
//     const userExports = JSON.parse(localStorage.getItem('userExports') || '[]');
    
//     // If no user exports, use default data
//     if (userExports.length === 0) {
//       setExports([
//         {
//           id: 1,
//           searchType: 'People',
//           team: 'Nihal Ahmed',
//           records: 832,
//           search: 'Current Job Location: San Francisco',
//           lastModified: '19 Sep 2025',
//           file: 'people_export_2024-01-15.csv',
//           action: '...'
//         },
//         {
//           id: 2,
//           searchType: 'People',
//           team: 'Nihal Ahmed',
//           records: 830,
//           search: 'Labels: Engineering, Senior Level',
//           lastModified: '19 Sep 2025',
//           file: 'engineering_seniors.csv',
//           action: '...'
//         },
//         {
//           id: 3,
//           searchType: 'People',
//           team: 'Nihal Ahmed',
//           records: 250,
//           search: 'Contact Includes: Email Verified',
//           lastModified: '15 Sep 2025',
//           file: 'verified_contacts.csv',
//           action: '...'
//         },
//         {
//           id: 4,
//           searchType: 'People',
//           team: 'Nihal Ahmed',
//           records: 250,
//           search: 'Contact Includes: Phone Number',
//           lastModified: '15 Sep 2025',
//           file: 'phone_contacts.csv',
//           action: '...'
//         },
//         {
//           id: 5,
//           searchType: 'Company',
//           team: 'Nihal Ahmed',
//           records: 25,
//           search: 'Company HQ Location: Bay Area',
//           lastModified: '13 Sep 2025',
//           file: 'bay_area_companies.csv',
//           action: '...'
//         },
//         {
//           id: 6,
//           searchType: 'People',
//           team: 'Nihal Ahmed',
//           records: 30,
//           search: 'Saved Search: Sales Prospects',
//           lastModified: '13 Sep 2025',
//           file: 'sales_prospects.csv',
//           action: '...'
//         }
//       ]);
//     } else {
//       setExports(userExports);
//     }
//   }, []);

//   // Light color scheme for exports table
//   const tableColors = {
//     header: "bg-gradient-to-r from-blue-50 to-cyan-50",
//     rowEven: "bg-white",
//     rowOdd: "bg-gray-50",
//     typePeople: "bg-green-100 text-green-800",
//     typeCompany: "bg-blue-100 text-blue-800"
//   };

//   const handleDownload = (fileName) => {
//     // Simulate download
//     alert(`Downloading: ${fileName}`);
//   };

//   const handleDeleteExport = (exportId) => {
//     if (window.confirm('Are you sure you want to delete this export?')) {
//       const updatedExports = exports.filter(exp => exp.id !== exportId);
//       setExports(updatedExports);
//       localStorage.setItem('userExports', JSON.stringify(updatedExports));
//     }
//   };

//   return (
//     <div className="space-y-6">
//       <div className="flex flex-col lg:flex-row lg:items-center justify-between">
//         <div>
//           <h2 className="text-2xl font-bold text-gray-800">Exports</h2>
//           <p className="text-gray-600 mt-1">Manage your data exports and download history</p>
//         </div>
//         <div className="flex items-center gap-2 mt-4 lg:mt-0">
//           <button 
//             onClick={() => {
//               const blob = new Blob([exports.map(exp => 
//                 `${exp.searchType},${exp.records},${exp.search},${exp.lastModified},${exp.file}`
//               ).join('\n')], { type: 'text/csv' });
//               const url = window.URL.createObjectURL(blob);
//               const a = document.createElement('a');
//               a.href = url;
//               a.download = 'all_exports.csv';
//               a.click();
//             }}
//             className="px-4 py-2 text-sm bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2"
//           >
//             <Download size={16} />
//             Export All
//           </button>
//         </div>
//       </div>

//       {/* Enhanced Exports Table */}
//       <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
//         <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-50 to-cyan-50">
//           <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
//             <Download size={20} className="text-blue-600" />
//             Export History ({exports.length})
//           </h3>
//           <div className="text-sm text-gray-600">
//             Last updated: {new Date().toLocaleDateString()}
//           </div>
//         </div>
        
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr className={tableColors.header}>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                   Search Type
//                 </th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                   Team
//                 </th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                   Records
//                 </th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                   Search Criteria
//                 </th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                   Last Modified
//                 </th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                   File
//                 </th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-200">
//               {exports.map((exportItem, index) => (
//                 <tr 
//                   key={exportItem.id} 
//                   className={`transition-all duration-200 hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 ${
//                     index % 2 === 0 ? tableColors.rowEven : tableColors.rowOdd
//                   }`}
//                 >
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
//                       exportItem.searchType === 'Company' ? tableColors.typeCompany : tableColors.typePeople
//                     }`}>
//                       {exportItem.searchType}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4">
//                     <p className="text-gray-900 font-medium">{exportItem.team}</p>
//                   </td>
//                   <td className="px-6 py-4">
//                     <p className="text-gray-900 font-semibold">{exportItem.records.toLocaleString()}</p>
//                   </td>
//                   <td className="px-6 py-4">
//                     <p className="text-gray-700 text-sm max-w-xs truncate" title={exportItem.search}>
//                       {exportItem.search}
//                     </p>
//                   </td>
//                   <td className="px-6 py-4">
//                     <p className="text-gray-600 text-sm">{exportItem.lastModified}</p>
//                   </td>
//                   <td className="px-6 py-4">
//                     <button 
//                       onClick={() => handleDownload(exportItem.file)}
//                       className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1 transition"
//                     >
//                       <Download size={14} />
//                       {exportItem.file}
//                     </button>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <div className="flex items-center gap-1">
//                       <button 
//                         className="p-2 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all border border-blue-200 shadow-sm"
//                         title="View Details"
//                         onClick={() => alert(`Export Details:\nType: ${exportItem.searchType}\nRecords: ${exportItem.records}\nFile: ${exportItem.file}`)}
//                       >
//                         <Eye size={16} />
//                       </button>
//                       <button 
//                         className="p-2 bg-gradient-to-br from-green-50 to-green-100 text-green-600 rounded-lg hover:from-green-100 hover:to-green-200 transition-all border border-green-200 shadow-sm"
//                         title="Download"
//                         onClick={() => handleDownload(exportItem.file)}
//                       >
//                         <Download size={16} />
//                       </button>
//                       <button 
//                         className="p-2 bg-gradient-to-br from-red-50 to-red-100 text-red-600 rounded-lg hover:from-red-100 hover:to-red-200 transition-all border border-red-200 shadow-sm"
//                         title="Delete"
//                         onClick={() => handleDeleteExport(exportItem.id)}
//                       >
//                         <Trash2 size={16} />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Table Footer */}
//         <div className="px-6 py-4 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100 flex items-center justify-between">
//           <div className="text-sm text-gray-600">
//             Showing {exports.length} of {exports.length} exports
//           </div>
//           <div className="flex items-center gap-2">
//             <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 transition">
//               <ChevronLeft size={16} className="text-gray-600" />
//             </button>
//             <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg">1</span>
//             <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 transition">
//               <ChevronRight size={16} className="text-gray-600" />
//             </button>
//           </div>
//         </div>
//       </div>

//       {exports.length === 0 && (
//         <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
//           <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-200">
//             <Download className="h-8 w-8 text-blue-400" />
//           </div>
//           <h3 className="text-lg font-medium text-gray-900 mb-2">No exports yet</h3>
//           <p className="text-gray-500">Your export history will appear here after you export data from company or people search.</p>
//         </div>
//       )}
//     </div>
//   );
// };

// // Settings View Component
// const SettingsView = () => {
//   return (
//     <div className="space-y-6">
//       <div>
//         <h2 className="text-2xl font-bold text-gray-800">Settings</h2>
//         <p className="text-gray-600 mt-1">Manage your account settings and preferences</p>
//       </div>
      
//       <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//         <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Settings</h3>
//         <div className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
//             <input 
//               type="email" 
//               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               defaultValue="user@example.com"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Notification Preferences</label>
//             <div className="space-y-2">
//               <label className="flex items-center">
//                 <input type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" defaultChecked />
//                 <span className="ml-2 text-sm text-gray-700">Email notifications</span>
//               </label>
//               <label className="flex items-center">
//                 <input type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" defaultChecked />
//                 <span className="ml-2 text-sm text-gray-700">Export completion alerts</span>
//               </label>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Main UserDashboard Component
// const UserDashboard = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const selectedPortal = localStorage.getItem('selected_portal') || 'Default Portal';
//   const [activeView, setActiveView] = useState('dashboard');
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);

//   const toggleSidebar = (open) => {
//     setIsSidebarOpen(open);
//   };

//   const handleLogout = async () => {
//     await logout();
//     navigate('/login');
//   };

//   const handlePortalSelect = () => {
//     navigate('/portal-select');
//   };

//   // Render different views based on activeView state
//   const renderActiveView = () => {
//     switch (activeView) {
//       case 'dashboard':
//         return <DashboardView setActiveView={setActiveView} />;
//       case 'company':
//         return <CompanySearchView setActiveView={setActiveView} toggleSidebar={toggleSidebar} />;
//       case 'people':
//         return <PeopleSearchView setActiveView={setActiveView} toggleSidebar={toggleSidebar} />;
//       case 'saved-search':
//         return <SavedSearchView />;
//       case 'exports':
//         return <ExportsView />;
//       case 'settings':
//         return <SettingsView />;
//       default:
//         return <DashboardView setActiveView={setActiveView} />;
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       <SidebarUser 
//         activeView={activeView}
//         setActiveView={setActiveView}
//         handleLogout={handleLogout}
//         isSidebarOpen={isSidebarOpen}
//         toggleSidebar={toggleSidebar}
//       />

//       <main className={`
//         flex-1 overflow-auto transition-all duration-300
//         ${isSidebarOpen ? 'ml-0 lg:ml-64' : 'ml-0 lg:ml-20'}
//       `}>
//         {/* Main Content - No header for saved searches, exports, and settings */}
//         <div className={activeView === 'dashboard' || activeView === 'saved-search' || activeView === 'exports' || activeView === 'settings' ? 'p-6 lg:p-8' : ''}>
//           {renderActiveView()}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default UserDashboard;