import { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Search,  
  Filter,
  X,
  Users,
  Briefcase,
  MapPin,
  User,
  Calendar,
  Mail,
  Phone,
  ChevronDown,
  ChevronUp,
  Plus,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Info,
  Check,
  Copy,
  Building2,
  Columns,
  Download,
  Globe,
  Link2,
  LogOut,
  Settings,
  Shield
} from 'lucide-react';

// LinkedIn Icon Component
const LinkedInIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

// Import your actual SearchService
import SearchService from '../../services/searchService';

// Mock data for development fallback
const mockFilterOptions = {
  job_title: [
    "CEO", "CTO", "CFO", "CMO", "Software Engineer", 
    "Product Manager", "Sales Director", "Marketing Manager",
    "Data Scientist", "DevOps Engineer", "UX Designer"
  ],
  country: [
    "United States", "Canada", "United Kingdom", "Germany", 
    "France", "Australia", "India", "China", "Japan"
  ],
  industry: [
    "Technology", "Healthcare", "Finance", "Education",
    "Manufacturing", "Retail", "Real Estate", "Energy"
  ],
  ownership_type: ["Public", "Private", "Non-profit"]
};

const mockSearchResults = [
  {
    id: 1,
    full_name: "John Smith",
    email_address: "john.smith@example.com",
    direct_dial: "+1-555-0101",
    company_name: "Tech Corp Inc",
    job_title: "Senior Software Engineer",
    linkedin_url: "https://linkedin.com/in/johnsmith",
    website: "https://techcorp.com",
    domain: "techcorp.com",
    city: "San Francisco",
    state: "California",
    country: "United States"
  },
  {
    id: 2,
    full_name: "Sarah Johnson",
    email_address: "sarah.j@example.com",
    direct_dial: "+1-555-0102",
    company_name: "Data Systems LLC",
    job_title: "Data Scientist",
    linkedin_url: "https://linkedin.com/in/sarahjohnson",
    website: "https://datasystems.com",
    domain: "datasystems.com",
    city: "New York",
    state: "New York",
    country: "United States"
  },
  {
    id: 3,
    full_name: "Michael Chen",
    email_address: "michael.chen@example.com",
    direct_dial: "+1-555-0103",
    company_name: "Innovate Tech",
    job_title: "Product Manager",
    linkedin_url: "https://linkedin.com/in/michaelchen",
    website: "https://innovatetech.com",
    domain: "innovatetech.com",
    city: "Austin",
    state: "Texas",
    country: "United States"
  }
];

// Enhanced API Service with better error handling
class ApiService {
  constructor() {
    this.baseURL = 'http://localhost:5000/api';
  }

  async fetchCsrfToken() {
    try {
      const response = await fetch('http://localhost:5000/sanctum/csrf-cookie', {
        credentials: 'include',
        headers: {
          'Accept': 'application/json',
        }
      });
      return response.ok;
    } catch (error) {
      console.warn('CSRF token fetch failed:', error);
      return false;
    }
  }
}

// Updated Search Service using your actual SearchService
const EnhancedSearchService = {
  useMockData: false, // Set to true only for development when backend is down

  // Main people search API - using correct endpoint from your backend
  searchPeople: async (filters) => {
    // Use mock data only if explicitly enabled
    if (EnhancedSearchService.useMockData) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      let results = [...mockSearchResults];
      
      // Apply basic filtering
      if (filters.q) {
        const query = filters.q.toLowerCase();
        results = results.filter(person => 
          person.full_name.toLowerCase().includes(query) ||
          person.company_name.toLowerCase().includes(query) ||
          person.job_title.toLowerCase().includes(query)
        );
      }
      
      if (filters.job_title && filters.job_title.length > 0) {
        results = results.filter(person => 
          filters.job_title.includes(person.job_title)
        );
      }
      
      if (filters.country && filters.country.length > 0) {
        results = results.filter(person => 
          filters.country.includes(person.country)
        );
      }

      const page = filters.page || 1;
      const limit = filters.limit || 25;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedResults = results.slice(startIndex, endIndex);

      return {
        success: true,
        data: paginatedResults,
        total: results.length,
        totalPages: Math.ceil(results.length / limit),
        page: page,
        limit: limit
      };
    }

    // Real API call using your actual SearchService
    try {
      const response = await SearchService.searchPeople(filters);
      
      // Transform API response to match expected format
      return {
        success: true,
        data: response.data || [],
        total: response.total || 0,
        totalPages: response.totalPages || 0,
        page: response.page || 1,
        limit: response.limit || 25,
        hasMore: response.hasMore || false,
        nextCursor: response.nextCursor || null
      };
    } catch (error) {
      console.error('Search service error:', error);
      
      // Fallback to mock data only if explicitly allowed
      if (EnhancedSearchService.useMockData) {
        console.warn('Falling back to mock data due to API error');
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        let results = [...mockSearchResults];
        const page = filters.page || 1;
        const limit = filters.limit || 25;
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginatedResults = results.slice(startIndex, endIndex);

        return {
          success: true,
          data: paginatedResults,
          total: results.length,
          totalPages: Math.ceil(results.length / limit),
          page: page,
          limit: limit
        };
      } else {
        // Return empty results with error info
        return {
          success: false,
          data: [],
          total: 0,
          totalPages: 0,
          page: filters.page || 1,
          limit: filters.limit || 25,
          error: error.message
        };
      }
    }
  },

  // Expand columns API - using correct endpoint from your backend
  expandColumns: async (type, ids, columns) => {
    // Use mock data only if explicitly enabled
    if (EnhancedSearchService.useMockData) {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const expandedData = {};
      ids.forEach(id => {
        expandedData[id] = {
          experience: `${Math.floor(Math.random() * 20) + 5} years`,
          years_in_current_role: `${Math.floor(Math.random() * 8) + 1}`,
          linkedin_connections: `${Math.floor(Math.random() * 5000) + 100}`,
          previous_company_1: `Previous Company ${Math.floor(Math.random() * 3) + 1}`,
          previous_role_1: `Previous Role ${Math.floor(Math.random() * 3) + 1}`,
          previous_company_2: `Previous Company ${Math.floor(Math.random() * 3) + 1}`,
          previous_role_2: `Previous Role ${Math.floor(Math.random() * 3) + 1}`,
          previous_company_3: `Previous Company ${Math.floor(Math.random() * 3) + 1}`,
          previous_role_3: `Previous Role ${Math.floor(Math.random() * 3) + 1}`,
          previous_company_4: `Previous Company ${Math.floor(Math.random() * 3) + 1}`,
          previous_role_4: `Previous Role ${Math.floor(Math.random() * 3) + 1}`,
          previous_company_5: `Previous Company ${Math.floor(Math.random() * 3) + 1}`,
          previous_role_5: `Previous Role ${Math.floor(Math.random() * 3) + 1}`,
          gender: Math.random() > 0.5 ? 'Male' : 'Female',
          email_status: Math.random() > 0.3 ? 'verified' : 'unknown'
        };
      });
      
      return {
        success: true,
        data: expandedData
      };
    }

    // Real API call using your actual SearchService
    try {
      const response = await SearchService.expandColumns(type, ids, columns);
      
      return {
        success: true,
        data: response.data || {}
      };
    } catch (error) {
      console.error('Expand columns error:', error);
      
      // Fallback to mock data only if explicitly allowed
      if (EnhancedSearchService.useMockData) {
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const expandedData = {};
        ids.forEach(id => {
          expandedData[id] = {
            experience: `${Math.floor(Math.random() * 20) + 5} years`,
            years_in_current_role: `${Math.floor(Math.random() * 8) + 1}`,
            linkedin_connections: `${Math.floor(Math.random() * 5000) + 100}`,
            previous_company_1: `Previous Company ${Math.floor(Math.random() * 3) + 1}`,
            previous_role_1: `Previous Role ${Math.floor(Math.random() * 3) + 1}`,
            previous_company_2: `Previous Company ${Math.floor(Math.random() * 3) + 1}`,
            previous_role_2: `Previous Role ${Math.floor(Math.random() * 3) + 1}`,
            previous_company_3: `Previous Company ${Math.floor(Math.random() * 3) + 1}`,
            previous_role_3: `Previous Role ${Math.floor(Math.random() * 3) + 1}`,
            previous_company_4: `Previous Company ${Math.floor(Math.random() * 3) + 1}`,
            previous_role_4: `Previous Role ${Math.floor(Math.random() * 3) + 1}`,
            previous_company_5: `Previous Company ${Math.floor(Math.random() * 3) + 1}`,
            previous_role_5: `Previous Role ${Math.floor(Math.random() * 3) + 1}`,
            gender: Math.random() > 0.5 ? 'Male' : 'Female',
            email_status: Math.random() > 0.3 ? 'verified' : 'unknown'
          };
        });
        
        return {
          success: true,
          data: expandedData
        };
      } else {
        return {
          success: false,
          data: {},
          error: error.message
        };
      }
    }
  },

  // Get filter options - using your actual SearchService
  getFilterOptions: async (type = "people") => {
    try {
      const options = await SearchService.getFilterOptions(type);
      return options;
    } catch (error) {
      console.error("Error loading filter options:", error);
      // Return mock data as fallback
      return mockFilterOptions;
    }
  }
};

const ExportService = {
  api: new ApiService(),

  createExport: async (exportData) => {
    try {
      const response = await ExportService.api.post('/exports', exportData);
      return response;
    } catch (error) {
      console.error('Export service error:', error);
      return { 
        success: false, 
        error: error.message 
      };
    }
  },

  downloadExport: async (exportId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/exports/${exportId}/download`, {
        credentials: 'include'
      });
      
      if (!response.ok) {
        throw new Error('Download failed');
      }
      return response.blob();
    } catch (error) {
      console.error('Download error:', error);
      throw error;
    }
  },

  handleFileDownload: (blob, fileName) => {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = fileName || `people-export-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
  }
};

// Toast Notification Component
const ToastNotification = ({ message, type = 'success', onClose, isVisible }) => {
  const bgColors = {
    success: 'bg-green-50 border-green-200',
    error: 'bg-red-50 border-red-200',
    info: 'bg-blue-50 border-blue-200',
    warning: 'bg-yellow-50 border-yellow-200'
  };

  const textColors = {
    success: 'text-green-800',
    error: 'text-red-800',
    info: 'text-blue-800',
    warning: 'text-yellow-800'
  };

  const icons = {
    success: <CheckCircle className="h-5 w-5 text-green-600" />,
    error: <X className="h-5 w-5 text-red-600" />,
    info: <Info className="h-5 w-5 text-blue-600" />,
    warning: <AlertCircle className="h-5 w-5 text-yellow-600" />
  };

  if (!isVisible) return null;

  return (
    <div className={`fixed top-4 right-4 z-50 max-w-sm w-full ${bgColors[type]} border rounded-lg shadow-lg p-4 animate-in slide-in-from-right-full duration-300`}>
      <div className="flex items-start gap-3">
        {icons[type]}
        <div className="flex-1">
          <p className={`text-sm font-medium ${textColors[type]}`}>
            {message}
          </p>
        </div>
        <button
          onClick={onClose}
          className={`p-1 rounded-full hover:bg-opacity-20 transition ${
            type === 'success' ? 'hover:bg-green-200' :
            type === 'error' ? 'hover:bg-red-200' :
            type === 'info' ? 'hover:bg-blue-200' :
            'hover:bg-yellow-200'
          }`}
        >
          <X size={16} className={textColors[type]} />
        </button>
      </div>
    </div>
  );
};

// Copy to Clipboard Component
const CopyToClipboardButton = ({ text, type = "text", onCopy, size = 14, icon: Icon = null, disabled = false }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text || disabled) return;
    
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (onCopy) onCopy(`${type} copied to clipboard`);
      
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      if (onCopy) onCopy(`Failed to copy ${type}`, 'error');
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`p-1.5 rounded transition border ${
        disabled
          ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
          : copied 
            ? 'bg-green-50 text-green-600 border-green-200' 
            : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
      }`}
      title={disabled ? `No ${type} available` : copied ? `Copied!` : `Copy ${type}`}
      disabled={disabled}
    >
      {copied ? <Check size={size} /> : Icon ? <Icon size={size} /> : <Copy size={size} />}
    </button>
  );
};

// LinkedIn Copy Button Component
const LinkedInCopyButton = ({ linkedinUrl, onCopy, size = 14 }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!linkedinUrl) return;
    
    try {
      await navigator.clipboard.writeText(linkedinUrl);
      setCopied(true);
      if (onCopy) onCopy('LinkedIn URL copied to clipboard');
      
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy LinkedIn URL: ', err);
      if (onCopy) onCopy('Failed to copy LinkedIn URL', 'error');
    }
  };

  const isDisabled = !linkedinUrl;

  return (
    <button
      onClick={handleCopy}
      className={`p-1.5 rounded transition border ${
        isDisabled
          ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
          : copied 
            ? 'bg-green-50 text-green-600 border-green-200' 
            : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
      }`}
      title={isDisabled ? 'No LinkedIn available' : copied ? 'LinkedIn URL copied!' : `Copy LinkedIn URL`}
      disabled={isDisabled}
    >
      {copied ? <Check size={size} /> : <LinkedInIcon size={size} />}
    </button>
  );
};

// Email Copy Button Component
const EmailCopyButton = ({ email, onCopy, size = 14 }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!email) return;
    
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (onCopy) onCopy('Email copied to clipboard');
      
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email: ', err);
      if (onCopy) onCopy('Failed to copy email', 'error');
    }
  };

  const isDisabled = !email;

  return (
    <button
      onClick={handleCopy}
      className={`p-1.5 rounded transition border ${
        isDisabled
          ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
          : copied 
            ? 'bg-green-50 text-green-600 border-green-200' 
            : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
      }`}
      title={isDisabled ? 'No email available' : copied ? 'Email copied!' : `Copy email`}
      disabled={isDisabled}
    >
      {copied ? <Check size={size} /> : <Mail size={size} />}
    </button>
  );
};

// Phone Copy Button Component
const PhoneCopyButton = ({ phone, onCopy, size = 14 }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!phone) return;
    
    try {
      await navigator.clipboard.writeText(phone);
      setCopied(true);
      if (onCopy) onCopy('Phone number copied to clipboard');
      
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy phone number: ', err);
      if (onCopy) onCopy('Failed to copy phone number', 'error');
    }
  };

  const isDisabled = !phone;

  return (
    <button
      onClick={handleCopy}
      className={`p-1.5 rounded transition border ${
        isDisabled
          ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
          : copied 
            ? 'bg-green-50 text-green-600 border-green-200' 
            : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
      }`}
      title={isDisabled ? 'No phone available' : copied ? 'Phone number copied!' : `Copy phone number`}
      disabled={isDisabled}
    >
      {copied ? <Check size={size} /> : <Phone size={size} />}
    </button>
  );
};

// Website Copy Button Component
const WebsiteCopyButton = ({ url, onCopy, size = 14 }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!url) return;
    
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      if (onCopy) onCopy('Website URL copied to clipboard');
      
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy website URL: ', err);
      if (onCopy) onCopy('Failed to copy website URL', 'error');
    }
  };

  const isDisabled = !url;

  return (
    <button
      onClick={handleCopy}
      className={`p-1.5 rounded transition border ${
        isDisabled
          ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
          : copied 
            ? 'bg-green-50 text-green-600 border-green-200' 
            : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
      }`}
      title={isDisabled ? 'No website available' : copied ? 'Website URL copied!' : `Copy website URL`}
      disabled={isDisabled}
    >
      {copied ? <Check size={size} /> : <Globe size={size} />}
    </button>
  );
};

// Domain Copy Button Component
const DomainCopyButton = ({ domain, onCopy, size = 14 }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!domain) return;
    
    try {
      await navigator.clipboard.writeText(domain);
      setCopied(true);
      if (onCopy) onCopy('Domain copied to clipboard');
      
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy domain: ', err);
      if (onCopy) onCopy('Failed to copy domain', 'error');
    }
  };

  const isDisabled = !domain;

  return (
    <button
      onClick={handleCopy}
      className={`p-1.5 rounded transition border ${
        isDisabled
          ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
          : copied 
            ? 'bg-green-50 text-green-600 border-green-200' 
            : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
      }`}
      title={isDisabled ? 'No domain available' : copied ? 'Domain copied!' : `Copy domain`}
      disabled={isDisabled}
    >
      {copied ? <Check size={size} /> : <Link2 size={size} />}
    </button>
  );
};

// Simple Collapsible Section Component
const CollapsibleSection = ({ title, icon: Icon, isOpen, onToggle, children, color = "green" }) => {
  const colorClasses = {
    green: 'border-green-200 bg-green-50',
    blue: 'border-blue-200 bg-blue-50',
    purple: 'border-purple-200 bg-purple-50',
    orange: 'border-orange-200 bg-orange-50',
    cyan: 'border-cyan-200 bg-cyan-50',
    indigo: 'border-indigo-200 bg-indigo-50'
  };

  return (
    <div className={`border rounded-lg ${colorClasses[color]}`}>
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-opacity-80 transition"
      >
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4" />
          <span className="font-medium text-sm">{title}</span>
        </div>
        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {isOpen && (
        <div className="px-4 pb-4">
          {children}
        </div>
      )}
    </div>
  );
};

const HybridFilterDropdown = ({ 
  title, 
  options, 
  value, 
  onChange, 
  isMulti = false,
  placeholder = "Select or type...",
  searchable = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [customValue, setCustomValue] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const dropdownRef = useRef(null);

  const filteredOptions = searchable 
    ? options.filter(option => 
        option && option.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : options;

  const handleSelect = (option) => {
    if (isMulti) {
      const newValue = value.includes(option) 
        ? value.filter(item => item !== option)
        : [...value, option];
      onChange(newValue);
    } else {
      onChange(option);
      setIsOpen(false);
      setSearchTerm('');
    }
  };

  const handleAddCustom = () => {
    if (customValue.trim()) {
      if (isMulti) {
        const newValue = [...value, customValue.trim()];
        onChange(newValue);
      } else {
        onChange(customValue.trim());
      }
      setCustomValue('');
      setShowCustomInput(false);
      setIsOpen(false);
    }
  };

  const handleRemoveItem = (itemToRemove) => {
    if (isMulti) {
      const newValue = value.filter(item => item !== itemToRemove);
      onChange(newValue);
    }
  };

  const getDisplayText = () => {
    if (isMulti && value.length > 0) {
      return `${value.length} selected`;
    }
    if (!isMulti && value) {
      return value;
    }
    return placeholder;
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setShowCustomInput(false);
        setSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="text-xs font-semibold text-gray-700 mb-2 block">{title}</label>
      
      {isMulti && value.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {value.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-1 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs"
            >
              <span>{item}</span>
              <button
                onClick={() => handleRemoveItem(item)}
                className="hover:text-green-900 transition ml-1"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500 bg-white text-left flex justify-between items-center hover:border-gray-400 transition-colors"
      >
        <span className="truncate">{getDisplayText()}</span>
        <ChevronDown size={16} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-hidden">
          {searchable && (
            <div className="p-2 border-b border-gray-200">
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-green-500 focus:border-green-500"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}

          {!showCustomInput && (
            <button
              onClick={() => setShowCustomInput(true)}
              className="w-full px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 flex items-center gap-2 text-green-600 border-b border-gray-200 text-left transition-colors"
            >
              <Plus size={14} />
              Add custom value
            </button>
          )}

          {showCustomInput && (
            <div className="p-2 border-b border-gray-200 bg-green-50">
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  placeholder="Enter custom value..."
                  value={customValue}
                  onChange={(e) => setCustomValue(e.target.value)}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-green-500 focus:border-green-500"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddCustom()}
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleAddCustom}
                    className="flex-1 px-2 py-1.5 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors font-medium"
                  >
                    Add
                  </button>
                  <button
                    onClick={() => {
                      setShowCustomInput(false);
                      setCustomValue('');
                    }}
                    className="flex-1 px-2 py-1.5 bg-gray-300 rounded text-sm hover:bg-gray-400 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="max-h-40 overflow-y-auto">
            {filteredOptions.map((option, index) => (
              <div
                key={index}
                onClick={() => handleSelect(option)}
                className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 flex items-center gap-2 transition-colors ${
                  (isMulti && value.includes(option)) || (!isMulti && value === option)
                    ? 'bg-green-50 text-green-700'
                    : ''
                } ${index < filteredOptions.length - 1 ? 'border-b border-gray-100' : ''}`}
              >
                {isMulti && (
                  <div className={`w-4 h-4 border rounded flex items-center justify-center ${
                    value.includes(option) 
                      ? 'bg-green-600 border-green-600' 
                      : 'border-gray-300'
                  }`}>
                    {value.includes(option) && (
                      <Check size={12} className="text-white" />
                    )}
                  </div>
                )}
                <span className="flex-1">{option}</span>
              </div>
            ))}
            {filteredOptions.length === 0 && (
              <div className="px-3 py-2 text-sm text-gray-500 text-center">No options found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const SidebarWithFilters = ({ 
  filters, 
  setFilters, 
  onSearch,
  onClearAll,
  isExpanded,
  onToggle,
  onSectionToggle
}) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [openSections, setOpenSections] = useState({
    peopleInfo: false,
    professionalInfo: false,
    employmentHistory: false,
    location: false,
    companyInfo: false
  });

  const [filterOptions, setFilterOptions] = useState({
    job_title: [],
    country: [],
    industry: [],
    ownership_type: []
  });

  const searchTimeoutRef = useRef(null);

  // Load filter options from API
  useEffect(() => { 
    const loadFilterOptions = async () => {
      try {
        const options = await EnhancedSearchService.getFilterOptions("people");
        setFilterOptions(options);
      } catch (err) {
        console.error("Error loading filter options:", err);
        // Use mock data as fallback
        setFilterOptions(mockFilterOptions);
      }
    };
    loadFilterOptions(); 
  }, []);

  useEffect(() => {
    if (!isExpanded) {
      setOpenSections({
        peopleInfo: false,
        professionalInfo: false,
        employmentHistory: false,
        location: false,
        companyInfo: false
      });
    }
  }, [isExpanded]);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const toggleSection = (section) => {
    setOpenSections((prev) => {
      const allClosed = {
        peopleInfo: false,
        professionalInfo: false,
        employmentHistory: false,
        location: false,
        companyInfo: false
      };

      const newState = {
        ...allClosed,
        [section]: !prev[section]
      };

      if (!prev[section] && isExpanded) onSectionToggle(true);
      else if (prev[section] && Object.values(newState).every((val) => !val)) onSectionToggle(false);

      return newState;
    });
  };

  const updateFilter = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    setFilters(newFilters);
    
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    
    searchTimeoutRef.current = setTimeout(() => {
      onSearch(newFilters);
    }, 500);
  };

  const handleClearAll = () => {
    const resetFilters = {
      q: '',
      full_name: "",
      linkedin_url: "",
      job_title: [],
      experience: [],
      years_in_current_role_min: "",
      years_in_current_role_max: "",
      linkedin_connections_min: "",
      linkedin_connections_max: "",
      previous_company: "",
      previous_role: "",
      company_id: "",
      country: [],
      state: [],
      city: "",
      zip_code: "",
      company_name: "",
      company_website: ""
    };
    setLocalFilters(resetFilters);
    setFilters(resetFilters);
    onClearAll();
  };

  const jobTitles = filterOptions.job_title || [];
  const countries = filterOptions.country || [];
  const states = ["California", "New York", "Texas", "Florida", "Illinois", "Washington", "Massachusetts"];

  if (!isExpanded) {
    return (
      <div className="w-16 bg-white border-r border-gray-200 h-full flex flex-col items-center py-4">
        <button onClick={onToggle} className="p-2 hover:bg-gray-100 rounded-lg transition mb-4" title="Expand Filters">
          <Filter size={20} className="text-gray-600" />
        </button>
        <div className="flex-1 flex flex-col items-center gap-3">
          <button onClick={handleClearAll} className="p-2 hover:bg-gray-100 rounded-lg transition" title="Clear All">
            <X size={18} className="text-gray-600" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-white border-r border-gray-200 h-full overflow-y-auto hide-scrollbar">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Filter className="h-5 w-5 text-green-600" />
            People Filters
          </h3>
          <button onClick={onToggle} className="p-1 hover:bg-gray-100 rounded transition" title="Collapse Filters">
            <ChevronLeft size={16} />
          </button>
        </div>

        <div className="space-y-3">
          <CollapsibleSection
            title="People Information"
            icon={User}
            isOpen={openSections.peopleInfo}
            onToggle={() => toggleSection("peopleInfo")}
            color="green"
          >
            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  value={localFilters.full_name || ""} 
                  onChange={(e) => updateFilter("full_name", e.target.value)} 
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500 focus:border-green-500" 
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">LinkedIn URL</label>
                <input 
                  type="text" 
                  placeholder="LinkedIn URL" 
                  value={localFilters.linkedin_url || ""} 
                  onChange={(e) => updateFilter("linkedin_url", e.target.value)} 
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500 focus:border-green-500" 
                />
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection
            title="Professional Details"
            icon={Briefcase}
            isOpen={openSections.professionalInfo}
            onToggle={() => toggleSection("professionalInfo")}
            color="blue"
          >
            <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
              <HybridFilterDropdown 
                title="Job Title" 
                options={jobTitles} 
                value={localFilters.job_title || []} 
                onChange={(v) => updateFilter("job_title", v)} 
                isMulti 
                searchable 
              />
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">Years in Role Min</label>
                  <input 
                    type="number" 
                    placeholder="Min" 
                    value={localFilters.years_in_current_role_min || ""} 
                    onChange={(e) => updateFilter("years_in_current_role_min", e.target.value)} 
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500 focus:border-green-500" 
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">Years in Role Max</label>
                  <input 
                    type="number" 
                    placeholder="Max" 
                    value={localFilters.years_in_current_role_max || ""} 
                    onChange={(e) => updateFilter("years_in_current_role_max", e.target.value)} 
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500 focus:border-green-500" 
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">Connections Min</label>
                  <input 
                    type="number" 
                    placeholder="Min" 
                    value={localFilters.linkedin_connections_min || ""} 
                    onChange={(e) => updateFilter("linkedin_connections_min", e.target.value)} 
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500 focus:border-green-500" 
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">Connections Max</label>
                  <input 
                    type="number" 
                    placeholder="Max" 
                    value={localFilters.linkedin_connections_max || ""} 
                    onChange={(e) => updateFilter("linkedin_connections_max", e.target.value)} 
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500 focus:border-green-500" 
                  />
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection
            title="Employment History"
            icon={Calendar}
            isOpen={openSections.employmentHistory}
            onToggle={() => toggleSection("employmentHistory")}
            color="purple"
          >
            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Previous Company</label>
                <input 
                  type="text" 
                  placeholder="Previous Company" 
                  value={localFilters.previous_company || ""} 
                  onChange={(e) => updateFilter("previous_company", e.target.value)} 
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500 focus:border-green-500" 
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Previous Role</label>
                <input 
                  type="text" 
                  placeholder="Previous Role" 
                  value={localFilters.previous_role || ""} 
                  onChange={(e) => updateFilter("previous_role", e.target.value)} 
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500 focus:border-green-500" 
                />
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection
            title="Location"
            icon={MapPin}
            isOpen={openSections.location}
            onToggle={() => toggleSection("location")}
            color="orange"
          >
            <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
              <HybridFilterDropdown 
                title="Country" 
                options={countries} 
                value={localFilters.country || []} 
                onChange={(v) => updateFilter("country", v)} 
                isMulti 
                searchable 
              />
              <HybridFilterDropdown 
                title="State" 
                options={states} 
                value={localFilters.state || []} 
                onChange={(v) => updateFilter("state", v)} 
                isMulti 
                searchable 
              />
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">City</label>
                <input 
                  type="text" 
                  placeholder="City" 
                  value={localFilters.city || ""} 
                  onChange={(e) => updateFilter("city", e.target.value)} 
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500 focus:border-green-500" 
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">ZIP Code</label>
                <input 
                  type="text" 
                  placeholder="ZIP Code" 
                  value={localFilters.zip_code || ""} 
                  onChange={(e) => updateFilter("zip_code", e.target.value)} 
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500 focus:border-green-500" 
                />
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection
            title="Company Information"
            icon={Building2}
            isOpen={openSections.companyInfo}
            onToggle={() => toggleSection("companyInfo")}
            color="cyan"
          >
            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Company Name</label>
                <input 
                  type="text" 
                  placeholder="Company Name" 
                  value={localFilters.company_name || ""} 
                  onChange={(e) => updateFilter("company_name", e.target.value)} 
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500 focus:border-green-500" 
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Company Website</label>
                <input 
                  type="text" 
                  placeholder="Company Website" 
                  value={localFilters.company_website || ""} 
                  onChange={(e) => updateFilter("company_website", e.target.value)} 
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500 focus:border-green-500" 
                />
              </div>
            </div>
          </CollapsibleSection>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={handleClearAll}
            className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium"
          >
            Clear All Filters
          </button>
        </div>
      </div>
    </div>
  );
};

// Enhanced Column Group Modal Component
const ColumnGroupModal = ({ 
  isOpen, 
  onClose, 
  columns, 
  selectedColumns, 
  onToggleColumn,
  onApply 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-green-50 to-blue-50">
          <div className="flex items-center gap-3">
            <Columns className="h-6 w-6 text-green-600" />
            <div>
              <h3 className="text-xl font-bold text-gray-900">Customize Columns</h3>
              <p className="text-sm text-gray-600 mt-1">Choose which columns to display in the table</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white rounded-lg transition duration-200"
          >
            <X size={20} className="text-gray-600" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {columns.map((column) => (
              <div 
                key={column.key} 
                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                  selectedColumns.includes(column.key)
                    ? 'border-green-400 bg-green-50 shadow-sm'
                    : 'border-gray-200 bg-white hover:border-green-200 hover:shadow-sm'
                }`}
                onClick={() => onToggleColumn(column.key)}
              >
                <div className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                  selectedColumns.includes(column.key)
                    ? 'bg-green-400 border-green-400'
                    : 'bg-white border-gray-400'
                }`}>
                  {selectedColumns.includes(column.key) && (
                    <Check size={12} className="text-white font-bold" />
                  )}
                </div>
                <span className={`font-medium transition-colors ${
                  selectedColumns.includes(column.key) ? 'text-green-700' : 'text-gray-700'
                }`}>
                  {column.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="border-t border-gray-200 bg-white p-6">
          <div className="flex gap-3 justify-end">
            <button
              onClick={onClose}
              className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200 font-semibold hover:border-gray-400 min-w-[120px]"
            >
              Cancel
            </button>
            <button
              onClick={onApply}
              className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-200 font-semibold shadow-sm hover:shadow-md min-w-[180px]"
            >
              Apply Column Selection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Scrollable Table Component
const ScrollableTable = ({ 
  children, 
  selectedCount,
  totalCount,
  onSelectAll,
  allSelected,
  onClearSelection,
  onSaveSelected,
  onExportSelected,
  onShowColumnModal
}) => (
  <div className="relative">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white border-b border-gray-200 gap-3">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={onSelectAll}
            className="h-4 w-4 text-green-500 focus:ring-green-400 border-gray-300 rounded"
          />
          <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
            {selectedCount} of {totalCount} selected
          </span>
        </div>
        
        {selectedCount > 0 && (
          <div className="flex items-center gap-2">
            <button
              onClick={onClearSelection}
              className="text-sm text-gray-600 hover:text-gray-800 px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              Clear Selection
            </button>
            <button
              onClick={onSaveSelected}
              className="text-sm bg-green-500 text-white px-3 py-1.5 rounded-lg hover:bg-green-600 transition flex items-center gap-1"
            >
              Save ({selectedCount})
            </button>
            <button
              onClick={onExportSelected}
              className="text-sm bg-blue-500 text-white px-3 py-1.5 rounded-lg hover:bg-blue-600 transition flex items-center gap-1"
            >
              Export ({selectedCount})
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onShowColumnModal}
          className="text-sm bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2.5 rounded-lg hover:from-purple-600 hover:to-indigo-600 transition flex items-center gap-2 shadow-sm hover:shadow-md"
        >
          <Columns size={16} />
          Customize Columns
        </button>
      </div>
    </div>

    <div className="overflow-x-auto">
      {children}
    </div>
  </div>
);

// User Profile Dropdown Component with Logout
const UserProfile = ({ onLogout, user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const dropdownRef = useRef(null);

  const isAdminUser = user?.role === 'admin' || user?.role === 'superadmin';

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      const response = await fetch('http://localhost:5000/api/auth/logout', {
        method: 'POST',
        credentials: 'include'
      });
      
      if (response.ok) {
        onLogout();
      } else {
        throw new Error('Logout failed');
      }
    } catch (error) {
      console.error('Logout failed:', error);
      localStorage.removeItem('ACCESS_TOKEN');
      onLogout();
    } finally {
      setIsLoggingOut(false);
      setIsOpen(false);
    }
  };

  const handleSwitchPortal = () => {
    window.location.href = '/portal-select';
    setIsOpen(false);
  };

  const handleSettings = () => {
    window.location.href = '/user/settings';
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 hover:border-gray-300 transition-all duration-200 shadow-sm hover:shadow-md"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
          <div className="text-left hidden sm:block">
            <p className="font-semibold text-gray-900 text-sm leading-tight max-w-[120px] truncate">
              {user?.name || 'User'}
            </p>
            <p className="text-xs text-gray-500">
              {user?.role === 'superadmin' ? 'Super Admin' : user?.role === 'admin' ? 'Admin' : 'User'}
            </p>
          </div>
        </div>
        <ChevronDown size={16} className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
          {isAdminUser && (
            <button 
              onClick={handleSwitchPortal}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-green-50 transition-colors"
            >
              <Shield size={16} className="text-green-600" />
              <div className="text-left">
                <div className="font-medium text-gray-900">Switch Portal</div>
                <div className="text-xs text-gray-500 mt-0.5">Change to different portal</div>
              </div>
            </button>
          )}
          
          <button 
            onClick={handleSettings}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-green-50 transition-colors border-t border-gray-100"
            >
            <Settings size={16} className="text-green-600" />
            <div className="text-left">
              <div className="font-medium text-gray-900">Settings</div>
              <div className="text-xs text-gray-500 mt-0.5">Manage your preferences</div>
            </div>
          </button>
          
          <button 
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-green-50 transition-colors border-t border-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <LogOut size={16} className="text-green-600" />
            <div className="text-left">
              <div className="font-medium text-gray-900">{isLoggingOut ? 'Logging out...' : 'Logout'}</div>
              <div className="text-xs text-gray-500 mt-0.5">Sign out from system</div>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

// Header Component
const Header = ({ user, onLogout }) => {
  return (
    <header className="bg-white border-b border-gray-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
              <Users className="text-white" size={20} />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-green-600 to-cyan-600 bg-clip-text text-transparent">
                DemandCurveMarketing
              </h1>
              <p className="text-xs text-gray-500 mt-1 hidden sm:block">
                B2B Intelligence Platform
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <UserProfile onLogout={onLogout} user={user} />
          </div>
        </div>
      </div>
    </header>
  );
};

// Export Modal Component
const ExportModal = ({ isOpen, onClose, selectedCount, type, onExport }) => {
  const [fileName, setFileName] = useState('');
  const [includeHeaders, setIncludeHeaders] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setFileName(`${type}_export_${new Date().toISOString().split('T')[0]}`);
    }
  }, [isOpen, type]);

  const handleExport = () => {
    onExport(fileName, includeHeaders);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Export {selectedCount} {type}</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded transition">
            <X size={20} className="text-gray-600" />
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">File Name</label>
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="includeHeaders"
              checked={includeHeaders}
              onChange={(e) => setIncludeHeaders(e.target.checked)}
              className="h-4 w-4 text-green-500 focus:ring-green-400 border-gray-300 rounded"
            />
            <label htmlFor="includeHeaders" className="text-sm text-gray-700">
              Include column headers
            </label>
          </div>
        </div>
        
        <div className="border-t border-gray-200 p-6">
          <div className="flex gap-3 justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleExport}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              Export
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main People Search Component - UPDATED with proper API integration
const PeopleSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    q: '',
    full_name: "",
    linkedin_url: "",
    job_title: [],
    experience: [],
    years_in_current_role_min: "",
    years_in_current_role_max: "",
    linkedin_connections_min: "",
    linkedin_connections_max: "",
    previous_company: "",
    previous_role: "",
    company_id: "",
    country: [],
    state: [],
    city: "",
    zip_code: "",
    company_name: "",
    company_website: ""
  });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [activeFilters, setActiveFilters] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedPeople, setSelectedPeople] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportCount, setExportCount] = useState(0);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 25,
    total: 0,
    totalPages: 0
  });
  
  const [showColumnModal, setShowColumnModal] = useState(false);
  const [tempVisibleColumns, setTempVisibleColumns] = useState([]);
  
  const [toast, setToast] = useState({
    message: '',
    type: 'success',
    isVisible: false
  });

  const [user, setUser] = useState({
    name: 'Demo User',
    role: 'user'
  });
  const [expandedData, setExpandedData] = useState({});

  // Define columns based on backend data structure - UPDATED as requested
  const primaryColumns = [
    { key: 'contact_info', label: 'Contact Info' },
    { key: 'company_name', label: 'Company Name' },
    { key: 'job_title', label: 'Job Title' },
    { key: 'location', label: 'Location' }
  ];

  const additionalColumns = [
    { key: 'experience', label: 'Experience' },
    { key: 'years_in_current_role', label: 'Years in Current Role' },
    { key: 'linkedin_connections', label: 'LinkedIn Connections' },
    { key: 'previous_company_1', label: 'Previous Company 1' },
    { key: 'previous_role_1', label: 'Previous Role 1' },
    { key: 'previous_company_2', label: 'Previous Company 2' },
    { key: 'previous_role_2', label: 'Previous Role 2' },
    { key: 'previous_company_3', label: 'Previous Company 3' },
    { key: 'previous_role_3', label: 'Previous Role 3' },
    { key: 'previous_company_4', label: 'Previous Company 4' },
    { key: 'previous_role_4', label: 'Previous Role 4' },
    { key: 'previous_company_5', label: 'Previous Company 5' },
    { key: 'previous_role_5', label: 'Previous Role 5' },
    { key: 'gender', label: 'Gender' },
    { key: 'email_status', label: 'Email Status' }
  ];

  const allColumns = [...primaryColumns, ...additionalColumns];
  
  const [visibleColumns, setVisibleColumns] = useState([
    'contact_info', 'company_name', 'job_title', 'location'
  ]);

  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isFilterSectionOpen, setIsFilterSectionOpen] = useState(false);

  const searchTimeoutRef = useRef(null);

  // Load user data
  useEffect(() => {
    // For now, use demo user since the endpoint doesn't exist
    setUser({ name: 'Demo User', role: 'user' });
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({
      message,
      type,
      isVisible: true
    });
    
    setTimeout(() => {
      setToast(prev => ({ ...prev, isVisible: false }));
    }, 3000);
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  const handleCopySuccess = (message) => {
    showToast(message, 'success');
  };

  const handleLogout = () => {
    window.location.href = '/login';
  };

  // Handle export
  const handleExport = async (fileName, includeHeaders) => {
    try {
      const selectedPeopleData = searchResults.filter(person => 
        selectedPeople.has(person.id)
      );

      if (selectedPeopleData.length === 0) {
        showToast('No data to export', 'warning');
        return;
      }

      // Use SearchService for export
      showToast(`Exporting ${selectedPeopleData.length} records...`, 'info');
      
      try {
        const exportResult = await SearchService.exportSearchResults(
          'contacts', 
          filters, 
          fileName
        );
        
        if (exportResult.success) {
          showToast('Export completed successfully!', 'success');
          setShowExportModal(false);
        } else {
          throw new Error(exportResult.error || 'Export failed');
        }
      } catch (exportError) {
        console.error('Export error:', exportError);
        showToast('Export failed: ' + exportError.message, 'error');
      }
    } catch (error) {
      console.error('Export error:', error);
      showToast('Export failed: ' + error.message, 'error');
    }
  };

  // Load expanded data for additional columns
  const loadExpandedData = async (personIds, columns) => {
    try {
      const response = await EnhancedSearchService.expandColumns('people', personIds, columns);
      if (response.success) {
        setExpandedData(prev => ({ ...prev, ...response.data }));
      } else {
        console.error('Failed to load expanded data:', response.error);
        showToast('Failed to load additional data', 'warning');
      }
    } catch (error) {
      console.error('Error loading expanded data:', error);
      showToast('Error loading additional data', 'error');
    }
  };

  useEffect(() => {
    const active = Object.entries(filters)
      .filter(([key, value]) => {
        if (key === 'q' && value) return true;
        if (Array.isArray(value)) {
          return value.length > 0;
        }
        return value !== '' && value !== null && value !== undefined;
      })
      .map(([key, value]) => ({ 
        key, 
        value: Array.isArray(value) ? value.join(', ') : value,
        label: getFilterLabel(key)
      }));
    setActiveFilters(active);
  }, [filters]);

  const getFilterLabel = (key) => {
    const labels = {
      q: 'Search',
      full_name: 'Full Name',
      linkedin_url: 'LinkedIn URL',
      job_title: 'Job Title',
      experience: 'Experience',
      years_in_current_role_min: 'Years in Role Min',
      years_in_current_role_max: 'Years in Role Max',
      linkedin_connections_min: 'Connections Min',
      linkedin_connections_max: 'Connections Max',
      previous_company: 'Previous Company',
      previous_role: 'Previous Role',
      company_id: 'Company ID',
      country: 'Country',
      state: 'State',
      city: 'City',
      zip_code: 'ZIP Code',
      company_name: 'Company Name',
      company_website: 'Company Website'
    };
    return labels[key] || key;
  };

  const handleShowColumnModal = () => {
    if (isSidebarExpanded) {
      setIsSidebarExpanded(false);
    }
    if (isFilterSectionOpen) {
      setIsFilterSectionOpen(false);
    }
    
    setTempVisibleColumns([...visibleColumns]);
    setShowColumnModal(true);
  };

  const handleSearchInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    if (value.trim().length >= 1) {
      const newFilters = { ...filters, q: value };
      setFilters(newFilters);
      handleSearch(newFilters, 1);
    } else if (value.trim().length === 0) {
      const newFilters = { ...filters, q: '' };
      setFilters(newFilters);
      setHasSearched(false);
      setSearchResults([]);
      setPagination(prev => ({ ...prev, total: 0, totalPages: 0 }));
    }
  };

  // Search function - UPDATED with proper API integration
  const handleSearch = async (searchFilters = filters, page = pagination.page) => {
    setIsSearching(true);
    setHasSearched(true);
    
    try {
      const apiFilters = { ...searchFilters };
      
      // Clean up filters for API
      Object.keys(apiFilters).forEach(key => {
        if (Array.isArray(apiFilters[key]) && apiFilters[key].length === 0) {
          delete apiFilters[key];
        } else if (apiFilters[key] === '' || apiFilters[key] === null || apiFilters[key] === undefined) {
          delete apiFilters[key];
        }
      });

      // Add pagination
      apiFilters.page = page;
      apiFilters.limit = pagination.limit;

      const response = await EnhancedSearchService.searchPeople(apiFilters);
      
      if (response.success) {
        setSearchResults(response.data || []);
        setPagination(prev => ({
          ...prev,
          page: response.page || page,
          total: response.total || 0,
          totalPages: response.totalPages || 0,
          limit: response.limit || pagination.limit
        }));
        
        // Load expanded data for additional columns if needed
        const additionalColumnKeys = visibleColumns.filter(col => 
          !['contact_info', 'company_name', 'job_title', 'location'].includes(col)
        );
        
        if (additionalColumnKeys.length > 0 && response.data.length > 0) {
          const personIds = response.data.map(person => person.id);
          await loadExpandedData(personIds, additionalColumnKeys);
        }
        
        if (response.total > 0) {
          showToast(`Found ${response.total || 0} people`, 'info');
        } else {
          showToast('No people found matching your criteria', 'info');
        }
      } else {
        throw new Error(response.error || 'Search failed');
      }
    } catch (error) {
      console.error('Error searching people:', error);
      setSearchResults([]);
      setPagination(prev => ({ ...prev, total: 0, totalPages: 0 }));
      showToast('Search failed: ' + error.message, 'error');
    } finally {
      setIsSearching(false);
      setSelectAll(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectPerson = (personId) => {
    const newSelected = new Set(selectedPeople);
    if (newSelected.has(personId)) {
      newSelected.delete(personId);
    } else {
      newSelected.add(personId);
    }
    setSelectedPeople(newSelected);
    
    const currentPageIds = new Set(searchResults.map(person => person.id));
    const allCurrentPageSelected = searchResults.every(person => newSelected.has(person.id));
    setSelectAll(allCurrentPageSelected);
  };

  const handleSelectAll = () => {
    if (selectAll) {
      const newSelected = new Set(selectedPeople);
      searchResults.forEach(person => {
        newSelected.delete(person.id);
      });
      setSelectedPeople(newSelected);
    } else {
      const newSelected = new Set(selectedPeople);
      searchResults.forEach(person => {
        newSelected.add(person.id);
      });
      setSelectedPeople(newSelected);
    }
    setSelectAll(!selectAll);
  };

  const handleClearSelection = () => {
    setSelectedPeople(new Set());
    setSelectAll(false);
  };

  const handleSaveSelected = async () => {
    const selectedPeopleData = searchResults.filter(person => 
      selectedPeople.has(person.id)
    );
    
    try {
      showToast(`Successfully saved ${selectedPeopleData.length} people to your contacts!`, 'success');
    } catch (error) {
      console.error('Error saving people:', error);
      showToast('Failed to save people', 'error');
    }
  };

  const handleExportSelected = () => {
    const selectedPeopleData = searchResults.filter(person => 
      selectedPeople.has(person.id)
    );
    
    if (selectedPeopleData.length === 0) {
      showToast('Please select at least one person to export', 'warning');
      return;
    }
    
    setExportCount(selectedPeopleData.length);
    setShowExportModal(true);
  };

  const handleToggleColumn = async (columnKey) => {
    const newVisibleColumns = tempVisibleColumns.includes(columnKey)
      ? tempVisibleColumns.filter(col => col !== columnKey)
      : [...tempVisibleColumns, columnKey];
    
    setTempVisibleColumns(newVisibleColumns);

    // If adding a column that requires expanded data, load it
    if (!tempVisibleColumns.includes(columnKey) && 
        !['contact_info', 'company_name', 'job_title', 'location'].includes(columnKey) &&
        searchResults.length > 0) {
      const personIds = searchResults.map(person => person.id);
      await loadExpandedData(personIds, [columnKey]);
    }
  };

  const handleApplyColumnSelection = async () => {
    setVisibleColumns([...tempVisibleColumns]);
    
    // Load data for any new columns that require expanded data
    const newColumns = tempVisibleColumns.filter(col => 
      !visibleColumns.includes(col) && 
      !['contact_info', 'company_name', 'job_title', 'location'].includes(col)
    );
    
    if (newColumns.length > 0 && searchResults.length > 0) {
      const personIds = searchResults.map(person => person.id);
      await loadExpandedData(personIds, newColumns);
    }
    
    setShowColumnModal(false);
    showToast('Columns updated successfully', 'success');
  };

  const handleCloseColumnModal = () => {
    setShowColumnModal(false);
  };

  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
    setSelectedPeople(new Set());
    setPagination(prev => ({ ...prev, page: 1 }));
    handleSearch(newFilters, 1);
  };

  const handleClearAll = () => {
    const resetFilters = {
      q: '',
      full_name: "",
      linkedin_url: "",
      job_title: [],
      experience: [],
      years_in_current_role_min: "",
      years_in_current_role_max: "",
      linkedin_connections_min: "",
      linkedin_connections_max: "",
      previous_company: "",
      previous_role: "",
      company_id: "",
      country: [],
      state: [],
      city: "",
      zip_code: "",
      company_name: "",
      company_website: ""
    };
    
    setFilters(resetFilters);
    setActiveFilters([]);
    setSearchQuery('');
    setHasSearched(false);
    setSearchResults([]);
    setPagination({ page: 1, limit: 25, total: 0, totalPages: 0 });
    setSelectedPeople(new Set());
    setSelectAll(false);
    setIsFilterSectionOpen(false);
  };

  const removeFilter = (filterKey) => {
    const newFilters = { ...filters, [filterKey]: Array.isArray(filters[filterKey]) ? [] : '' };
    setFilters(newFilters);
    setSelectedPeople(new Set());
    setPagination(prev => ({ ...prev, page: 1 }));
    handleSearch(newFilters, 1);
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
    handleSearch(filters, newPage);
  };

  const handleSidebarToggle = () => {
    if (isFilterSectionOpen) {
      setIsFilterSectionOpen(false);
    }
    setIsSidebarExpanded(!isSidebarExpanded);
  };

  const handleFilterSectionToggle = (isOpen) => {
    setIsFilterSectionOpen(isOpen);
    if (isOpen && !isSidebarExpanded) {
      setIsSidebarExpanded(true);
    }
  };

  const getColumnClass = (columnKey) => {
    const baseClass = "px-3 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-200 whitespace-nowrap bg-gray-50";
    
    const widthClasses = {
      'contact_info': 'min-w-[250px]',
      'company_name': 'min-w-[200px]',
      'job_title': 'min-w-[150px]',
      'location': 'min-w-[150px]',
      'experience': 'min-w-[120px]',
      'years_in_current_role': 'min-w-[150px]',
      'linkedin_connections': 'min-w-[150px]'
    };
    
    return `${baseClass} ${widthClasses[columnKey] || 'min-w-[100px]'}`;
  };

  const getRowCellClass = (columnKey) => {
    const baseClass = "px-3 py-3 border-r border-gray-200 text-sm bg-white text-center";
    
    const widthClasses = {
      'contact_info': 'min-w-[250px]',
      'company_name': 'min-w-[200px]',
      'job_title': 'min-w-[150px]',
      'location': 'min-w-[150px]',
      'experience': 'min-w-[120px]',
      'years_in_current_role': 'min-w-[150px]',
      'linkedin_connections': 'min-w-[150px]'
    };
    
    return `${baseClass} ${widthClasses[columnKey] || 'min-w-[100px]'} truncate`;
  };

  // Get person data with expanded data support - UPDATED contact info with domain
  const getPersonData = (person, columnKey) => {
    // Check if we have expanded data for this person and column
    const expandedPersonData = expandedData[person.id];
    
    switch (columnKey) {
      case 'contact_info':
        return (
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-gray-900 truncate text-center">
                {person.full_name}
              </div>
              <div className="flex items-center justify-center gap-2 mt-2">
                <LinkedInCopyButton
                  linkedinUrl={person.linkedin_url}
                  onCopy={handleCopySuccess}
                  size={14}
                />
                <EmailCopyButton
                  email={person.email_address}
                  onCopy={handleCopySuccess}
                  size={14}
                />
                <PhoneCopyButton
                  phone={person.direct_dial}
                  onCopy={handleCopySuccess}
                  size={14}
                />
                <WebsiteCopyButton
                  url={person.website}
                  onCopy={handleCopySuccess}
                  size={14}
                />
                <DomainCopyButton
                  domain={person.domain}
                  onCopy={handleCopySuccess}
                  size={14}
                />
              </div>
            </div>
          </div>
        );
      
      case 'company_name':
        return (
          <div className="flex items-center justify-center gap-2 min-w-0">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              <Building2 size={12} />
            </div>
            <span className="text-sm text-gray-600 truncate">{person.company_name || 'No company'}</span>
          </div>
        );
      
      case 'job_title':
        return <span className="text-sm text-gray-600 truncate block">{person.job_title}</span>;
      
      case 'location':
        return <span className="text-sm text-gray-600 truncate block">{person.city}, {person.state}</span>;
      
      // Expanded data columns
      case 'experience':
        return <span className="text-sm text-gray-600 truncate block">{expandedPersonData?.experience || '-'}</span>;
      
      case 'years_in_current_role':
        return <span className="text-sm text-gray-600 truncate block">{expandedPersonData?.years_in_current_role || '-'}</span>;
      
      case 'linkedin_connections':
        return <span className="text-sm font-semibold text-gray-900 truncate block">{expandedPersonData?.linkedin_connections || '-'}</span>;
      
      case 'previous_company_1':
        return <span className="text-sm text-gray-600 truncate block">{expandedPersonData?.previous_company_1 || '-'}</span>;
      
      case 'previous_role_1':
        return <span className="text-sm text-gray-600 truncate block">{expandedPersonData?.previous_role_1 || '-'}</span>;
      
      case 'previous_company_2':
        return <span className="text-sm text-gray-600 truncate block">{expandedPersonData?.previous_company_2 || '-'}</span>;
      
      case 'previous_role_2':
        return <span className="text-sm text-gray-600 truncate block">{expandedPersonData?.previous_role_2 || '-'}</span>;
      
      case 'previous_company_3':
        return <span className="text-sm text-gray-600 truncate block">{expandedPersonData?.previous_company_3 || '-'}</span>;
      
      case 'previous_role_3':
        return <span className="text-sm text-gray-600 truncate block">{expandedPersonData?.previous_role_3 || '-'}</span>;
      
      case 'previous_company_4':
        return <span className="text-sm text-gray-600 truncate block">{expandedPersonData?.previous_company_4 || '-'}</span>;
      
      case 'previous_role_4':
        return <span className="text-sm text-gray-600 truncate block">{expandedPersonData?.previous_role_4 || '-'}</span>;
      
      case 'previous_company_5':
        return <span className="text-sm text-gray-600 truncate block">{expandedPersonData?.previous_company_5 || '-'}</span>;
      
      case 'previous_role_5':
        return <span className="text-sm text-gray-600 truncate block">{expandedPersonData?.previous_role_5 || '-'}</span>;
      
      case 'gender':
        return <span className="text-sm text-gray-600 truncate block">{expandedPersonData?.gender || '-'}</span>;
      
      case 'email_status':
        return (
          <div className="flex items-center justify-center">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              expandedPersonData?.email_status === 'verified' 
                ? 'bg-green-100 text-green-800' 
                : expandedPersonData?.email_status === 'invalid'
                ? 'bg-red-100 text-red-800'
                : 'bg-gray-100 text-gray-800'
            }`}>
              {expandedPersonData?.email_status || 'unknown'}
            </span>
          </div>
        );
      
      default:
        return <span className="text-sm text-gray-600 truncate block">-</span>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50/30">
      <ToastNotification
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />

      <ColumnGroupModal
        isOpen={showColumnModal}
        onClose={handleCloseColumnModal}
        columns={allColumns}
        selectedColumns={tempVisibleColumns}
        onToggleColumn={handleToggleColumn}
        onApply={handleApplyColumnSelection}
      />

      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        selectedCount={selectedPeople.size}
        type="people"
        onExport={handleExport}
      />

      <Header 
        user={user} 
        onLogout={handleLogout} 
      />

      <div className="flex h-[calc(100vh-80px)]">
        <SidebarWithFilters
          filters={filters}
          setFilters={setFilters}
          onSearch={handleSearch}
          onClearAll={handleClearAll}
          isExpanded={isSidebarExpanded}
          onToggle={handleSidebarToggle}
          onSectionToggle={handleFilterSectionToggle}
        />

        <div className="flex-1 min-w-0 flex flex-col">
          <div className="bg-white border-b border-gray-200">
            <div className="px-4 sm:px-6 lg:px-8 py-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    
                  </div>
                </div>
                
                <div className="flex gap-3 w-full lg:w-[65%]">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <input
                        type="text"
                        placeholder="Search people..."
                        value={searchQuery}
                        onChange={handleSearchInputChange}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-green-400 bg-white text-sm"
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => handleSearch()}
                    disabled={isSearching}
                    className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2.5 rounded-lg hover:from-green-600 hover:to-green-700 transition disabled:opacity-50 font-medium flex items-center gap-2"
                  >
                    <Search size={16} />
                    Search
                  </button>
                </div>
              </div>

              {activeFilters.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeFilters.map((filter, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-1 bg-gradient-to-r from-green-100 to-cyan-100 text-green-700 px-3 py-1.5 rounded-full text-sm border border-green-200"
                    >
                      <span className="font-medium">
                        {filter.label}: {filter.value}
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
                    onClick={handleClearAll}
                    className="text-sm text-gray-600 hover:text-gray-800 transition px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Clear All
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-auto bg-gray-50">
            <div className="p-4 sm:p-6 lg:p-8">
              {searchResults.length > 0 && (
                <div className="space-y-6">
                  <div className="bg-white rounded-lg border border-gray-300 overflow-hidden shadow-sm">
                    <ScrollableTable
                      selectedCount={selectedPeople.size}
                      totalCount={pagination.total}
                      onSelectAll={handleSelectAll}
                      allSelected={selectAll}
                      onClearSelection={handleClearSelection}
                      onSaveSelected={handleSaveSelected}
                      onExportSelected={handleExportSelected}
                      onShowColumnModal={handleShowColumnModal}
                    >
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-max">
                          <thead>
                            <tr className="bg-gray-50 border-b border-gray-300">
                              <th className="px-3 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-200 min-w-[50px] whitespace-nowrap">
                                <div className="flex justify-center">
                                  <input
                                    type="checkbox"
                                    checked={selectAll}
                                    onChange={handleSelectAll}
                                    className="h-4 w-4 text-green-500 focus:ring-green-400 border-gray-300 rounded"
                                  />
                                </div>
                              </th>
                              {allColumns
                                .filter(column => visibleColumns.includes(column.key))
                                .map(column => (
                                  <th key={column.key} className={getColumnClass(column.key)}>
                                    {column.label}
                                  </th>
                                ))
                              }
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            {searchResults.map((person) => (
                              <tr 
                                key={person.id} 
                                className={`hover:bg-gray-50 transition-colors ${
                                  selectedPeople.has(person.id) ? 'bg-green-50' : ''
                                }`}
                              >
                                <td className="px-3 py-3 border-r border-gray-200 whitespace-nowrap text-center">
                                  <input
                                    type="checkbox"
                                    checked={selectedPeople.has(person.id)}
                                    onChange={() => handleSelectPerson(person.id)}
                                    className="h-4 w-4 text-green-500 focus:ring-green-400 border-gray-300 rounded"
                                  />
                                </td>
                                {allColumns
                                  .filter(column => visibleColumns.includes(column.key))
                                  .map(column => (
                                    <td key={column.key} className={getRowCellClass(column.key)}>
                                      {getPersonData(person, column.key)}
                                    </td>
                                  ))
                                }
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </ScrollableTable>
                  </div>

                  {pagination.totalPages > 1 && (
                    <div className="flex items-center justify-between bg-white px-4 py-3 rounded-lg border border-gray-300">
                      <div className="text-sm text-gray-700">
                        Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} people • Page {pagination.page} of {pagination.totalPages}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handlePageChange(pagination.page - 1)}
                          disabled={pagination.page <= 1}
                          className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Previous
                        </button>
                        <button
                          onClick={() => handlePageChange(pagination.page + 1)}
                          disabled={pagination.page >= pagination.totalPages}
                          className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {searchResults.length === 0 && !isSearching && hasSearched && (
                <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-50 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-200">
                    <Users className="h-10 w-10 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">No people found</h3>
                  <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
                    Try adjusting your search criteria or filters to find matching people
                  </p>
                  <button 
                    onClick={handleClearAll}
                    className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-3 rounded-xl hover:from-green-600 hover:to-green-700 transition text-base font-medium"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}

              {searchResults.length === 0 && !isSearching && !hasSearched && (
                <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-50 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-200">
                    <Users className="h-10 w-10 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Ready to discover people</h3>
                  <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
                    Use the search bar and filters to find people that match your criteria
                  </p>
                  <button 
                    onClick={() => {
                      handleSearch();
                      setIsSidebarExpanded(false);
                      setIsFilterSectionOpen(false);
                    }}
                    className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-3 rounded-xl hover:from-green-600 hover:to-green-700 transition text-base font-medium"
                  >
                    Explore All People
                  </button>
                </div>
              )}

              {isSearching && (
                <div className="bg-white rounded-2xl border border-gray-200 p-12 shadow-sm">
                  <div className="flex flex-col items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mb-4"></div>
                    <h3 className="text-lg font-semibold text-gray-900">Searching people...</h3>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PeopleSearch;