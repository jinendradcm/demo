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
  MoreHorizontal,
  Building2,
  Columns,
  Download,
  Globe,
  Link2,
  LogOut,
  Settings
} from 'lucide-react';
import SearchService from '../../services/searchService';
import ExportService from '../../services/exportService';

// LinkedIn Icon Component
const LinkedInIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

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
      if (onCopy) onCopy(text, type);
      
      // Reset copied state after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      if (onCopy) onCopy(text, type, false);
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
      if (onCopy) onCopy(linkedinUrl, 'LinkedIn URL');
      
      // Reset copied state after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy LinkedIn URL: ', err);
      if (onCopy) onCopy(linkedinUrl, 'LinkedIn URL', false);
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

// Email Copy Button Component (shows only icon, no email text)
const EmailCopyButton = ({ email, onCopy, size = 14 }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!email) return;
    
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (onCopy) onCopy(email, 'Email');
      
      // Reset copied state after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email: ', err);
      if (onCopy) onCopy(email, 'Email', false);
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

// Phone Copy Button Component (shows only icon, no phone text)
const PhoneCopyButton = ({ phone, onCopy, size = 14 }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!phone) return;
    
    try {
      await navigator.clipboard.writeText(phone);
      setCopied(true);
      if (onCopy) onCopy(phone, 'Phone Number');
      
      // Reset copied state after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy phone number: ', err);
      if (onCopy) onCopy(phone, 'Phone Number', false);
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

// Website Copy Button Component (shows only icon, no website text)
const WebsiteCopyButton = ({ url, onCopy, size = 14 }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!url) return;
    
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      if (onCopy) onCopy(url, 'Website URL');
      
      // Reset copied state after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy website URL: ', err);
      if (onCopy) onCopy(url, 'Website URL', false);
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

// Domain Copy Button Component (shows only icon, no domain text)
const DomainCopyButton = ({ domain, onCopy, size = 14 }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!domain) return;
    
    try {
      await navigator.clipboard.writeText(domain);
      setCopied(true);
      if (onCopy) onCopy(domain, 'Domain');
      
      // Reset copied state after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy domain: ', err);
      if (onCopy) onCopy(domain, 'Domain', false);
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

// Export Modal Component
const ExportModal = ({ 
  isOpen, 
  onClose, 
  selectedCount,
  type = "people",
  onExport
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
      return;
    }

    const finalFileName = fileName.endsWith('.csv') ? fileName : `${fileName}.csv`;
    onExport(finalFileName, includeHeaders);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <Download size={20} className="text-green-600" />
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
        
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              File Name
            </label>
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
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
              className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
            />
            <label htmlFor="includeHeaders" className="text-sm text-gray-700">
              Include column headers
            </label>
          </div>
        </div>
        
        <div className="flex gap-3 p-6 border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2"
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </div>
    </div>
  );
};

// Social Media Icons Component with Copy Functionality
const SocialMediaIcons = ({ person, onCopy }) => {
  const handleCopySuccess = (text, type) => {
    if (onCopy) {
      onCopy(`${type} copied to clipboard`);
    }
  };

  // Extract domain from company website
  const getDomainFromWebsite = (website) => {
    if (!website) return null;
    try {
      const url = new URL(website.startsWith('http') ? website : `https://${website}`);
      return url.hostname.replace('www.', '');
    } catch {
      return website.replace('www.', '').split('/')[0];
    }
  };

  const domain = person.company_website ? getDomainFromWebsite(person.company_website) : null;

  return (
    <div className="flex items-center gap-1">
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
      <DomainCopyButton
        domain={domain}
        onCopy={handleCopySuccess}
        size={14}
      />
      <WebsiteCopyButton
        url={person.company_website}
        onCopy={handleCopySuccess}
        size={14}
      />
    </div>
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

  // Close dropdown when clicking outside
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
      
      {/* Display selected items as chips */}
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
          {/* Search input */}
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

          {/* Custom input option */}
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

          {/* Options list */}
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

  // Search timeout ref for debouncing
  const searchTimeoutRef = useRef(null);

  useEffect(() => { loadFilterOptions(); }, []);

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

  const loadFilterOptions = async () => {
    try {
      const options = await SearchService.getFilterOptions("people");
      setFilterOptions(options);
    } catch (err) {
      console.error("Error loading filter options:", err);
    }
  };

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

  // Update filter and trigger search immediately
  const updateFilter = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    setFilters(newFilters);
    
    // Debounce the search to avoid too many API calls
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    
    searchTimeoutRef.current = setTimeout(() => {
      onSearch(newFilters);
    }, 500); // 500ms debounce
  };

  // Check if any filters are applied
  const hasActiveFilters = () => {
    const filterValues = Object.values(localFilters);
    return filterValues.some(value => {
      if (Array.isArray(value)) {
        return value.length > 0;
      }
      return value !== '' && value !== null && value !== undefined;
    });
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

  const jobTitles = filterOptions.job_title?.length 
    ? filterOptions.job_title 
    : ["CEO", "CTO", "CFO", "VP Engineering", "Director", "Manager", "Senior Engineer", "Software Engineer", "Product Manager"];

  const experienceRanges = ["0-2 years", "3-5 years", "6-10 years", "11-15 years", "15+ years"];
  const countries = filterOptions.country?.length 
    ? filterOptions.country 
    : ["United States", "Canada", "United Kingdom", "Germany", "France", "Australia", "Japan", "China"];
  const states = ["California", "New York", "Texas", "Florida", "Illinois", "Washington", "Massachusetts"];

  // Compact Sidebar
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

  // Expanded Sidebar
  return (
    <div className="w-80 bg-white border-r border-gray-200 h-full overflow-y-auto hide-scrollbar">
      <div className="p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Filter className="h-5 w-5 text-green-600" />
            People Filters
          </h3>
          <button onClick={onToggle} className="p-1 hover:bg-gray-100 rounded transition" title="Collapse Filters">
            <ChevronLeft size={16} />
          </button>
        </div>

        {/* Filter Sections */}
        <div className="space-y-3">

          {/* === PEOPLE INFORMATION === */}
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

          {/* === PROFESSIONAL DETAILS === */}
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

          {/* === EMPLOYMENT HISTORY === */}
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

          {/* === LOCATION === */}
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

          {/* === COMPANY INFORMATION === */}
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

        {/* Action Buttons - Only Clear All now */}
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
        {/* Header */}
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
        
        {/* Scrollable Content Area */}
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
        
        {/* Footer - Fixed at bottom with proper spacing */}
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
    {/* Table Controls - Clean and simple */}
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

    {/* Scrollable Table Container */}
    <div className="overflow-x-auto">
      {children}
    </div>
  </div>
);

// User Profile Dropdown Component
const UserProfileDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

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
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
      >
        <User size={16} className="text-gray-600" />
        <span className="text-sm font-medium text-gray-700">Professional</span>
        <ChevronDown size={14} className="text-gray-500" />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50 py-1">
          <button className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors">
            <Settings size={14} />
            Settings
          </button>
          <button className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors">
            <User size={14} />
            Switch Portal
          </button>
          <div className="border-t border-gray-200 my-1"></div>
          <button className="w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors">
            <LogOut size={14} />
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

// Main People Search Component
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
  
  // Column grouping state
  const [showColumnModal, setShowColumnModal] = useState(false);
  const [tempVisibleColumns, setTempVisibleColumns] = useState([]);
  
  // Toast notifications state
  const [toast, setToast] = useState({
    message: '',
    type: 'success', // 'success', 'error', 'info', 'warning'
    isVisible: false
  });

  // Define primary and additional columns
  const primaryColumns = [
    { key: 'contact_name', label: 'Contact Name' },
    { key: 'company_name', label: 'Company Name' },
    { key: 'job_title', label: 'Job Title' },
    { key: 'location', label: 'Location' }
  ];

  const additionalColumns = [
    { key: 'experience', label: 'Experience' },
    { key: 'connections', label: 'Connections' },
    { key: 'last_name', label: 'Last Name' },
    { key: 'direct_dial', label: 'Direct Dial' },
    { key: 'city', label: 'City' },
    { key: 'country', label: 'Country' },
    { key: 'state', label: 'State' },
    { key: 'zip_code', label: 'Zip Code' },
    { key: 'linkedin_connections', label: 'LinkedIn Connections' },
    { key: 'gender', label: 'Gender' },
    { key: 'updated_date', label: 'Updated Date' },
    { key: 'years_in_current_role', label: 'Years in Current Role' },
    { key: 'previous_role_1', label: 'Previous Role 1' },
    { key: 'previous_company_1', label: 'Previous Company 1' },
    { key: 'previous_role_2', label: 'Previous Role 2' },
    { key: 'previous_company_2', label: 'Previous Company 2' },
    { key: 'previous_role_3', label: 'Previous Role 3' },
    { key: 'previous_company_3', label: 'Previous Company 3' },
    { key: 'previous_role_4', label: 'Previous Role 4' },
    { key: 'previous_company_4', label: 'Previous Company 4' },
    { key: 'previous_role_5', label: 'Previous Role 5' },
    { key: 'previous_company_5', label: 'Previous Company 5' },
    { key: 'email_status', label: 'Email Status' }
  ];

  const allColumns = [...primaryColumns, ...additionalColumns];
  
  // Only show checkbox, Contact Name, Company Name, Job Title, and Location by default
  const [visibleColumns, setVisibleColumns] = useState([
    'contact_name', 'company_name', 'job_title', 'location'
  ]);

  // Sidebar state
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isFilterSectionOpen, setIsFilterSectionOpen] = useState(false);

  // Search timeout ref
  const searchTimeoutRef = useRef(null);

  // Show toast notification
  const showToast = (message, type = 'success') => {
    setToast({
      message,
      type,
      isVisible: true
    });
    
    // Auto hide after 5 seconds
    setTimeout(() => {
      setToast(prev => ({ ...prev, isVisible: false }));
    }, 5000);
  };

  // Hide toast manually
  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  // Handle copy success
  const handleCopySuccess = (message) => {
    showToast(message, 'success');
  };

  // Extract active filters for display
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

  // Helper function to get human-readable filter labels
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

  // Enhanced function to show column modal with auto filter collapse
  const handleShowColumnModal = () => {
    // Auto-collapse filters when opening column modal
    if (isSidebarExpanded) {
      setIsSidebarExpanded(false);
    }
    if (isFilterSectionOpen) {
      setIsFilterSectionOpen(false);
    }
    
    setTempVisibleColumns([...visibleColumns]);
    setShowColumnModal(true);
  };

  // Immediate search on first character - FIXED VERSION
  const handleSearchInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    // Clear any existing timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // If there's at least one character, search immediately
    if (value.trim().length >= 1) {
      const newFilters = { ...filters, q: value };
      setFilters(newFilters);
      handleSearch(newFilters, 1);
    } else if (value.trim().length === 0) {
      // If search is cleared, reset to initial state
      const newFilters = { ...filters, q: '' };
      setFilters(newFilters);
      setHasSearched(false);
      setSearchResults([]);
      setPagination(prev => ({ ...prev, total: 0, totalPages: 0 }));
    }
  };

  const handleSearch = async (searchFilters = filters, page = pagination.page) => {
    setIsSearching(true);
    setHasSearched(true);
    
    try {
      // Prepare API parameters - ensure we're using the passed filters
      const apiFilters = { ...searchFilters };
      
      // Remove empty values and format arrays properly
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

      console.log('Searching with filters:', apiFilters);
      
      // Call the API service
      const response = await SearchService.searchPeople(apiFilters);
      
      if (response.success) {
        setSearchResults(response.data || []);
        setPagination(prev => ({
          ...prev,
          page: page,
          total: response.total || 0,
          totalPages: response.totalPages || 0
        }));
        
        // Only show toast for meaningful searches (not empty results)
        if (response.total > 0) {
          showToast(`Found ${response.total || 0} people`, 'info');
        }
      } else {
        // Don't show error toast for empty searches, just set empty results
        setSearchResults([]);
        setPagination(prev => ({ ...prev, total: 0, totalPages: 0 }));
      }
    } catch (error) {
      console.error('Error searching people:', error);
      // Don't show error toast for search errors, just set empty results
      setSearchResults([]);
      setPagination(prev => ({ ...prev, total: 0, totalPages: 0 }));
    } finally {
      setIsSearching(false);
      // Don't clear selectedPeople here - preserve selection across searches
      setSelectAll(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExport = async (fileName, includeHeaders) => {
    try {
      const selectedPeopleData = searchResults.filter(person => 
        selectedPeople.has(person.id)
      );

      if (selectedPeopleData.length === 0) {
        showToast('No data to export', 'warning');
        return;
      }

      const exportData = {
        record_type: 'people',
        selectedIds: Array.from(selectedPeople),
        exportName: fileName || `people_export_${Date.now()}`
      };

      const response = await ExportService.createExport(exportData);
      
      if (response.success) {
        showToast(`Export started successfully! Export ID: ${response.exportId}`, 'success');
        
        // Poll for progress and download when complete
        const pollProgress = async () => {
          try {
            const progress = await ExportService.pollExportProgress(response.exportId);
            
            if (progress.status === 'completed') {
              const downloadResponse = await ExportService.downloadExport(response.exportId);
              ExportService.handleFileDownload(downloadResponse, fileName);
              showToast('Export downloaded successfully!', 'success');
            }
          } catch (error) {
            console.error('Export failed:', error);
            showToast('Export failed: ' + error.message, 'error');
          }
        };

        pollProgress();
      } else {
        showToast('Export failed: ' + response.message, 'error');
      }
      
      setShowExportModal(false);
    } catch (error) {
      console.error('Export error:', error);
      showToast('Export failed: ' + error.message, 'error');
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
    
    // Update selectAll based on current page selection
    const currentPageIds = new Set(searchResults.map(person => person.id));
    const allCurrentPageSelected = searchResults.every(person => newSelected.has(person.id));
    setSelectAll(allCurrentPageSelected);
  };

  const handleSelectAll = () => {
    if (selectAll) {
      // Deselect all people on current page
      const newSelected = new Set(selectedPeople);
      searchResults.forEach(person => {
        newSelected.delete(person.id);
      });
      setSelectedPeople(newSelected);
    } else {
      // Select all people on current page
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

  const handleSaveSelected = () => {
    const selectedPeopleData = searchResults.filter(person => 
      selectedPeople.has(person.id)
    );
    
    console.log('Saving selected people:', selectedPeopleData);
    showToast(`Successfully saved ${selectedPeopleData.length} people to your contacts!`, 'success');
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

  // Column management functions
  const handleToggleColumn = (columnKey) => {
    setTempVisibleColumns(prev => 
      prev.includes(columnKey)
        ? prev.filter(col => col !== columnKey)
        : [...prev, columnKey]
    );
  };

  const handleApplyColumnSelection = () => {
    setVisibleColumns([...tempVisibleColumns]);
    setShowColumnModal(false);
    showToast('Columns updated successfully', 'success');
  };

  const handleCloseColumnModal = () => {
    setShowColumnModal(false);
  };

  // Apply filters function - Now triggers search immediately
  const handleApplyFilters = (newFilters) => {
    console.log('Applying filters:', newFilters);
    setFilters(newFilters);
    setSelectedPeople(new Set()); // Clear selection when filters change
    setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page
    handleSearch(newFilters, 1);
  };

  // Clear all filters function - Shows initial state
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
    
    console.log('Clearing all filters and resetting to initial state');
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

  // Remove individual filter
  const removeFilter = (filterKey) => {
    console.log('Removing filter:', filterKey);
    const newFilters = { ...filters, [filterKey]: Array.isArray(filters[filterKey]) ? [] : '' };
    setFilters(newFilters);
    setSelectedPeople(new Set()); // Clear selection when filters change
    setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page
    handleSearch(newFilters, 1);
  };

  // Handle pagination navigation
  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
    handleSearch(filters, newPage);
    // Note: selectedPeople is preserved across page changes
  };

  // Handle sidebar toggle
  const handleSidebarToggle = () => {
    if (isFilterSectionOpen) {
      // If a filter section is open, close it first
      setIsFilterSectionOpen(false);
    }
    setIsSidebarExpanded(!isSidebarExpanded);
  };

  // Handle filter section toggle from child component
  const handleFilterSectionToggle = (isOpen) => {
    setIsFilterSectionOpen(isOpen);
    if (isOpen && !isSidebarExpanded) {
      // If a filter section is being opened but sidebar is collapsed, expand sidebar
      setIsSidebarExpanded(true);
    }
  };

  const getColumnClass = (columnKey) => {
    const baseClass = "px-3 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-200 whitespace-nowrap bg-gray-50";
    
    // Set specific widths for common columns to prevent wrapping
    const widthClasses = {
      'contact_name': 'min-w-[300px]',
      'company_name': 'min-w-[200px]',
      'job_title': 'min-w-[180px]',
      'location': 'min-w-[150px]',
      'previous_company_3': 'min-w-[150px]',
      'previous_role_3': 'min-w-[150px]',
      'previous_company_4': 'min-w-[150px]',
      'previous_role_4': 'min-w-[150px]',
      'previous_company_5': 'min-w-[150px]',
      'previous_role_5': 'min-w-[150px]'
    };
    
    return `${baseClass} ${widthClasses[columnKey] || 'min-w-[100px]'}`;
  };

  const getRowCellClass = (columnKey) => {
    const baseClass = "px-3 py-3 border-r border-gray-200 text-sm bg-white text-center";
    
    // Set specific widths for common columns to prevent wrapping
    const widthClasses = {
      'contact_name': 'min-w-[300px]',
      'company_name': 'min-w-[200px]',
      'job_title': 'min-w-[180px]',
      'location': 'min-w-[150px]',
      'previous_company_3': 'min-w-[150px]',
      'previous_role_3': 'min-w-[150px]',
      'previous_company_4': 'min-w-[150px]',
      'previous_role_4': 'min-w-[150px]',
      'previous_company_5': 'min-w-[150px]',
      'previous_role_5': 'min-w-[150px]'
    };
    
    return `${baseClass} ${widthClasses[columnKey] || 'min-w-[100px]'} truncate`;
  };

  // Helper function to extract domain from website
  const getDomainFromWebsite = (website) => {
    if (!website) return null;
    try {
      const url = new URL(website.startsWith('http') ? website : `https://${website}`);
      return url.hostname.replace('www.', '');
    } catch {
      return website.replace('www.', '').split('/')[0];
    }
  };

  const renderTableCell = (person, columnKey) => {
    switch (columnKey) {
      case 'contact_name':
        // Extract domain for display
        const domain = person.company_website ? getDomainFromWebsite(person.company_website) : null;
        
        return (
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-gray-900 truncate text-center">
                {person.full_name}
              </div>
              {/* Improved icon alignment with proper spacing - ALL ICONS SHOW ALWAYS */}
              <div className="flex items-center justify-center gap-2 mt-2">
                {/* LinkedIn - Always shows, disabled when no URL */}
                <LinkedInCopyButton
                  linkedinUrl={person.linkedin_url}
                  onCopy={handleCopySuccess}
                  size={14}
                />
                {/* Email - Always shows, disabled when no email */}
                <EmailCopyButton
                  email={person.email_address}
                  onCopy={handleCopySuccess}
                  size={14}
                />
                {/* Phone - Always shows, disabled when no phone */}
                <PhoneCopyButton
                  phone={person.direct_dial}
                  onCopy={handleCopySuccess}
                  size={14}
                />
                {/* Domain - Always shows, disabled when no domain */}
                <DomainCopyButton
                  domain={domain}
                  onCopy={handleCopySuccess}
                  size={14}
                />
                {/* Website - Always shows, disabled when no website */}
                <WebsiteCopyButton
                  url={person.company_website}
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
      
      case 'experience':
        return <span className="text-sm text-gray-600 truncate block">{person.experience}</span>;
      
      case 'connections':
        return <span className="text-sm font-semibold text-gray-900 truncate block">{person.linkedin_connections}</span>;
      
      case 'last_name':
        return <span className="text-sm text-gray-600 truncate block">{person.last_name}</span>;
      
      case 'direct_dial':
        return <span className="text-sm text-gray-600 truncate block">{person.direct_dial}</span>;
      
      case 'city':
        return <span className="text-sm text-gray-600 truncate block">{person.city}</span>;
      
      case 'country':
        return <span className="text-sm text-gray-600 truncate block">{person.country}</span>;
      
      case 'state':
        return <span className="text-sm text-gray-600 truncate block">{person.state}</span>;
      
      case 'zip_code':
        return <span className="text-sm text-gray-600 truncate block">{person.zip_code}</span>;
      
      case 'linkedin_connections':
        return <span className="text-sm text-gray-600 truncate block">{person.linkedin_connections}</span>;
      
      case 'gender':
        return <span className="text-sm text-gray-600 truncate block">{person.gender}</span>;
      
      case 'updated_date':
        return <span className="text-sm text-gray-600 truncate block">{person.updated_date}</span>;
      
      case 'years_in_current_role':
        return <span className="text-sm text-gray-600 truncate block">{person.years_in_current_role}</span>;
      
      case 'previous_role_1':
        return <span className="text-sm text-gray-600 truncate block">{person.previous_role_1}</span>;
      
      case 'previous_company_1':
        return <span className="text-sm text-gray-600 truncate block">{person.previous_company_1}</span>;
      
      case 'previous_role_2':
        return <span className="text-sm text-gray-600 truncate block">{person.previous_role_2}</span>;
      
      case 'previous_company_2':
        return <span className="text-sm text-gray-600 truncate block">{person.previous_company_2}</span>;
      
      case 'previous_role_3':
        return <span className="text-sm text-gray-600 truncate block">{person.previous_role_3}</span>;
      
      case 'previous_company_3':
        return <span className="text-sm text-gray-600 truncate block">{person.previous_company_3}</span>;
      
      case 'previous_role_4':
        return <span className="text-sm text-gray-600 truncate block">{person.previous_role_4}</span>;
      
      case 'previous_company_4':
        return <span className="text-sm text-gray-600 truncate block">{person.previous_company_4}</span>;
      
      case 'previous_role_5':
        return <span className="text-sm text-gray-600 truncate block">{person.previous_role_5}</span>;
      
      case 'previous_company_5':
        return <span className="text-sm text-gray-600 truncate block">{person.previous_company_5}</span>;
      
      case 'email_status':
        return (
          <div className="flex items-center justify-center">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              person.email_status === 'verified' 
                ? 'bg-green-100 text-green-800' 
                : person.email_status === 'invalid'
                ? 'bg-red-100 text-red-800'
                : 'bg-gray-100 text-gray-800'
            }`}>
              {person.email_status || 'unknown'}
            </span>
          </div>
        );
      
      default:
        return <span className="text-sm text-gray-600 truncate block">-</span>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50/30">
      {/* Toast Notification */}
      <ToastNotification
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />

      {/* Enhanced Column Group Modal */}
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

      <div className="flex h-screen">
        {/* Combined Sidebar and Filters */}
        <SidebarWithFilters
          filters={filters}
          setFilters={setFilters}
          onSearch={handleSearch}
          onClearAll={handleClearAll}
          isExpanded={isSidebarExpanded}
          onToggle={handleSidebarToggle}
          onSectionToggle={handleFilterSectionToggle}
        />

        {/* Main Content Area - Clean layout without fixed headers */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Simple Search Header - Not fixed */}
          <div className="bg-white border-b border-gray-200">
            <div className="px-4 sm:px-6 lg:px-8 py-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    {!isSidebarExpanded && (
                      <button
                        onClick={handleSidebarToggle}
                        className="hidden lg:flex p-2 hover:bg-gray-100 rounded-lg transition"
                        title="Show Filters"
                      >
                        <Filter size={20} className="text-gray-600" />
                      </button>
                    )}
                  </div>
                </div>
                
                {/* Search bar */}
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

                {/* User Profile Dropdown */}
                <div className="flex justify-end">
                  <UserProfileDropdown />
                </div>
              </div>

              {/* Active Filters */}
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

          {/* Results Container */}
          <div className="flex-1 overflow-auto bg-gray-50">
            <div className="p-4 sm:p-6 lg:p-8">
              {/* Results */}
              {searchResults.length > 0 && (
                <div className="space-y-6">
                  {/* Show total count instead of just current page count */}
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
                                      {renderTableCell(person, column.key)}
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

                  {/* Pagination */}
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

              {/* Empty States */}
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
                      // Auto-collapse filters when exploring all people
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