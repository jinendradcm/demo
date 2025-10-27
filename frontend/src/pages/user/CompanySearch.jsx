  import { useState, useRef, useEffect, useCallback } from 'react';
  import { 
    Search,  
    Building2, 
    Filter,
    X,
    BarChart2,
    Users,
    Building,
    MapPin,
    Link2,
    FileText,
    ChevronDown,
    ChevronUp,
    Plus,
    ChevronLeft,
    ChevronRight,
    CheckCircle,
    AlertCircle,
    Info,
    Check,
    Mail,
    Copy,
    Columns,
    LogOut,
    Settings,
    User,
    Save
  } from 'lucide-react';
  import ExportModal from '../../components/companysearch/ExportModal';
  import ColumnSelector from '../../components/companysearch/ColumnSelector';
  import SearchService from '../../services/searchService';
  import ExportService from '../../services/exportService';

  // LinkedIn Icon Component
  const LinkedInIcon = ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );

  // Twitter (X) Icon Component
  const TwitterIcon = ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );

  // Facebook Icon Component
  const FacebookIcon = ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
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
  const CopyToClipboardButton = ({ text, type = "text", onCopy, size = 14, showText = false, icon: Icon = null, disabled = false }) => {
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

  // Social Media Icons Component with Copy Functionality
  const SocialMediaIcons = ({ company, onCopy }) => {
    const handleCopySuccess = (text, type) => {
      if (onCopy) {
        onCopy(`${type} copied to clipboard`);
      }
    };

    return (
      <div className="flex items-center gap-1">
        {company.company_linkedin_url && (
          <CopyToClipboardButton
            text={company.company_linkedin_url}
            type="LinkedIn URL"
            onCopy={handleCopySuccess}
            size={14}
            icon={LinkedInIcon}
          />
        )}
        {company.twitter_url && (
          <CopyToClipboardButton
            text={company.twitter_url}
            type="Twitter URL"
            onCopy={handleCopySuccess}
            size={14}
            icon={TwitterIcon}
          />
        )}
        {company.facebook_url && (
          <CopyToClipboardButton
            text={company.facebook_url}
            type="Facebook URL"
            onCopy={handleCopySuccess}
            size={14}
            icon={FacebookIcon}
          />
        )}
        {company.email && (
          <CopyToClipboardButton
            text={company.email}
            type="Email"
            onCopy={handleCopySuccess}
            size={14}
            icon={Mail}
          />
        )}
      </div>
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
        {copied ? <Check size={size} /> : <Link2 size={size} />}
      </button>
    );
  };

  // Associated Websites Copy Button Component (shows only icon, no URL text)
  const AssociatedWebsitesCopyButton = ({ url, onCopy, size = 14 }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
      if (!url) return;
      
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        if (onCopy) onCopy(url, 'Associated Website');
        
        // Reset copied state after 2 seconds
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy associated website URL: ', err);
        if (onCopy) onCopy(url, 'Associated Website', false);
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
        title={isDisabled ? 'No associated website available' : copied ? 'Associated website copied!' : `Copy associated website`}
        disabled={isDisabled}
      >
        {copied ? <Check size={size} /> : <Link2 size={size} />}
      </button>
    );
  };

  // Simple Collapsible Section Component
  const CollapsibleSection = ({ title, icon: Icon, isOpen, onToggle, children, color = "blue" }) => {
    const colorClasses = {
      blue: 'border-blue-200 bg-blue-50',
      green: 'border-green-200 bg-green-50',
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
                className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs"
              >
                <span>{item}</span>
                <button
                  onClick={() => handleRemoveItem(item)}
                  className="hover:text-blue-900 transition ml-1"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 bg-white text-left flex justify-between items-center hover:border-gray-400 transition-colors"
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
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            )}

            {/* Custom input option */}
            {!showCustomInput && (
              <button
                onClick={() => setShowCustomInput(true)}
                className="w-full px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 flex items-center gap-2 text-blue-600 border-b border-gray-200 text-left transition-colors"
              >
                <Plus size={14} />
                Add custom value
              </button>
            )}

            {showCustomInput && (
              <div className="p-2 border-b border-gray-200 bg-blue-50">
                <div className="flex flex-col gap-2">
                  <input
                    type="text"
                    placeholder="Enter custom value..."
                    value={customValue}
                    onChange={(e) => setCustomValue(e.target.value)}
                    className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    onKeyPress={(e) => e.key === 'Enter' && handleAddCustom()}
                    autoFocus
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleAddCustom}
                      className="flex-1 px-2 py-1.5 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors font-medium"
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
                      ? 'bg-blue-50 text-blue-700'
                      : ''
                  } ${index < filteredOptions.length - 1 ? 'border-b border-gray-100' : ''}`}
                >
                  {isMulti && (
                    <div className={`w-4 h-4 border rounded flex items-center justify-center ${
                      value.includes(option) 
                        ? 'bg-blue-600 border-blue-600' 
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
      basicInfo: false,
      industry: false,
      sizeScale: false,
      companyType: false,
      geography: false,
      socialMedia: false,
      associatedInfo: false
    });

    const [filterOptions, setFilterOptions] = useState({
      industry: [],
      sub_industry: [],
      ownership_type: [],
      company_country: []
    });

    // Search timeout ref for debouncing
    const searchTimeoutRef = useRef(null);

    useEffect(() => { loadFilterOptions(); }, []);

    useEffect(() => {
      if (!isExpanded) {
        setOpenSections({
          basicInfo: false,
          industry: false,
          sizeScale: false,
          companyType: false,
          geography: false,
          socialMedia: false,
          associatedInfo: false
        });
      }
    }, [isExpanded]);

    const loadFilterOptions = async () => {
      try {
        const options = await SearchService.getFilterOptions("companies");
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
          basicInfo: false,
          industry: false,
          sizeScale: false,
          companyType: false,
          geography: false,
          socialMedia: false,
          associatedInfo: false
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
        company_name: "",
        website: "",
        hq: "",
        industry: [],
        sub_industry: [],
        industry_served: [],
        specialization: [],
        sic_codes: [],
        naics: [],
        linkedin_employees_min: "",
        linkedin_employees_max: "",
        employee_size_min: "",
        employee_size_max: "",
        ownership_type: [],
        product_based: "",
        founded_year_min: "",
        founded_year_max: "",
        company_country: [],
        company_state: [],
        company_city: "",
        company_postal_code: "",
        locations_details: "",
        company_linkedin_url: "",
        associated_names: "",
        associated_websites: ""
      };
      setLocalFilters(resetFilters);
      setFilters(resetFilters);
      onClearAll();
    };

    const industries = filterOptions.industry.length
      ? filterOptions.industry
      : ["Technology", "Healthcare", "Finance", "Manufacturing", "Retail", "Education", "Real Estate", "Energy", "Transportation", "Hospitality"];

    const subIndustries = filterOptions.sub_industry.length
      ? filterOptions.sub_industry
      : ["Software Development", "Hardware Manufacturing", "IT Services", "Cloud Computing", "Digital Marketing", "Medical Devices", "Pharmaceuticals", "Insurance", "Investment Banking", "Commercial Banking"];

    const ownershipTypes = filterOptions.ownership_type.length
      ? filterOptions.ownership_type
      : ["Public", "Private", "Non-profit", "Partnership", "Sole Proprietorship", "LLC", "Corporation", "Startup"];

    const countries = filterOptions?.company_country?.length
      ? filterOptions.company_country
      : ["United States", "Canada", "United Kingdom", "Germany", "France", "Australia", "Japan", "China", "India", "Brazil", "Mexico"];

    const industryServed = ["B2B Enterprise", "B2C Consumer", "Healthcare", "Education", "Government", "Financial Services", "Retail", "Manufacturing"];
    const specializations = ["Artificial Intelligence", "Machine Learning", "Cloud Computing", "Cybersecurity", "Fintech", "Healthtech", "Edtech", "Clean Energy"];
    const productBasedOptions = ["Yes", "No"];
    const states = ["California", "New York", "Texas", "Florida", "Illinois", "Washington", "Massachusetts", "Georgia", "Colorado", "Arizona"];
    const employeeRanges = ["1-10", "11-50", "51-200", "201-500", "501-1000", "1001-5000", "5000+"];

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
              <Filter className="h-5 w-5 text-blue-600" />
              Company Filters
            </h3>
            <button onClick={onToggle} className="p-1 hover:bg-gray-100 rounded transition" title="Collapse Filters">
              <ChevronLeft size={16} />
            </button>
          </div>

          {/* Filter Sections */}
          <div className="space-y-3">

            {/* === BASIC INFO === */}
            <CollapsibleSection
              title="Basic Info"
              icon={Building2}
              isOpen={openSections.basicInfo}
              onToggle={() => toggleSection("basicInfo")}
              color="blue"
            >
              <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">Company Name</label>
                  <input 
                    type="text" 
                    placeholder="Company Name" 
                    value={localFilters.company_name || ""} 
                    onChange={(e) => updateFilter("company_name", e.target.value)} 
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500" 
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">company website</label>
                  <input 
                    type="text" 
                    placeholder="website" 
                    value={localFilters.website || ""} 
                    onChange={(e) => updateFilter("website", e.target.value)} 
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500" 
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">HQ Location</label>
                  <input 
                    type="text" 
                    placeholder="HQ Location" 
                    value={localFilters.hq || ""} 
                    onChange={(e) => updateFilter("hq", e.target.value)} 
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500" 
                  />
                </div>
              </div>
            </CollapsibleSection>

            {/* === INDUSTRY === */}
            <CollapsibleSection
              title="Industry"
              icon={BarChart2}
              isOpen={openSections.industry}
              onToggle={() => toggleSection("industry")}
              color="green"
            >
              <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                <HybridFilterDropdown 
                  title="Industry" 
                  options={industries} 
                  value={localFilters.industry || []} 
                  onChange={(v) => updateFilter("industry", v)} 
                  isMulti 
                  searchable 
                />
                <HybridFilterDropdown 
                  title="Sub Industry" 
                  options={subIndustries} 
                  value={localFilters.sub_industry || []} 
                  onChange={(v) => updateFilter("sub_industry", v)} 
                  isMulti 
                  searchable 
                />
                <HybridFilterDropdown 
                  title="Industry Served" 
                  options={industryServed} 
                  value={localFilters.industry_served || []} 
                  onChange={(v) => updateFilter("industry_served", v)} 
                  isMulti 
                  searchable 
                />
                <HybridFilterDropdown 
                  title="Specialization" 
                  options={specializations} 
                  value={localFilters.specialization || []} 
                  onChange={(v) => updateFilter("specialization", v)} 
                  isMulti 
                  searchable 
                />
              </div>
            </CollapsibleSection>

            {/* === SIZE & SCALE === */}
            <CollapsibleSection
              title="Size & Scale"
              icon={Users}
              isOpen={openSections.sizeScale}
              onToggle={() => toggleSection("sizeScale")}
              color="purple"
            >
              <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 mb-2 block">Employee Min</label>
                    <input 
                      type="number" 
                      placeholder="Min" 
                      value={localFilters.employee_size_min || ""} 
                      onChange={(e) => updateFilter("employee_size_min", e.target.value)} 
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 mb-2 block">Employee Max</label>
                    <input 
                      type="number" 
                      placeholder="Max" 
                      value={localFilters.employee_size_max || ""} 
                      onChange={(e) => updateFilter("employee_size_max", e.target.value)} 
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                </div>
              </div>
            </CollapsibleSection>

            {/* === COMPANY TYPE === */}
            <CollapsibleSection
              title="Company Type & Ownership"
              icon={Building}
              isOpen={openSections.companyType}
              onToggle={() => toggleSection("companyType")}
              color="orange"
            >
              <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                <HybridFilterDropdown 
                  title="Ownership Type" 
                  options={ownershipTypes} 
                  value={localFilters.ownership_type || []} 
                  onChange={(v) => updateFilter("ownership_type", v)} 
                  isMulti 
                  searchable 
                />
                <HybridFilterDropdown 
                  title="Product Based" 
                  options={productBasedOptions} 
                  value={localFilters.product_based || ""} 
                  onChange={(v) => updateFilter("product_based", v)} 
                />
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 mb-2 block">Founded Year Min</label>
                    <input 
                      type="number" 
                      placeholder="Min" 
                      value={localFilters.founded_year_min || ""} 
                      onChange={(e) => updateFilter("founded_year_min", e.target.value)} 
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 mb-2 block">Founded Year Max</label>
                    <input 
                      type="number" 
                      placeholder="Max" 
                      value={localFilters.founded_year_max || ""} 
                      onChange={(e) => updateFilter("founded_year_max", e.target.value)} 
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                </div>
              </div>
            </CollapsibleSection>

            {/* === GEOGRAPHY === */}
            <CollapsibleSection
              title="Geography"
              icon={MapPin}
              isOpen={openSections.geography}
              onToggle={() => toggleSection("geography")}
              color="cyan"
            >
              <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                <HybridFilterDropdown 
                  title="Country" 
                  options={countries} 
                  value={localFilters.company_country || []} 
                  onChange={(v) => updateFilter("company_country", v)} 
                  isMulti 
                  searchable 
                />
                <HybridFilterDropdown 
                  title="State" 
                  options={states} 
                  value={localFilters.company_state || []} 
                  onChange={(v) => updateFilter("company_state", v)} 
                  isMulti 
                  searchable 
                />
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">City</label>
                  <input 
                    type="text" 
                    placeholder="City" 
                    value={localFilters.company_city || ""} 
                    onChange={(e) => updateFilter("company_city", e.target.value)} 
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500" 
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">Postal Code</label>
                  <input 
                    type="text" 
                    placeholder="Postal Code" 
                    value={localFilters.company_postal_code || ""} 
                    onChange={(e) => updateFilter("company_postal_code", e.target.value)} 
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500" 
                  />
                </div>
              </div>
            </CollapsibleSection>

            {/* === SOCIAL MEDIA === */}
            <CollapsibleSection
              title="Social Media Presence"
              icon={Link2}
              isOpen={openSections.socialMedia}
              onToggle={() => toggleSection("socialMedia")}
              color="indigo"
            >
              <div className="max-h-40 overflow-y-auto pr-2">
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">LinkedIn URL</label>
                  <input 
                    type="text" 
                    placeholder="LinkedIn URL" 
                    value={localFilters.company_linkedin_url || ""} 
                    onChange={(e) => updateFilter("company_linkedin_url", e.target.value)} 
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500" 
                  />
                </div>
              </div>
            </CollapsibleSection>

            {/* === ASSOCIATED INFO === */}
            <CollapsibleSection
              title="Associated Info"
              icon={FileText}
              isOpen={openSections.associatedInfo}
              onToggle={() => toggleSection("associatedInfo")}
              color="purple"
            >
              <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">Associated Names</label>
                  <input 
                    type="text" 
                    placeholder="Associated Names" 
                    value={localFilters.associated_names || ""} 
                    onChange={(e) => updateFilter("associated_names", e.target.value)} 
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500" 
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">Associated Websites</label>
                  <input 
                    type="text" 
                    placeholder="Associated Websites" 
                    value={localFilters.associated_websites || ""} 
                    onChange={(e) => updateFilter("associated_websites", e.target.value)} 
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500" 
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

  // Enhanced Column Group Modal Component with Save functionality
  const ColumnGroupModal = ({ 
    isOpen, 
    onClose, 
    columns, 
    selectedColumns, 
    onToggleColumn,
    onApply,
    onSaveLayout,
    canSaveLayout = false
  }) => {
    const [layoutName, setLayoutName] = useState('');
    const [showSaveInput, setShowSaveInput] = useState(false);

    if (!isOpen) return null;

    const handleSave = () => {
      if (layoutName.trim()) {
        onSaveLayout(layoutName.trim(), selectedColumns);
        setLayoutName('');
        setShowSaveInput(false);
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <div className="flex items-center gap-3">
              <Columns className="h-6 w-6 text-blue-600" />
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
            {/* Save Layout Section */}
            {canSaveLayout && (
              <div className="mb-6 p-4 bg-white rounded-lg border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">Save Column Layout</h4>
                    <p className="text-sm text-gray-600">Save your current column selection for future use</p>
                  </div>
                  {!showSaveInput ? (
                    <button
                      onClick={() => setShowSaveInput(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                    >
                      <Save size={16} />
                      Save Layout
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter layout name..."
                        value={layoutName}
                        onChange={(e) => setLayoutName(e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        onKeyPress={(e) => e.key === 'Enter' && handleSave()}
                      />
                      <button
                        onClick={handleSave}
                        disabled={!layoutName.trim()}
                        className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setShowSaveInput(false);
                          setLayoutName('');
                        }}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {columns.map((column) => (
                <div 
                  key={column.key} 
                  className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                    selectedColumns.includes(column.key)
                      ? 'border-blue-400 bg-blue-50 shadow-sm'
                      : 'border-gray-200 bg-white hover:border-blue-200 hover:shadow-sm'
                  }`}
                  onClick={() => onToggleColumn(column.key)}
                >
                  <div className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                    selectedColumns.includes(column.key)
                      ? 'bg-blue-400 border-blue-400'
                      : 'bg-white border-gray-400'
                  }`}>
                    {selectedColumns.includes(column.key) && (
                      <Check size={12} className="text-white font-bold" />
                    )}
                  </div>
                  <span className={`font-medium transition-colors ${
                    selectedColumns.includes(column.key) ? 'text-blue-700' : 'text-gray-700'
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
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 font-semibold shadow-sm hover:shadow-md min-w-[180px]"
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
    onShowColumnModal,
    savedLayouts = [],
    onLoadLayout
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
              className="h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300 rounded"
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
          {/* Saved Layouts Dropdown */}
          {savedLayouts.length > 0 && (
            <div className="relative">
              <select
                onChange={(e) => onLoadLayout(e.target.value)}
                className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white"
                defaultValue=""
              >
                <option value="" disabled>Load saved layout...</option>
                {savedLayouts.map((layout) => (
                  <option key={layout.id} value={layout.id}>
                    {layout.name}
                  </option>
                ))}
              </select>
            </div>
          )}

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
          className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition"
        >
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
        </button>

        {isOpen && (
          <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
            <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
              <Settings size={16} />
              Settings
            </button>
            <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        )}
      </div>
    );
  };

  // Main Company Search Component
  const CompanySearch = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [filters, setFilters] = useState({
      q: '',
      company_name: '',
      website: '',
      hq: '',
      industry: [],
      sub_industry: [],
      industry_served: [],
      specialization: [],
      sic_codes: [],
      naics: [],
      linkedin_employees_min: '',
      linkedin_employees_max: '',
      employee_size_min: '',
      employee_size_max: '',
      ownership_type: [],
      product_based: '',
      founded_year_min: '',
      founded_year_max: '',
      company_country: [],
      company_state: [],
      company_city: '',
      company_postal_code: '',
      locations_details: '',
      company_linkedin_url: '',
      associated_names: '',
      associated_websites: ''
    });
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [activeFilters, setActiveFilters] = useState([]);
    const [hasSearched, setHasSearched] = useState(false);
    const [selectedCompanies, setSelectedCompanies] = useState(new Set());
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
    
    // Custom columns state
    const [savedLayouts, setSavedLayouts] = useState([]);
    const [currentLayout, setCurrentLayout] = useState(null);
    
    // Toast notifications state
    const [toast, setToast] = useState({
      message: '',
      type: 'success', // 'success', 'error', 'info', 'warning'
      isVisible: false
    });

    // Define primary and additional columns
    const primaryColumns = [
      { key: 'company_info', label: 'Company Info' },
      { key: 'industry', label: 'Industry' },
      { key: 'sub_industry', label: 'Sub Industry' },
      { key: 'company_country', label: 'Company Country' },
      { key: 'location', label: 'Location' }
    ];

    const additionalColumns = [
      
      { key: 'founded_year', label: 'Founded' },
      { key: 'company_city', label: 'Company City' },
      { key: 'company_state', label: 'Company State' },
      { key: 'company_postal_code', label: 'Company Postal Code' },
      { key: 'locations_details', label: 'Number of Locations' },
      { key: 'sic_codes', label: 'SIC Codes' },
      { key: 'naics', label: 'NAICS' },
      { key: 'hq', label: 'HQ' },
      { key: 'associated_websites', label: 'Associated Websites' },
      { key: 'associated_names', label: 'Associated Names' },
      { key: 'technology_spent', label: 'Technology Spent' },
      { key: 'web_technology_spent', label: 'Web Technology Spent' },
      { key: 'tech_stack', label: 'Tech Stack' },
      { key: 'ownership_type', label: 'Public/Private/Gov' },
      { key: 'last_updated', label: 'Last Updated' },
      { key: 'product_based', label: 'Product Based' },
      { key: 'industry_served', label: 'Industry Served' },
      { key: 'specialization', label: 'Specialization' },
      { key: 'linkedin_employees', label: 'LinkedIn Employees' },
      { key: 'actual_employee_size', label: 'Actual Employee Size' }
    ];

    const allColumns = [...primaryColumns, ...additionalColumns];
    
    // Default visible columns
    const [visibleColumns, setVisibleColumns] = useState([
      'company_info', 'industry', 'sub_industry', 'company_country', 'location'
    ]);

    // Expanded columns data state
    const [expandedColumnsData, setExpandedColumnsData] = useState({});

    // Sidebar state
    const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
    const [isFilterSectionOpen, setIsFilterSectionOpen] = useState(false);

    // Search timeout ref
    const searchTimeoutRef = useRef(null);

    // Load saved layouts on component mount
    useEffect(() => {
      loadSavedLayouts();
    }, []);

    // Load user's saved column layouts
    const loadSavedLayouts = async () => {
      try {
        const response = await SearchService.getSavedColumnLayouts('companies');
        if (response.success) {
          setSavedLayouts(response.layouts || []);
        }
      } catch (error) {
        console.error('Error loading saved layouts:', error);
      }
    };

    // Save column layout
    const handleSaveColumnLayout = async (layoutName, columns) => {
      try {
        const response = await SearchService.saveColumnLayout({
          tableName: 'companies',
          layoutName,
          columns,
          isDefault: false
        });
        
        if (response.success) {
          showToast('Column layout saved successfully!', 'success');
          await loadSavedLayouts(); // Reload layouts
        } else {
          showToast('Failed to save layout: ' + response.message, 'error');
        }
      } catch (error) {
        console.error('Error saving column layout:', error);
        showToast('Failed to save column layout', 'error');
      }
    };

    // Load column layout
    const handleLoadColumnLayout = async (layoutId) => {
      try {
        const response = await SearchService.getColumnLayout(layoutId);
        if (response.success && response.layout) {
          setVisibleColumns(response.layout.columns);
          setCurrentLayout(response.layout.id);
          showToast(`Layout "${response.layout.name}" loaded successfully!`, 'success');
          
          // If there are search results, fetch expanded data for newly added columns
          if (searchResults.length > 0) {
            const companyIds = searchResults.map(company => company.id);
            const columnsToExpand = response.layout.columns.filter(col => 
              !visibleColumns.includes(col) && 
              !['company_info', 'industry', 'sub_industry', 'company_country', 'location'].includes(col)
            );
            
            if (columnsToExpand.length > 0) {
              await fetchExpandedColumnsData(companyIds, columnsToExpand);
            }
          }
        }
      } catch (error) {
        console.error('Error loading column layout:', error);
        showToast('Failed to load column layout', 'error');
      }
    };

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
        company_name: 'Company Name',
        website: 'Website',
        hq: 'Headquarters',
        industry: 'Industry',
        sub_industry: 'Sub Industry',
        industry_served: 'Industry Served',
        specialization: 'Specialization',
        sic_codes: 'SIC Codes',
        naics: 'NAICS',
        linkedin_employees_min: 'LinkedIn Employees Min',
        linkedin_employees_max: 'LinkedIn Employees Max',
        employee_size_min: 'Employee Size Min',
        employee_size_max: 'Employee Size Max',
        ownership_type: 'Ownership Type',
        product_based: 'Product Based',
        founded_year_min: 'Founded Year Min',
        founded_year_max: 'Founded Year Max',
        company_country: 'Country',
        company_state: 'State',
        company_city: 'City',
        company_postal_code: 'Postal Code',
        locations_details: 'Locations Details',
        company_linkedin_url: 'LinkedIn URL',
        associated_names: 'Associated Names',
        associated_websites: 'Associated Websites'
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

    // Function to fetch expanded column data
    const fetchExpandedColumnsData = async (companyIds, columnsToExpand) => {
      if (!companyIds.length || !columnsToExpand.length) return;

      try {
        const response = await SearchService.expandColumns('companies', companyIds, columnsToExpand);
        if (response.success) {
          setExpandedColumnsData(prev => ({
            ...prev,
            ...response.data
          }));
        }
      } catch (error) {
        console.error('Error expanding columns:', error);
        showToast('Failed to load additional column data', 'error');
      }
    };

    // Immediate search on first character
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
        const response = await SearchService.searchCompanies(apiFilters);
        
        if (response.success) {
          const results = response.data || [];
          setSearchResults(results);
          setPagination(prev => ({
            ...prev,
            page: page,
            total: response.total || 0,
            totalPages: response.totalPages || 0
          }));
          
          // Fetch expanded data for additional columns that are visible but not in basic results
          const companyIds = results.map(company => company.id);
          const columnsToExpand = visibleColumns.filter(col => 
            !['company_info', 'industry', 'sub_industry', 'company_country', 'location'].includes(col)
          );
          
          if (columnsToExpand.length > 0 && companyIds.length > 0) {
            fetchExpandedColumnsData(companyIds, columnsToExpand);
          }
          
          // Only show toast for meaningful searches (not empty results)
          if (response.total > 0) {
            showToast(`Found ${response.total || 0} companies`, 'info');
          }
        } else {
          // Don't show error toast for empty searches, just set empty results
          setSearchResults([]);
          setPagination(prev => ({ ...prev, total: 0, totalPages: 0 }));
        }
      } catch (error) {
        console.error('Error searching companies:', error);
        // Don't show error toast for search errors, just set empty results
        setSearchResults([]);
        setPagination(prev => ({ ...prev, total: 0, totalPages: 0 }));
      } finally {
        setIsSearching(false);
        // Don't clear selectedCompanies here - preserve selection across searches
        setSelectAll(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    const handleExport = async (fileName, includeHeaders) => {
      try {
        const selectedCompanyData = searchResults.filter(company => 
          selectedCompanies.has(company.id)
        );

        if (selectedCompanyData.length === 0) {
          showToast('No data to export', 'warning');
          return;
        }

        const exportData = {
          record_type: 'companies',
          selectedIds: Array.from(selectedCompanies),
          exportName: fileName || `companies_export_${Date.now()}`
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

    const handleSelectCompany = (companyId) => {
      const newSelected = new Set(selectedCompanies);
      if (newSelected.has(companyId)) {
        newSelected.delete(companyId);
      } else {
        newSelected.add(companyId);
      }
      setSelectedCompanies(newSelected);
      
      // Update selectAll based on current page selection
      const currentPageIds = new Set(searchResults.map(company => company.id));
      const allCurrentPageSelected = searchResults.every(company => newSelected.has(company.id));
      setSelectAll(allCurrentPageSelected);
    };

    const handleSelectAll = () => {
      if (selectAll) {
        // Deselect all companies on current page
        const newSelected = new Set(selectedCompanies);
        searchResults.forEach(company => {
          newSelected.delete(company.id);
        });
        setSelectedCompanies(newSelected);
      } else {
        // Select all companies on current page
        const newSelected = new Set(selectedCompanies);
        searchResults.forEach(company => {
          newSelected.add(company.id);
        });
        setSelectedCompanies(newSelected);
      }
      setSelectAll(!selectAll);
    };

    const handleClearSelection = () => {
      setSelectedCompanies(new Set());
      setSelectAll(false);
    };

    const handleSaveSelected = () => {
      const selectedCompanyData = searchResults.filter(company => 
        selectedCompanies.has(company.id)
      );
      
      console.log('Saving selected companies:', selectedCompanyData);
      showToast(`Successfully saved ${selectedCompanyData.length} companies to your contacts!`, 'success');
    };

    const handleExportSelected = () => {
      const selectedCompanyData = searchResults.filter(company => 
        selectedCompanies.has(company.id)
      );
      
      if (selectedCompanyData.length === 0) {
        showToast('Please select at least one company to export', 'warning');
        return;
      }
      
      setExportCount(selectedCompanyData.length);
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

    const handleApplyColumnSelection = async () => {
      const newVisibleColumns = [...tempVisibleColumns];
      setVisibleColumns(newVisibleColumns);
      setShowColumnModal(false);
      
      // If there are search results, fetch expanded data for newly added columns
      if (searchResults.length > 0) {
        const companyIds = searchResults.map(company => company.id);
        const newlyAddedColumns = newVisibleColumns.filter(col => 
          !visibleColumns.includes(col) && 
          !['company_info', 'industry', 'sub_industry', 'company_country', 'location'].includes(col)
        );
        
        if (newlyAddedColumns.length > 0) {
          await fetchExpandedColumnsData(companyIds, newlyAddedColumns);
        }
      }
      
      showToast('Columns updated successfully', 'success');
    };

    const handleCloseColumnModal = () => {
      setShowColumnModal(false);
    };

    // Apply filters function - Now triggers search immediately
    const handleApplyFilters = (newFilters) => {
      console.log('Applying filters:', newFilters);
      setFilters(newFilters);
      setSelectedCompanies(new Set()); // Clear selection when filters change
      setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page
      handleSearch(newFilters, 1);
    };

    // Clear all filters function - Shows initial state
    const handleClearAll = () => {
      const resetFilters = {
        q: '',
        company_name: '',
        website: '',
        hq: '',
        industry: [],
        sub_industry: [],
        industry_served: [],
        specialization: [],
        sic_codes: '',
        naics: '',
        linkedin_employees_min: '',
        linkedin_employees_max: '',
        employee_size_min: '',
        employee_size_max: '',
        ownership_type: [],
        product_based: '',
        founded_year_min: '',
        founded_year_max: '',
        company_country: [],
        company_state: [],
        company_city: '',
        company_postal_code: '',
        locations_details: '',
        company_linkedin_url: '',
        associated_names: '',
        associated_websites: ''
      };
      
      console.log('Clearing all filters and resetting to initial state');
      setFilters(resetFilters);
      setActiveFilters([]);
      setSearchQuery('');
      setHasSearched(false);
      setSearchResults([]);
      setPagination({ page: 1, limit: 25, total: 0, totalPages: 0 });
      setSelectedCompanies(new Set());
      setSelectAll(false);
      setIsFilterSectionOpen(false);
    };

    // Remove individual filter
    const removeFilter = (filterKey) => {
      console.log('Removing filter:', filterKey);
      const newFilters = { ...filters, [filterKey]: Array.isArray(filters[filterKey]) ? [] : '' };
      setFilters(newFilters);
      setSelectedCompanies(new Set()); // Clear selection when filters change
      setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page
      handleSearch(newFilters, 1);
    };

    // Handle pagination navigation
    const handlePageChange = (newPage) => {
      setPagination(prev => ({ ...prev, page: newPage }));
      handleSearch(filters, newPage);
      // Note: selectedCompanies is preserved across page changes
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
        'company_info': 'min-w-[200px]',
        'industry': 'min-w-[120px]',
        'sub_industry': 'min-w-[120px]',
        'company_country': 'min-w-[150px]',
        'location': 'min-w-[150px]',
        'employees': 'min-w-[100px]',
        'founded_year': 'min-w-[100px]',
        'company_city': 'min-w-[120px]',
        'company_state': 'min-w-[120px]',
        'company_postal_code': 'min-w-[120px]',
        'associated_websites': 'min-w-[80px]' // Smaller width for icon-only column
      };
      
      return `${baseClass} ${widthClasses[columnKey] || 'min-w-[100px]'}`;
    };

    const getRowCellClass = (columnKey) => {
      const baseClass = "px-3 py-3 border-r border-gray-200 text-sm bg-white text-center";
      
      // Set specific widths for common columns to prevent wrapping
      const widthClasses = {
        'company_info': 'min-w-[200px]',
        'industry': 'min-w-[120px]',
        'sub_industry': 'min-w-[120px]',
        'company_country': 'min-w-[150px]',
        'location': 'min-w-[150px]',
        'employees': 'min-w-[100px]',
        'founded_year': 'min-w-[100px]',
        'company_city': 'min-w-[120px]',
        'company_state': 'min-w-[120px]',
        'company_postal_code': 'min-w-[120px]',
        'associated_websites': 'min-w-[80px]' // Smaller width for icon-only column
      };
      
      return `${baseClass} ${widthClasses[columnKey] || 'min-w-[100px]'} truncate`;
    };

    // Enhanced function to get company data with expanded columns
    const getCompanyData = (company, columnKey) => {
      // Check if we have expanded data for this company and column
      const expandedData = expandedColumnsData[company.id];
      
      switch (columnKey) {
        case 'company_info':
          return (
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900 truncate text-center">
                  {company.company_name}
                </div>
                {/* Improved icon alignment with proper spacing */}
                <div className="flex items-center justify-center gap-2 mt-2">
                  {/* Website Copy Button - Only icon, disabled when no URL */}
                  <WebsiteCopyButton
                    url={company.website}
                    onCopy={handleCopySuccess}
                    size={14}
                  />
                  {/* Social Media Icons - Only icons, disabled when no URLs */}
                  <div className="flex items-center gap-1">
                    <CopyToClipboardButton
                      text={company.company_linkedin_url}
                      type="LinkedIn URL"
                      onCopy={handleCopySuccess}
                      size={14}
                      icon={LinkedInIcon}
                      disabled={!company.company_linkedin_url}
                    />
                    <CopyToClipboardButton
                      text={company.twitter_url}
                      type="Twitter URL"
                      onCopy={handleCopySuccess}
                      size={14}
                      icon={TwitterIcon}
                      disabled={!company.twitter_url}
                    />
                    <CopyToClipboardButton
                      text={company.facebook_url}
                      type="Facebook URL"
                      onCopy={handleCopySuccess}
                      size={14}
                      icon={FacebookIcon}
                      disabled={!company.facebook_url}
                    />
                    <CopyToClipboardButton
                      text={company.email}
                      type="Email"
                      onCopy={handleCopySuccess}
                      size={14}
                      icon={Mail}
                      disabled={!company.email}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        
        case 'industry':
          return <span className="text-sm text-gray-600 truncate block">{company.industry}</span>;
        
        case 'sub_industry':
          return <span className="text-sm text-gray-600 truncate block">{company.sub_industry || 'Not specified'}</span>;
        
        case 'company_country':
          return <span className="text-sm text-gray-600 truncate block">{company.company_country || 'Not specified'}</span>;
        
        case 'location':
          return <span className="text-sm text-gray-600 truncate block">{company.company_city}, {company.company_state}</span>;
        
         
        case 'founded_year':
  return <span className="text-sm text-gray-600 truncate block">{expandedData?.founded_year || company.founded_year || 'Not specified'}</span>;

        case 'company_city':
          return <span className="text-sm text-gray-600 truncate block">{company.company_city}</span>;
        
        case 'company_state':
          return <span className="text-sm text-gray-600 truncate block">{company.company_state}</span>;
        
        case 'company_postal_code':
          return <span className="text-sm text-gray-600 truncate block">{expandedData?.company_postal_code || company.company_postal_code || 'Not specified'}</span>;
        
        case 'locations_details':
  return <span className="text-sm text-gray-600 truncate block">{expandedData?.locations_details || 'Not specified'}</span>;

        case 'sic_codes':
          return <span className="text-sm text-gray-600 truncate block">{expandedData?.sic_codes || company.sic_codes || 'Not specified'}</span>;
        
        case 'naics':
          return <span className="text-sm text-gray-600 truncate block">{expandedData?.naics || company.naics || 'Not specified'}</span>;
        
        case 'hq':
          return <span className="text-sm text-gray-600 truncate block">{expandedData?.hq || company.hq || 'Not specified'}</span>;
        
        case 'associated_websites':
          const associatedWebsite = expandedData?.associated_websites || company.associated_websites;
          return (
            <div className="flex justify-center">
              <AssociatedWebsitesCopyButton
                url={associatedWebsite}
                onCopy={handleCopySuccess}
                size={14}
              />
            </div>
          );
        
        case 'associated_names':
          return <span className="text-sm text-gray-600 truncate block">{expandedData?.associated_names || company.associated_names || 'Not specified'}</span>;
        
        case 'technology_spent':
          return <span className="text-sm text-gray-600 truncate block">{expandedData?.technology_spent || 'Not specified'}</span>;
        
        case 'web_technology_spent':
          return <span className="text-sm text-gray-600 truncate block">{expandedData?.web_technology_spent || 'Not specified'}</span>;
        
        case 'tech_stack':
          return <span className="text-sm text-gray-600 truncate block">{expandedData?.tech_stack || 'Not specified'}</span>;
        
        case 'ownership_type':
          return <span className="text-sm text-gray-600 truncate block">{expandedData?.ownership_type || company.ownership_type || 'Not specified'}</span>;
        
        case 'last_updated':
          return <span className="text-sm text-gray-600 truncate block">{expandedData?.last_updated || 'Not specified'}</span>;
        
        case 'product_based':
          return <span className="text-sm text-gray-600 truncate block">{expandedData?.product_based || company.product_based || 'Not specified'}</span>;
        
        case 'industry_served':
          return <span className="text-sm text-gray-600 truncate block">{expandedData?.industry_served || company.industry_served || 'Not specified'}</span>;
        
        case 'specialization':
          return <span className="text-sm text-gray-600 truncate block">{expandedData?.specialization || company.specialization || 'Not specified'}</span>;
        
        case 'linkedin_employees':
          return <span className="text-sm text-gray-600 truncate block">{expandedData?.linkedin_employees || company.linkedin_employees || 'Not specified'}</span>;
        
        case 'actual_employee_size':
          return <span className="text-sm text-gray-600 truncate block">{expandedData?.actual_employee_size || company.actual_employee_size || 'Not specified'}</span>;
        
        default:
          return <span className="text-sm text-gray-600 truncate block">-</span>;
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
        {/* Toast Notification */}
        <ToastNotification
          message={toast.message}
          type={toast.type}
          isVisible={toast.isVisible}
          onClose={hideToast}
        />

        {/* Enhanced Column Group Modal with Save functionality */}
        <ColumnGroupModal
          isOpen={showColumnModal}
          onClose={handleCloseColumnModal}
          columns={allColumns}
          selectedColumns={tempVisibleColumns}
          onToggleColumn={handleToggleColumn}
          onApply={handleApplyColumnSelection}
          onSaveLayout={handleSaveColumnLayout}
          canSaveLayout={true}
        />

        <ExportModal
          isOpen={showExportModal}
          onClose={() => setShowExportModal(false)}
          selectedCount={selectedCompanies.size}
          type="companies"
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
                      
                    </div>
                  </div>
                  
                  {/* Search bar */}
                  <div className="flex gap-3 w-full lg:w-[65%]">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <input
                          type="text"
                          placeholder="Search companies..."
                          value={searchQuery}
                          onChange={handleSearchInputChange}
                          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 bg-white text-sm"
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => handleSearch()}
                      disabled={isSearching}
                      className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2.5 rounded-lg hover:from-blue-600 hover:to-blue-700 transition disabled:opacity-50 font-medium flex items-center gap-2"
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
                        className="flex items-center gap-1 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 px-3 py-1.5 rounded-full text-sm border border-blue-200"
                      >
                        <span className="font-medium">
                          {filter.label}: {filter.value}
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
                        selectedCount={selectedCompanies.size}
                        totalCount={pagination.total}
                        onSelectAll={handleSelectAll}
                        allSelected={selectAll}
                        onClearSelection={handleClearSelection}
                        onSaveSelected={handleSaveSelected}
                        onExportSelected={handleExportSelected}
                        onShowColumnModal={handleShowColumnModal}
                        savedLayouts={savedLayouts}
                        onLoadLayout={handleLoadColumnLayout}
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
                                      className="h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300 rounded"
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
                              {searchResults.map((company) => (
                                <tr 
                                  key={company.id} 
                                  className={`hover:bg-gray-50 transition-colors ${
                                    selectedCompanies.has(company.id) ? 'bg-blue-50' : ''
                                  }`}
                                >
                                  <td className="px-3 py-3 border-r border-gray-200 whitespace-nowrap text-center">
                                    <input
                                      type="checkbox"
                                      checked={selectedCompanies.has(company.id)}
                                      onChange={() => handleSelectCompany(company.id)}
                                      className="h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300 rounded"
                                    />
                                  </td>
                                  {allColumns
                                    .filter(column => visibleColumns.includes(column.key))
                                    .map(column => (
                                      <td key={column.key} className={getRowCellClass(column.key)}>
                                        {getCompanyData(company, column.key)}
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
                          Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} companies • Page {pagination.page} of {pagination.totalPages}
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
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-blue-200">
                      <Building2 className="h-10 w-10 text-blue-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">No companies found</h3>
                    <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
                      Try adjusting your search criteria or filters to find matching companies
                    </p>
                    <button 
                      onClick={handleClearAll}
                      className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-xl hover:from-blue-600 hover:to-blue-700 transition text-base font-medium"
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
                      onClick={() => {
                        handleSearch();
                        // Auto-collapse filters when exploring all companies
                        setIsSidebarExpanded(false);
                        setIsFilterSectionOpen(false);
                      }}
                      className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-xl hover:from-blue-600 hover:to-blue-700 transition text-base font-medium"
                    >
                      Explore All Companies
                    </button>
                  </div>
                )}

                {isSearching && (
                  <div className="bg-white rounded-2xl border border-gray-200 p-12 shadow-sm">
                    <div className="flex flex-col items-center justify-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
                      <h3 className="text-lg font-semibold text-gray-900">Searching companies...</h3>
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

  export default CompanySearch;