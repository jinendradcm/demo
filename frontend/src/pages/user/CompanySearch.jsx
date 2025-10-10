import  { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  ChevronDown, 
  Building2, 
  Users, 
  Tag, 
  Database, 
  Map, 
  Globe2, 
  Shield,
  Link2,
  FileText,
  Filter,
  X,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Bookmark,
  Share2,
  Download,
  Menu,
  CheckCircle,
  Bookmark as BookmarkIcon,
  MapPin,
  BarChart2,
  Building,
  Calendar,
  Mail,
  Phone,
  Linkedin
} from 'lucide-react';

// Export Modal Component
const ExportModal = ({ 
  isOpen, 
  onClose, 
  selectedCount,
  type = "companies",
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
      // Don't close on multi-select; wait for Apply
    } else {
      onChange(optionValue);
      onToggle(dropdownId, false);
      setSearchTerm('');
    }
  };

  const selectedLabel = isMulti 
    ? value?.length > 0 ? `${value.length} selected` : `All ${title}`
    : value || `All ${title}`;

  useEffect(() => {
    const handleClickOutside = (event) => {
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
                    {isMulti && (
                      <div 
                        className={`flex items-center justify-center w-4 h-4 border rounded ${
                          isSelected 
                            ? `${scheme.checkbox} bg-current`
                            : 'border-gray-300'
                        }`}
                      >
                        {isSelected && (
                          <Check size={12} className="text-white" />
                        )}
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





// Collapsible Filter Section Component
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

// Company Search Filters Component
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

  // Filter options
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    const resetFilters = {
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
        {/* Basic Info Section */}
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

        {/* Industry Section */}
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

        {/* Size & Scale Section */}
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

        {/* Company Type & Ownership Section */}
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

        {/* Geography Section */}
        <CollapsibleFilterSection
          title="Geography"
          icon={MapPin}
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

        {/* Social Media Presence */}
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

        {/* Associated Info */}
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
              <BookmarkIcon size={14} />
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

// Main Company Search Component
const CompanySearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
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
  const [showFilters, setShowFilters] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [selectedCompanies, setSelectedCompanies] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportCount, setExportCount] = useState(0);

  // Dummy data for companies
  const dummyCompanies = [
    {
      id: 1,
      company_name: 'TechCorp Solutions',
      website: 'techcorp.com',
      hq: 'San Francisco, CA',
      sub_industry: 'Software Development',
      industry: 'Technology',
      founded_year: '2015',
      company_city: 'San Francisco',
      company_state: 'California',
      company_postal_code: '94105',
      company_country: 'United States',
      company_linkedin_url: 'linkedin.com/company/techcorp',
      number_of_locations: 5,
      locations_details: 'SF, NY, Austin, Seattle, Boston',
      sic_codes: '7372',
      naics: '541511',
      ownership_type: 'Private',
      last_updated: '2024-01-15',
      product_based: 'Yes',
      industry_served: 'B2B Enterprise',
      specialization: 'Cloud Computing',
      linkedin_employees: '250',
      actual_employee_size: '245',
      technology_spent: '$2.5M',
      web_technology_spent: '$500K',
      tech_stack: 'React, Node.js, AWS',
      associated_websites: 'techcorp.io, techcorp.ai',
      associated_names: 'TechCorp, TechCorp Inc'
    },
    {
      id: 2,
      company_name: 'HealthTech Innovations',
      website: 'healthtech.com',
      hq: 'Boston, MA',
      sub_industry: 'Medical Devices',
      industry: 'Healthcare',
      founded_year: '2018',
      company_city: 'Boston',
      company_state: 'Massachusetts',
      company_postal_code: '02108',
      company_country: 'United States',
      company_linkedin_url: 'linkedin.com/company/healthtech',
      number_of_locations: 3,
      locations_details: 'Boston, San Diego, Raleigh',
      sic_codes: '3841',
      naics: '339112',
      ownership_type: 'Public',
      last_updated: '2024-01-10',
      product_based: 'Yes',
      industry_served: 'Healthcare',
      specialization: 'Medical Imaging',
      linkedin_employees: '180',
      actual_employee_size: '175',
      technology_spent: '$1.8M',
      web_technology_spent: '$300K',
      tech_stack: 'Python, TensorFlow, Azure',
      associated_websites: 'healthtech.ai',
      associated_names: 'HealthTech, HT Innovations'
    }
  ];

  const handleSearch = async () => {
    setIsSearching(true);
    setHasSearched(true);
    
    try {
      setTimeout(() => {
        setSearchResults(dummyCompanies);
        setIsSearching(false);
        setSelectedCompanies(new Set());
        setSelectAll(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 1500);
      
    } catch (error) {
      console.error('Error searching companies:', error);
      setSearchResults([]);
      setIsSearching(false);
    }
  };

  const handleExport = async (fileName, includeHeaders) => {
    const selectedCompanyData = searchResults.filter(company => 
      selectedCompanies.has(company.id)
    );

    if (selectedCompanyData.length === 0) {
      alert('No data to export');
      return;
    }

    console.log('Exporting data:', {
      fileName,
      includeHeaders,
      data: selectedCompanyData
    });

    // Simulate export success
    alert(`Successfully exported ${selectedCompanyData.length} companies to ${fileName}`);
    setShowExportModal(false);
    setSelectedCompanies(new Set());
    setSelectAll(false);
  };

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

  const handleSaveSelected = () => {
    const selectedCompanyData = searchResults.filter(company => 
      selectedCompanies.has(company.id)
    );
    
    console.log('Saving selected companies:', selectedCompanyData);
    alert(`Successfully saved ${selectedCompanyData.length} companies to your contacts!`);
  };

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

  const SocialMediaIcons = ({ company }) => (
    <div className="flex items-center gap-2">
      {company.company_linkedin_url && (
        <a href={`https://${company.company_linkedin_url}`} target="_blank" rel="noopener noreferrer" 
           className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200" title="LinkedIn">
          <LinkedInIcon size={14} />
        </a>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        selectedCount={selectedCompanies.size}
        type="companies"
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
          <h1 className="text-lg font-semibold text-gray-800">Company Search</h1>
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
        <div className="w-full lg:w-80 bg-white border-b lg:border-r border-gray-200 p-4 lg:block lg:overflow-y-auto lg:h-[calc(100vh-2rem)] lg:sticky ">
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
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1 text-left">
                  <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Company Search
                  </h1>
                  <p className="text-gray-600">
                    Discover companies that match your investment criteria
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
            {/* Results */}
            {searchResults.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Building2 size={24} className="text-blue-600" />
                    Found {searchResults.length} Companies
                  </h3>
                </div>

                {/* Excel-like Table */}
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
                    <table id="company-table" className="w-full min-w-max">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-300">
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
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 sticky left-[50px] bg-gray-50 z-20 min-w-[200px]">
                            Company Info
                          </th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Industry</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Location</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Employees</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">Founded</th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-300">
                        {searchResults.map((company) => (
                          <tr 
                            key={company.id} 
                            className={`hover:bg-gray-50 transition-colors ${
                              selectedCompanies.has(company.id) ? 'bg-blue-50' : ''
                            }`}
                          >
                            <td className="px-3 py-2 border-r border-gray-300 sticky left-0 bg-white z-10">
                              <input
                                type="checkbox"
                                checked={selectedCompanies.has(company.id)}
                                onChange={() => handleSelectCompany(company.id)}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                              />
                            </td>
                            <td className="px-3 py-2 border-r border-gray-300 sticky left-[50px] bg-white z-10 min-w-[200px]">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                                  {company.website?.split('.')[0]?.charAt(0)?.toUpperCase() || 'C'}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="font-semibold text-gray-900 truncate">
                                    {company.company_name}
                                  </div>
                                  <a href={`https://${company.website}`} target="_blank" rel="noopener noreferrer" 
                                     className="text-blue-600 hover:underline text-sm truncate block">
                                    {company.website}
                                  </a>
                                </div>
                              </div>
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.industry}
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.company_city}, {company.company_state}
                            </td>
                            <td className="px-3 py-2 text-sm font-semibold text-gray-900 border-r border-gray-300">
                              {company.actual_employee_size}
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-600 border-r border-gray-300">
                              {company.founded_year}
                            </td>
                            <td className="px-3 py-2 text-sm">
                              <div className="flex items-center gap-1">
                                <button className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200">
                                  <Eye size={14} />
                                </button>
                                <button className="p-1.5 bg-green-50 text-green-600 rounded hover:bg-green-100 transition border border-green-200">
                                  <Bookmark size={14} />
                                </button>
                                <SocialMediaIcons company={company} />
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
                <div className="flex flex-col items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                  <h3 className="text-lg font-semibold text-gray-900">Searching companies...</h3>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanySearch;