import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  ChevronDown, 
  Users, 
  Briefcase, 
  Award, 
  MapPin, 
  Globe2, 
  Shield,
  Calendar,
  Mail,
  Phone,
  Filter,
  X,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Bookmark,
  Download,
  Menu,
  CheckCircle,
  Bookmark as BookmarkIcon,
  Building2,
  Map,
  User,
  Linkedin,
  MoreHorizontal,
  Plus
} from 'lucide-react';
import SearchService from '../../services/searchService';
import ExportService from '../../services/exportService';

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
      alert('Please enter a file name');
      return;
    }

    const finalFileName = fileName.endsWith('.csv') ? fileName : `${fileName}.csv`;
    onExport(finalFileName, includeHeaders);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-auto animate-scale-in">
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

const EnhancedFilterDropdown = ({ 
  title, 
  options, 
  value, 
  onChange, 
  icon: Icon,
  color = "green",
  isMulti = false,
  searchable = false,
  isOpen,
  onToggle,
  dropdownId
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);
  
  const colorSchemes = {
    green: {
      bg: "bg-green-50",
      border: "border-green-200",
      text: "text-green-700",
      hover: "hover:bg-green-100",
      active: "bg-green-100",
      checkbox: "border-green-500 text-green-600"
    },
    blue: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      text: "text-blue-700",
      hover: "hover:bg-blue-100",
      active: "bg-blue-100",
      checkbox: "border-blue-500 text-blue-600"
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

  const handleToggle = (e) => {
    e.stopPropagation();
    e.preventDefault();
    onToggle(dropdownId, !isOpen);
    if (!isOpen) {
      setSearchTerm(''); // Reset search when opening
    }
  };

  const selectedLabel = isMulti 
    ? value?.length > 0 ? `${value.length} selected` : `All ${title}`
    : value || `All ${title}`;

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Only close this specific dropdown if click is outside
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) && isOpen) {
        onToggle(dropdownId, false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, dropdownId, onToggle]);

  return (
    <div className="space-y-2 relative" ref={dropdownRef}>
      <label className="text-xs font-semibold text-gray-700 flex items-center gap-2">
        <Icon size={14} className={scheme.text} />
        {title}
      </label>

      <div className="relative">
        <button
          onClick={handleToggle}
          className={`w-full flex items-center justify-between px-3 py-2.5 ${scheme.bg} border ${scheme.border} rounded-xl text-sm text-gray-700 hover:shadow-sm transition-all duration-200 ${
            isOpen ? 'ring-2 ring-green-500 ring-opacity-50' : ''
          }`}
        >
          <span className="truncate">{selectedLabel}</span>
          <ChevronDown 
            size={16} 
            className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {isOpen && (
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-80 overflow-hidden top-full">
            {searchable && (
              <div className="p-2 border-b border-gray-100 sticky top-0 bg-white z-10">
                <div className="relative">
                  <Search size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={`Search ${title}...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>
            )}
            
            <div className="max-h-64 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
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
                    {isMulti && (
                      <div 
                        className={`flex items-center justify-center w-4 h-4 border rounded ${
                          isSelected 
                            ? `${scheme.checkbox} bg-current`
                            : 'border-gray-300'
                        }`}
                      >
                        {isSelected && <Check size={12} className="text-white" />}
                      </div>
                    )}
                    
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
                    e.preventDefault();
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
                    e.preventDefault();
                    onToggle(dropdownId, false);
                  }}
                  className="text-xs text-green-600 hover:text-green-800 py-1 transition font-medium"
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

// Collapsible Filter Section Component
const CollapsibleFilterSection = ({ title, icon: Icon, isOpen, onToggle, children, color = "green" }) => {
  const colorSchemes = {
    green: { bg: "bg-green-50", border: "border-green-200", text: "text-green-700" },
    blue: { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700" },
    purple: { bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-700" },
    orange: { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-700" },
    cyan: { bg: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-700" }
  };

  const scheme = colorSchemes[color];

  return (
    <div className={`border ${scheme.border} rounded-xl overflow-visible transition-all duration-300 mb-3 ${isOpen ? 'shadow-sm' : ''}`}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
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

// Plus Dropdown Component for People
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

// Column Selector Component for People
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

const PeopleSearchFilters = ({ filters, setFilters, onApplyFilters, onClearAll }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [openDropdowns, setOpenDropdowns] = useState(new Set());
  const [openSections, setOpenSections] = useState({
    peopleInfo: true,
    professionalInfo: false,
    employmentHistory: false,
    location: false,
    companyLevel: false
  });

  // Filter options state
  const [filterOptions, setFilterOptions] = useState({
    job_title: [],
    country: [],
    industry: [],
    ownership_type: []
  });

  // Load filter options on component mount
  useEffect(() => {
    loadFilterOptions();
  }, []);

  const loadFilterOptions = async () => {
    try {
      const options = await SearchService.getFilterOptions('people');
      setFilterOptions(options);
    } catch (err) {
      console.error('Error loading filter options:', err);
    }
  };

  // Sync local filters when parent filters change
  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  // Filter options
  const jobTitles = filterOptions.job_title || [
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

  const countries = filterOptions.country || [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France',
    'Australia', 'Japan', 'China'
  ];

  const states = [
    'California', 'New York', 'Texas', 'Florida', 'Illinois',
    'Washington', 'Massachusetts'
  ];

  const industries = filterOptions.industry || [
    'Technology', 'Healthcare', 'Finance', 'Manufacturing', 'Retail',
    'Education', 'Marketing', 'Sales'
  ];

  const ownershipTypes = filterOptions.ownership_type || [
    'Public', 'Private', 'Non-profit', 'Startup', 'Enterprise'
  ];

  const handleToggleDropdown = (dropdownId, isOpen) => {
    setOpenDropdowns(prev => {
      const newSet = new Set(prev);
      if (isOpen) {
        newSet.add(dropdownId);
      } else {
        newSet.delete(dropdownId);
      }
      return newSet;
    });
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
    // Update parent filters and trigger search
    setFilters(localFilters);
    onApplyFilters(localFilters);
    setOpenDropdowns(new Set());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    const resetFilters = {
      full_name: '',
      linkedin_url: '',
      job_title: [],
      experience: [],
      years_in_current_role_min: '',
      years_in_current_role_max: '',
      linkedin_connections_min: '',
      linkedin_connections_max: '',
      previous_company: '',
      previous_role: '',
      company_id: '',
      country: [],
      state: [],
      city: '',
      zip_code: '',
      company_industry: [],
      company_country: [],
      employee_size_min: '',
      ownership_type: []
    };
    setLocalFilters(resetFilters);
    setFilters(resetFilters);
    setOpenDropdowns(new Set());
    // Trigger search with reset filters
    onApplyFilters(resetFilters);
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
        {/* People Info Section */}
        <CollapsibleFilterSection
          title="People Info"
          icon={User}
          isOpen={openSections.peopleInfo}
          onToggle={() => toggleSection('peopleInfo')}
          color="green"
        >
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Full Name</label>
              <input
                type="text"
                placeholder="Enter full name"
                value={localFilters.full_name}
                onChange={(e) => updateFilter('full_name', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
              />
            </div>
            
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">LinkedIn URL</label>
              <input
                type="text"
                placeholder="LinkedIn profile URL"
                value={localFilters.linkedin_url}
                onChange={(e) => updateFilter('linkedin_url', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
              />
            </div>
          </div>
        </CollapsibleFilterSection>

        {/* Professional Info Section */}
        <CollapsibleFilterSection
          title="Professional Info"
          icon={Briefcase}
          isOpen={openSections.professionalInfo}
          onToggle={() => toggleSection('professionalInfo')}
          color="blue"
        >
          <div className="space-y-3">
            <EnhancedFilterDropdown
              title="Job Title"
              options={jobTitles}
              value={localFilters.job_title}
              onChange={(value) => updateFilter('job_title', value)}
              icon={Briefcase}
              color="blue"
              searchable={true}
              isMulti={true}
              isOpen={openDropdowns.has('job_title')}
              onToggle={handleToggleDropdown}
              dropdownId="job_title"
            />

            <EnhancedFilterDropdown
              title="Experience Level"
              options={experienceRanges}
              value={localFilters.experience}
              onChange={(value) => updateFilter('experience', value)}
              icon={Award}
              color="blue"
              isMulti={true}
              isOpen={openDropdowns.has('experience')}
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
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Years in Role Max</label>
                <input
                  type="number"
                  placeholder="Max years"
                  value={localFilters.years_in_current_role_max}
                  onChange={(e) => updateFilter('years_in_current_role_max', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Connections Min</label>
                <input
                  type="number"
                  placeholder="Min connections"
                  value={localFilters.linkedin_connections_min}
                  onChange={(e) => updateFilter('linkedin_connections_min', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Connections Max</label>
                <input
                  type="number"
                  placeholder="Max connections"
                  value={localFilters.linkedin_connections_max}
                  onChange={(e) => updateFilter('linkedin_connections_max', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
                />
              </div>
            </div>
          </div>
        </CollapsibleFilterSection>

        {/* Employment History Section */}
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
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
              />
            </div>
            
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Previous Role</label>
              <input
                type="text"
                placeholder="Previous job title"
                value={localFilters.previous_role}
                onChange={(e) => updateFilter('previous_role', e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
              />
            </div>
          </div>
        </CollapsibleFilterSection>

        {/* Location Section */}
        <CollapsibleFilterSection
          title="Location"
          icon={MapPin}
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
              isOpen={openDropdowns.has('country')}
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
              isOpen={openDropdowns.has('state')}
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
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">ZIP Code</label>
                <input
                  type="text"
                  placeholder="ZIP code"
                  value={localFilters.zip_code}
                  onChange={(e) => updateFilter('zip_code', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
                />
              </div>
            </div>
          </div>
        </CollapsibleFilterSection>

        {/* Company-Level Section */}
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
              isOpen={openDropdowns.has('company_industry')}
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
              isOpen={openDropdowns.has('company_country')}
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
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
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
              isOpen={openDropdowns.has('ownership_type')}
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

// Fixed Scrollable Table Component for People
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
}) => {
  return (
    <div className="relative">
      {selectedCount > 0 && (
        <div className="mb-4 bg-green-50 border border-green-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <span className="text-green-700 font-medium">
              {selectedCount} of {totalCount} selected
            </span>
            <button
              onClick={onClearSelection}
              className="text-green-600 hover:text-green-800 text-sm font-medium"
            >
              Clear selection
            </button>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button 
              onClick={onSaveSelected}
              className="px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition flex items-center gap-2"
            >
              <BookmarkIcon size={14} />
              Save Selected
            </button>
            <button 
              onClick={onExportSelected}
              className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
            >
              <Download size={14} />
              Export Selected
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Results</h3>
        <ColumnSelector 
          visibleColumns={visibleColumns}
          onToggleColumn={onToggleColumn}
          availableColumns={availableColumns}
        />
      </div>
      
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        {children}
      </div>
    </div>
  );
};

// LinkedIn Icon Component
const LinkedInIcon = (props) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

// Social Media Icons Component
const SocialMediaIcons = ({ person }) => (
  <div className="flex items-center gap-2">
    {person.linkedin_url && (
      <a href={`https://${person.linkedin_url}`} target="_blank" rel="noopener noreferrer" 
         className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200" title="LinkedIn">
        <LinkedInIcon size={14} />
      </a>
    )}
    {person.email_address && (
      <a href={`mailto:${person.email_address}`} 
         className="p-1.5 bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition border border-gray-300" title="Email">
        <Mail size={14} />
      </a>
    )}
  </div>
);

// Main People Search Component
const PeopleSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    full_name: '',
    linkedin_url: '',
    job_title: [],
    experience: [],
    years_in_current_role_min: '',
    years_in_current_role_max: '',
    linkedin_connections_min: '',
    linkedin_connections_max: '',
    previous_company: '',
    previous_role: '',
    company_id: '',
    country: [],
    state: [],
    city: '',
    zip_code: '',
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
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportCount, setExportCount] = useState(0);
  const [openPlusDropdown, setOpenPlusDropdown] = useState(null);
  const [visibleColumns, setVisibleColumns] = useState([
    'person_info', 'job_title', 'location', 'experience', 'connections', 'plus', 'actions'
  ]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 25,
    total: 0,
    totalPages: 0
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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

  // Enhanced search function with API integration - NO DUMMY DATA
  const handleSearch = async (page = 1, limit = 25) => {
    setIsSearching(true);
    setError('');
    setSuccess('');
    setHasSearched(true);
    
    try {
      // Build search parameters
      const searchParams = {
        q: searchQuery,
        page,
        limit,
        ...filters
      };

      // Clean up parameters - remove empty values
      Object.keys(searchParams).forEach(key => {
        if (searchParams[key] === '' || 
            (Array.isArray(searchParams[key]) && searchParams[key].length === 0) ||
            searchParams[key] === null ||
            searchParams[key] === undefined) {
          delete searchParams[key];
        }
      });

      const response = await SearchService.searchPeople(searchParams);
      
      if (response.success) {
        setSearchResults(response.data || []);
        setPagination({
          page: response.page || page,
          limit: response.limit || limit,
          total: response.total || 0,
          totalPages: response.totalPages || 0
        });
        setSuccess(`Found ${response.data?.length || 0} people`);
      } else {
        setError(response.message || 'Failed to search people');
        setSearchResults([]);
        setPagination({
          page: 1,
          limit,
          total: 0,
          totalPages: 0
        });
      }
    } catch (error) {
      console.error('Error searching people:', error);
      setError(error.response?.data?.message || 'Failed to search people');
      // No fallback to dummy data - only real API data
      setSearchResults([]);
      setPagination({
        page: 1,
        limit,
        total: 0,
        totalPages: 0
      });
    } finally {
      setIsSearching(false);
      setSelectedPeople(new Set());
      setSelectAll(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Enhanced export function with API integration
  const handleExport = async (fileName, includeHeaders) => {
    const selectedPeopleData = searchResults.filter(person => 
      selectedPeople.has(person.id)
    );

    if (selectedPeopleData.length === 0) {
      setError('No data to export');
      return;
    }

    try {
      const selectedIds = Array.from(selectedPeople);
      
      const exportData = {
        tableName: 'contacts',
        selectedIds,
        exportName: fileName.replace('.csv', '')
      };

      const response = await ExportService.createExport(exportData);
      
      if (response.success) {
        setSuccess(`Export job created successfully! Export ID: ${response.exportId}`);
        
        // Poll for export progress
        const pollExport = async (exportId) => {
          try {
            const progress = await ExportService.pollExportProgress(exportId);
            
            if (progress.status === 'completed') {
              // Download the completed export
              const downloadResponse = await ExportService.downloadExport(exportId);
              ExportService.handleFileDownload(downloadResponse, fileName);
              setSuccess(`Successfully exported ${selectedPeopleData.length} people to ${fileName}`);
            }
          } catch (error) {
            console.error('Export failed:', error);
            setError('Export failed. Please try again.');
          }
        };

        pollExport(response.exportId);
      } else {
        setError('Failed to create export job');
      }
    } catch (error) {
      console.error('Export error:', error);
      setError('Export failed. Please try again.');
    }

    setShowExportModal(false);
    setSelectedPeople(new Set());
    setSelectAll(false);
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
    setSuccess(`Successfully saved ${selectedPeopleData.length} people to your contacts!`);
  };

  const handleExportSelected = () => {
    const selectedPeopleData = searchResults.filter(person => 
      selectedPeople.has(person.id)
    );
    
    if (selectedPeopleData.length === 0) {
      setError('Please select at least one person to export');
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
    setFilters(newFilters); // Make sure to update the main filters state
    handleSearch(1, pagination.limit); // Trigger search with new filters
  };

  const handleClearAllFilters = () => {
    const resetFilters = Object.keys(filters).reduce((acc, key) => {
      acc[key] = Array.isArray(filters[key]) ? [] : '';
      return acc;
    }, {});
    
    setFilters(resetFilters);
    setActiveFilters([]);
    setSearchQuery('');
    setHasSearched(false);
    setSearchResults([]);
    setPagination(prev => ({ ...prev, page: 1, total: 0, totalPages: 0 }));
    setError('');
    setSuccess('');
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

  const canScrollLeft = scrollPosition > 0;
  const canScrollRight = scrollPosition < 1000;

  const getColumnClass = (columnKey) => {
    const baseClass = "px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300";
    
    if (columnKey === 'person_info') {
      return `${baseClass} sticky left-[50px] bg-gray-50 z-20 min-w-[200px]`;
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
                <a href={`mailto:${person.email_address}`} 
                   className="text-blue-600 hover:underline text-sm truncate block">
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
          <a href={`https://${person.linkedin_url}`} target="_blank" rel="noopener noreferrer" 
             className="text-blue-600 hover:underline text-sm truncate block">
            {person.linkedin_url}
          </a>
        ) : <span className="text-sm text-gray-600">N/A</span>;
      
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
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        selectedCount={selectedPeople.size}
        type="people"
        onExport={handleExport}
      />

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white shadow-lg z-30 p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <Menu size={20} className="text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-800">People Search</h1>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <Filter size={20} className="text-gray-600" />
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row pt-16 lg:pt-0">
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
                onClearAll={handleClearAllFilters}
              />
            </div>
          </div>
        )}

        {/* Left Sidebar Filters - Desktop */}
        <div className="w-full lg:w-80 bg-white border-b lg:border-r border-gray-200 p-4 lg:block lg:overflow-y-auto lg:h-[calc(100vh-2rem)] lg:sticky lg:top-0">
          <div className="lg:sticky lg:top-4">
            <PeopleSearchFilters 
              filters={filters}
              setFilters={setFilters}
              onApplyFilters={handleApplyFilters}
              onClearAll={handleClearAllFilters}
            />
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          {/* Search Header */}
          <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              {/* Success/Error Alerts */}
              {success && (
                <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
                  {success}
                </div>
              )}
              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  {error}
                </div>
              )}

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
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search people by name, title, skills, company..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                      className="w-full pl-10 pr-32 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 bg-white shadow-sm"
                    />
                    <button
                      onClick={() => handleSearch()}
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
                    onClick={handleClearAllFilters}
                    className="text-sm text-gray-600 hover:text-gray-800 transition px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Clear All
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Results Container */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {/* Results */}
            {searchResults.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Users size={24} className="text-green-600" />
                    Found {pagination.total} Professionals
                    {pagination.totalPages > 1 && (
                      <span className="text-sm font-normal text-gray-600">
                        (Page {pagination.page} of {pagination.totalPages})
                      </span>
                    )}
                  </h3>
                </div>

                {/* Excel-like Table */}
                <div className="bg-white rounded-lg border border-gray-300 overflow-hidden shadow-sm">
                  <ScrollableTable
                    selectedCount={selectedPeople.size}
                    totalCount={searchResults.length}
                    onSelectAll={handleSelectAll}
                    allSelected={selectAll}
                    onClearSelection={handleClearSelection}
                    onSaveSelected={handleSaveSelected}
                    onExportSelected={handleExportSelected}
                    onToggleColumn={handleToggleColumn}
                    visibleColumns={visibleColumns}
                    availableColumns={availableColumns}
                  >
                    <table id="people-table" className="w-full min-w-max">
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
                                <td key={column.key} className="px-3 py-2 border-r border-gray-300 text-sm">
                                  {renderTableCell(person, column.key)}
                                </td>
                              ))
                            }
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </ScrollableTable>

                  {/* Pagination */}
                  {pagination.totalPages > 1 && (
                    <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200">
                      <div className="text-sm text-gray-700">
                        Showing page {pagination.page} of {pagination.totalPages}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleSearch(pagination.page - 1)}
                          disabled={pagination.page <= 1}
                          className="px-3 py-1 text-sm bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Previous
                        </button>
                        <button
                          onClick={() => handleSearch(pagination.page + 1)}
                          disabled={pagination.page >= pagination.totalPages}
                          className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}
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
                  onClick={handleClearAllFilters}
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
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Ready to discover professionals</h3>
                <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
                  Use the search bar and filters to find professionals that match your criteria
                </p>
                <button 
                  onClick={() => handleSearch()}
                  className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition text-base font-medium shadow-lg shadow-green-500/25"
                >
                  Explore All Professionals
                </button>
              </div>
            )}

            {isSearching && (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 shadow-sm">
                <div className="flex flex-col items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mb-4"></div>
                  <h3 className="text-lg font-semibold text-gray-900">Searching professionals...</h3>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PeopleSearch;


// // import React, { useState, useEffect, useRef } from 'react';
// // import { 
// //   Search, 
// //   ChevronDown, 
// //   Users, 
// //   Briefcase, 
// //   Award, 
// //   MapPin, 
// //   Globe2, 
// //   Shield,
// //   Calendar,
// //   Mail,
// //   Phone,
// //   Filter,
// //   X,
// //   Check,
// //   ChevronLeft,
// //   ChevronRight,
// //   Eye,
// //   Bookmark,
// //   Download,
// //   Menu,
// //   CheckCircle,
// //   Bookmark as BookmarkIcon,
// //   Building2,
// //   Map,
// //   User,
// //   Linkedin,
// //   MoreHorizontal,
// //   Plus
// // } from 'lucide-react';

// // // Export Modal Component
// // const ExportModal = ({ 
// //   isOpen, 
// //   onClose, 
// //   selectedCount,
// //   type = "people",
// //   onExport
// // }) => {
// //   const [fileName, setFileName] = useState('');
// //   const [includeHeaders, setIncludeHeaders] = useState(true);

// //   useEffect(() => {
// //     if (isOpen) {
// //       const defaultName = `${type}_export_${new Date().toISOString().split('T')[0]}`;
// //       setFileName(defaultName);
// //     }
// //   }, [isOpen, type]);

// //   const handleExport = () => {
// //     if (!fileName.trim()) {
// //       alert('Please enter a file name');
// //       return;
// //     }

// //     const finalFileName = fileName.endsWith('.csv') ? fileName : `${fileName}.csv`;
// //     onExport(finalFileName, includeHeaders);
// //     onClose();
// //   };

// //   if (!isOpen) return null;

// //   return (
// //     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
// //       <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-auto animate-scale-in">
// //         <div className="flex items-center justify-between p-6 border-b border-gray-100">
// //           <div className="flex items-center gap-3">
// //             <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
// //               <Download size={20} className="text-green-600" />
// //             </div>
// //             <h3 className="text-lg font-semibold text-gray-900">Export {selectedCount} {type}</h3>
// //           </div>
// //           <button
// //             onClick={onClose}
// //             className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
// //           >
// //             <X size={20} className="text-gray-500" />
// //           </button>
// //         </div>
        
// //         <div className="p-6 space-y-4">
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700 mb-2">
// //               File Name
// //             </label>
// //             <input
// //               type="text"
// //               value={fileName}
// //               onChange={(e) => setFileName(e.target.value)}
// //               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
// //               placeholder="Enter file name"
// //             />
// //             <p className="text-xs text-gray-500 mt-1">File will be saved as CSV format</p>
// //           </div>
          
// //           <div className="flex items-center gap-2">
// //             <input
// //               type="checkbox"
// //               id="includeHeaders"
// //               checked={includeHeaders}
// //               onChange={(e) => setIncludeHeaders(e.target.checked)}
// //               className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
// //             />
// //             <label htmlFor="includeHeaders" className="text-sm text-gray-700">
// //               Include column headers
// //             </label>
// //           </div>
// //         </div>
        
// //         <div className="flex gap-3 p-6 border-t border-gray-100">
// //           <button
// //             onClick={onClose}
// //             className="flex-1 px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
// //           >
// //             Cancel
// //           </button>
// //           <button
// //             onClick={handleExport}
// //             className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2"
// //           >
// //             <Download size={16} />
// //             Export CSV
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // const EnhancedFilterDropdown = ({ 
// //   title, 
// //   options, 
// //   value, 
// //   onChange, 
// //   icon: Icon,
// //   color = "green",
// //   isMulti = false,
// //   searchable = false,
// //   isOpen,
// //   onToggle,
// //   dropdownId
// // }) => {
// //   const [searchTerm, setSearchTerm] = useState('');
// //   const dropdownRef = useRef(null);
  
// //   const colorSchemes = {
// //     green: {
// //       bg: "bg-green-50",
// //       border: "border-green-200",
// //       text: "text-green-700",
// //       hover: "hover:bg-green-100",
// //       active: "bg-green-100",
// //       checkbox: "border-green-500 text-green-600"
// //     },
// //     blue: {
// //       bg: "bg-blue-50",
// //       border: "border-blue-200",
// //       text: "text-blue-700",
// //       hover: "hover:bg-blue-100",
// //       active: "bg-blue-100",
// //       checkbox: "border-blue-500 text-blue-600"
// //     },
// //     purple: {
// //       bg: "bg-purple-50",
// //       border: "border-purple-200",
// //       text: "text-purple-700",
// //       hover: "hover:bg-purple-100",
// //       active: "bg-purple-100",
// //       checkbox: "border-purple-500 text-purple-600"
// //     },
// //     orange: {
// //       bg: "bg-orange-50",
// //       border: "border-orange-200",
// //       text: "text-orange-700",
// //       hover: "hover:bg-orange-100",
// //       active: "bg-orange-100",
// //       checkbox: "border-orange-500 text-orange-600"
// //     },
// //     cyan: {
// //       bg: "bg-cyan-50",
// //       border: "border-cyan-200",
// //       text: "text-cyan-700",
// //       hover: "hover:bg-cyan-100",
// //       active: "bg-cyan-100",
// //       checkbox: "border-cyan-500 text-cyan-600"
// //     }
// //   };

// //   const scheme = colorSchemes[color];
  
// //   const filteredOptions = options.filter(option =>
// //     option.toLowerCase().includes(searchTerm.toLowerCase())
// //   );

// //   const handleOptionClick = (optionValue) => {
// //     if (isMulti) {
// //       const currentValues = value || [];
// //       const newValues = currentValues.includes(optionValue)
// //         ? currentValues.filter(v => v !== optionValue)
// //         : [...currentValues, optionValue];
// //       onChange(newValues);
// //     } else {
// //       onChange(optionValue);
// //       onToggle(dropdownId, false);
// //       setSearchTerm('');
// //     }
// //   };

// //   const handleToggle = (e) => {
// //     e.stopPropagation();
// //     e.preventDefault();
// //     onToggle(dropdownId, !isOpen);
// //     if (!isOpen) {
// //       setSearchTerm(''); // Reset search when opening
// //     }
// //   };

// //   const selectedLabel = isMulti 
// //     ? value?.length > 0 ? `${value.length} selected` : `All ${title}`
// //     : value || `All ${title}`;

// //   useEffect(() => {
// //     const handleClickOutside = (event) => {
// //       // Only close this specific dropdown if click is outside
// //       if (dropdownRef.current && !dropdownRef.current.contains(event.target) && isOpen) {
// //         onToggle(dropdownId, false);
// //       }
// //     };

// //     document.addEventListener('mousedown', handleClickOutside);
// //     return () => {
// //       document.removeEventListener('mousedown', handleClickOutside);
// //     };
// //   }, [isOpen, dropdownId, onToggle]);

// //   return (
// //     <div className="space-y-2 relative" ref={dropdownRef}>
// //       <label className="text-xs font-semibold text-gray-700 flex items-center gap-2">
// //         <Icon size={14} className={scheme.text} />
// //         {title}
// //       </label>

// //       <div className="relative">
// //         <button
// //           onClick={handleToggle}
// //           className={`w-full flex items-center justify-between px-3 py-2.5 ${scheme.bg} border ${scheme.border} rounded-xl text-sm text-gray-700 hover:shadow-sm transition-all duration-200 ${
// //             isOpen ? 'ring-2 ring-green-500 ring-opacity-50' : ''
// //           }`}
// //         >
// //           <span className="truncate">{selectedLabel}</span>
// //           <ChevronDown 
// //             size={16} 
// //             className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
// //           />
// //         </button>

// //         {isOpen && (
// //           <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-80 overflow-hidden top-full">
// //             {searchable && (
// //               <div className="p-2 border-b border-gray-100 sticky top-0 bg-white z-10">
// //                 <div className="relative">
// //                   <Search size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
// //                   <input
// //                     type="text"
// //                     placeholder={`Search ${title}...`}
// //                     value={searchTerm}
// //                     onChange={(e) => setSearchTerm(e.target.value)}
// //                     className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500"
// //                     onClick={(e) => e.stopPropagation()}
// //                   />
// //                 </div>
// //               </div>
// //             )}
            
// //             <div className="max-h-64 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
// //               {filteredOptions.map((option, index) => {
// //                 const isSelected = isMulti 
// //                   ? value?.includes(option)
// //                   : value === option;
                
// //                 return (
// //                   <div
// //                     key={index}
// //                     onClick={(e) => {
// //                       e.stopPropagation();
// //                       handleOptionClick(option);
// //                     }}
// //                     className={`flex items-center gap-3 px-3 py-2 text-sm cursor-pointer transition-all duration-150 ${
// //                       isSelected 
// //                         ? `${scheme.active} ${scheme.text} font-medium`
// //                         : 'text-gray-700 hover:bg-gray-50'
// //                     }`}
// //                   >
// //                     {isMulti && (
// //                       <div 
// //                         className={`flex items-center justify-center w-4 h-4 border rounded ${
// //                           isSelected 
// //                             ? `${scheme.checkbox} bg-current`
// //                             : 'border-gray-300'
// //                         }`}
// //                       >
// //                         {isSelected && <Check size={12} className="text-white" />}
// //                       </div>
// //                     )}
                    
// //                     <span className="flex-1">{option}</span>
                    
// //                     {!isMulti && isSelected && (
// //                       <CheckCircle size={14} className={scheme.text} />
// //                     )}
// //                   </div>
// //                 );
// //               })}
// //             </div>

// //             {isMulti && (
// //               <div className="p-2 border-t border-gray-100 bg-gray-50 flex justify-between sticky bottom-0">
// //                 <button
// //                   onClick={(e) => {
// //                     e.stopPropagation();
// //                     e.preventDefault();
// //                     onChange([]);
// //                     setSearchTerm('');
// //                   }}
// //                   className="text-xs text-gray-600 hover:text-gray-800 py-1 transition"
// //                 >
// //                   Clear all
// //                 </button>
// //                 <button
// //                   onClick={(e) => {
// //                     e.stopPropagation();
// //                     e.preventDefault();
// //                     onToggle(dropdownId, false);
// //                   }}
// //                   className="text-xs text-green-600 hover:text-green-800 py-1 transition font-medium"
// //                 >
// //                   Apply
// //                 </button>
// //               </div>
// //             )}
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // // Collapsible Filter Section Component
// // const CollapsibleFilterSection = ({ title, icon: Icon, isOpen, onToggle, children, color = "green" }) => {
// //   const colorSchemes = {
// //     green: { bg: "bg-green-50", border: "border-green-200", text: "text-green-700" },
// //     blue: { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700" },
// //     purple: { bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-700" },
// //     orange: { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-700" },
// //     cyan: { bg: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-700" }
// //   };

// //   const scheme = colorSchemes[color];

// //   return (
// //     <div className={`border ${scheme.border} rounded-xl overflow-visible transition-all duration-300 mb-3 ${isOpen ? 'shadow-sm' : ''}`}>
// //       <button
// //         onClick={(e) => {
// //           e.stopPropagation();
// //           onToggle();
// //         }}
// //         className={`w-full flex items-center justify-between px-4 py-3 ${scheme.bg} hover:opacity-90 transition-all duration-200 rounded-t-xl ${isOpen ? 'rounded-b-none' : ''}`}
// //       >
// //         <div className="flex items-center gap-3">
// //           <Icon size={18} className={scheme.text} />
// //           <span className="font-semibold text-gray-900 text-sm">{title}</span>
// //         </div>
// //         <ChevronDown 
// //           size={18} 
// //           className={`text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
// //         />
// //       </button>
      
// //       <div className={`transition-all duration-300 overflow-visible ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
// //         <div className="p-4 space-y-4 bg-white border-t border-gray-100 relative z-10 rounded-b-xl">
// //           {children}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // // Plus Dropdown Component for People
// // const PlusDropdown = ({ person, isOpen, onToggle }) => {
// //   const dropdownRef = useRef(null);

// //   useEffect(() => {
// //     const handleClickOutside = (event) => {
// //       if (dropdownRef.current && !dropdownRef.current.contains(event.target) && isOpen) {
// //         onToggle(false);
// //       }
// //     };
// //     document.addEventListener('mousedown', handleClickOutside);
// //     return () => document.removeEventListener('mousedown', handleClickOutside);
// //   }, [isOpen, onToggle]);

// //   const additionalFields = [
// //     { label: 'Last Name', value: person.last_name },
// //     { label: 'Direct Dial', value: person.direct_dial },
// //     { label: 'LinkedIn URL', value: person.linkedin_url },
// //     { label: 'City', value: person.city },
// //     { label: 'Country', value: person.country },
// //     { label: 'State', value: person.state },
// //     { label: 'Zip Code', value: person.zip_code },
// //     { label: 'No of Linkedin connections', value: person.linkedin_connections },
// //     { label: 'Gender', value: person.gender },
// //     { label: 'Experience', value: person.experience },
// //     { label: 'Updated date', value: person.updated_date },
// //     { label: 'Years in Current role', value: person.years_in_current_role },
// //     { label: 'Previous Role - 1', value: person.previous_role_1 },
// //     { label: 'Previous Company - 1', value: person.previous_company_1 },
// //     { label: 'Previous Role - 2', value: person.previous_role_2 },
// //     { label: 'Previous Company - 2', value: person.previous_company_2 },
// //     { label: 'Previous Role - 3', value: person.previous_role_3 },
// //     { label: 'Previous Company - 3', value: person.previous_company_3 },
// //     { label: 'Previous Role - 4', value: person.previous_role_4 },
// //     { label: 'Previous Company - 4', value: person.previous_company_4 },
// //     { label: 'Previous Role - 5', value: person.previous_role_5 },
// //     { label: 'Previous Company - 5', value: person.previous_company_5 }
// //   ];

// //   return (
// //     <div className="relative" ref={dropdownRef}>
// //       <button
// //         onClick={(e) => {
// //           e.stopPropagation();
// //           onToggle(!isOpen);
// //         }}
// //         className="p-1.5 bg-purple-50 text-purple-600 rounded hover:bg-purple-100 transition border border-purple-200 flex items-center gap-1"
// //       >
// //         <MoreHorizontal size={14} />
// //         <span className="text-xs font-medium">Plus</span>
// //         <ChevronDown size={12} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
// //       </button>

// //       {isOpen && (
// //         <div className="absolute right-0 top-full mt-1 w-80 max-h-96 overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-xl z-50">
// //           <div className="p-3 border-b border-gray-100 bg-gray-50 sticky top-0">
// //             <h4 className="font-semibold text-gray-900 text-sm">Additional Details</h4>
// //             <p className="text-xs text-gray-600">{person.full_name}</p>
// //           </div>
// //           <div className="p-2 max-h-80 overflow-y-auto">
// //             {additionalFields.map((field, index) => (
// //               <div key={index} className="flex items-start justify-between py-2 px-3 hover:bg-gray-50 rounded">
// //                 <span className="text-sm font-medium text-gray-700 min-w-[180px]">{field.label}:</span>
// //                 <span className="text-sm text-gray-900 text-right flex-1 ml-4">{field.value || 'N/A'}</span>
// //               </div>
// //             ))}
// //           </div>
// //           <div className="p-2 border-t border-gray-100 bg-gray-50 sticky bottom-0">
// //             <button
// //               onClick={() => onToggle(false)}
// //               className="w-full text-xs text-gray-600 hover:text-gray-800 py-1 text-center"
// //             >
// //               Close
// //             </button>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // // Column Selector Component for People
// // const ColumnSelector = ({ visibleColumns, onToggleColumn, availableColumns }) => {
// //   const [isOpen, setIsOpen] = useState(false);

// //   return (
// //     <div className="relative">
// //       <button
// //         onClick={() => setIsOpen(!isOpen)}
// //         className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium text-gray-700"
// //       >
// //         <Plus size={16} />
// //         Columns
// //         <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
// //       </button>

// //       {isOpen && (
// //         <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
// //           <div className="p-3 border-b border-gray-200">
// //             <h4 className="font-semibold text-gray-900">Select Columns</h4>
// //           </div>
// //           <div className="p-2 space-y-1">
// //             {availableColumns.map((column) => (
// //               <label key={column.key} className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded cursor-pointer">
// //                 <input
// //                   type="checkbox"
// //                   checked={visibleColumns.includes(column.key)}
// //                   onChange={() => onToggleColumn(column.key)}
// //                   className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
// //                 />
// //                 <span className="text-sm text-gray-700 flex-1">{column.label}</span>
// //               </label>
// //             ))}
// //           </div>
// //           <div className="p-3 border-t border-gray-200 bg-gray-50">
// //             <button
// //               onClick={() => setIsOpen(false)}
// //               className="w-full px-3 py-1.5 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition"
// //             >
// //               Apply
// //             </button>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // const PeopleSearchFilters = ({ filters, setFilters, onApplyFilters }) => {
// //   const [localFilters, setLocalFilters] = useState(filters);
// //   const [openDropdowns, setOpenDropdowns] = useState(new Set());
// //   const [openSections, setOpenSections] = useState({
// //     peopleInfo: false,
// //     professionalInfo: false,
// //     employmentHistory: false,
// //     location: false,
// //     companyLevel: false
// //   });

// //   // Filter options (same as before)
// //   const jobTitles = [
// //     'CEO', 'CTO', 'CFO', 'VP Engineering', 'Director', 'Manager',
// //     'Senior Engineer', 'Software Engineer', 'Product Manager',
// //     'Marketing Manager', 'Sales Director'
// //   ];

// //   const experienceRanges = [
// //     '0-2 years', '3-5 years', '6-10 years', '11-15 years', '15+ years'
// //   ];

// //   const connectionRanges = [
// //     '0-100', '101-500', '501-1000', '1001-5000', '5000+'
// //   ];

// //   const countries = [
// //     'United States', 'Canada', 'United Kingdom', 'Germany', 'France',
// //     'Australia', 'Japan', 'China'
// //   ];

// //   const states = [
// //     'California', 'New York', 'Texas', 'Florida', 'Illinois',
// //     'Washington', 'Massachusetts'
// //   ];

// //   const industries = [
// //     'Technology', 'Healthcare', 'Finance', 'Manufacturing', 'Retail',
// //     'Education', 'Marketing', 'Sales'
// //   ];

// //   const ownershipTypes = [
// //     'Public', 'Private', 'Non-profit', 'Startup', 'Enterprise'
// //   ];

// //   const handleToggleDropdown = (dropdownId, isOpen) => {
// //     console.log('Toggling dropdown:', dropdownId, 'to:', isOpen);
// //     setOpenDropdowns(prev => {
// //       const newSet = new Set(prev);
// //       if (isOpen) {
// //         newSet.add(dropdownId);
// //       } else {
// //         newSet.delete(dropdownId);
// //       }
// //       console.log('Current open dropdowns:', Array.from(newSet));
// //       return newSet;
// //     });
// //   };

// //   const toggleSection = (section) => {
// //     setOpenSections(prev => ({
// //       ...prev,
// //       [section]: !prev[section]
// //     }));
// //   };

// //   const updateFilter = (key, value) => {
// //     const newFilters = { ...localFilters, [key]: value };
// //     setLocalFilters(newFilters);
// //   };

// //   const handleApply = () => {
// //     setFilters(localFilters);
// //     onApplyFilters(localFilters);
// //     setOpenDropdowns(new Set());
// //     window.scrollTo({ top: 0, behavior: 'smooth' });
// //   };

// //   const handleReset = () => {
// //     const resetFilters = {
// //       full_name: '',
// //       linkedin_url: '',
// //       job_title: [],
// //       experience: [],
// //       years_in_current_role_min: '',
// //       years_in_current_role_max: '',
// //       linkedin_connections_min: '',
// //       linkedin_connections_max: '',
// //       previous_company: '',
// //       previous_role: '',
// //       company_id: '',
// //       country: [],
// //       state: [],
// //       city: '',
// //       zip_code: '',
// //       company_industry: [],
// //       company_country: [],
// //       employee_size_min: '',
// //       ownership_type: []
// //     };
// //     setLocalFilters(resetFilters);
// //     setFilters(resetFilters);
// //     setOpenDropdowns(new Set());
// //   };

// //   return (
// //     <div className="space-y-4">
// //       <div className="flex items-center justify-between">
// //         <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
// //           <Filter className="h-5 w-5 text-green-600" />
// //           People Filters
// //         </h3>
// //         <button
// //           onClick={handleReset}
// //           className="text-sm text-gray-600 hover:text-gray-800 transition"
// //         >
// //           Reset All
// //         </button>
// //       </div>

// //       <div className="space-y-3 min-h-[200px] relative">
// //         {/* People Info Section */}
// //         <CollapsibleFilterSection
// //           title="People Info"
// //           icon={User}
// //           isOpen={openSections.peopleInfo}
// //           onToggle={() => toggleSection('peopleInfo')}
// //           color="green"
// //         >
// //           <div className="space-y-3">
// //             <div>
// //               <label className="text-xs font-semibold text-gray-700 mb-2 block">Full Name</label>
// //               <input
// //                 type="text"
// //                 placeholder="Enter full name"
// //                 value={localFilters.full_name}
// //                 onChange={(e) => updateFilter('full_name', e.target.value)}
// //                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
// //               />
// //             </div>
            
// //             <div>
// //               <label className="text-xs font-semibold text-gray-700 mb-2 block">LinkedIn URL</label>
// //               <input
// //                 type="text"
// //                 placeholder="LinkedIn profile URL"
// //                 value={localFilters.linkedin_url}
// //                 onChange={(e) => updateFilter('linkedin_url', e.target.value)}
// //                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
// //               />
// //             </div>
// //           </div>
// //         </CollapsibleFilterSection>

// //         {/* Professional Info Section */}
// //         <CollapsibleFilterSection
// //           title="Professional Info"
// //           icon={Briefcase}
// //           isOpen={openSections.professionalInfo}
// //           onToggle={() => toggleSection('professionalInfo')}
// //           color="blue"
// //         >
// //           <div className="space-y-3">
// //             <EnhancedFilterDropdown
// //               title="Job Title"
// //               options={jobTitles}
// //               value={localFilters.job_title}
// //               onChange={(value) => updateFilter('job_title', value)}
// //               icon={Briefcase}
// //               color="blue"
// //               searchable={true}
// //               isMulti={true}
// //               isOpen={openDropdowns.has('job_title')}
// //               onToggle={handleToggleDropdown}
// //               dropdownId="job_title"
// //             />

// //             <EnhancedFilterDropdown
// //               title="Experience Level"
// //               options={experienceRanges}
// //               value={localFilters.experience}
// //               onChange={(value) => updateFilter('experience', value)}
// //               icon={Award}
// //               color="blue"
// //               isMulti={true}
// //               isOpen={openDropdowns.has('experience')}
// //               onToggle={handleToggleDropdown}
// //               dropdownId="experience"
// //             />

// //             <div className="grid grid-cols-2 gap-3">
// //               <div>
// //                 <label className="text-xs font-semibold text-gray-700 mb-2 block">Years in Role Min</label>
// //                 <input
// //                   type="number"
// //                   placeholder="Min years"
// //                   value={localFilters.years_in_current_role_min}
// //                   onChange={(e) => updateFilter('years_in_current_role_min', e.target.value)}
// //                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="text-xs font-semibold text-gray-700 mb-2 block">Years in Role Max</label>
// //                 <input
// //                   type="number"
// //                   placeholder="Max years"
// //                   value={localFilters.years_in_current_role_max}
// //                   onChange={(e) => updateFilter('years_in_current_role_max', e.target.value)}
// //                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
// //                 />
// //               </div>
// //             </div>

// //             <EnhancedFilterDropdown
// //               title="LinkedIn Connections"
// //               options={connectionRanges}
// //               value={localFilters.linkedin_connections_min}
// //               onChange={(value) => updateFilter('linkedin_connections_min', value)}
// //               icon={Users}
// //               color="blue"
// //               isMulti={false}
// //               isOpen={openDropdowns.has('connections')}
// //               onToggle={handleToggleDropdown}
// //               dropdownId="connections"
// //             />
// //           </div>
// //         </CollapsibleFilterSection>

// //         {/* Other sections remain the same... */}
// //         {/* Employment History Section */}
// //         <CollapsibleFilterSection
// //           title="Employment History"
// //           icon={Calendar}
// //           isOpen={openSections.employmentHistory}
// //           onToggle={() => toggleSection('employmentHistory')}
// //           color="purple"
// //         >
// //           <div className="space-y-3">
// //             <div>
// //               <label className="text-xs font-semibold text-gray-700 mb-2 block">Previous Company</label>
// //               <input
// //                 type="text"
// //                 placeholder="Previous employer"
// //                 value={localFilters.previous_company}
// //                 onChange={(e) => updateFilter('previous_company', e.target.value)}
// //                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
// //               />
// //             </div>
            
// //             <div>
// //               <label className="text-xs font-semibold text-gray-700 mb-2 block">Previous Role</label>
// //               <input
// //                 type="text"
// //                 placeholder="Previous job title"
// //                 value={localFilters.previous_role}
// //                 onChange={(e) => updateFilter('previous_role', e.target.value)}
// //                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
// //               />
// //             </div>
// //           </div>
// //         </CollapsibleFilterSection>

// //         {/* Location Section */}
// //         <CollapsibleFilterSection
// //           title="Location"
// //           icon={MapPin}
// //           isOpen={openSections.location}
// //           onToggle={() => toggleSection('location')}
// //           color="orange"
// //         >
// //           <div className="space-y-3">
// //             <EnhancedFilterDropdown
// //               title="Country"
// //               options={countries}
// //               value={localFilters.country}
// //               onChange={(value) => updateFilter('country', value)}
// //               icon={Globe2}
// //               color="orange"
// //               searchable={true}
// //               isMulti={true}
// //               isOpen={openDropdowns.has('country')}
// //               onToggle={handleToggleDropdown}
// //               dropdownId="country"
// //             />

// //             <EnhancedFilterDropdown
// //               title="State"
// //               options={states}
// //               value={localFilters.state}
// //               onChange={(value) => updateFilter('state', value)}
// //               icon={Map}
// //               color="orange"
// //               searchable={true}
// //               isMulti={true}
// //               isOpen={openDropdowns.has('state')}
// //               onToggle={handleToggleDropdown}
// //               dropdownId="state"
// //             />

// //             <div className="grid grid-cols-2 gap-3">
// //               <div>
// //                 <label className="text-xs font-semibold text-gray-700 mb-2 block">City</label>
// //                 <input
// //                   type="text"
// //                   placeholder="Enter city"
// //                   value={localFilters.city}
// //                   onChange={(e) => updateFilter('city', e.target.value)}
// //                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="text-xs font-semibold text-gray-700 mb-2 block">ZIP Code</label>
// //                 <input
// //                   type="text"
// //                   placeholder="ZIP code"
// //                   value={localFilters.zip_code}
// //                   onChange={(e) => updateFilter('zip_code', e.target.value)}
// //                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
// //                 />
// //               </div>
// //             </div>
// //           </div>
// //         </CollapsibleFilterSection>

// //         {/* Company-Level Section */}
// //         <CollapsibleFilterSection
// //           title="Company-Level"
// //           icon={Building2}
// //           isOpen={openSections.companyLevel}
// //           onToggle={() => toggleSection('companyLevel')}
// //           color="cyan"
// //         >
// //           <div className="space-y-3">
// //             <EnhancedFilterDropdown
// //               title="Company Industry"
// //               options={industries}
// //               value={localFilters.company_industry}
// //               onChange={(value) => updateFilter('company_industry', value)}
// //               icon={Building2}
// //               color="cyan"
// //               searchable={true}
// //               isMulti={true}
// //               isOpen={openDropdowns.has('company_industry')}
// //               onToggle={handleToggleDropdown}
// //               dropdownId="company_industry"
// //             />

// //             <EnhancedFilterDropdown
// //               title="Company Country"
// //               options={countries}
// //               value={localFilters.company_country}
// //               onChange={(value) => updateFilter('company_country', value)}
// //               icon={Globe2}
// //               color="cyan"
// //               searchable={true}
// //               isMulti={true}
// //               isOpen={openDropdowns.has('company_country')}
// //               onToggle={handleToggleDropdown}
// //               dropdownId="company_country"
// //             />

// //             <div>
// //               <label className="text-xs font-semibold text-gray-700 mb-2 block">Employee Size Min</label>
// //               <input
// //                 type="number"
// //                 placeholder="Minimum employees"
// //                 value={localFilters.employee_size_min}
// //                 onChange={(e) => updateFilter('employee_size_min', e.target.value)}
// //                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
// //               />
// //             </div>

// //             <EnhancedFilterDropdown
// //               title="Ownership Type"
// //               options={ownershipTypes}
// //               value={localFilters.ownership_type}
// //               onChange={(value) => updateFilter('ownership_type', value)}
// //               icon={Shield}
// //               color="cyan"
// //               isMulti={true}
// //               isOpen={openDropdowns.has('ownership_type')}
// //               onToggle={handleToggleDropdown}
// //               dropdownId="ownership_type"
// //             />
// //           </div>
// //         </CollapsibleFilterSection>
// //       </div>

// //       <button
// //         onClick={handleApply}
// //         className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 font-medium flex items-center justify-center gap-2 shadow-lg shadow-green-500/25 mt-4"
// //       >
// //         <Filter size={16} />
// //         Apply Filters
// //       </button>
// //     </div>
// //   );
// // };
// // // Fixed Scrollable Table Component for People
// // const ScrollableTable = ({ 
// //   children, 
// //   selectedCount,
// //   totalCount,
// //   onSelectAll,
// //   allSelected,
// //   onClearSelection,
// //   onSaveSelected,
// //   onExportSelected,
// //   onToggleColumn,
// //   visibleColumns,
// //   availableColumns
// // }) => {
// //   return (
// //     <div className="relative">
// //       {selectedCount > 0 && (
// //         <div className="mb-4 bg-green-50 border border-green-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
// //           <div className="flex items-center gap-4">
// //             <span className="text-green-700 font-medium">
// //               {selectedCount} of {totalCount} selected
// //             </span>
// //             <button
// //               onClick={onClearSelection}
// //               className="text-green-600 hover:text-green-800 text-sm font-medium"
// //             >
// //               Clear selection
// //             </button>
// //           </div>
// //           <div className="flex items-center gap-2 flex-wrap">
// //             <button 
// //               onClick={onSaveSelected}
// //               className="px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition flex items-center gap-2"
// //             >
// //               <BookmarkIcon size={14} />
// //               Save Selected
// //             </button>
// //             <button 
// //               onClick={onExportSelected}
// //               className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
// //             >
// //               <Download size={14} />
// //               Export Selected
// //             </button>
// //           </div>
// //         </div>
// //       )}

// //       <div className="flex items-center justify-between mb-4">
// //         <h3 className="text-lg font-semibold text-gray-900">Results</h3>
// //         <ColumnSelector 
// //           visibleColumns={visibleColumns}
// //           onToggleColumn={onToggleColumn}
// //           availableColumns={availableColumns}
// //         />
// //       </div>
      
// //       <div className="overflow-x-auto border border-gray-200 rounded-lg">
// //         {children}
// //       </div>
// //     </div>
// //   );
// // };

// // // LinkedIn Icon Component
// // const LinkedInIcon = (props) => (
// //   <svg
// //     {...props}
// //     viewBox="0 0 24 24"
// //     fill="currentColor"
// //   >
// //     <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
// //   </svg>
// // );

// // // Social Media Icons Component
// // const SocialMediaIcons = ({ person }) => (
// //   <div className="flex items-center gap-2">
// //     {person.linkedin_url && (
// //       <a href={`https://${person.linkedin_url}`} target="_blank" rel="noopener noreferrer" 
// //          className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200" title="LinkedIn">
// //         <LinkedInIcon size={14} />
// //       </a>
// //     )}
// //     {person.email && (
// //       <a href={`mailto:${person.email}`} 
// //          className="p-1.5 bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition border border-gray-300" title="Email">
// //         <Mail size={14} />
// //       </a>
// //     )}
// //   </div>
// // );

// // // Main People Search Component
// // const PeopleSearch = () => {
// //   const [searchQuery, setSearchQuery] = useState('');
// //   const [filters, setFilters] = useState({
// //     full_name: '',
// //     linkedin_url: '',
// //     job_title: [],
// //     experience: [],
// //     years_in_current_role_min: '',
// //     years_in_current_role_max: '',
// //     linkedin_connections_min: '',
// //     linkedin_connections_max: '',
// //     previous_company: '',
// //     previous_role: '',
// //     company_id: '',
// //     country: [],
// //     state: [],
// //     city: '',
// //     zip_code: '',
// //     company_industry: [],
// //     company_country: [],
// //     employee_size_min: '',
// //     ownership_type: []
// //   });
// //   const [searchResults, setSearchResults] = useState([]);
// //   const [isSearching, setIsSearching] = useState(false);
// //   const [activeFilters, setActiveFilters] = useState([]);
// //   const [showFilters, setShowFilters] = useState(false);
// //   const [hasSearched, setHasSearched] = useState(false);
// //   const [scrollPosition, setScrollPosition] = useState(0);
// //   const [selectedPeople, setSelectedPeople] = useState(new Set());
// //   const [selectAll, setSelectAll] = useState(false);
// //   const [showExportModal, setShowExportModal] = useState(false);
// //   const [exportCount, setExportCount] = useState(0);
// //   const [openPlusDropdown, setOpenPlusDropdown] = useState(null);
// //   const [visibleColumns, setVisibleColumns] = useState([
// //     'person_info', 'job_title', 'location', 'experience', 'connections', 'plus', 'actions'
// //   ]);

// //   const availableColumns = [
// //     { key: 'person_info', label: 'Person Info' },
// //     { key: 'job_title', label: 'Job Title' },
// //     { key: 'location', label: 'Location' },
// //     { key: 'experience', label: 'Experience' },
// //     { key: 'connections', label: 'Connections' },
// //     { key: 'plus', label: 'Plus' },
// //     { key: 'last_name', label: 'Last Name' },
// //     { key: 'direct_dial', label: 'Direct Dial' },
// //     { key: 'linkedin_url', label: 'LinkedIn URL' },
// //     { key: 'city', label: 'City' },
// //     { key: 'country', label: 'Country' },
// //     { key: 'state', label: 'State' },
// //     { key: 'zip_code', label: 'Zip Code' },
// //     { key: 'linkedin_connections', label: 'LinkedIn Connections' },
// //     { key: 'gender', label: 'Gender' },
// //     { key: 'updated_date', label: 'Updated Date' },
// //     { key: 'years_in_current_role', label: 'Years in Current Role' },
// //     { key: 'previous_role_1', label: 'Previous Role 1' },
// //     { key: 'previous_company_1', label: 'Previous Company 1' },
// //     { key: 'previous_role_2', label: 'Previous Role 2' },
// //     { key: 'previous_company_2', label: 'Previous Company 2' },
// //     { key: 'actions', label: 'Actions' }
// //   ];

// //   // Enhanced dummy data with all fields
// //   const dummyPeople = [
// //     {
// //       id: 1,
// //       full_name: 'John Smith',
// //       email: 'john.smith@techcorp.com',
// //       linkedin_url: 'linkedin.com/in/johnsmith',
// //       domain: 'techcorp.com',
// //       email_status: 'Verified',
// //       last_verified: '2024-01-15',
// //       first_name: 'John',
// //       middle_name: '',
// //       last_name: 'Smith',
// //       job_title: 'Senior Software Engineer',
// //       direct_dial: '+1-555-0123',
// //       city: 'San Francisco',
// //       country: 'United States',
// //       state: 'California',
// //       zip_code: '94105',
// //       linkedin_connections: '500+',
// //       gender: 'Male',
// //       experience: '8 years',
// //       updated_date: '2024-01-10',
// //       years_in_current_role: '3',
// //       previous_role_1: 'Software Engineer',
// //       previous_company_1: 'TechStart Inc',
// //       previous_role_2: 'Junior Developer',
// //       previous_company_2: 'CodeWorks',
// //       previous_role_3: 'Intern',
// //       previous_company_3: 'DevStudio',
// //       previous_role_4: '',
// //       previous_company_4: '',
// //       previous_role_5: '',
// //       previous_company_5: ''
// //     },
// //     {
// //       id: 2,
// //       full_name: 'Sarah Johnson',
// //       email: 'sarah.johnson@healthtech.com',
// //       linkedin_url: 'linkedin.com/in/sarahjohnson',
// //       domain: 'healthtech.com',
// //       email_status: 'Verified',
// //       last_verified: '2024-01-12',
// //       first_name: 'Sarah',
// //       middle_name: 'Marie',
// //       last_name: 'Johnson',
// //       job_title: 'Product Manager',
// //       direct_dial: '+1-555-0124',
// //       city: 'Boston',
// //       country: 'United States',
// //       state: 'Massachusetts',
// //       zip_code: '02108',
// //       linkedin_connections: '750+',
// //       gender: 'Female',
// //       experience: '6 years',
// //       updated_date: '2024-01-08',
// //       years_in_current_role: '2',
// //       previous_role_1: 'Senior Business Analyst',
// //       previous_company_1: 'MedTech Solutions',
// //       previous_role_2: 'Business Analyst',
// //       previous_company_2: 'HealthInnovate',
// //       previous_role_3: 'Product Specialist',
// //       previous_company_3: 'CareTech',
// //       previous_role_4: 'Junior Analyst',
// //       previous_company_4: 'HealthStart',
// //       previous_role_5: '',
// //       previous_company_5: ''
// //     }
// //   ];

// //   const handleSearch = async () => {
// //     setIsSearching(true);
// //     setHasSearched(true);
    
// //     try {
// //       setTimeout(() => {
// //         setSearchResults(dummyPeople);
// //         setIsSearching(false);
// //         setSelectedPeople(new Set());
// //         setSelectAll(false);
// //         window.scrollTo({ top: 0, behavior: 'smooth' });
// //       }, 1500);
      
// //     } catch (error) {
// //       console.error('Error searching people:', error);
// //       setSearchResults([]);
// //       setIsSearching(false);
// //     }
// //   };

// //   const handleExport = async (fileName, includeHeaders) => {
// //     const selectedPeopleData = searchResults.filter(person => 
// //       selectedPeople.has(person.id)
// //     );

// //     if (selectedPeopleData.length === 0) {
// //       alert('No data to export');
// //       return;
// //     }

// //     console.log('Exporting data:', {
// //       fileName,
// //       includeHeaders,
// //       data: selectedPeopleData
// //     });

// //     alert(`Successfully exported ${selectedPeopleData.length} people to ${fileName}`);
// //     setShowExportModal(false);
// //     setSelectedPeople(new Set());
// //     setSelectAll(false);
// //   };

// //   const handleSelectPerson = (personId) => {
// //     const newSelected = new Set(selectedPeople);
// //     if (newSelected.has(personId)) {
// //       newSelected.delete(personId);
// //     } else {
// //       newSelected.add(personId);
// //     }
// //     setSelectedPeople(newSelected);
// //     setSelectAll(newSelected.size === searchResults.length);
// //   };

// //   const handleSelectAll = () => {
// //     if (selectAll) {
// //       setSelectedPeople(new Set());
// //     } else {
// //       const allIds = new Set(searchResults.map(person => person.id));
// //       setSelectedPeople(allIds);
// //     }
// //     setSelectAll(!selectAll);
// //   };

// //   const handleClearSelection = () => {
// //     setSelectedPeople(new Set());
// //     setSelectAll(false);
// //   };

// //   const handleSaveSelected = () => {
// //     const selectedPeopleData = searchResults.filter(person => 
// //       selectedPeople.has(person.id)
// //     );
    
// //     console.log('Saving selected people:', selectedPeopleData);
// //     alert(`Successfully saved ${selectedPeopleData.length} people to your contacts!`);
// //   };

// //   const handleExportSelected = () => {
// //     const selectedPeopleData = searchResults.filter(person => 
// //       selectedPeople.has(person.id)
// //     );
    
// //     if (selectedPeopleData.length === 0) {
// //       alert('Please select at least one person to export');
// //       return;
// //     }
    
// //     setExportCount(selectedPeopleData.length);
// //     setShowExportModal(true);
// //   };

// //   const handleApplyFilters = (newFilters) => {
// //     const active = Object.entries(newFilters)
// //       .filter(([key, value]) => {
// //         if (Array.isArray(value)) {
// //           return value.length > 0;
// //         }
// //         return value && value.length > 0;
// //       })
// //       .map(([key, value]) => ({ key, value }));
// //     setActiveFilters(active);
// //     handleSearch();
// //   };

// //   const removeFilter = (filterKey) => {
// //     const newFilters = { ...filters, [filterKey]: Array.isArray(filters[filterKey]) ? [] : '' };
// //     setFilters(newFilters);
// //     handleApplyFilters(newFilters);
// //   };

// //   const scrollTable = (direction) => {
// //     const table = document.getElementById('people-table');
// //     if (table) {
// //       const scrollAmount = 300;
// //       const newPosition = direction === 'left' 
// //         ? Math.max(0, scrollPosition - scrollAmount)
// //         : scrollPosition + scrollAmount;
      
// //       table.scrollLeft = newPosition;
// //       setScrollPosition(newPosition);
// //     }
// //   };

// //   const handlePlusDropdownToggle = (personId, isOpen) => {
// //     setOpenPlusDropdown(isOpen ? personId : null);
// //   };

// //   const handleToggleColumn = (columnKey) => {
// //     setVisibleColumns(prev => 
// //       prev.includes(columnKey)
// //         ? prev.filter(col => col !== columnKey)
// //         : [...prev, columnKey]
// //     );
// //   };

// //   const canScrollLeft = scrollPosition > 0;
// //   const canScrollRight = scrollPosition < 1000;

// //   const getColumnClass = (columnKey) => {
// //     const baseClass = "px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300";
    
// //     if (columnKey === 'person_info') {
// //       return `${baseClass} sticky left-[50px] bg-gray-50 z-20 min-w-[200px]`;
// //     }
    
// //     return baseClass;
// //   };

// //   const renderTableCell = (person, columnKey) => {
// //     switch (columnKey) {
// //       case 'person_info':
// //         return (
// //           <div className="flex items-center gap-3">
// //             <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
// //               {person.first_name?.charAt(0)}{person.last_name?.charAt(0)}
// //             </div>
// //             <div className="flex-1 min-w-0">
// //               <div className="font-semibold text-gray-900 truncate">
// //                 {person.full_name}
// //               </div>
// //               <a href={`mailto:${person.email}`} 
// //                  className="text-blue-600 hover:underline text-sm truncate block">
// //                 {person.email}
// //               </a>
// //             </div>
// //           </div>
// //         );
      
// //       case 'job_title':
// //         return (
// //           <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
// //             {person.job_title}
// //           </span>
// //         );
      
// //       case 'location':
// //         return <span className="text-sm text-gray-600">{person.city}, {person.state}</span>;
      
// //       case 'experience':
// //         return <span className="text-sm text-gray-600">{person.experience}</span>;
      
// //       case 'connections':
// //         return <span className="text-sm font-semibold text-gray-900">{person.linkedin_connections}</span>;
      
// //       case 'plus':
// //         return (
// //           <PlusDropdown 
// //             person={person}
// //             isOpen={openPlusDropdown === person.id}
// //             onToggle={(isOpen) => handlePlusDropdownToggle(person.id, isOpen)}
// //           />
// //         );
      
// //       case 'last_name':
// //         return <span className="text-sm text-gray-600">{person.last_name}</span>;
      
// //       case 'direct_dial':
// //         return <span className="text-sm text-gray-600">{person.direct_dial}</span>;
      
// //       case 'linkedin_url':
// //         return (
// //           <a href={`https://${person.linkedin_url}`} target="_blank" rel="noopener noreferrer" 
// //              className="text-blue-600 hover:underline text-sm truncate block">
// //             {person.linkedin_url}
// //           </a>
// //         );
      
// //       case 'city':
// //         return <span className="text-sm text-gray-600">{person.city}</span>;
      
// //       case 'country':
// //         return <span className="text-sm text-gray-600">{person.country}</span>;
      
// //       case 'state':
// //         return <span className="text-sm text-gray-600">{person.state}</span>;
      
// //       case 'zip_code':
// //         return <span className="text-sm text-gray-600">{person.zip_code}</span>;
      
// //       case 'linkedin_connections':
// //         return <span className="text-sm text-gray-600">{person.linkedin_connections}</span>;
      
// //       case 'gender':
// //         return <span className="text-sm text-gray-600">{person.gender}</span>;
      
// //       case 'updated_date':
// //         return <span className="text-sm text-gray-600">{person.updated_date}</span>;
      
// //       case 'years_in_current_role':
// //         return <span className="text-sm text-gray-600">{person.years_in_current_role}</span>;
      
// //       case 'previous_role_1':
// //         return <span className="text-sm text-gray-600">{person.previous_role_1}</span>;
      
// //       case 'previous_company_1':
// //         return <span className="text-sm text-gray-600">{person.previous_company_1}</span>;
      
// //       case 'previous_role_2':
// //         return <span className="text-sm text-gray-600">{person.previous_role_2}</span>;
      
// //       case 'previous_company_2':
// //         return <span className="text-sm text-gray-600">{person.previous_company_2}</span>;
      
// //       case 'actions':
// //         return (
// //           <div className="flex items-center gap-1">
// //             <button className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200">
// //               <Eye size={14} />
// //             </button>
// //             <button className="p-1.5 bg-green-50 text-green-600 rounded hover:bg-green-100 transition border border-green-200">
// //               <Bookmark size={14} />
// //             </button>
// //             <SocialMediaIcons person={person} />
// //           </div>
// //         );
      
// //       default:
// //         return <span className="text-sm text-gray-600">-</span>;
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50/30">
// //       <ExportModal
// //         isOpen={showExportModal}
// //         onClose={() => setShowExportModal(false)}
// //         selectedCount={selectedPeople.size}
// //         type="people"
// //         onExport={handleExport}
// //       />

// //       {/* Mobile Header */}
// //       <div className="lg:hidden fixed top-0 left-0 right-0 bg-white shadow-lg z-30 p-4 border-b border-gray-200">
// //         <div className="flex items-center justify-between">
// //           <button
// //             onClick={() => setShowFilters(!showFilters)}
// //             className="p-2 hover:bg-gray-100 rounded-lg transition"
// //           >
// //             <Menu size={20} className="text-gray-600" />
// //           </button>
// //           <h1 className="text-lg font-semibold text-gray-800">People Search</h1>
// //           <button
// //             onClick={() => setShowFilters(!showFilters)}
// //             className="p-2 hover:bg-gray-100 rounded-lg transition"
// //           >
// //             <Filter size={20} className="text-gray-600" />
// //           </button>
// //         </div>
// //       </div>

// //       <div className="flex flex-col lg:flex-row pt-16 lg:pt-0">
// //         {/* Mobile Filters Overlay */}
// //         {showFilters && (
// //           <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40">
// //             <div className="absolute right-0 top-0 h-full w-80 bg-white overflow-y-auto p-6">
// //               <div className="flex items-center justify-between mb-4">
// //                 <h3 className="text-lg font-semibold">Filters</h3>
// //                 <button
// //                   onClick={() => setShowFilters(false)}
// //                   className="p-2 hover:bg-gray-100 rounded-lg"
// //                 >
// //                   <X size={20} />
// //                 </button>
// //               </div>
// //               <PeopleSearchFilters 
// //                 filters={filters}
// //                 setFilters={setFilters}
// //                 onApplyFilters={(newFilters) => {
// //                   handleApplyFilters(newFilters);
// //                   setShowFilters(false);
// //                 }}
// //               />
// //             </div>
// //           </div>
// //         )}

// //         {/* Left Sidebar Filters - Desktop */}
// //         <div className="w-full lg:w-80 bg-white border-b lg:border-r border-gray-200 p-4 lg:block lg:overflow-y-auto lg:h-[calc(100vh-2rem)] lg:sticky lg:top-0">
// //           <div className="lg:sticky lg:top-4">
// //             <PeopleSearchFilters 
// //               filters={filters}
// //               setFilters={setFilters}
// //               onApplyFilters={handleApplyFilters}
// //             />
// //           </div>
// //         </div>
        
// //         {/* Main Content Area */}
// //         <div className="flex-1 min-w-0">
// //           {/* Search Header */}
// //           <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
// //             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
// //               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
// //                 <div className="flex-1 text-left">
// //                   <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
// //                     People Search
// //                   </h1>
// //                   <p className="text-gray-600">
// //                     Find professionals with the right skills and experience
// //                   </p>
// //                 </div>
                
// //                 {/* Main Search Bar */}
// //                 <div className="flex-1 max-w-2xl">
// //                   <div className="relative">
// //                     <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
// //                     <input
// //                       type="text"
// //                       placeholder="Search people by name, title, skills, company..."
// //                       value={searchQuery}
// //                       onChange={(e) => setSearchQuery(e.target.value)}
// //                       className="w-full pl-10 pr-32 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 bg-white shadow-sm"
// //                     />
// //                     <button
// //                       onClick={handleSearch}
// //                       disabled={isSearching}
// //                       className="absolute right-1 top-1 px-4 py-1.5 bg-gradient-to-r from-green-600 to-green-700 text-white text-sm rounded-lg hover:from-green-700 hover:to-green-800 transition flex items-center gap-1 disabled:opacity-50 shadow-lg shadow-green-500/25"
// //                     >
// //                       {isSearching ? (
// //                         <div className="animate-spin rounded-full h-3 w-3 border-2 border-white border-t-transparent"></div>
// //                       ) : (
// //                         <Search size={14} />
// //                       )}
// //                       Search
// //                     </button>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Active Filters */}
// //               {activeFilters.length > 0 && (
// //                 <div className="mt-4 flex flex-wrap gap-2">
// //                   {activeFilters.map((filter, index) => (
// //                     <div
// //                       key={index}
// //                       className="flex items-center gap-1 bg-gradient-to-r from-green-100 to-blue-100 text-green-800 px-3 py-1.5 rounded-full text-sm border border-green-200"
// //                     >
// //                       <span className="font-medium">
// //                         {filter.key}: {Array.isArray(filter.value) ? filter.value.join(', ') : filter.value}
// //                       </span>
// //                       <button
// //                         onClick={() => removeFilter(filter.key)}
// //                         className="hover:text-green-900 transition ml-1"
// //                       >
// //                         <X size={14} />
// //                       </button>
// //                     </div>
// //                   ))}
// //                   <button
// //                     onClick={() => {
// //                       const resetFilters = Object.keys(filters).reduce((acc, key) => {
// //                         acc[key] = Array.isArray(filters[key]) ? [] : '';
// //                         return acc;
// //                       }, {});
// //                       setFilters(resetFilters);
// //                       setActiveFilters([]);
// //                     }}
// //                     className="text-sm text-gray-600 hover:text-gray-800 transition px-3 py-1.5"
// //                   >
// //                     Clear All
// //                   </button>
// //                 </div>
// //               )}
// //             </div>
// //           </div>

// //           {/* Results Container */}
// //           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
// //             {/* Results */}
// //             {searchResults.length > 0 && (
// //               <div className="space-y-6">
// //                 <div className="flex items-center justify-between">
// //                   <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
// //                     <Users size={24} className="text-green-600" />
// //                     Found {searchResults.length} Professionals
// //                   </h3>
// //                 </div>

// //                 {/* Excel-like Table */}
// //                 <div className="bg-white rounded-lg border border-gray-300 overflow-hidden shadow-sm">
// //                   <ScrollableTable
// //                     onScrollLeft={() => scrollTable('left')}
// //                     onScrollRight={() => scrollTable('right')}
// //                     canScrollLeft={canScrollLeft}
// //                     canScrollRight={canScrollRight}
// //                     selectedCount={selectedPeople.size}
// //                     totalCount={searchResults.length}
// //                     onSelectAll={handleSelectAll}
// //                     allSelected={selectAll}
// //                     onClearSelection={handleClearSelection}
// //                     onSaveSelected={handleSaveSelected}
// //                     onExportSelected={handleExportSelected}
// //                     onToggleColumn={handleToggleColumn}
// //                     visibleColumns={visibleColumns}
// //                     availableColumns={availableColumns}
// //                   >
// //                     <table id="people-table" className="w-full min-w-max">
// //                       <thead>
// //                         <tr className="bg-gray-50 border-b border-gray-300">
// //                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 sticky left-0 bg-gray-50 z-20 min-w-[50px]">
// //                             <div className="flex items-center">
// //                               <input
// //                                 type="checkbox"
// //                                 checked={selectAll}
// //                                 onChange={handleSelectAll}
// //                                 className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
// //                               />
// //                             </div>
// //                           </th>
// //                           {availableColumns
// //                             .filter(column => visibleColumns.includes(column.key))
// //                             .map(column => (
// //                               <th key={column.key} className={getColumnClass(column.key)}>
// //                                 {column.label}
// //                               </th>
// //                             ))
// //                           }
// //                         </tr>
// //                       </thead>
// //                       <tbody className="divide-y divide-gray-300">
// //                         {searchResults.map((person) => (
// //                           <tr 
// //                             key={person.id} 
// //                             className={`hover:bg-gray-50 transition-colors ${
// //                               selectedPeople.has(person.id) ? 'bg-green-50' : ''
// //                             }`}
// //                           >
// //                             <td className="px-3 py-2 border-r border-gray-300 sticky left-0 bg-white z-10">
// //                               <input
// //                                 type="checkbox"
// //                                 checked={selectedPeople.has(person.id)}
// //                                 onChange={() => handleSelectPerson(person.id)}
// //                                 className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
// //                               />
// //                             </td>
// //                             {availableColumns
// //                               .filter(column => visibleColumns.includes(column.key))
// //                               .map(column => (
// //                                 <td key={column.key} className="px-3 py-2 border-r border-gray-300 text-sm">
// //                                   {renderTableCell(person, column.key)}
// //                                 </td>
// //                               ))
// //                             }
// //                           </tr>
// //                         ))}
// //                       </tbody>
// //                     </table>
// //                   </ScrollableTable>
// //                 </div>
// //               </div>
// //             )}

// //             {searchResults.length === 0 && !isSearching && hasSearched && (
// //               <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm">
// //                 <div className="w-20 h-20 bg-gradient-to-br from-green-50 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-200">
// //                   <Users className="h-10 w-10 text-green-400" />
// //                 </div>
// //                 <h3 className="text-2xl font-bold text-gray-900 mb-3">No professionals found</h3>
// //                 <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
// //                   Try adjusting your search criteria or filters to find matching professionals
// //                 </p>
// //                 <button 
// //                   onClick={() => {
// //                     const resetFilters = Object.keys(filters).reduce((acc, key) => {
// //                       acc[key] = Array.isArray(filters[key]) ? [] : '';
// //                       return acc;
// //                     }, {});
// //                     setFilters(resetFilters);
// //                     setActiveFilters([]);
// //                     setHasSearched(false);
// //                   }}
// //                   className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition text-base font-medium shadow-lg shadow-green-500/25"
// //                 >
// //                   Clear All Filters
// //                 </button>
// //               </div>
// //             )}

// //             {searchResults.length === 0 && !isSearching && !hasSearched && (
// //               <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm">
// //                 <div className="w-20 h-20 bg-gradient-to-br from-green-50 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-200">
// //                   <Users className="h-10 w-10 text-green-400" />
// //                 </div>
// //                 <h3 className="text-2xl font-bold text-gray-900 mb-3">Ready to discover professionals</h3>
// //                 <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
// //                   Use the search bar and filters to find professionals that match your criteria
// //                 </p>
// //                 <button 
// //                   onClick={handleSearch}
// //                   className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition text-base font-medium shadow-lg shadow-green-500/25"
// //                 >
// //                   Explore All Professionals
// //                 </button>
// //               </div>
// //             )}

// //             {isSearching && (
// //               <div className="bg-white rounded-2xl border border-gray-200 p-12 shadow-sm">
// //                 <div className="flex flex-col items-center justify-center">
// //                   <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mb-4"></div>
// //                   <h3 className="text-lg font-semibold text-gray-900">Searching professionals...</h3>
// //                 </div>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default PeopleSearch;


// import React, { useState, useEffect, useRef } from 'react';
// import { 
//   Search, 
//   ChevronDown, 
//   Users, 
//   Briefcase, 
//   Award, 
//   MapPin, 
//   Globe2, 
//   Shield,
//   Calendar,
//   Mail,
//   Phone,
//   Filter,
//   X,
//   Check,
//   ChevronLeft,
//   ChevronRight,
//   Eye,
//   Bookmark,
//   Download,
//   Menu,
//   CheckCircle,
//   Bookmark as BookmarkIcon,
//   Building2,
//   Map,
//   User,
//   Linkedin,
//   MoreHorizontal,
//   Plus
// } from 'lucide-react';
// import axios from 'axios';

// // Inline API configuration
// const createApi = () => {
//   const api = axios.create({
//     baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
//     headers: { 'Content-Type': 'application/json' },
//     withCredentials: true,
//   });

//   // Request interceptor
//   api.interceptors.request.use(
//     (config) => {
//       const token = localStorage.getItem('access_token');
//       if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//       }
//       return config;
//     },
//     (error) => Promise.reject(error)
//   );

//   // Response interceptor
//   api.interceptors.response.use(
//     (response) => response,
//     async (error) => {
//       if (error.response?.status === 401) {
//         localStorage.removeItem('access_token');
//         window.location.href = '/login';
//       }
//       return Promise.reject(error);
//     }
//   );

//   return api;
// };

// // Inline Search Service
// const SearchService = {
//   async searchPeople(filters = {}) {
//     try {
//       const api = createApi();
//       const params = new URLSearchParams();

//       Object.entries(filters).forEach(([key, value]) => {
//         if (value !== null && value !== undefined && value !== '') {
//           if (Array.isArray(value)) {
//             value.forEach((v) => params.append(key, v));
//           } else {
//             params.append(key, value);
//           }
//         }
//       });

//       const response = await api.get('/search/people', { params });
//       return response.data;
//     } catch (error) {
//       console.error('Error searching people:', error);
//       throw error;
//     }
//   }
// };

// // Inline Export Service
// const ExportService = {
//   async createExport(exportData) {
//     try {
//       const api = createApi();
//       const response = await api.post('/export/create', exportData);
//       return response.data;
//     } catch (error) {
//       console.error('Error creating export:', error);
//       throw error;
//     }
//   },

//   async getExportProgress(exportId) {
//     try {
//       const api = createApi();
//       const response = await api.get(`/export/progress/${exportId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error getting export progress:', error);
//       throw error;
//     }
//   },

//   async downloadExport(exportId) {
//     try {
//       const api = createApi();
//       const response = await api.get(`/export/download/${exportId}`, {
//         responseType: 'blob',
//       });
//       return response;
//     } catch (error) {
//       console.error('Error downloading export:', error);
//       throw error;
//     }
//   },

//   handleFileDownload(blobResponse, filename = null) {
//     if (!blobResponse || !blobResponse.data) {
//       console.error('Invalid blob response');
//       return;
//     }

//     const url = window.URL.createObjectURL(new Blob([blobResponse.data]));
//     const link = document.createElement('a');
//     link.href = url;

//     const contentDisposition = blobResponse.headers['content-disposition'];
//     if (!filename && contentDisposition) {
//       const match = contentDisposition.match(/filename="?(.+)"?/);
//       if (match && match[1]) filename = match[1];
//     }

//     link.setAttribute('download', filename || `export_${Date.now()}.csv`);
//     document.body.appendChild(link);
//     link.click();
//     link.remove();
//     window.URL.revokeObjectURL(url);
//   },

//   async pollExportProgress(exportId, interval = 3000, timeout = 300000) {
//     return new Promise((resolve, reject) => {
//       const startTime = Date.now();

//       const poll = async () => {
//         try {
//           const progressResponse = await this.getExportProgress(exportId);
//           const { success, data } = progressResponse;

//           if (!success) {
//             return reject(new Error('Failed to fetch export progress'));
//           }

//           if (data.status === 'completed' || data.progress >= 100) {
//             resolve(data);
//           } else if (data.status === 'failed') {
//             reject(new Error('Export failed'));
//           } else if (Date.now() - startTime > timeout) {
//             reject(new Error('Export timeout'));
//           } else {
//             setTimeout(poll, interval);
//           }
//         } catch (error) {
//           reject(error);
//         }
//       };

//       poll();
//     });
//   }
// };

// // Export Modal Component
// const ExportModal = ({ 
//   isOpen, 
//   onClose, 
//   selectedCount,
//   type = "people",
//   onExport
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
//     onExport(finalFileName, includeHeaders);
//     onClose();
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-auto animate-scale-in">
//         <div className="flex items-center justify-between p-6 border-b border-gray-100">
//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
//               <Download size={20} className="text-green-600" />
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
        
//         <div className="p-6 space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               File Name
//             </label>
//             <input
//               type="text"
//               value={fileName}
//               onChange={(e) => setFileName(e.target.value)}
//               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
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
//               className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
//             />
//             <label htmlFor="includeHeaders" className="text-sm text-gray-700">
//               Include column headers
//             </label>
//           </div>
//         </div>
        
//         <div className="flex gap-3 p-6 border-t border-gray-100">
//           <button
//             onClick={onClose}
//             className="flex-1 px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleExport}
//             className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2"
//           >
//             <Download size={16} />
//             Export CSV
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// const EnhancedFilterDropdown = ({ 
//   title, 
//   options, 
//   value, 
//   onChange, 
//   icon: Icon,
//   color = "green",
//   isMulti = false,
//   searchable = false,
//   isOpen,
//   onToggle,
//   dropdownId
// }) => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const dropdownRef = useRef(null);
  
//   const colorSchemes = {
//     green: {
//       bg: "bg-green-50",
//       border: "border-green-200",
//       text: "text-green-700",
//       hover: "hover:bg-green-100",
//       active: "bg-green-100",
//       checkbox: "border-green-500 text-green-600"
//     },
//     blue: {
//       bg: "bg-blue-50",
//       border: "border-blue-200",
//       text: "text-blue-700",
//       hover: "hover:bg-blue-100",
//       active: "bg-blue-100",
//       checkbox: "border-blue-500 text-blue-600"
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

//   const handleToggle = (e) => {
//     e.stopPropagation();
//     e.preventDefault();
//     onToggle(dropdownId, !isOpen);
//     if (!isOpen) {
//       setSearchTerm(''); // Reset search when opening
//     }
//   };

//   const selectedLabel = isMulti 
//     ? value?.length > 0 ? `${value.length} selected` : `All ${title}`
//     : value || `All ${title}`;

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       // Only close this specific dropdown if click is outside
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target) && isOpen) {
//         onToggle(dropdownId, false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, [isOpen, dropdownId, onToggle]);

//   return (
//     <div className="space-y-2 relative" ref={dropdownRef}>
//       <label className="text-xs font-semibold text-gray-700 flex items-center gap-2">
//         <Icon size={14} className={scheme.text} />
//         {title}
//       </label>

//       <div className="relative">
//         <button
//           onClick={handleToggle}
//           className={`w-full flex items-center justify-between px-3 py-2.5 ${scheme.bg} border ${scheme.border} rounded-xl text-sm text-gray-700 hover:shadow-sm transition-all duration-200 ${
//             isOpen ? 'ring-2 ring-green-500 ring-opacity-50' : ''
//           }`}
//         >
//           <span className="truncate">{selectedLabel}</span>
//           <ChevronDown 
//             size={16} 
//             className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
//           />
//         </button>

//         {isOpen && (
//           <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-80 overflow-hidden top-full">
//             {searchable && (
//               <div className="p-2 border-b border-gray-100 sticky top-0 bg-white z-10">
//                 <div className="relative">
//                   <Search size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
//                   <input
//                     type="text"
//                     placeholder={`Search ${title}...`}
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500"
//                     onClick={(e) => e.stopPropagation()}
//                   />
//                 </div>
//               </div>
//             )}
            
//             <div className="max-h-64 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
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
//                     {isMulti && (
//                       <div 
//                         className={`flex items-center justify-center w-4 h-4 border rounded ${
//                           isSelected 
//                             ? `${scheme.checkbox} bg-current`
//                             : 'border-gray-300'
//                         }`}
//                       >
//                         {isSelected && <Check size={12} className="text-white" />}
//                       </div>
//                     )}
                    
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
//                     e.preventDefault();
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
//                     e.preventDefault();
//                     onToggle(dropdownId, false);
//                   }}
//                   className="text-xs text-green-600 hover:text-green-800 py-1 transition font-medium"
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

// // Collapsible Filter Section Component
// const CollapsibleFilterSection = ({ title, icon: Icon, isOpen, onToggle, children, color = "green" }) => {
//   const colorSchemes = {
//     green: { bg: "bg-green-50", border: "border-green-200", text: "text-green-700" },
//     blue: { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700" },
//     purple: { bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-700" },
//     orange: { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-700" },
//     cyan: { bg: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-700" }
//   };

//   const scheme = colorSchemes[color];

//   return (
//     <div className={`border ${scheme.border} rounded-xl overflow-visible transition-all duration-300 mb-3 ${isOpen ? 'shadow-sm' : ''}`}>
//       <button
//         onClick={(e) => {
//           e.stopPropagation();
//           onToggle();
//         }}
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

// // Plus Dropdown Component for People
// const PlusDropdown = ({ person, isOpen, onToggle }) => {
//   const dropdownRef = useRef(null);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target) && isOpen) {
//         onToggle(false);
//       }
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, [isOpen, onToggle]);

//   const additionalFields = [
//     { label: 'Last Name', value: person.last_name },
//     { label: 'Direct Dial', value: person.direct_dial },
//     { label: 'LinkedIn URL', value: person.linkedin_url },
//     { label: 'City', value: person.city },
//     { label: 'Country', value: person.country },
//     { label: 'State', value: person.state },
//     { label: 'Zip Code', value: person.zip_code },
//     { label: 'No of Linkedin connections', value: person.linkedin_connections },
//     { label: 'Gender', value: person.gender },
//     { label: 'Experience', value: person.experience },
//     { label: 'Updated date', value: person.updatedAt },
//     { label: 'Years in Current role', value: person.years_in_current_role },
//     { label: 'Previous Role - 1', value: person.previous_role_1 },
//     { label: 'Previous Company - 1', value: person.previous_company_1 },
//     { label: 'Previous Role - 2', value: person.previous_role_2 },
//     { label: 'Previous Company - 2', value: person.previous_company_2 },
//     { label: 'Previous Role - 3', value: person.previous_role_3 },
//     { label: 'Previous Company - 3', value: person.previous_company_3 },
//     { label: 'Previous Role - 4', value: person.previous_role_4 },
//     { label: 'Previous Company - 4', value: person.previous_company_4 },
//     { label: 'Previous Role - 5', value: person.previous_role_5 },
//     { label: 'Previous Company - 5', value: person.previous_company_5 }
//   ];

//   return (
//     <div className="relative" ref={dropdownRef}>
//       <button
//         onClick={(e) => {
//           e.stopPropagation();
//           onToggle(!isOpen);
//         }}
//         className="p-1.5 bg-purple-50 text-purple-600 rounded hover:bg-purple-100 transition border border-purple-200 flex items-center gap-1"
//       >
//         <MoreHorizontal size={14} />
//         <span className="text-xs font-medium">Plus</span>
//         <ChevronDown size={12} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
//       </button>

//       {isOpen && (
//         <div className="absolute right-0 top-full mt-1 w-80 max-h-96 overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-xl z-50">
//           <div className="p-3 border-b border-gray-100 bg-gray-50 sticky top-0">
//             <h4 className="font-semibold text-gray-900 text-sm">Additional Details</h4>
//             <p className="text-xs text-gray-600">{person.full_name}</p>
//           </div>
//           <div className="p-2 max-h-80 overflow-y-auto">
//             {additionalFields.map((field, index) => (
//               <div key={index} className="flex items-start justify-between py-2 px-3 hover:bg-gray-50 rounded">
//                 <span className="text-sm font-medium text-gray-700 min-w-[180px]">{field.label}:</span>
//                 <span className="text-sm text-gray-900 text-right flex-1 ml-4">{field.value || 'N/A'}</span>
//               </div>
//             ))}
//           </div>
//           <div className="p-2 border-t border-gray-100 bg-gray-50 sticky bottom-0">
//             <button
//               onClick={() => onToggle(false)}
//               className="w-full text-xs text-gray-600 hover:text-gray-800 py-1 text-center"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// // Column Selector Component for People
// const ColumnSelector = ({ visibleColumns, onToggleColumn, availableColumns }) => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <div className="relative">
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium text-gray-700"
//       >
//         <Plus size={16} />
//         Columns
//         <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
//       </button>

//       {isOpen && (
//         <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
//           <div className="p-3 border-b border-gray-200">
//             <h4 className="font-semibold text-gray-900">Select Columns</h4>
//           </div>
//           <div className="p-2 space-y-1">
//             {availableColumns.map((column) => (
//               <label key={column.key} className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={visibleColumns.includes(column.key)}
//                   onChange={() => onToggleColumn(column.key)}
//                   className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
//                 />
//                 <span className="text-sm text-gray-700 flex-1">{column.label}</span>
//               </label>
//             ))}
//           </div>
//           <div className="p-3 border-t border-gray-200 bg-gray-50">
//             <button
//               onClick={() => setIsOpen(false)}
//               className="w-full px-3 py-1.5 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition"
//             >
//               Apply
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// const PeopleSearchFilters = ({ filters, setFilters, onApplyFilters }) => {
//   const [localFilters, setLocalFilters] = useState(filters);
//   const [openDropdowns, setOpenDropdowns] = useState(new Set());
//   const [openSections, setOpenSections] = useState({
//     peopleInfo: false,
//     professionalInfo: false,
//     employmentHistory: false,
//     location: false,
//     companyLevel: false
//   });

//   // Sync local filters when parent filters change
//   useEffect(() => {
//     setLocalFilters(filters);
//   }, [filters]);

//   // Filter options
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
//     setOpenDropdowns(prev => {
//       const newSet = new Set(prev);
//       if (isOpen) {
//         newSet.add(dropdownId);
//       } else {
//         newSet.delete(dropdownId);
//       }
//       return newSet;
//     });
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
//     // Update parent filters and trigger search
//     setFilters(localFilters);
//     onApplyFilters(localFilters);
//     setOpenDropdowns(new Set());
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleReset = () => {
//     const resetFilters = {
//       full_name: '',
//       linkedin_url: '',
//       job_title: [],
//       experience: [],
//       years_in_current_role_min: '',
//       years_in_current_role_max: '',
//       linkedin_connections_min: '',
//       linkedin_connections_max: '',
//       previous_company: '',
//       previous_role: '',
//       company_id: '',
//       country: [],
//       state: [],
//       city: '',
//       zip_code: '',
//       company_industry: [],
//       company_country: [],
//       employee_size_min: '',
//       ownership_type: []
//     };
//     setLocalFilters(resetFilters);
//     setFilters(resetFilters);
//     setOpenDropdowns(new Set());
//     // Trigger search with reset filters
//     onApplyFilters(resetFilters);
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
//         {/* People Info Section */}
//         <CollapsibleFilterSection
//           title="People Info"
//           icon={User}
//           isOpen={openSections.peopleInfo}
//           onToggle={() => toggleSection('peopleInfo')}
//           color="green"
//         >
//           <div className="space-y-3">
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Full Name</label>
//               <input
//                 type="text"
//                 placeholder="Enter full name"
//                 value={localFilters.full_name}
//                 onChange={(e) => updateFilter('full_name', e.target.value)}
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
//               />
//             </div>
            
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">LinkedIn URL</label>
//               <input
//                 type="text"
//                 placeholder="LinkedIn profile URL"
//                 value={localFilters.linkedin_url}
//                 onChange={(e) => updateFilter('linkedin_url', e.target.value)}
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
//               />
//             </div>
//           </div>
//         </CollapsibleFilterSection>

//         {/* Professional Info Section */}
//         <CollapsibleFilterSection
//           title="Professional Info"
//           icon={Briefcase}
//           isOpen={openSections.professionalInfo}
//           onToggle={() => toggleSection('professionalInfo')}
//           color="blue"
//         >
//           <div className="space-y-3">
//             <EnhancedFilterDropdown
//               title="Job Title"
//               options={jobTitles}
//               value={localFilters.job_title}
//               onChange={(value) => updateFilter('job_title', value)}
//               icon={Briefcase}
//               color="blue"
//               searchable={true}
//               isMulti={true}
//               isOpen={openDropdowns.has('job_title')}
//               onToggle={handleToggleDropdown}
//               dropdownId="job_title"
//             />

//             <EnhancedFilterDropdown
//               title="Experience Level"
//               options={experienceRanges}
//               value={localFilters.experience}
//               onChange={(value) => updateFilter('experience', value)}
//               icon={Award}
//               color="blue"
//               isMulti={true}
//               isOpen={openDropdowns.has('experience')}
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
//                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">Years in Role Max</label>
//                 <input
//                   type="number"
//                   placeholder="Max years"
//                   value={localFilters.years_in_current_role_max}
//                   onChange={(e) => updateFilter('years_in_current_role_max', e.target.value)}
//                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">Connections Min</label>
//                 <input
//                   type="number"
//                   placeholder="Min connections"
//                   value={localFilters.linkedin_connections_min}
//                   onChange={(e) => updateFilter('linkedin_connections_min', e.target.value)}
//                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">Connections Max</label>
//                 <input
//                   type="number"
//                   placeholder="Max connections"
//                   value={localFilters.linkedin_connections_max}
//                   onChange={(e) => updateFilter('linkedin_connections_max', e.target.value)}
//                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
//                 />
//               </div>
//             </div>
//           </div>
//         </CollapsibleFilterSection>

//         {/* Employment History Section */}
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
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
//               />
//             </div>
            
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Previous Role</label>
//               <input
//                 type="text"
//                 placeholder="Previous job title"
//                 value={localFilters.previous_role}
//                 onChange={(e) => updateFilter('previous_role', e.target.value)}
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
//               />
//             </div>
//           </div>
//         </CollapsibleFilterSection>

//         {/* Location Section */}
//         <CollapsibleFilterSection
//           title="Location"
//           icon={MapPin}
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
//               isOpen={openDropdowns.has('country')}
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
//               isOpen={openDropdowns.has('state')}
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
//                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">ZIP Code</label>
//                 <input
//                   type="text"
//                   placeholder="ZIP code"
//                   value={localFilters.zip_code}
//                   onChange={(e) => updateFilter('zip_code', e.target.value)}
//                   className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
//                 />
//               </div>
//             </div>
//           </div>
//         </CollapsibleFilterSection>

//         {/* Company-Level Section */}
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
//               isOpen={openDropdowns.has('company_industry')}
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
//               isOpen={openDropdowns.has('company_country')}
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
//                 className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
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
//               isOpen={openDropdowns.has('ownership_type')}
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

// // Fixed Scrollable Table Component for People
// const ScrollableTable = ({ 
//   children, 
//   selectedCount,
//   totalCount,
//   onSelectAll,
//   allSelected,
//   onClearSelection,
//   onSaveSelected,
//   onExportSelected,
//   onToggleColumn,
//   visibleColumns,
//   availableColumns
// }) => {
//   return (
//     <div className="relative">
//       {selectedCount > 0 && (
//         <div className="mb-4 bg-green-50 border border-green-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
//           <div className="flex items-center gap-4">
//             <span className="text-green-700 font-medium">
//               {selectedCount} of {totalCount} selected
//             </span>
//             <button
//               onClick={onClearSelection}
//               className="text-green-600 hover:text-green-800 text-sm font-medium"
//             >
//               Clear selection
//             </button>
//           </div>
//           <div className="flex items-center gap-2 flex-wrap">
//             <button 
//               onClick={onSaveSelected}
//               className="px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition flex items-center gap-2"
//             >
//               <BookmarkIcon size={14} />
//               Save Selected
//             </button>
//             <button 
//               onClick={onExportSelected}
//               className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
//             >
//               <Download size={14} />
//               Export Selected
//             </button>
//           </div>
//         </div>
//       )}

//       <div className="flex items-center justify-between mb-4">
//         <h3 className="text-lg font-semibold text-gray-900">Results</h3>
//         <ColumnSelector 
//           visibleColumns={visibleColumns}
//           onToggleColumn={onToggleColumn}
//           availableColumns={availableColumns}
//         />
//       </div>
      
//       <div className="overflow-x-auto border border-gray-200 rounded-lg">
//         {children}
//       </div>
//     </div>
//   );
// };

// // LinkedIn Icon Component
// const LinkedInIcon = (props) => (
//   <svg
//     {...props}
//     viewBox="0 0 24 24"
//     fill="currentColor"
//   >
//     <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
//   </svg>
// );

// // Social Media Icons Component
// const SocialMediaIcons = ({ person }) => (
//   <div className="flex items-center gap-2">
//     {person.linkedin_url && (
//       <a href={`https://${person.linkedin_url}`} target="_blank" rel="noopener noreferrer" 
//          className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200" title="LinkedIn">
//         <LinkedInIcon size={14} />
//       </a>
//     )}
//     {person.email_address && (
//       <a href={`mailto:${person.email_address}`} 
//          className="p-1.5 bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition border border-gray-300" title="Email">
//         <Mail size={14} />
//       </a>
//     )}
//   </div>
// );

// // Main People Search Component
// const PeopleSearch = () => {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [filters, setFilters] = useState({
//     full_name: '',
//     linkedin_url: '',
//     job_title: [],
//     experience: [],
//     years_in_current_role_min: '',
//     years_in_current_role_max: '',
//     linkedin_connections_min: '',
//     linkedin_connections_max: '',
//     previous_company: '',
//     previous_role: '',
//     company_id: '',
//     country: [],
//     state: [],
//     city: '',
//     zip_code: '',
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
//   const [showExportModal, setShowExportModal] = useState(false);
//   const [exportCount, setExportCount] = useState(0);
//   const [openPlusDropdown, setOpenPlusDropdown] = useState(null);
//   const [visibleColumns, setVisibleColumns] = useState([
//     'person_info', 'job_title', 'location', 'experience', 'connections', 'plus', 'actions'
//   ]);
//   const [pagination, setPagination] = useState({
//     page: 1,
//     limit: 25,
//     total: 0,
//     totalPages: 0
//   });

//   const availableColumns = [
//     { key: 'person_info', label: 'Person Info' },
//     { key: 'job_title', label: 'Job Title' },
//     { key: 'location', label: 'Location' },
//     { key: 'experience', label: 'Experience' },
//     { key: 'connections', label: 'Connections' },
//     { key: 'plus', label: 'Plus' },
//     { key: 'last_name', label: 'Last Name' },
//     { key: 'direct_dial', label: 'Direct Dial' },
//     { key: 'linkedin_url', label: 'LinkedIn URL' },
//     { key: 'city', label: 'City' },
//     { key: 'country', label: 'Country' },
//     { key: 'state', label: 'State' },
//     { key: 'zip_code', label: 'Zip Code' },
//     { key: 'linkedin_connections', label: 'LinkedIn Connections' },
//     { key: 'gender', label: 'Gender' },
//     { key: 'updated_date', label: 'Updated Date' },
//     { key: 'years_in_current_role', label: 'Years in Current Role' },
//     { key: 'previous_role_1', label: 'Previous Role 1' },
//     { key: 'previous_company_1', label: 'Previous Company 1' },
//     { key: 'previous_role_2', label: 'Previous Role 2' },
//     { key: 'previous_company_2', label: 'Previous Company 2' },
//     { key: 'actions', label: 'Actions' }
//   ];

//   // Enhanced search function with API integration - NO DUMMY DATA
//   const handleSearch = async (page = 1, limit = 25) => {
//     setIsSearching(true);
//     setHasSearched(true);
    
//     try {
//       // Build search parameters
//       const searchParams = {
//         q: searchQuery,
//         page,
//         limit,
//         ...filters
//       };

//       // Clean up parameters - remove empty values
//       Object.keys(searchParams).forEach(key => {
//         if (searchParams[key] === '' || 
//             (Array.isArray(searchParams[key]) && searchParams[key].length === 0) ||
//             searchParams[key] === null ||
//             searchParams[key] === undefined) {
//           delete searchParams[key];
//         }
//       });

//       const response = await SearchService.searchPeople(searchParams);
      
//       if (response.success) {
//         setSearchResults(response.data || []);
//         setPagination({
//           page: response.page || page,
//           limit: response.limit || limit,
//           total: response.total || 0,
//           totalPages: response.totalPages || 0
//         });
//       } else {
//         console.error('Search failed:', response.message);
//         setSearchResults([]);
//         setPagination({
//           page: 1,
//           limit,
//           total: 0,
//           totalPages: 0
//         });
//       }
//     } catch (error) {
//       console.error('Error searching people:', error);
//       // No fallback to dummy data - only real API data
//       setSearchResults([]);
//       setPagination({
//         page: 1,
//         limit,
//         total: 0,
//         totalPages: 0
//       });
//     } finally {
//       setIsSearching(false);
//       setSelectedPeople(new Set());
//       setSelectAll(false);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   // Enhanced export function with API integration
//   const handleExport = async (fileName, includeHeaders) => {
//     const selectedPeopleData = searchResults.filter(person => 
//       selectedPeople.has(person.id)
//     );

//     if (selectedPeopleData.length === 0) {
//       alert('No data to export');
//       return;
//     }

//     try {
//       const selectedIds = Array.from(selectedPeople);
      
//       const exportData = {
//         tableName: 'contacts',
//         selectedIds,
//         exportName: fileName.replace('.csv', '')
//       };

//       const response = await ExportService.createExport(exportData);
      
//       if (response.success) {
//         alert(`Export job created successfully! Export ID: ${response.exportId}`);
        
//         // Poll for export progress
//         const pollExport = async (exportId) => {
//           try {
//             const progress = await ExportService.pollExportProgress(exportId);
            
//             if (progress.status === 'completed') {
//               // Download the completed export
//               const downloadResponse = await ExportService.downloadExport(exportId);
//               ExportService.handleFileDownload(downloadResponse, fileName);
//               alert(`Successfully exported ${selectedPeopleData.length} people to ${fileName}`);
//             }
//           } catch (error) {
//             console.error('Export failed:', error);
//             alert('Export failed. Please try again.');
//           }
//         };

//         pollExport(response.exportId);
//       } else {
//         alert('Failed to create export job');
//       }
//     } catch (error) {
//       console.error('Export error:', error);
//       alert('Export failed. Please try again.');
//     }

//     setShowExportModal(false);
//     setSelectedPeople(new Set());
//     setSelectAll(false);
//   };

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

//   const handleSaveSelected = () => {
//     const selectedPeopleData = searchResults.filter(person => 
//       selectedPeople.has(person.id)
//     );
    
//     console.log('Saving selected people:', selectedPeopleData);
//     alert(`Successfully saved ${selectedPeopleData.length} people to your contacts!`);
//   };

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
//     setFilters(newFilters); // Make sure to update the main filters state
//     handleSearch(1, pagination.limit); // Trigger search with new filters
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

//   const handlePlusDropdownToggle = (personId, isOpen) => {
//     setOpenPlusDropdown(isOpen ? personId : null);
//   };

//   const handleToggleColumn = (columnKey) => {
//     setVisibleColumns(prev => 
//       prev.includes(columnKey)
//         ? prev.filter(col => col !== columnKey)
//         : [...prev, columnKey]
//     );
//   };

//   const handleLoadMore = () => {
//     const nextPage = pagination.page + 1;
//     if (nextPage <= pagination.totalPages) {
//       handleSearch(nextPage, pagination.limit);
//     }
//   };

//   const canScrollLeft = scrollPosition > 0;
//   const canScrollRight = scrollPosition < 1000;

//   const getColumnClass = (columnKey) => {
//     const baseClass = "px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300";
    
//     if (columnKey === 'person_info') {
//       return `${baseClass} sticky left-[50px] bg-gray-50 z-20 min-w-[200px]`;
//     }
    
//     return baseClass;
//   };

//   const renderTableCell = (person, columnKey) => {
//     switch (columnKey) {
//       case 'person_info':
//         return (
//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
//               {person.first_name?.charAt(0)}{person.last_name?.charAt(0)}
//             </div>
//             <div className="flex-1 min-w-0">
//               <div className="font-semibold text-gray-900 truncate">
//                 {person.full_name}
//               </div>
//               {person.email_address && (
//                 <a href={`mailto:${person.email_address}`} 
//                    className="text-blue-600 hover:underline text-sm truncate block">
//                   {person.email_address}
//                 </a>
//               )}
//             </div>
//           </div>
//         );
      
//       case 'job_title':
//         return (
//           <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
//             {person.job_title || 'N/A'}
//           </span>
//         );
      
//       case 'location':
//         return <span className="text-sm text-gray-600">{person.city || 'N/A'}, {person.state || 'N/A'}</span>;
      
//       case 'experience':
//         return <span className="text-sm text-gray-600">{person.experience || 'N/A'}</span>;
      
//       case 'connections':
//         return <span className="text-sm font-semibold text-gray-900">{person.linkedin_connections || 'N/A'}</span>;
      
//       case 'plus':
//         return (
//           <PlusDropdown 
//             person={person}
//             isOpen={openPlusDropdown === person.id}
//             onToggle={(isOpen) => handlePlusDropdownToggle(person.id, isOpen)}
//           />
//         );
      
//       case 'last_name':
//         return <span className="text-sm text-gray-600">{person.last_name || 'N/A'}</span>;
      
//       case 'direct_dial':
//         return <span className="text-sm text-gray-600">{person.direct_dial || 'N/A'}</span>;
      
//       case 'linkedin_url':
//         return person.linkedin_url ? (
//           <a href={`https://${person.linkedin_url}`} target="_blank" rel="noopener noreferrer" 
//              className="text-blue-600 hover:underline text-sm truncate block">
//             {person.linkedin_url}
//           </a>
//         ) : <span className="text-sm text-gray-600">N/A</span>;
      
//       case 'city':
//         return <span className="text-sm text-gray-600">{person.city || 'N/A'}</span>;
      
//       case 'country':
//         return <span className="text-sm text-gray-600">{person.country || 'N/A'}</span>;
      
//       case 'state':
//         return <span className="text-sm text-gray-600">{person.state || 'N/A'}</span>;
      
//       case 'zip_code':
//         return <span className="text-sm text-gray-600">{person.zip_code || 'N/A'}</span>;
      
//       case 'linkedin_connections':
//         return <span className="text-sm text-gray-600">{person.linkedin_connections || 'N/A'}</span>;
      
//       case 'gender':
//         return <span className="text-sm text-gray-600">{person.gender || 'N/A'}</span>;
      
//       case 'updated_date':
//         return <span className="text-sm text-gray-600">{person.updatedAt ? new Date(person.updatedAt).toLocaleDateString() : 'N/A'}</span>;
      
//       case 'years_in_current_role':
//         return <span className="text-sm text-gray-600">{person.years_in_current_role || 'N/A'}</span>;
      
//       case 'previous_role_1':
//         return <span className="text-sm text-gray-600">{person.previous_role_1 || 'N/A'}</span>;
      
//       case 'previous_company_1':
//         return <span className="text-sm text-gray-600">{person.previous_company_1 || 'N/A'}</span>;
      
//       case 'previous_role_2':
//         return <span className="text-sm text-gray-600">{person.previous_role_2 || 'N/A'}</span>;
      
//       case 'previous_company_2':
//         return <span className="text-sm text-gray-600">{person.previous_company_2 || 'N/A'}</span>;
      
//       case 'actions':
//         return (
//           <div className="flex items-center gap-1">
//             <button className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200">
//               <Eye size={14} />
//             </button>
//             <button className="p-1.5 bg-green-50 text-green-600 rounded hover:bg-green-100 transition border border-green-200">
//               <Bookmark size={14} />
//             </button>
//             <SocialMediaIcons person={person} />
//           </div>
//         );
      
//       default:
//         return <span className="text-sm text-gray-600">N/A</span>;
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50/30">
//       <ExportModal
//         isOpen={showExportModal}
//         onClose={() => setShowExportModal(false)}
//         selectedCount={selectedPeople.size}
//         type="people"
//         onExport={handleExport}
//       />

//       {/* Mobile Header */}
//       <div className="lg:hidden fixed top-0 left-0 right-0 bg-white shadow-lg z-30 p-4 border-b border-gray-200">
//         <div className="flex items-center justify-between">
//           <button
//             onClick={() => setShowFilters(!showFilters)}
//             className="p-2 hover:bg-gray-100 rounded-lg transition"
//           >
//             <Menu size={20} className="text-gray-600" />
//           </button>
//           <h1 className="text-lg font-semibold text-gray-800">People Search</h1>
//           <button
//             onClick={() => setShowFilters(!showFilters)}
//             className="p-2 hover:bg-gray-100 rounded-lg transition"
//           >
//             <Filter size={20} className="text-gray-600" />
//           </button>
//         </div>
//       </div>

//       <div className="flex flex-col lg:flex-row pt-16 lg:pt-0">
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
//         <div className="w-full lg:w-80 bg-white border-b lg:border-r border-gray-200 p-4 lg:block lg:overflow-y-auto lg:h-[calc(100vh-2rem)] lg:sticky lg:top-0">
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
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//                 <div className="flex-1 text-left">
//                   <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
//                     People Search
//                   </h1>
//                   <p className="text-gray-600">
//                     Find professionals with the right skills and experience
//                   </p>
//                 </div>
                
//                 {/* Main Search Bar */}
//                 <div className="flex-1 max-w-2xl">
//                   <div className="relative">
//                     <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
//                     <input
//                       type="text"
//                       placeholder="Search people by name, title, skills, company..."
//                       value={searchQuery}
//                       onChange={(e) => setSearchQuery(e.target.value)}
//                       onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
//                       className="w-full pl-10 pr-32 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 bg-white shadow-sm"
//                     />
//                     <button
//                       onClick={() => handleSearch()}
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
//                       handleSearch(1, pagination.limit); // Trigger search with reset filters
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
//             {/* Results */}
//             {searchResults.length > 0 && (
//               <div className="space-y-6">
//                 <div className="flex items-center justify-between">
//                   <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
//                     <Users size={24} className="text-green-600" />
//                     Found {pagination.total} Professionals
//                     {pagination.totalPages > 1 && (
//                       <span className="text-sm font-normal text-gray-600">
//                         (Page {pagination.page} of {pagination.totalPages})
//                       </span>
//                     )}
//                   </h3>
//                 </div>

//                 {/* Excel-like Table */}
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
//                     onToggleColumn={handleToggleColumn}
//                     visibleColumns={visibleColumns}
//                     availableColumns={availableColumns}
//                   >
//                     <table id="people-table" className="w-full min-w-max">
//                       <thead>
//                         <tr className="bg-gray-50 border-b border-gray-300">
//                           <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 sticky left-0 bg-gray-50 z-20 min-w-[50px]">
//                             <div className="flex items-center">
//                               <input
//                                 type="checkbox"
//                                 checked={selectAll}
//                                 onChange={handleSelectAll}
//                                 className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
//                               />
//                             </div>
//                           </th>
//                           {availableColumns
//                             .filter(column => visibleColumns.includes(column.key))
//                             .map(column => (
//                               <th key={column.key} className={getColumnClass(column.key)}>
//                                 {column.label}
//                               </th>
//                             ))
//                           }
//                         </tr>
//                       </thead>
//                       <tbody className="divide-y divide-gray-300">
//                         {searchResults.map((person) => (
//                           <tr 
//                             key={person.id} 
//                             className={`hover:bg-gray-50 transition-colors ${
//                               selectedPeople.has(person.id) ? 'bg-green-50' : ''
//                             }`}
//                           >
//                             <td className="px-3 py-2 border-r border-gray-300 sticky left-0 bg-white z-10">
//                               <input
//                                 type="checkbox"
//                                 checked={selectedPeople.has(person.id)}
//                                 onChange={() => handleSelectPerson(person.id)}
//                                 className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
//                               />
//                             </td>
//                             {availableColumns
//                               .filter(column => visibleColumns.includes(column.key))
//                               .map(column => (
//                                 <td key={column.key} className="px-3 py-2 border-r border-gray-300 text-sm">
//                                   {renderTableCell(person, column.key)}
//                                 </td>
//                               ))
//                             }
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </ScrollableTable>

//                   {/* Pagination */}
//                   {pagination.totalPages > 1 && (
//                     <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200">
//                       <div className="text-sm text-gray-700">
//                         Showing page {pagination.page} of {pagination.totalPages}
//                       </div>
//                       <div className="flex gap-2">
//                         <button
//                           onClick={() => handleSearch(pagination.page - 1)}
//                           disabled={pagination.page <= 1}
//                           className="px-3 py-1 text-sm bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                         >
//                           Previous
//                         </button>
//                         <button
//                           onClick={() => handleSearch(pagination.page + 1)}
//                           disabled={pagination.page >= pagination.totalPages}
//                           className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
//                         >
//                           Next
//                         </button>
//                       </div>
//                     </div>
//                   )}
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
//                 <h3 className="text-2xl font-bold text-gray-900 mb-3">Ready to discover professionals</h3>
//                 <p className="text-gray-500 text-lg mb-6 max-w-md mx-auto">
//                   Use the search bar and filters to find professionals that match your criteria
//                 </p>
//                 <button 
//                   onClick={() => handleSearch()}
//                   className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition text-base font-medium shadow-lg shadow-green-500/25"
//                 >
//                   Explore All Professionals
//                 </button>
//               </div>
//             )}

//             {isSearching && (
//               <div className="bg-white rounded-2xl border border-gray-200 p-12 shadow-sm">
//                 <div className="flex flex-col items-center justify-center">
//                   <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mb-4"></div>
//                   <h3 className="text-lg font-semibold text-gray-900">Searching professionals...</h3>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PeopleSearch;