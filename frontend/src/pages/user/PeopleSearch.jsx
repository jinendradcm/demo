import { useState, useRef, useEffect } from 'react';
import { 
  Search,  
  Filter,
  X,
  Eye,
  Bookmark,
  Menu,
  Linkedin,
  Users,
  Briefcase,
  MapPin,
  User,
  Calendar,
  Mail,
  ChevronDown,
  ChevronUp,
  Plus,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Info,
  Check,
  Download,
  MoreHorizontal,
  Building2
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

// Hybrid Filter Dropdown Component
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

  return (
    <div className="relative">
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
        className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500 bg-white text-left flex justify-between items-center"
      >
        <span className="truncate">{getDisplayText()}</span>
        <ChevronDown size={16} className="text-gray-400" />
      </button>
      
      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 hide-scrollbar">
          {/* Search input */}
          {searchable && (
            <div className="p-2 border-b">
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-green-500"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}

          {/* Custom input option */}
          {!showCustomInput && (
            <div
              onClick={() => setShowCustomInput(true)}
              className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 flex items-center gap-2 text-green-600 border-b"
            >
              <Plus size={14} />
              Add custom value
            </div>
          )}

          {showCustomInput && (
            <div className="p-2 border-b bg-green-50">
              <div className="flex gap-1 mb-2">
                <input
                  type="text"
                  placeholder="Enter custom value..."
                  value={customValue}
                  onChange={(e) => setCustomValue(e.target.value)}
                  className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-green-500"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddCustom()}
                />
                <button
                  onClick={handleAddCustom}
                  className="px-2 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                >
                  Add
                </button>
                <button
                  onClick={() => setShowCustomInput(false)}
                  className="px-2 py-1 bg-gray-300 rounded text-sm hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Options list */}
          <div className="max-h-40 hide-scrollbar">
            {filteredOptions.map((option, index) => (
              <div
                key={index}
                onClick={() => handleSelect(option)}
                className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 flex items-center gap-2 ${
                  (isMulti && value.includes(option)) || (!isMulti && value === option)
                    ? 'bg-green-50 text-green-700'
                    : ''
                }`}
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
                <span>{option}</span>
              </div>
            ))}
            {filteredOptions.length === 0 && (
              <div className="px-3 py-2 text-sm text-gray-500">No options found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Plus Dropdown Component
const PlusDropdown = ({ person, isOpen, onToggle }) => {
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) && isOpen) {
        onToggle(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onToggle]);

  const additionalFields = [
    { label: 'Last Name', value: person.last_name },
    { label: 'Direct Dial', value: person.direct_dial },
    { label: 'LinkedIn URL', value: person.linkedin_url },
    { label: 'City', value: person.city },
    { label: 'Country', value: person.country },
    { label: 'State', value: person.state },
    { label: 'Zip Code', value: person.zip_code },
    { label: 'No of Linkedin connections', value: person.linkedin_connections },
    { label: 'Gender', value: person.gender },
    { label: 'Experience', value: person.experience },
    { label: 'Updated date', value: person.updatedAt },
    { label: 'Years in Current role', value: person.years_in_current_role },
    { label: 'Previous Role - 1', value: person.previous_role_1 },
    { label: 'Previous Company - 1', value: person.previous_company_1 },
    { label: 'Previous Role - 2', value: person.previous_role_2 },
    { label: 'Previous Company - 2', value: person.previous_company_2 },
    { label: 'Previous Role - 3', value: person.previous_role_3 },
    { label: 'Previous Company - 3', value: person.previous_company_3 },
    { label: 'Previous Role - 4', value: person.previous_role_4 },
    { label: 'Previous Company - 4', value: person.previous_company_4 },
    { label: 'Previous Role - 5', value: person.previous_role_5 },
    { label: 'Previous Company - 5', value: person.previous_company_5 }
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggle(!isOpen);
        }}
        className="p-1.5 bg-purple-50 text-purple-600 rounded hover:bg-purple-100 transition border border-purple-200 flex items-center gap-1"
      >
        <MoreHorizontal size={14} />
        <span className="text-xs font-medium">Plus</span>
        <ChevronDown size={12} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-80 max-h-96 overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-xl z-50">
          <div className="p-3 border-b border-gray-100 bg-gray-50 sticky top-0">
            <h4 className="font-semibold text-gray-900 text-sm">Additional Details</h4>
            <p className="text-xs text-gray-600">{person.full_name}</p>
          </div>
          <div className="p-2 max-h-80 overflow-y-auto">
            {additionalFields.map((field, index) => (
              <div key={index} className="flex items-start justify-between py-2 px-3 hover:bg-gray-50 rounded">
                <span className="text-sm font-medium text-gray-700 min-w-[180px]">{field.label}:</span>
                <span className="text-sm text-gray-900 text-right flex-1 ml-4">{field.value || 'N/A'}</span>
              </div>
            ))}
          </div>
          <div className="p-2 border-t border-gray-100 bg-gray-50 sticky bottom-0">
            <button
              onClick={() => onToggle(false)}
              className="w-full text-xs text-gray-600 hover:text-gray-800 py-1 text-center"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Column Selector Component
const ColumnSelector = ({ visibleColumns, onToggleColumn, availableColumns }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium text-gray-700"
      >
        <Plus size={16} />
        Columns
        <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
          <div className="p-3 border-b border-gray-200">
            <h4 className="font-semibold text-gray-900">Select Columns</h4>
          </div>
          <div className="p-2 space-y-1">
            {availableColumns.map((column) => (
              <label key={column.key} className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded cursor-pointer">
                <input
                  type="checkbox"
                  checked={visibleColumns.includes(column.key)}
                  onChange={() => onToggleColumn(column.key)}
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
                <span className="text-sm text-gray-700 flex-1">{column.label}</span>
              </label>
            ))}
          </div>
          <div className="p-3 border-t border-gray-200 bg-gray-50">
            <button
              onClick={() => setIsOpen(false)}
              className="w-full px-3 py-1.5 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition"
            >
              Apply
            </button>
          </div>
        </div>
      )}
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
  onToggleColumn,
  visibleColumns,
  availableColumns
}) => (
  <div className="relative">
    {/* Table Controls */}
    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white border-b border-gray-200 gap-3">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={onSelectAll}
            className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
          />
          <span className="text-sm font-medium text-gray-700">
            {selectedCount} of {totalCount} selected
          </span>
        </div>
        
        {selectedCount > 0 && (
          <div className="flex items-center gap-2">
            <button
              onClick={onClearSelection}
              className="text-sm text-gray-600 hover:text-gray-800 px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              Clear
            </button>
            <button
              onClick={onSaveSelected}
              className="text-sm bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition flex items-center gap-1"
            >
              <Bookmark size={14} />
              Save ({selectedCount})
            </button>
            <button
              onClick={onExportSelected}
              className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition flex items-center gap-1"
            >
              <Download size={14} />
              Export ({selectedCount})
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <ColumnSelector
          availableColumns={availableColumns}
          visibleColumns={visibleColumns}
          onToggleColumn={onToggleColumn}
        />
      </div>
    </div>

    {/* Scrollable Table Container */}
    <div className="overflow-x-auto">
      {children}
    </div>
  </div>
);

// Social Media Icons Component
const SocialMediaIcons = ({ person }) => (
  <div className="flex items-center gap-2">
    {person.linkedin_url && (
      <a 
        href={person.linkedin_url.startsWith('http') ? person.linkedin_url : `https://${person.linkedin_url}`} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200" 
        title="LinkedIn"
      >
        <LinkedInIcon size={14} />
      </a>
    )}
    {person.email_address && (
      <a 
        href={`mailto:${person.email_address}`} 
        className="p-1.5 bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition border border-gray-300" 
        title="Email"
      >
        <Mail size={14} />
      </a>
    )}
  </div>
);

// Sidebar With Filters Component
const SidebarWithFilters = ({ 
  filters, 
  setFilters, 
  onApplyFilters, 
  onClearAll,
  isExpanded,
  onToggle,
  onSectionToggle,
  onFiltersApplied
}) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [openSections, setOpenSections] = useState({
    peopleInfo: false,
    professionalInfo: false,
    employmentHistory: false,
    location: false,
    companyLevel: false
  });

  const [filterOptions, setFilterOptions] = useState({
    job_title: [],
    country: [],
    industry: [],
    ownership_type: []
  });

  useEffect(() => { loadFilterOptions(); }, []);

  useEffect(() => {
    if (!isExpanded) {
      setOpenSections({
        peopleInfo: false,
        professionalInfo: false,
        employmentHistory: false,
        location: false,
        companyLevel: false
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
        companyLevel: false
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
    setLocalFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleApply = () => {
    setFilters(localFilters);
    onApplyFilters(localFilters);
    setOpenSections({
      peopleInfo: false,
      professionalInfo: false,
      employmentHistory: false,
      location: false,
      companyLevel: false
    });
    onSectionToggle(false);
    if (onFiltersApplied) onFiltersApplied();
  };

  const handleClearAll = () => {
    const resetFilters = {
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
      company_industry: [],
      company_country: [],
      employee_size_min: "",
      ownership_type: []
    };
    setLocalFilters(resetFilters);
    onClearAll();
  };

  // Filter options with fallbacks
  const jobTitles = filterOptions.job_title?.length 
    ? filterOptions.job_title 
    : ["CEO", "CTO", "CFO", "VP Engineering", "Director", "Manager", "Senior Engineer", "Software Engineer", "Product Manager"];

  const experienceRanges = ["0-2 years", "3-5 years", "6-10 years", "11-15 years", "15+ years"];
  const countries = filterOptions.country?.length 
    ? filterOptions.country 
    : ["United States", "Canada", "United Kingdom", "Germany", "France", "Australia", "Japan", "China"];
  const states = ["California", "New York", "Texas", "Florida", "Illinois", "Washington", "Massachusetts"];
  const industries = filterOptions.industry?.length 
    ? filterOptions.industry 
    : ["Technology", "Healthcare", "Finance", "Manufacturing", "Retail", "Education", "Marketing", "Sales"];
  const ownershipTypes = filterOptions.ownership_type?.length 
    ? filterOptions.ownership_type 
    : ["Public", "Private", "Non-profit", "Startup", "Enterprise"];

  // Compact Sidebar
  if (!isExpanded) {
    return (
      <div className="w-16 bg-white border-r border-gray-200 h-full flex flex-col items-center py-4">
        <button onClick={onToggle} className="p-2 hover:bg-gray-100 rounded-lg transition mb-4" title="Expand Filters">
          <Filter size={20} className="text-gray-600" />
        </button>
        <div className="flex-1 flex flex-col items-center gap-3">
          <button onClick={handleApply} className="p-2 hover:bg-green-50 rounded-lg transition" title="Apply Filters">
            <Search size={18} className="text-green-600" />
          </button>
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

          {/* === PEOPLE INFO === */}
          <CollapsibleSection
            title="People Info"
            icon={User}
            isOpen={openSections.peopleInfo}
            onToggle={() => toggleSection("peopleInfo")}
            color="green"
          >
            <div className="space-y-3 max-h-60 pr-2">
              <input type="text" placeholder="Full Name" value={localFilters.full_name || ""} onChange={(e) => updateFilter("full_name", e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500" />
              <input type="text" placeholder="LinkedIn URL" value={localFilters.linkedin_url || ""} onChange={(e) => updateFilter("linkedin_url", e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500" />
            </div>
          </CollapsibleSection>

          {/* === PROFESSIONAL INFO === */}
          <CollapsibleSection
            title="Professional Info"
            icon={Briefcase}
            isOpen={openSections.professionalInfo}
            onToggle={() => toggleSection("professionalInfo")}
            color="blue"
          >
            <div className="space-y-3 max-h-64 pr-2">
              <HybridFilterDropdown title="Job Title" options={jobTitles} value={localFilters.job_title || []} onChange={(v) => updateFilter("job_title", v)} isMulti searchable />
              <HybridFilterDropdown title="Experience Level" options={experienceRanges} value={localFilters.experience || []} onChange={(v) => updateFilter("experience", v)} isMulti />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">Years in Role Min</label>
                  <input type="number" placeholder="Min years" value={localFilters.years_in_current_role_min || ""} onChange={(e) => updateFilter("years_in_current_role_min", e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">Years in Role Max</label>
                  <input type="number" placeholder="Max years" value={localFilters.years_in_current_role_max || ""} onChange={(e) => updateFilter("years_in_current_role_max", e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">Connections Min</label>
                  <input type="number" placeholder="Min connections" value={localFilters.linkedin_connections_min || ""} onChange={(e) => updateFilter("linkedin_connections_min", e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">Connections Max</label>
                  <input type="number" placeholder="Max connections" value={localFilters.linkedin_connections_max || ""} onChange={(e) => updateFilter("linkedin_connections_max", e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500" />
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
            <div className="space-y-3 max-h-60 pr-2">
              <input type="text" placeholder="Previous Company" value={localFilters.previous_company || ""} onChange={(e) => updateFilter("previous_company", e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500" />
              <input type="text" placeholder="Previous Role" value={localFilters.previous_role || ""} onChange={(e) => updateFilter("previous_role", e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500" />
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
            <div className="space-y-3 max-h-64 pr-2">
              <HybridFilterDropdown title="Country" options={countries} value={localFilters.country || []} onChange={(v) => updateFilter("country", v)} isMulti searchable />
              <HybridFilterDropdown title="State" options={states} value={localFilters.state || []} onChange={(v) => updateFilter("state", v)} isMulti searchable />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">City</label>
                  <input type="text" placeholder="Enter city" value={localFilters.city || ""} onChange={(e) => updateFilter("city", e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-2 block">ZIP Code</label>
                  <input type="text" placeholder="ZIP code" value={localFilters.zip_code || ""} onChange={(e) => updateFilter("zip_code", e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500" />
                </div>
              </div>
            </div>
          </CollapsibleSection>

          {/* === COMPANY-LEVEL === */}
          <CollapsibleSection
            title="Company-Level"
            icon={Building2}
            isOpen={openSections.companyLevel}
            onToggle={() => toggleSection("companyLevel")}
            color="cyan"
          >
            <div className="space-y-3 max-h-64 pr-2">
              <HybridFilterDropdown title="Company Industry" options={industries} value={localFilters.company_industry || []} onChange={(v) => updateFilter("company_industry", v)} isMulti searchable />
              <HybridFilterDropdown title="Company Country" options={countries} value={localFilters.company_country || []} onChange={(v) => updateFilter("company_country", v)} isMulti searchable />
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Employee Size Min</label>
                <input type="number" placeholder="Minimum employees" value={localFilters.employee_size_min || ""} onChange={(e) => updateFilter("employee_size_min", e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-green-500" />
              </div>
              <HybridFilterDropdown title="Ownership Type" options={ownershipTypes} value={localFilters.ownership_type || []} onChange={(v) => updateFilter("ownership_type", v)} isMulti searchable />
            </div>
          </CollapsibleSection>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={handleApply}
            className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 font-medium flex items-center justify-center gap-2 shadow-lg shadow-green-500/25"
          >
            <Filter size={16} />
            Apply Filters
          </button>
          <button
            onClick={handleClearAll}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium"
          >
            Clear
          </button>
        </div>
      </div>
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
    company_industry: [],
    company_country: [],
    employee_size_min: "",
    ownership_type: []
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
  
  // Toast notifications state
  const [toast, setToast] = useState({
    message: '',
    type: 'success',
    isVisible: false
  });

  const [visibleColumns, setVisibleColumns] = useState([
    'person_info', 'job_title', 'location', 'experience', 'connections', 'plus', 'actions'
  ]);

  const [openPlusDropdown, setOpenPlusDropdown] = useState(null);

  // Sidebar state
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isFilterSectionOpen, setIsFilterSectionOpen] = useState(false);

  const availableColumns = [
    { key: 'person_info', label: 'Person Info' },
    { key: 'job_title', label: 'Job Title' },
    { key: 'location', label: 'Location' },
    { key: 'experience', label: 'Experience' },
    { key: 'connections', label: 'Connections' },
    { key: 'plus', label: 'Plus' },
    { key: 'last_name', label: 'Last Name' },
    { key: 'direct_dial', label: 'Direct Dial' },
    { key: 'linkedin_url', label: 'LinkedIn URL' },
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
    { key: 'actions', label: 'Actions' }
  ];

  // Handle sidebar toggle
  const handleSidebarToggle = () => {
    if (isFilterSectionOpen) {
      setIsFilterSectionOpen(false);
    }
    setIsSidebarExpanded(!isSidebarExpanded);
  };

  // Handle filter section toggle from child component
  const handleFilterSectionToggle = (isOpen) => {
    setIsFilterSectionOpen(isOpen);
    if (isOpen && !isSidebarExpanded) {
      setIsSidebarExpanded(true);
    }
  };

  // Handle filters applied (when user clicks Apply Filters button)
  const handleFiltersApplied = () => {
    setIsSidebarExpanded(false);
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

  // Update search query when filters change with debounce
  useEffect(() => {
    const timeout = setTimeout(() => {
      setFilters(prev => ({ ...prev, q: searchQuery }));
    }, 500);

    return () => clearTimeout(timeout);
  }, [searchQuery]);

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
      company_industry: 'Company Industry',
      company_country: 'Company Country',
      employee_size_min: 'Employee Size Min',
      ownership_type: 'Ownership Type'
    };
    return labels[key] || key;
  };

  const handleSearch = async (searchFilters = filters) => {
    setIsSearching(true);
    setHasSearched(true);
    
    try {
      // Prepare API parameters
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
      apiFilters.page = pagination.page;
      apiFilters.limit = pagination.limit;

      console.log('Searching with filters:', apiFilters);
      
      // Call the API service
      const response = await SearchService.searchPeople(apiFilters);
      
      if (response.success) {
        setSearchResults(response.data || []);
        setPagination(prev => ({
          ...prev,
          total: response.total || 0,
          totalPages: response.totalPages || 0
        }));
        showToast(`Found ${response.total || 0} people`, 'info');
      } else {
        showToast(response.message || 'Failed to search people', 'error');
        setSearchResults([]);
        setPagination(prev => ({ ...prev, total: 0, totalPages: 0 }));
      }
    } catch (error) {
      console.error('Error searching people:', error);
      showToast(error.response?.data?.message || 'Failed to search people', 'error');
      setSearchResults([]);
      setPagination(prev => ({ ...prev, total: 0, totalPages: 0 }));
    } finally {
      setIsSearching(false);
      setSelectedPeople(new Set());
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
        record_type: 'contacts',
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

  // Apply filters function
  const handleApplyFilters = (newFilters) => {
    console.log('Applying filters:', newFilters);
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, page: 1 }));
    handleSearch(newFilters);
  };

  // Clear all filters function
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
      company_industry: [],
      company_country: [],
      employee_size_min: "",
      ownership_type: []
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
    setPagination(prev => ({ ...prev, page: 1 }));
    handleSearch(newFilters);
  };

  const handlePlusDropdownToggle = (personId, isOpen) => {
    setOpenPlusDropdown(isOpen ? personId : null);
  };

  const handleToggleColumn = (columnKey) => {
    setVisibleColumns(prev => 
      prev.includes(columnKey)
        ? prev.filter(col => col !== columnKey)
        : [...prev, columnKey]
    );
  };

  const getColumnClass = (columnKey) => {
    const baseClass = "px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300";
    
    if (columnKey === 'person_info') {
      return `${baseClass} sticky left-0 bg-gray-50 z-20 min-w-[200px]`;
    }
    
    return baseClass;
  };

  const getRowCellClass = (columnKey) => {
    const baseClass = "px-3 py-2 border-r border-gray-300 text-sm";
    
    if (columnKey === 'person_info') {
      return `${baseClass} sticky left-0 bg-white z-10 min-w-[200px]`;
    }
    
    return baseClass;
  };

  const renderTableCell = (person, columnKey) => {
    switch (columnKey) {
      case 'person_info':
        return (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
              {person.first_name?.charAt(0)}{person.last_name?.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-gray-900 truncate">
                {person.full_name}
              </div>
              {person.email_address && (
                <a 
                  href={`mailto:${person.email_address}`} 
                  className="text-blue-600 hover:underline text-sm truncate block"
                >
                  {person.email_address}
                </a>
              )}
            </div>
          </div>
        );
      
      case 'job_title':
        return (
          <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
            {person.job_title || 'N/A'}
          </span>
        );
      
      case 'location':
        return <span className="text-sm text-gray-600">{person.city || 'N/A'}, {person.state || 'N/A'}</span>;
      
      case 'experience':
        return <span className="text-sm text-gray-600">{person.experience || 'N/A'}</span>;
      
      case 'connections':
        return <span className="text-sm font-semibold text-gray-900">{person.linkedin_connections || 'N/A'}</span>;
      
      case 'plus':
        return (
          <PlusDropdown 
            person={person}
            isOpen={openPlusDropdown === person.id}
            onToggle={(isOpen) => handlePlusDropdownToggle(person.id, isOpen)}
          />
        );
      
      case 'last_name':
        return <span className="text-sm text-gray-600">{person.last_name || 'N/A'}</span>;
      
      case 'direct_dial':
        return <span className="text-sm text-gray-600">{person.direct_dial || 'N/A'}</span>;
      
      case 'linkedin_url':
        return person.linkedin_url ? (
          <a 
            href={person.linkedin_url.startsWith('http') ? person.linkedin_url : `https://${person.linkedin_url}`} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-blue-600 hover:underline text-sm truncate block"
          >
            {person.linkedin_url}
          </a>
        ) : <span className="text-sm text-gray-400">-</span>;
      
      case 'city':
        return <span className="text-sm text-gray-600">{person.city || 'N/A'}</span>;
      
      case 'country':
        return <span className="text-sm text-gray-600">{person.country || 'N/A'}</span>;
      
      case 'state':
        return <span className="text-sm text-gray-600">{person.state || 'N/A'}</span>;
      
      case 'zip_code':
        return <span className="text-sm text-gray-600">{person.zip_code || 'N/A'}</span>;
      
      case 'linkedin_connections':
        return <span className="text-sm text-gray-600">{person.linkedin_connections || 'N/A'}</span>;
      
      case 'gender':
        return <span className="text-sm text-gray-600">{person.gender || 'N/A'}</span>;
      
      case 'updated_date':
        return <span className="text-sm text-gray-600">{person.updatedAt ? new Date(person.updatedAt).toLocaleDateString() : 'N/A'}</span>;
      
      case 'years_in_current_role':
        return <span className="text-sm text-gray-600">{person.years_in_current_role || 'N/A'}</span>;
      
      case 'previous_role_1':
        return <span className="text-sm text-gray-600">{person.previous_role_1 || 'N/A'}</span>;
      
      case 'previous_company_1':
        return <span className="text-sm text-gray-600">{person.previous_company_1 || 'N/A'}</span>;
      
      case 'previous_role_2':
        return <span className="text-sm text-gray-600">{person.previous_role_2 || 'N/A'}</span>;
      
      case 'previous_company_2':
        return <span className="text-sm text-gray-600">{person.previous_company_2 || 'N/A'}</span>;
      
      case 'actions':
        return (
          <div className="flex items-center gap-1">
            <button className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200">
              <Eye size={14} />
            </button>
            <button className="p-1.5 bg-green-50 text-green-600 rounded hover:bg-green-100 transition border border-green-200">
              <Bookmark size={14} />
            </button>
            <SocialMediaIcons person={person} />
          </div>
        );
      
      default:
        return <span className="text-sm text-gray-600">N/A</span>;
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
          onApplyFilters={handleApplyFilters}
          onClearAll={handleClearAll}
          isExpanded={isSidebarExpanded}
          onToggle={handleSidebarToggle}
          onSectionToggle={handleFilterSectionToggle}
          onFiltersApplied={handleFiltersApplied}
        />

        {/* Main Content Area */}
        <div className={`flex-1 min-w-0 flex flex-col ${isSidebarExpanded ? 'lg:ml-0' : 'lg:ml-0'}`}>
          {/* Search Header with reduced width */}
          <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-30">
            <div className="px-4 sm:px-6 lg:px-8 py-4">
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
                    <div>
                      <h1 className="text-xl lg:text-2xl font-bold text-gray-800 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                        People Search
                      </h1>
                      <p className="text-gray-600 text-sm">
                        Discover professionals that match your criteria
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Search bar with reduced width (65%) */}
                <div className="flex gap-3 w-full lg:w-[65%]">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <input
                        type="text"
                        placeholder="Search people..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white text-sm"
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => handleSearch()}
                    disabled={isSearching}
                    className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-2.5 rounded-lg hover:from-green-700 hover:to-green-800 transition disabled:opacity-50 font-medium flex items-center gap-2 shadow-lg shadow-green-500/25"
                  >
                    <Search size={16} />
                    Search
                  </button>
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
                      onToggleColumn={handleToggleColumn}
                      visibleColumns={visibleColumns}
                      availableColumns={availableColumns}
                    >
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-max">
                          <thead>
                            <tr className="bg-gray-50 border-b border-gray-300">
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
                              {availableColumns
                                .filter(column => visibleColumns.includes(column.key))
                                .map(column => (
                                  <th key={column.key} className={getColumnClass(column.key)}>
                                    {column.label}
                                  </th>
                                ))
                              }
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-300">
                            {searchResults.map((person) => (
                              <tr 
                                key={person.id} 
                                className={`hover:bg-gray-50 transition-colors ${
                                  selectedPeople.has(person.id) ? 'bg-green-50' : ''
                                }`}
                              >
                                <td className="px-3 py-2 border-r border-gray-300 sticky left-0 bg-white z-10">
                                  <input
                                    type="checkbox"
                                    checked={selectedPeople.has(person.id)}
                                    onChange={() => handleSelectPerson(person.id)}
                                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                                  />
                                </td>
                                {availableColumns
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

                  {/* Pagination - Show total count */}
                  {pagination.totalPages > 1 && (
                    <div className="flex items-center justify-between bg-white px-4 py-3 rounded-lg border border-gray-300">
                      <div className="text-sm text-gray-700">
                        Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} people • Page {pagination.page} of {pagination.totalPages}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setPagination(prev => ({ ...prev, page: prev.page - 1 }));
                            handleSearch();
                          }}
                          disabled={pagination.page <= 1}
                          className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Previous
                        </button>
                        <button
                          onClick={() => {
                            setPagination(prev => ({ ...prev, page: prev.page + 1 }));
                            handleSearch();
                          }}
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
                  <div className="w-20 h-20 bg-gradient-to-br from-green-50 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-200">
                    <Users className="h-10 w-10 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">No people found</h3>
                  <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
                    Try adjusting your search criteria or filters to find matching people
                  </p>
                  <button 
                    onClick={handleClearAll}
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
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Ready to discover people</h3>
                  <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
                    Use the search bar and filters to find people that match your criteria
                  </p>
                  <button 
                    onClick={() => handleSearch()}
                    className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition text-base font-medium shadow-lg shadow-green-500/25"
                  >
                    Explore All People
                  </button>
                </div>
              )}

              {isSearching && (
                <div className="bg-white rounded-2xl border border-gray-200 p-12 shadow-sm">
                  <div className="flex flex-col items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mb-4"></div>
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