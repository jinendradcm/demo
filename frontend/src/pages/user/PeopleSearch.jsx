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
  Linkedin
} from 'lucide-react';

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

// Enhanced Filter Dropdown Component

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
  
  // Support string or array of options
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
      // ⚠️ Do NOT close dropdown for multi-select
    } else {
      onChange(optionValue);
      onToggle(dropdownId, false); // ✅ Close dropdown only for single-select
      setSearchTerm('');
    }
  };

  const selectedLabel = isMulti 
    ? value?.length > 0 ? `${value.length} selected` : `All ${title}`
    : value || `All ${title}`;

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close only if user clicks outside dropdown
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) && isOpen) {
        onToggle(dropdownId, false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, dropdownId, onToggle]);

  return (
    <div className="space-y-2 relative" ref={dropdownRef}>
      <label className="text-xs font-semibold text-gray-700 flex items-center gap-2">
        <Icon size={14} className={scheme.text} />
        {title}
      </label>

      <div className="relative">
        {/* Dropdown trigger button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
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
            {/* Search bar */}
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
            
            {/* Option list */}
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
                    
                    {/* Checkmark for single-select */}
                    {!isMulti && isSelected && (
                      <CheckCircle size={14} className={scheme.text} />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Footer buttons for multi-select */}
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

// People Search Filters Component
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

  // Filter options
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
              color="blue"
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

            <EnhancedFilterDropdown
              title="LinkedIn Connections"
              options={connectionRanges}
              value={localFilters.linkedin_connections_min}
              onChange={(value) => updateFilter('linkedin_connections_min', value)}
              icon={Users}
              color="blue"
              isMulti={false}
              isOpen={openDropdown === 'connections'}
              onToggle={handleToggleDropdown}
              dropdownId="connections"
            />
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

// Scrollable Table Component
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
      {selectedCount > 0 && (
        <div className="absolute top-0 left-0 right-0 bg-green-50 border border-green-200 rounded-t-lg p-3 z-30 flex items-center justify-between">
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
          <div className="flex items-center gap-2">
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

      {canScrollLeft && (
        <button
          onClick={onScrollLeft}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white border border-gray-300 rounded-full p-2 shadow-lg hover:bg-gray-50 transition-all"
          style={{ top: selectedCount > 0 ? 'calc(50% + 20px)' : '50%' }}
        >
          <ChevronLeft size={16} className="text-gray-600" />
        </button>
      )}
      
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

  // Dummy data for people
  const dummyPeople = [
    {
      id: 1,
      full_name: 'John Smith',
      email: 'john.smith@techcorp.com',
      linkedin_url: 'linkedin.com/in/johnsmith',
      domain: 'techcorp.com',
      email_status: 'Verified',
      last_verified: '2024-01-15',
      first_name: 'John',
      middle_name: '',
      last_name: 'Smith',
      job_title: 'Senior Software Engineer',
      direct_dial: '+1-555-0123',
      city: 'San Francisco',
      country: 'United States',
      state: 'California',
      zip_code: '94105',
      linkedin_connections: '500+',
      gender: 'Male',
      experience: '8 years',
      updated_date: '2024-01-10',
      years_in_current_role: '3',
      previous_role_1: 'Software Engineer',
      previous_company_1: 'TechStart Inc',
      previous_role_2: 'Junior Developer'
    },
    {
      id: 2,
      full_name: 'Sarah Johnson',
      email: 'sarah.johnson@healthtech.com',
      linkedin_url: 'linkedin.com/in/sarahjohnson',
      domain: 'healthtech.com',
      email_status: 'Verified',
      last_verified: '2024-01-12',
      first_name: 'Sarah',
      middle_name: 'Marie',
      last_name: 'Johnson',
      job_title: 'Product Manager',
      direct_dial: '+1-555-0124',
      city: 'Boston',
      country: 'United States',
      state: 'Massachusetts',
      zip_code: '02108',
      linkedin_connections: '750+',
      gender: 'Female',
      experience: '6 years',
      updated_date: '2024-01-08',
      years_in_current_role: '2',
      previous_role_1: 'Senior Business Analyst',
      previous_company_1: 'MedTech Solutions',
      previous_role_2: 'Business Analyst'
    }
  ];

  const handleSearch = async () => {
    setIsSearching(true);
    setHasSearched(true);
    
    try {
      setTimeout(() => {
        setSearchResults(dummyPeople);
        setIsSearching(false);
        setSelectedPeople(new Set());
        setSelectAll(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 1500);
      
    } catch (error) {
      console.error('Error searching people:', error);
      setSearchResults([]);
      setIsSearching(false);
    }
  };

  const handleExport = async (fileName, includeHeaders) => {
    const selectedPeopleData = searchResults.filter(person => 
      selectedPeople.has(person.id)
    );

    if (selectedPeopleData.length === 0) {
      alert('No data to export');
      return;
    }

    console.log('Exporting data:', {
      fileName,
      includeHeaders,
      data: selectedPeopleData
    });

    // Simulate export success
    alert(`Successfully exported ${selectedPeopleData.length} people to ${fileName}`);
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
    alert(`Successfully saved ${selectedPeopleData.length} people to your contacts!`);
  };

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

  const SocialMediaIcons = ({ person }) => (
    <div className="flex items-center gap-2">
      {person.linkedin_url && (
        <a href={`https://${person.linkedin_url}`} target="_blank" rel="noopener noreferrer" 
           className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200" title="LinkedIn">
          <LinkedInIcon size={14} />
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

      <div className=" flex flex-col lg:flex-row">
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
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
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
            {/* Results */}
            {searchResults.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Users size={24} className="text-green-600" />
                    Found {searchResults.length} Professionals
                  </h3>
                </div>

                {/* Excel-like Table */}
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
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 sticky left-[50px] bg-gray-50 z-20 min-w-[200px]">
                            Person Info
                          </th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Job Title</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Location</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Experience</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Connections</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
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
                            <td className="px-3 py-2 border-r border-gray-300 sticky left-[50px] bg-white z-10 min-w-[200px]">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                  {person.first_name?.charAt(0)}{person.last_name?.charAt(0)}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="font-semibold text-gray-900 truncate">
                                    {person.full_name}
                                  </div>
                                  <a href={`mailto:${person.email}`} 
                                     className="text-blue-600 hover:underline text-sm truncate block">
                                    {person.email}
                                  </a>
                                </div>
                              </div>
                            </td>
                            <td className="px-3 py-2 text-sm border-r border-gray-300">
                              <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                                {person.job_title}
                              </span>
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {person.city}, {person.state}
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {person.experience}
                            </td>
                            <td className="px-3 py-2 text-sm font-semibold text-gray-900 border-r border-gray-300">
                              {person.linkedin_connections}
                            </td>
                            <td className="px-3 py-2 text-sm">
                              <div className="flex items-center gap-1">
                                <button className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200">
                                  <Eye size={14} />
                                </button>
                                <button className="p-1.5 bg-green-50 text-green-600 rounded hover:bg-green-100 transition border border-green-200">
                                  <Bookmark size={14} />
                                </button>
                                <SocialMediaIcons person={person} />
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </ScrollableTable>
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
              <div className="text-center  bg-white rounded-2xl border border-gray-200 shadow-sm">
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