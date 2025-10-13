import { useState, useRef, useEffect } from 'react';
import { 
  Search,  
  Building2, 
  Filter,
  X,
  Eye,
  Bookmark,
  Menu,
  Linkedin,
  BarChart2,
  Users,
  Building,
  MapPin,
  Link2,
  FileText,
  ChevronDown,
  ChevronUp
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

// Simple Filter Dropdown Component
const SimpleFilterDropdown = ({ 
  title, 
  options, 
  value, 
  onChange, 
  isMulti = false,
  placeholder = "Select...",
  searchable = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOptions = searchable 
    ? options.filter(option => 
        option.toLowerCase().includes(searchTerm.toLowerCase())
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
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 bg-white text-left flex justify-between items-center"
      >
        <span className="truncate">{getDisplayText()}</span>
        <ChevronDown size={16} className="text-gray-400" />
      </button>
      
      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {searchable && (
            <div className="p-2 border-b">
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}
          {filteredOptions.map((option, index) => (
            <div
              key={index}
              onClick={() => handleSelect(option)}
              className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 ${
                (isMulti && value.includes(option)) || (!isMulti && value === option)
                  ? 'bg-blue-50 text-blue-700'
                  : ''
              }`}
            >
              {option}
            </div>
          ))}
          {filteredOptions.length === 0 && (
            <div className="px-3 py-2 text-sm text-gray-500">No options found</div>
          )}
        </div>
      )}
    </div>
  );
};

// Enhanced CompanySearchFilters Component with ALL requested filters
const CompanySearchFilters = ({ filters, setFilters, onApplyFilters, onClearAll }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [openSections, setOpenSections] = useState({
    basicInfo: true,
    industry: false,
    sizeScale: false,
    companyType: false,
    geography: false,
    socialMedia: false,
    associatedInfo: false
  });

  // Filter options state
  const [filterOptions, setFilterOptions] = useState({
    industry: [],
    sub_industry: [],
    ownership_type: [],
    company_country: []
  });

  // Load filter options on component mount
  useEffect(() => {
    loadFilterOptions();
  }, []);

  const loadFilterOptions = async () => {
    try {
      const options = await SearchService.getFilterOptions('companies');
      setFilterOptions(options);
    } catch (err) {
      console.error('Error loading filter options:', err);
    }
  };

  // Update localFilters when parent filters change
  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const toggleSection = (section) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const updateFilter = (key, value) => {
    setLocalFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleApply = () => {
    setFilters(localFilters);
    onApplyFilters(localFilters);
  };

  const handleReset = () => {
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
    onApplyFilters(resetFilters);
  };

  // Filter options data
  const industries = filterOptions.industry || [
    "Technology", "Healthcare", "Finance", "Manufacturing", "Retail", 
    "Education", "Real Estate", "Energy", "Transportation", "Hospitality"
  ];

  const subIndustries = filterOptions.sub_industry || [
    "Software Development", "Hardware Manufacturing", "IT Services", 
    "Cloud Computing", "Digital Marketing", "Medical Devices", 
    "Pharmaceuticals", "Insurance", "Investment Banking", "Commercial Banking"
  ];

  const industryServed = [
    "B2B Enterprise", "B2C Consumer", "Healthcare", "Education", 
    "Government", "Financial Services", "Retail", "Manufacturing"
  ];

  const specializations = [
    "Artificial Intelligence", "Machine Learning", "Cloud Computing", 
    "Cybersecurity", "Fintech", "Healthtech", "Edtech", "Clean Energy"
  ];

  const ownershipTypes = filterOptions.ownership_type || [
    "Public", "Private", "Non-profit", "Partnership", 
    "Sole Proprietorship", "LLC", "Corporation", "Startup"
  ];

  const productBasedOptions = ["Yes", "No"];

  const countries = filterOptions.company_country || [
    "United States", "Canada", "United Kingdom", "Germany", "France", 
    "Australia", "Japan", "China", "India", "Brazil", "Mexico"
  ];

  const states = [
    "California", "New York", "Texas", "Florida", "Illinois", 
    "Washington", "Massachusetts", "Georgia", "Colorado", "Arizona"
  ];

  const employeeRanges = ["1-10", "11-50", "51-200", "201-500", "501-1000", "1001-5000", "5000+"];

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

      <div className="space-y-3 max-h-[calc(100vh-200px)] overflow-y-auto">
        {/* === BASIC INFO === */}
        <CollapsibleSection
          title="Basic Info"
          icon={Building2}
          isOpen={openSections.basicInfo}
          onToggle={() => toggleSection("basicInfo")}
          color="blue"
        >
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Company Name</label>
              <input
                type="text"
                placeholder="Enter company name"
                value={localFilters.company_name || ""}
                onChange={(e) => updateFilter("company_name", e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Website</label>
              <input
                type="text"
                placeholder="e.g., company.com"
                value={localFilters.website || ""}
                onChange={(e) => updateFilter("website", e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">HQ Location</label>
              <input
                type="text"
                placeholder="Headquarters location"
                value={localFilters.hq || ""}
                onChange={(e) => updateFilter("hq", e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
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
          <div className="space-y-3">
            <SimpleFilterDropdown
              title="Industry"
              options={industries}
              value={localFilters.industry || []}
              onChange={(value) => updateFilter("industry", value)}
              isMulti={true}
              searchable={true}
            />
            <SimpleFilterDropdown
              title="Sub Industry"
              options={subIndustries}
              value={localFilters.sub_industry || []}
              onChange={(value) => updateFilter("sub_industry", value)}
              isMulti={true}
              searchable={true}
            />
            <SimpleFilterDropdown
              title="Industry Served"
              options={industryServed}
              value={localFilters.industry_served || []}
              onChange={(value) => updateFilter("industry_served", value)}
              isMulti={true}
              searchable={true}
            />
            <SimpleFilterDropdown
              title="Specialization"
              options={specializations}
              value={localFilters.specialization || []}
              onChange={(value) => updateFilter("specialization", value)}
              isMulti={true}
              searchable={true}
            />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">SIC Codes</label>
                <input
                  type="text"
                  placeholder="e.g., 7372"
                  value={localFilters.sic_codes || ""}
                  onChange={(e) => updateFilter("sic_codes", e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">NAICS</label>
                <input
                  type="text"
                  placeholder="e.g., 541511"
                  value={localFilters.naics || ""}
                  onChange={(e) => updateFilter("naics", e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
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
          <div className="space-y-3">
            <SimpleFilterDropdown
              title="LinkedIn Employee Range"
              options={employeeRanges}
              value={localFilters.linkedin_employees_min || ""}
              onChange={(value) => updateFilter("linkedin_employees_min", value)}
              placeholder="Select range"
            />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Employees Min</label>
                <input
                  type="number"
                  placeholder="Min"
                  value={localFilters.employee_size_min || ""}
                  onChange={(e) => updateFilter("employee_size_min", e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Employees Max</label>
                <input
                  type="number"
                  placeholder="Max"
                  value={localFilters.employee_size_max || ""}
                  onChange={(e) => updateFilter("employee_size_max", e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </CollapsibleSection>

        {/* === COMPANY TYPE & OWNERSHIP === */}
        <CollapsibleSection
          title="Company Type & Ownership"
          icon={Building}
          isOpen={openSections.companyType}
          onToggle={() => toggleSection("companyType")}
          color="orange"
        >
          <div className="space-y-3">
            <SimpleFilterDropdown
              title="Ownership Type"
              options={ownershipTypes}
              value={localFilters.ownership_type || []}
              onChange={(value) => updateFilter("ownership_type", value)}
              isMulti={true}
            />
            <SimpleFilterDropdown
              title="Product Based"
              options={productBasedOptions}
              value={localFilters.product_based || ""}
              onChange={(value) => updateFilter("product_based", value)}
            />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Founded Year Min</label>
                <input
                  type="number"
                  placeholder="e.g., 2000"
                  value={localFilters.founded_year_min || ""}
                  onChange={(e) => updateFilter("founded_year_min", e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">Founded Year Max</label>
                <input
                  type="number"
                  placeholder="e.g., 2023"
                  value={localFilters.founded_year_max || ""}
                  onChange={(e) => updateFilter("founded_year_max", e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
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
          <div className="space-y-3">
            <SimpleFilterDropdown
              title="Country"
              options={countries}
              value={localFilters.company_country || []}
              onChange={(value) => updateFilter("company_country", value)}
              isMulti={true}
              searchable={true}
            />
            <SimpleFilterDropdown
              title="State"
              options={states}
              value={localFilters.company_state || []}
              onChange={(value) => updateFilter("company_state", value)}
              isMulti={true}
              searchable={true}
            />
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">City</label>
              <input
                type="text"
                placeholder="Enter city"
                value={localFilters.company_city || ""}
                onChange={(e) => updateFilter("company_city", e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Postal Code</label>
              <input
                type="text"
                placeholder="e.g., 94105"
                value={localFilters.company_postal_code || ""}
                onChange={(e) => updateFilter("company_postal_code", e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Locations Details</label>
              <input
                type="text"
                placeholder="Additional location details"
                value={localFilters.locations_details || ""}
                onChange={(e) => updateFilter("locations_details", e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
        </CollapsibleSection>

        {/* === SOCIAL MEDIA PRESENCE === */}
        <CollapsibleSection
          title="Social Media Presence"
          icon={Link2}
          isOpen={openSections.socialMedia}
          onToggle={() => toggleSection("socialMedia")}
          color="indigo"
        >
          <div>
            <label className="text-xs font-semibold text-gray-700 mb-2 block">LinkedIn URL</label>
            <input
              type="text"
              placeholder="LinkedIn company page URL"
              value={localFilters.company_linkedin_url || ""}
              onChange={(e) => updateFilter("company_linkedin_url", e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
            />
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
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Associated Names</label>
              <input
                type="text"
                placeholder="Other company names"
                value={localFilters.associated_names || ""}
                onChange={(e) => updateFilter("associated_names", e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">Associated Websites</label>
              <input
                type="text"
                placeholder="Other company websites"
                value={localFilters.associated_websites || ""}
                onChange={(e) => updateFilter("associated_websites", e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
        </CollapsibleSection>
      </div>

      <button
        onClick={handleApply}
        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 mt-4"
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
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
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
        
        <div className="flex items-center gap-1">
          <button
            onClick={onScrollLeft}
            disabled={!canScrollLeft}
            className="p-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition"
          >
            ←
          </button>
          <button
            onClick={onScrollRight}
            disabled={!canScrollRight}
            className="p-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition"
          >
            →
          </button>
        </div>
      </div>
    </div>

    {/* Scrollable Table Container */}
    <div className="overflow-x-auto">
      {children}
    </div>
  </div>
);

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
  const [showFilters, setShowFilters] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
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
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [visibleColumns, setVisibleColumns] = useState([
    'company_info', 'industry', 'location', 'employees', 'founded', 'actions'
  ]);

  const availableColumns = [
    { key: 'company_info', label: 'Company Info' },
    { key: 'industry', label: 'Industry' },
    { key: 'location', label: 'Location' },
    { key: 'employees', label: 'Employees' },
    { key: 'founded', label: 'Founded' },
    { key: 'company_city', label: 'Company City' },
    { key: 'company_state', label: 'Company State' },
    { key: 'company_postal_code', label: 'Company Postal Code' },
    { key: 'company_country', label: 'Company Country' },
    { key: 'company_linkedin_url', label: 'LinkedIn URL' },
    { key: 'number_of_locations', label: 'Number of Locations' },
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
    { key: 'actual_employee_size', label: 'Actual Employee Size' },
    { key: 'actions', label: 'Actions' }
  ];

  // Update search query when filters change
  // useEffect(() => {
  //   if (searchQuery) {
  //     setFilters(prev => ({ ...prev, q: searchQuery }));
  //   }
  // }, [searchQuery]);

  useEffect(() => {
  const timeout = setTimeout(() => {
    setFilters(prev => ({ ...prev, q: searchQuery }));
  }, 500); // 500ms debounce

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

  const handleSearch = async (searchFilters = filters) => {
    setIsSearching(true);
    setError('');
    setSuccess('');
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
      const response = await SearchService.searchCompanies(apiFilters);
      
      if (response.success) {
        setSearchResults(response.data || []);
        setPagination(prev => ({
          ...prev,
          total: response.total || 0,
          totalPages: response.totalPages || 0
        }));
        setSuccess(`Found ${response.data?.length || 0} companies`);
      } else {
        setError(response.message || 'Failed to search companies');
        setSearchResults([]);
        setPagination(prev => ({ ...prev, total: 0, totalPages: 0 }));
      }
    } catch (error) {
      console.error('Error searching companies:', error);
      setError(error.response?.data?.message || 'Failed to search companies');
      setSearchResults([]);
      setPagination(prev => ({ ...prev, total: 0, totalPages: 0 }));
    } finally {
      setIsSearching(false);
      setSelectedCompanies(new Set());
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
        setError('No data to export');
        return;
      }

      const exportData = {
        record_type: 'companies',
        selectedIds: Array.from(selectedCompanies),
        exportName: fileName || `companies_export_${Date.now()}`
      };

      const response = await ExportService.createExport(exportData);
      
      if (response.success) {
        setSuccess(`Export started successfully! Export ID: ${response.exportId}`);
        
        // Poll for progress and download when complete
        const pollProgress = async () => {
          try {
            const progress = await ExportService.pollExportProgress(response.exportId);
            
            if (progress.status === 'completed') {
              const downloadResponse = await ExportService.downloadExport(response.exportId);
              ExportService.handleFileDownload(downloadResponse, fileName);
              setSuccess('Export downloaded successfully!');
            }
          } catch (error) {
            console.error('Export failed:', error);
            setError('Export failed: ' + error.message);
          }
        };

        pollProgress();
      } else {
        setError('Export failed: ' + response.message);
      }
      
      setShowExportModal(false);
    } catch (error) {
      console.error('Export error:', error);
      setError('Export failed: ' + error.message);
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
    setSuccess(`Successfully saved ${selectedCompanyData.length} companies to your contacts!`);
  };

  const handleExportSelected = () => {
    const selectedCompanyData = searchResults.filter(company => 
      selectedCompanies.has(company.id)
    );
    
    if (selectedCompanyData.length === 0) {
      setError('Please select at least one company to export');
      return;
    }
    
    setExportCount(selectedCompanyData.length);
    setShowExportModal(true);
  };

  // Apply filters function
  const handleApplyFilters = (newFilters) => {
    console.log('Applying filters:', newFilters);
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page
    handleSearch(newFilters);
  };

  // Clear all filters function
  const handleClearAllFilters = () => {
    const resetFilters = Object.keys(filters).reduce((acc, key) => {
      acc[key] = Array.isArray(filters[key]) ? [] : '';
      return acc;
    }, {});
    
    console.log('Clearing all filters');
    setFilters(resetFilters);
    setActiveFilters([]);
    setSearchQuery('');
    setHasSearched(false);
    setSearchResults([]);
    setPagination(prev => ({ ...prev, page: 1, total: 0, totalPages: 0 }));
    setError('');
    setSuccess('');
  };

  // Remove individual filter
  const removeFilter = (filterKey) => {
    console.log('Removing filter:', filterKey);
    const newFilters = { ...filters, [filterKey]: Array.isArray(filters[filterKey]) ? [] : '' };
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page
    handleSearch(newFilters);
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

  const handleToggleColumn = (columnKey) => {
    setVisibleColumns(prev => 
      prev.includes(columnKey)
        ? prev.filter(col => col !== columnKey)
        : [...prev, columnKey]
    );
  };

  const canScrollLeft = scrollPosition > 0;
  const canScrollRight = scrollPosition < 1000;

  const SocialMediaIcons = ({ company }) => (
    <div className="flex items-center gap-2">
      {company.company_linkedin_url && (
        <a 
          href={company.company_linkedin_url.startsWith('http') ? company.company_linkedin_url : `https://${company.company_linkedin_url}`} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200" 
          title="LinkedIn"
        >
          <LinkedInIcon size={14} />
        </a>
      )}
    </div>
  );

  const getColumnClass = (columnKey) => {
    const baseClass = "px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300";
    
    if (columnKey === 'company_info') {
      return `${baseClass} sticky left-[50px] bg-gray-50 z-20 min-w-[200px]`;
    }
    
    return baseClass;
  };

  const renderTableCell = (company, columnKey) => {
    switch (columnKey) {
      case 'company_info':
        return (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
              {company.company_name?.charAt(0)?.toUpperCase() || 'C'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-gray-900 truncate">
                {company.company_name}
              </div>
              {company.website && (
                <a 
                  href={company.website.startsWith('http') ? company.website : `https://${company.website}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-blue-600 hover:underline text-sm truncate block"
                >
                  {company.website}
                </a>
              )}
            </div>
          </div>
        );
      
      case 'industry':
        return <span className="text-sm text-gray-600">{company.industry}</span>;
      
      case 'location':
        return <span className="text-sm text-gray-600">{company.company_city}, {company.company_state}</span>;
      
      case 'employees':
        return <span className="text-sm font-semibold text-gray-900">{company.actual_employee_size}</span>;
      
      case 'founded':
        return <span className="text-sm text-gray-600">{company.founded_year}</span>;
      
      case 'company_city':
        return <span className="text-sm text-gray-600">{company.company_city}</span>;
      
      case 'company_state':
        return <span className="text-sm text-gray-600">{company.company_state}</span>;
      
      case 'company_postal_code':
        return <span className="text-sm text-gray-600">{company.company_postal_code}</span>;
      
      case 'company_country':
        return <span className="text-sm text-gray-600">{company.company_country}</span>;
      
      case 'company_linkedin_url':
        return company.company_linkedin_url ? (
          <a 
            href={company.company_linkedin_url.startsWith('http') ? company.company_linkedin_url : `https://${company.company_linkedin_url}`} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-blue-600 hover:underline text-sm truncate block"
          >
            {company.company_linkedin_url}
          </a>
        ) : <span className="text-sm text-gray-400">-</span>;
      
      case 'number_of_locations':
        return <span className="text-sm text-gray-600">{company.number_of_locations}</span>;
      
      case 'sic_codes':
        return <span className="text-sm text-gray-600">{company.sic_codes}</span>;
      
      case 'naics':
        return <span className="text-sm text-gray-600">{company.naics}</span>;
      
      case 'hq':
        return <span className="text-sm text-gray-600">{company.hq}</span>;
      
      case 'associated_websites':
        return <span className="text-sm text-gray-600">{company.associated_websites}</span>;
      
      case 'associated_names':
        return <span className="text-sm text-gray-600">{company.associated_names}</span>;
      
      case 'technology_spent':
        return <span className="text-sm text-gray-600">{company.technology_spent}</span>;
      
      case 'web_technology_spent':
        return <span className="text-sm text-gray-600">{company.web_technology_spent}</span>;
      
      case 'tech_stack':
        return <span className="text-sm text-gray-600">{company.tech_stack}</span>;
      
      case 'ownership_type':
        return <span className="text-sm text-gray-600">{company.ownership_type}</span>;
      
      case 'last_updated':
        return <span className="text-sm text-gray-600">{company.last_updated}</span>;
      
      case 'product_based':
        return <span className="text-sm text-gray-600">{company.product_based}</span>;
      
      case 'industry_served':
        return <span className="text-sm text-gray-600">{company.industry_served}</span>;
      
      case 'specialization':
        return <span className="text-sm text-gray-600">{company.specialization}</span>;
      
      case 'linkedin_employees':
        return <span className="text-sm text-gray-600">{company.linkedin_employees}</span>;
      
      case 'actual_employee_size':
        return <span className="text-sm text-gray-600">{company.actual_employee_size}</span>;
      
      case 'actions':
        return (
          <div className="flex items-center gap-1">
            <button className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200">
              <Eye size={14} />
            </button>
            <button className="p-1.5 bg-green-50 text-green-600 rounded hover:bg-green-100 transition border border-green-200">
              <Bookmark size={14} />
            </button>
            <SocialMediaIcons company={company} />
          </div>
        );
      
      default:
        return <span className="text-sm text-gray-600">-</span>;
    }
  };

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
              <CompanySearchFilters 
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
            <CompanySearchFilters 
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
                      onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                      className="w-full pl-10 pr-32 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm"
                    />
                    <button
                      onClick={() => handleSearch()}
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
                    onToggleColumn={handleToggleColumn}
                    visibleColumns={visibleColumns}
                    availableColumns={availableColumns}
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
                            {availableColumns
                              .filter(column => visibleColumns.includes(column.key))
                              .map(column => (
                                <td key={column.key} className="px-3 py-2 border-r border-gray-300 text-sm">
                                  {renderTableCell(company, column.key)}
                                </td>
                              ))
                            }
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </ScrollableTable>
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <div className="flex items-center justify-between bg-white px-4 py-3 rounded-lg border border-gray-300">
                    <div className="text-sm text-gray-700">
                      Showing page {pagination.page} of {pagination.totalPages} • {pagination.total} total companies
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
                  onClick={handleClearAllFilters}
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
                  onClick={() => handleSearch()}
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


// import { useState, useRef, useEffect } from 'react';
// import { 
//   Search,  
//   Building2, 
//   Filter,
//   X,
//   Eye,
//   Bookmark,
//   Menu,
//   Linkedin
// } from 'lucide-react';
// import ExportModal from '../../components/companysearch/ExportModal';
// import EnhancedFilterDropdown from "../../components/companysearch/EnhancedFilterDropdown";
// import CompanySearchFilters from '../../components/companysearch/CompanySearchFilters';
// import ColumnSelector from '../../components/companysearch/ColumnSelector';
// import SearchService from '../../services/searchService';
// import ExportService from '../../services/exportService';

// // LinkedIn Icon Component
// const LinkedInIcon = ({ size = 16 }) => (
//   <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
//     <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
//   </svg>
// );

// // Scrollable Table Component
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
//   onExportSelected,
//   onToggleColumn,
//   visibleColumns,
//   availableColumns
// }) => (
//   <div className="relative">
//     {/* Table Controls */}
//     <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white border-b border-gray-200 gap-3">
//       <div className="flex items-center gap-3">
//         <div className="flex items-center gap-2">
//           <input
//             type="checkbox"
//             checked={allSelected}
//             onChange={onSelectAll}
//             className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//           />
//           <span className="text-sm font-medium text-gray-700">
//             {selectedCount} of {totalCount} selected
//           </span>
//         </div>
        
//         {selectedCount > 0 && (
//           <div className="flex items-center gap-2">
//             <button
//               onClick={onClearSelection}
//               className="text-sm text-gray-600 hover:text-gray-800 px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
//             >
//               Clear
//             </button>
//             <button
//               onClick={onSaveSelected}
//               className="text-sm bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition flex items-center gap-1"
//             >
//               <Bookmark size={14} />
//               Save ({selectedCount})
//             </button>
//             <button
//               onClick={onExportSelected}
//               className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition flex items-center gap-1"
//             >
//               Export ({selectedCount})
//             </button>
//           </div>
//         )}
//       </div>

//       <div className="flex items-center gap-3">
//         <ColumnSelector
//           availableColumns={availableColumns}
//           visibleColumns={visibleColumns}
//           onToggleColumn={onToggleColumn}
//         />
        
//         <div className="flex items-center gap-1">
//           <button
//             onClick={onScrollLeft}
//             disabled={!canScrollLeft}
//             className="p-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition"
//           >
//             ←
//           </button>
//           <button
//             onClick={onScrollRight}
//             disabled={!canScrollRight}
//             className="p-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition"
//           >
//             →
//           </button>
//         </div>
//       </div>
//     </div>

//     {/* Scrollable Table Container */}
//     <div className="overflow-x-auto">
//       {children}
//     </div>
//   </div>
// );

// // Main Company Search Component
// const CompanySearch = () => {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [filters, setFilters] = useState({
//     q: '',
//     company_name: '',
//     website: '',
//     hq: '',
//     industry: [],
//     sub_industry: [],
//     industry_served: [],
//     specialization: [],
//     sic_codes: [],
//     naics: [],
//     linkedin_employees_min: '',
//     linkedin_employees_max: '',
//     employee_size_min: '',
//     employee_size_max: '',
//     ownership_type: [],
//     product_based: '',
//     founded_year_min: '',
//     founded_year_max: '',
//     company_country: [],
//     company_state: [],
//     company_city: '',
//     company_postal_code: '',
//     locations_details: '',
//     company_linkedin_url: '',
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
//   const [showExportModal, setShowExportModal] = useState(false);
//   const [exportCount, setExportCount] = useState(0);
//   const [pagination, setPagination] = useState({
//     page: 1,
//     limit: 25,
//     total: 0,
//     totalPages: 0
//   });

//   const [visibleColumns, setVisibleColumns] = useState([
//     'company_info', 'industry', 'location', 'employees', 'founded', 'actions'
//   ]);

//   const availableColumns = [
//     { key: 'company_info', label: 'Company Info' },
//     { key: 'industry', label: 'Industry' },
//     { key: 'location', label: 'Location' },
//     { key: 'employees', label: 'Employees' },
//     { key: 'founded', label: 'Founded' },
//     { key: 'company_city', label: 'Company City' },
//     { key: 'company_state', label: 'Company State' },
//     { key: 'company_postal_code', label: 'Company Postal Code' },
//     { key: 'company_country', label: 'Company Country' },
//     { key: 'company_linkedin_url', label: 'LinkedIn URL' },
//     { key: 'number_of_locations', label: 'Number of Locations' },
//     { key: 'sic_codes', label: 'SIC Codes' },
//     { key: 'naics', label: 'NAICS' },
//     { key: 'hq', label: 'HQ' },
//     { key: 'associated_websites', label: 'Associated Websites' },
//     { key: 'associated_names', label: 'Associated Names' },
//     { key: 'technology_spent', label: 'Technology Spent' },
//     { key: 'web_technology_spent', label: 'Web Technology Spent' },
//     { key: 'tech_stack', label: 'Tech Stack' },
//     { key: 'ownership_type', label: 'Public/Private/Gov' },
//     { key: 'last_updated', label: 'Last Updated' },
//     { key: 'product_based', label: 'Product Based' },
//     { key: 'industry_served', label: 'Industry Served' },
//     { key: 'specialization', label: 'Specialization' },
//     { key: 'linkedin_employees', label: 'LinkedIn Employees' },
//     { key: 'actual_employee_size', label: 'Actual Employee Size' },
//     { key: 'actions', label: 'Actions' }
//   ];

//   // Update search query when filters change
//   useEffect(() => {
//     if (searchQuery) {
//       setFilters(prev => ({ ...prev, q: searchQuery }));
//     }
//   }, [searchQuery]);

//   // Extract active filters for display
//   useEffect(() => {
//     const active = Object.entries(filters)
//       .filter(([key, value]) => {
//         if (key === 'q' && value) return true;
//         if (Array.isArray(value)) {
//           return value.length > 0;
//         }
//         return value !== '' && value !== null && value !== undefined;
//       })
//       .map(([key, value]) => ({ 
//         key, 
//         value: Array.isArray(value) ? value.join(', ') : value,
//         label: getFilterLabel(key)
//       }));
//     setActiveFilters(active);
//   }, [filters]);

//   // Helper function to get human-readable filter labels
//   const getFilterLabel = (key) => {
//     const labels = {
//       q: 'Search',
//       company_name: 'Company Name',
//       website: 'Website',
//       hq: 'Headquarters',
//       industry: 'Industry',
//       sub_industry: 'Sub Industry',
//       industry_served: 'Industry Served',
//       specialization: 'Specialization',
//       sic_codes: 'SIC Codes',
//       naics: 'NAICS',
//       linkedin_employees_min: 'LinkedIn Employees Min',
//       linkedin_employees_max: 'LinkedIn Employees Max',
//       employee_size_min: 'Employee Size Min',
//       employee_size_max: 'Employee Size Max',
//       ownership_type: 'Ownership Type',
//       product_based: 'Product Based',
//       founded_year_min: 'Founded Year Min',
//       founded_year_max: 'Founded Year Max',
//       company_country: 'Country',
//       company_state: 'State',
//       company_city: 'City',
//       company_postal_code: 'Postal Code',
//       locations_details: 'Locations Details',
//       company_linkedin_url: 'LinkedIn URL',
//       associated_names: 'Associated Names',
//       associated_websites: 'Associated Websites'
//     };
//     return labels[key] || key;
//   };

//   const handleSearch = async (searchFilters = filters) => {
//     setIsSearching(true);
//     setHasSearched(true);
    
//     try {
//       // Prepare API parameters
//       const apiFilters = { ...searchFilters };
      
//       // Remove empty values and format arrays properly
//       Object.keys(apiFilters).forEach(key => {
//         if (Array.isArray(apiFilters[key]) && apiFilters[key].length === 0) {
//           delete apiFilters[key];
//         } else if (apiFilters[key] === '' || apiFilters[key] === null || apiFilters[key] === undefined) {
//           delete apiFilters[key];
//         }
//       });

//       // Add pagination
//       apiFilters.page = pagination.page;
//       apiFilters.limit = pagination.limit;

//       console.log('Searching with filters:', apiFilters);
      
//       // Call the API service
//       const response = await SearchService.searchCompanies(apiFilters);
      
//       if (response.success) {
//         setSearchResults(response.data || []);
//         setPagination(prev => ({
//           ...prev,
//           total: response.total || 0,
//           totalPages: response.totalPages || 0
//         }));
//       } else {
//         console.error('Search failed:', response.message);
//         setSearchResults([]);
//         setPagination(prev => ({ ...prev, total: 0, totalPages: 0 }));
//       }
//     } catch (error) {
//       console.error('Error searching companies:', error);
//       setSearchResults([]);
//       setPagination(prev => ({ ...prev, total: 0, totalPages: 0 }));
//       // Fallback to dummy data for demo purposes
//       setSearchResults(getDummyCompanies());
//       setPagination(prev => ({ ...prev, total: 3, totalPages: 1 }));
//     } finally {
//       setIsSearching(false);
//       setSelectedCompanies(new Set());
//       setSelectAll(false);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   // Dummy data fallback for demo
//   const getDummyCompanies = () => [
//     {
//       id: 1,
//       company_name: 'TechCorp Solutions',
//       website: 'techcorp.com',
//       hq: 'San Francisco, CA',
//       sub_industry: 'Software Development',
//       industry: 'Technology',
//       founded_year: '2015',
//       company_city: 'San Francisco',
//       company_state: 'California',
//       company_postal_code: '94105',
//       company_country: 'United States',
//       company_linkedin_url: 'linkedin.com/company/techcorp',
//       number_of_locations: 5,
//       locations_details: 'SF, NY, Austin, Seattle, Boston',
//       sic_codes: '7372',
//       naics: '541511',
//       ownership_type: 'Private',
//       last_updated: '2024-01-15',
//       product_based: 'Yes',
//       industry_served: 'B2B Enterprise',
//       specialization: 'Cloud Computing',
//       linkedin_employees: '250',
//       actual_employee_size: '245',
//       technology_spent: '$2.5M',
//       web_technology_spent: '$500K',
//       tech_stack: 'React, Node.js, AWS',
//       associated_websites: 'techcorp.io, techcorp.ai',
//       associated_names: 'TechCorp, TechCorp Inc'
//     },
//     {
//       id: 2,
//       company_name: 'HealthTech Innovations',
//       website: 'healthtech.com',
//       hq: 'Boston, MA',
//       sub_industry: 'Medical Devices',
//       industry: 'Healthcare',
//       founded_year: '2018',
//       company_city: 'Boston',
//       company_state: 'Massachusetts',
//       company_postal_code: '02108',
//       company_country: 'United States',
//       company_linkedin_url: 'linkedin.com/company/healthtech',
//       number_of_locations: 3,
//       locations_details: 'Boston, San Diego, Raleigh',
//       sic_codes: '3841',
//       naics: '339112',
//       ownership_type: 'Public',
//       last_updated: '2024-01-10',
//       product_based: 'Yes',
//       industry_served: 'Healthcare',
//       specialization: 'Medical Imaging',
//       linkedin_employees: '180',
//       actual_employee_size: '175',
//       technology_spent: '$1.8M',
//       web_technology_spent: '$300K',
//       tech_stack: 'Python, TensorFlow, Azure',
//       associated_websites: 'healthtech.ai',
//       associated_names: 'HealthTech, HT Innovations'
//     },
//     {
//       id: 3,
//       company_name: 'GreenEnergy Systems',
//       website: 'greenenergy.com',
//       hq: 'Denver, CO',
//       sub_industry: 'Renewable Energy',
//       industry: 'Energy',
//       founded_year: '2012',
//       company_city: 'Denver',
//       company_state: 'Colorado',
//       company_postal_code: '80202',
//       company_country: 'United States',
//       company_linkedin_url: 'linkedin.com/company/greenenergy',
//       number_of_locations: 8,
//       locations_details: 'Denver, Phoenix, Houston, Atlanta',
//       sic_codes: '4911',
//       naics: '221119',
//       ownership_type: 'Private',
//       last_updated: '2024-01-20',
//       product_based: 'Yes',
//       industry_served: 'Commercial & Residential',
//       specialization: 'Solar Power',
//       linkedin_employees: '420',
//       actual_employee_size: '415',
//       technology_spent: '$3.2M',
//       web_technology_spent: '$450K',
//       tech_stack: 'Vue.js, Python, GCP',
//       associated_websites: 'greenenergy-solar.com',
//       associated_names: 'GreenEnergy, GES Inc'
//     }
//   ];

//   const handleExport = async (fileName, includeHeaders) => {
//     try {
//       const selectedCompanyData = searchResults.filter(company => 
//         selectedCompanies.has(company.id)
//       );

//       if (selectedCompanyData.length === 0) {
//         alert('No data to export');
//         return;
//       }

//       const exportData = {
//         tableName: 'companies',
//         selectedIds: Array.from(selectedCompanies),
//         exportName: fileName || `companies_export_${Date.now()}`
//       };

//       const response = await ExportService.createExport(exportData);
      
//       if (response.success) {
//         alert(`Export started successfully! Export ID: ${response.exportId}`);
        
//         // Poll for progress and download when complete
//         const pollProgress = async () => {
//           try {
//             const progress = await ExportService.pollExportProgress(response.exportId);
            
//             if (progress.status === 'completed') {
//               const downloadResponse = await ExportService.downloadExport(response.exportId);
//               ExportService.handleFileDownload(downloadResponse, fileName);
//             }
//           } catch (error) {
//             console.error('Export failed:', error);
//             alert('Export failed: ' + error.message);
//           }
//         };

//         pollProgress();
//       } else {
//         alert('Export failed: ' + response.message);
//       }
      
//       setShowExportModal(false);
//     } catch (error) {
//       console.error('Export error:', error);
//       alert('Export failed: ' + error.message);
//     }
//   };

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

//   const handleSaveSelected = () => {
//     const selectedCompanyData = searchResults.filter(company => 
//       selectedCompanies.has(company.id)
//     );
    
//     console.log('Saving selected companies:', selectedCompanyData);
//     alert(`Successfully saved ${selectedCompanyData.length} companies to your contacts!`);
//   };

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

//   // Apply filters function
//   const handleApplyFilters = (newFilters) => {
//     console.log('Applying filters:', newFilters);
//     setFilters(newFilters);
//     setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page
//     handleSearch(newFilters);
//   };

//   // Clear all filters function
//   const handleClearAllFilters = () => {
//     const resetFilters = Object.keys(filters).reduce((acc, key) => {
//       acc[key] = Array.isArray(filters[key]) ? [] : '';
//       return acc;
//     }, {});
    
//     console.log('Clearing all filters');
//     setFilters(resetFilters);
//     setActiveFilters([]);
//     setSearchQuery('');
//     setHasSearched(false);
//     setSearchResults([]);
//     setPagination(prev => ({ ...prev, page: 1, total: 0, totalPages: 0 }));
//   };

//   // Remove individual filter
//   const removeFilter = (filterKey) => {
//     console.log('Removing filter:', filterKey);
//     const newFilters = { ...filters, [filterKey]: Array.isArray(filters[filterKey]) ? [] : '' };
//     setFilters(newFilters);
//     setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page
//     handleSearch(newFilters);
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

//   const handleToggleColumn = (columnKey) => {
//     setVisibleColumns(prev => 
//       prev.includes(columnKey)
//         ? prev.filter(col => col !== columnKey)
//         : [...prev, columnKey]
//     );
//   };

//   const canScrollLeft = scrollPosition > 0;
//   const canScrollRight = scrollPosition < 1000;

//   const SocialMediaIcons = ({ company }) => (
//     <div className="flex items-center gap-2">
//       {company.company_linkedin_url && (
//         <a 
//           href={company.company_linkedin_url.startsWith('http') ? company.company_linkedin_url : `https://${company.company_linkedin_url}`} 
//           target="_blank" 
//           rel="noopener noreferrer" 
//           className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200" 
//           title="LinkedIn"
//         >
//           <LinkedInIcon size={14} />
//         </a>
//       )}
//     </div>
//   );

//   const getColumnClass = (columnKey) => {
//     const baseClass = "px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300";
    
//     if (columnKey === 'company_info') {
//       return `${baseClass} sticky left-[50px] bg-gray-50 z-20 min-w-[200px]`;
//     }
    
//     return baseClass;
//   };

//   const renderTableCell = (company, columnKey) => {
//     switch (columnKey) {
//       case 'company_info':
//         return (
//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">
//               {company.company_name?.charAt(0)?.toUpperCase() || 'C'}
//             </div>
//             <div className="flex-1 min-w-0">
//               <div className="font-semibold text-gray-900 truncate">
//                 {company.company_name}
//               </div>
//               {company.website && (
//                 <a 
//                   href={company.website.startsWith('http') ? company.website : `https://${company.website}`} 
//                   target="_blank" 
//                   rel="noopener noreferrer" 
//                   className="text-blue-600 hover:underline text-sm truncate block"
//                 >
//                   {company.website}
//                 </a>
//               )}
//             </div>
//           </div>
//         );
      
//       case 'industry':
//         return <span className="text-sm text-gray-600">{company.industry}</span>;
      
//       case 'location':
//         return <span className="text-sm text-gray-600">{company.company_city}, {company.company_state}</span>;
      
//       case 'employees':
//         return <span className="text-sm font-semibold text-gray-900">{company.actual_employee_size}</span>;
      
//       case 'founded':
//         return <span className="text-sm text-gray-600">{company.founded_year}</span>;
      
//       case 'company_city':
//         return <span className="text-sm text-gray-600">{company.company_city}</span>;
      
//       case 'company_state':
//         return <span className="text-sm text-gray-600">{company.company_state}</span>;
      
//       case 'company_postal_code':
//         return <span className="text-sm text-gray-600">{company.company_postal_code}</span>;
      
//       case 'company_country':
//         return <span className="text-sm text-gray-600">{company.company_country}</span>;
      
//       case 'company_linkedin_url':
//         return company.company_linkedin_url ? (
//           <a 
//             href={company.company_linkedin_url.startsWith('http') ? company.company_linkedin_url : `https://${company.company_linkedin_url}`} 
//             target="_blank" 
//             rel="noopener noreferrer" 
//             className="text-blue-600 hover:underline text-sm truncate block"
//           >
//             {company.company_linkedin_url}
//           </a>
//         ) : <span className="text-sm text-gray-400">-</span>;
      
//       case 'number_of_locations':
//         return <span className="text-sm text-gray-600">{company.number_of_locations}</span>;
      
//       case 'sic_codes':
//         return <span className="text-sm text-gray-600">{company.sic_codes}</span>;
      
//       case 'naics':
//         return <span className="text-sm text-gray-600">{company.naics}</span>;
      
//       case 'hq':
//         return <span className="text-sm text-gray-600">{company.hq}</span>;
      
//       case 'associated_websites':
//         return <span className="text-sm text-gray-600">{company.associated_websites}</span>;
      
//       case 'associated_names':
//         return <span className="text-sm text-gray-600">{company.associated_names}</span>;
      
//       case 'technology_spent':
//         return <span className="text-sm text-gray-600">{company.technology_spent}</span>;
      
//       case 'web_technology_spent':
//         return <span className="text-sm text-gray-600">{company.web_technology_spent}</span>;
      
//       case 'tech_stack':
//         return <span className="text-sm text-gray-600">{company.tech_stack}</span>;
      
//       case 'ownership_type':
//         return <span className="text-sm text-gray-600">{company.ownership_type}</span>;
      
//       case 'last_updated':
//         return <span className="text-sm text-gray-600">{company.last_updated}</span>;
      
//       case 'product_based':
//         return <span className="text-sm text-gray-600">{company.product_based}</span>;
      
//       case 'industry_served':
//         return <span className="text-sm text-gray-600">{company.industry_served}</span>;
      
//       case 'specialization':
//         return <span className="text-sm text-gray-600">{company.specialization}</span>;
      
//       case 'linkedin_employees':
//         return <span className="text-sm text-gray-600">{company.linkedin_employees}</span>;
      
//       case 'actual_employee_size':
//         return <span className="text-sm text-gray-600">{company.actual_employee_size}</span>;
      
//       case 'actions':
//         return (
//           <div className="flex items-center gap-1">
//             <button className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200">
//               <Eye size={14} />
//             </button>
//             <button className="p-1.5 bg-green-50 text-green-600 rounded hover:bg-green-100 transition border border-green-200">
//               <Bookmark size={14} />
//             </button>
//             <SocialMediaIcons company={company} />
//           </div>
//         );
      
//       default:
//         return <span className="text-sm text-gray-600">-</span>;
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
//       <ExportModal
//         isOpen={showExportModal}
//         onClose={() => setShowExportModal(false)}
//         selectedCount={selectedCompanies.size}
//         type="companies"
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
//           <h1 className="text-lg font-semibold text-gray-800">Company Search</h1>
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
//               <CompanySearchFilters 
//                 filters={filters}
//                 setFilters={setFilters}
//                 onApplyFilters={(newFilters) => {
//                   handleApplyFilters(newFilters);
//                   setShowFilters(false);
//                 }}
//                 onClearAll={handleClearAllFilters}
//               />
//             </div>
//           </div>
//         )}

//         {/* Left Sidebar Filters - Desktop */}
//         <div className="w-full lg:w-80 bg-white border-b lg:border-r border-gray-200 p-4 lg:block lg:overflow-y-auto lg:h-[calc(100vh-2rem)] lg:sticky lg:top-0">
//           <div className="lg:sticky lg:top-4">
//             <CompanySearchFilters 
//               filters={filters}
//               setFilters={setFilters}
//               onApplyFilters={handleApplyFilters}
//               onClearAll={handleClearAllFilters}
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
//                   <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                     Company Search
//                   </h1>
//                   <p className="text-gray-600">
//                     Discover companies that match your investment criteria
//                   </p>
//                 </div>
                
//                 {/* Main Search Bar */}
//                 <div className="flex-1 max-w-2xl">
//                   <div className="relative">
//                     <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
//                     <input
//                       type="text"
//                       placeholder="Search companies by name, industry, location..."
//                       value={searchQuery}
//                       onChange={(e) => setSearchQuery(e.target.value)}
//                       onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
//                       className="w-full pl-10 pr-32 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm"
//                     />
//                     <button
//                       onClick={() => handleSearch()}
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
//                         {filter.label}: {filter.value}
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
//                     onClick={handleClearAllFilters}
//                     className="text-sm text-gray-600 hover:text-gray-800 transition px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50"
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
//                     onToggleColumn={handleToggleColumn}
//                     visibleColumns={visibleColumns}
//                     availableColumns={availableColumns}
//                   >
//                     <table id="company-table" className="w-full min-w-max">
//                       <thead>
//                         <tr className="bg-gray-50 border-b border-gray-300">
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
//                         {searchResults.map((company) => (
//                           <tr 
//                             key={company.id} 
//                             className={`hover:bg-gray-50 transition-colors ${
//                               selectedCompanies.has(company.id) ? 'bg-blue-50' : ''
//                             }`}
//                           >
//                             <td className="px-3 py-2 border-r border-gray-300 sticky left-0 bg-white z-10">
//                               <input
//                                 type="checkbox"
//                                 checked={selectedCompanies.has(company.id)}
//                                 onChange={() => handleSelectCompany(company.id)}
//                                 className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                               />
//                             </td>
//                             {availableColumns
//                               .filter(column => visibleColumns.includes(column.key))
//                               .map(column => (
//                                 <td key={column.key} className="px-3 py-2 border-r border-gray-300 text-sm">
//                                   {renderTableCell(company, column.key)}
//                                 </td>
//                               ))
//                             }
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </ScrollableTable>
//                 </div>

//                 {/* Pagination */}
//                 {pagination.totalPages > 1 && (
//                   <div className="flex items-center justify-between bg-white px-4 py-3 rounded-lg border border-gray-300">
//                     <div className="text-sm text-gray-700">
//                       Showing page {pagination.page} of {pagination.totalPages} • {pagination.total} total companies
//                     </div>
//                     <div className="flex gap-2">
//                       <button
//                         onClick={() => {
//                           setPagination(prev => ({ ...prev, page: prev.page - 1 }));
//                           handleSearch();
//                         }}
//                         disabled={pagination.page <= 1}
//                         className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                       >
//                         Previous
//                       </button>
//                       <button
//                         onClick={() => {
//                           setPagination(prev => ({ ...prev, page: prev.page + 1 }));
//                           handleSearch();
//                         }}
//                         disabled={pagination.page >= pagination.totalPages}
//                         className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                       >
//                         Next
//                       </button>
//                     </div>
//                   </div>
//                 )}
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
//                   onClick={handleClearAllFilters}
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
//                   Use the search bar and filters to find companies that match your criteria
//                 </p>
//                 <button 
//                   onClick={() => handleSearch()}
//                   className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition text-base font-medium shadow-lg shadow-blue-500/25"
//                 >
//                   Explore All Companies
//                 </button>
//               </div>
//             )}

//             {isSearching && (
//               <div className="bg-white rounded-2xl border border-gray-200 p-12 shadow-sm">
//                 <div className="flex flex-col items-center justify-center">
//                   <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
//                   <h3 className="text-lg font-semibold text-gray-900">Searching companies...</h3>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CompanySearch;


// import  { useState,  useRef } from 'react';
// import { 
//   Search,  
//   Building2, 
//   Filter,
//   X,
//   Eye,
//   Bookmark,
//   Menu,
 
 
// } from 'lucide-react';
// import ExportModal from '../../components/companysearch/ExportModal';
// import EnhancedFilterDropdown from "../../components/companysearch/EnhancedFilterDropdown"
// import CompanySearchFilters from '../../components/companysearch/CompanySearchFilters';
// import ColumnSelector from '../../components/companysearch/ColumnSelector';


// // Main Company Search Component
// const CompanySearch = () => {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [filters, setFilters] = useState({
//     company_name: '',
//     website: '',
//     hq: '',
//     industry: [],
//     sub_industry: [],
//     industry_served: [],
//     specialization: [],
//     sic_codes: [],
//     naics: [],
//     linkedin_employees_min: '',
//     linkedin_employees_max: '',
//     employee_size_min: '',
//     employee_size_max: '',
//     ownership_type: [],
//     product_based: '',
//     founded_year_min: '',
//     founded_year_max: '',
//     company_country: [],
//     company_state: [],
//     company_city: '',
//     company_postal_code: '',
//     locations_details: '',
//     company_linkedin_url: '',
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
//   const [showExportModal, setShowExportModal] = useState(false);
//   const [exportCount, setExportCount] = useState(0);
//   const [visibleColumns, setVisibleColumns] = useState([
//     'company_info', 'industry', 'location', 'employees', 'founded', 'actions'
//   ]);

//   const availableColumns = [
//     { key: 'company_info', label: 'Company Info' },
//     { key: 'industry', label: 'Industry' },
//     { key: 'location', label: 'Location' },
//     { key: 'employees', label: 'Employees' },
//     { key: 'founded', label: 'Founded' },
//     { key: 'company_city', label: 'Company City' },
//     { key: 'company_state', label: 'Company State' },
//     { key: 'company_postal_code', label: 'Company Postal Code' },
//     { key: 'company_country', label: 'Company Country' },
//     { key: 'company_linkedin_url', label: 'LinkedIn URL' },
//     { key: 'number_of_locations', label: 'Number of Locations' },
//     { key: 'sic_codes', label: 'SIC Codes' },
//     { key: 'naics', label: 'NAICS' },
//     { key: 'hq', label: 'HQ' },
//     { key: 'associated_websites', label: 'Associated Websites' },
//     { key: 'associated_names', label: 'Associated Names' },
//     { key: 'technology_spent', label: 'Technology Spent' },
//     { key: 'web_technology_spent', label: 'Web Technology Spent' },
//     { key: 'tech_stack', label: 'Tech Stack' },
//     { key: 'ownership_type', label: 'Public/Private/Gov' },
//     { key: 'last_updated', label: 'Last Updated' },
//     { key: 'product_based', label: 'Product Based' },
//     { key: 'industry_served', label: 'Industry Served' },
//     { key: 'specialization', label: 'Specialization' },
//     { key: 'linkedin_employees', label: 'LinkedIn Employees' },
//     { key: 'actual_employee_size', label: 'Actual Employee Size' },
//     { key: 'actions', label: 'Actions' }
//   ];

//   // Dummy data for companies
//   const dummyCompanies = [
//     {
//       id: 1,
//       company_name: 'TechCorp Solutions',
//       website: 'techcorp.com',
//       hq: 'San Francisco, CA',
//       sub_industry: 'Software Development',
//       industry: 'Technology',
//       founded_year: '2015',
//       company_city: 'San Francisco',
//       company_state: 'California',
//       company_postal_code: '94105',
//       company_country: 'United States',
//       company_linkedin_url: 'linkedin.com/company/techcorp',
//       number_of_locations: 5,
//       locations_details: 'SF, NY, Austin, Seattle, Boston',
//       sic_codes: '7372',
//       naics: '541511',
//       ownership_type: 'Private',
//       last_updated: '2024-01-15',
//       product_based: 'Yes',
//       industry_served: 'B2B Enterprise',
//       specialization: 'Cloud Computing',
//       linkedin_employees: '250',
//       actual_employee_size: '245',
//       technology_spent: '$2.5M',
//       web_technology_spent: '$500K',
//       tech_stack: 'React, Node.js, AWS',
//       associated_websites: 'techcorp.io, techcorp.ai',
//       associated_names: 'TechCorp, TechCorp Inc'
//     },
//     {
//       id: 2,
//       company_name: 'HealthTech Innovations',
//       website: 'healthtech.com',
//       hq: 'Boston, MA',
//       sub_industry: 'Medical Devices',
//       industry: 'Healthcare',
//       founded_year: '2018',
//       company_city: 'Boston',
//       company_state: 'Massachusetts',
//       company_postal_code: '02108',
//       company_country: 'United States',
//       company_linkedin_url: 'linkedin.com/company/healthtech',
//       number_of_locations: 3,
//       locations_details: 'Boston, San Diego, Raleigh',
//       sic_codes: '3841',
//       naics: '339112',
//       ownership_type: 'Public',
//       last_updated: '2024-01-10',
//       product_based: 'Yes',
//       industry_served: 'Healthcare',
//       specialization: 'Medical Imaging',
//       linkedin_employees: '180',
//       actual_employee_size: '175',
//       technology_spent: '$1.8M',
//       web_technology_spent: '$300K',
//       tech_stack: 'Python, TensorFlow, Azure',
//       associated_websites: 'healthtech.ai',
//       associated_names: 'HealthTech, HT Innovations'
//     }
//   ];

//   const handleSearch = async () => {
//     setIsSearching(true);
//     setHasSearched(true);
    
//     try {
//       setTimeout(() => {
//         setSearchResults(dummyCompanies);
//         setIsSearching(false);
//         setSelectedCompanies(new Set());
//         setSelectAll(false);
//         window.scrollTo({ top: 0, behavior: 'smooth' });
//       }, 1500);
      
//     } catch (error) {
//       console.error('Error searching companies:', error);
//       setSearchResults([]);
//       setIsSearching(false);
//     }
//   };

//   const handleExport = async (fileName, includeHeaders) => {
//     const selectedCompanyData = searchResults.filter(company => 
//       selectedCompanies.has(company.id)
//     );

//     if (selectedCompanyData.length === 0) {
//       alert('No data to export');
//       return;
//     }

//     console.log('Exporting data:', {
//       fileName,
//       includeHeaders,
//       data: selectedCompanyData
//     });

//     // Simulate export success
//     alert(`Successfully exported ${selectedCompanyData.length} companies to ${fileName}`);
//     setShowExportModal(false);
//     setSelectedCompanies(new Set());
//     setSelectAll(false);
//   };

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

//   const handleSaveSelected = () => {
//     const selectedCompanyData = searchResults.filter(company => 
//       selectedCompanies.has(company.id)
//     );
    
//     console.log('Saving selected companies:', selectedCompanyData);
//     alert(`Successfully saved ${selectedCompanyData.length} companies to your contacts!`);
//   };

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

//   const handleToggleColumn = (columnKey) => {
//     setVisibleColumns(prev => 
//       prev.includes(columnKey)
//         ? prev.filter(col => col !== columnKey)
//         : [...prev, columnKey]
//     );
//   };

//   const canScrollLeft = scrollPosition > 0;
//   const canScrollRight = scrollPosition < 1000;

//   const SocialMediaIcons = ({ company }) => (
//     <div className="flex items-center gap-2">
//       {company.company_linkedin_url && (
//         <a href={`https://${company.company_linkedin_url}`} target="_blank" rel="noopener noreferrer" 
//            className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200" title="LinkedIn">
//           <LinkedInIcon size={14} />
//         </a>
//       )}
//     </div>
//   );

//   const getColumnClass = (columnKey) => {
//     const baseClass = "px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300";
    
//     if (columnKey === 'company_info') {
//       return `${baseClass} sticky left-[50px] bg-gray-50 z-20 min-w-[200px]`;
//     }
    
//     return baseClass;
//   };

//   const renderTableCell = (company, columnKey) => {
//     switch (columnKey) {
//       case 'company_info':
//         return (
//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">
//               {company.website?.split('.')[0]?.charAt(0)?.toUpperCase() || 'C'}
//             </div>
//             <div className="flex-1 min-w-0">
//               <div className="font-semibold text-gray-900 truncate">
//                 {company.company_name}
//               </div>
//               <a href={`https://${company.website}`} target="_blank" rel="noopener noreferrer" 
//                  className="text-blue-600 hover:underline text-sm truncate block">
//                 {company.website}
//               </a>
//             </div>
//           </div>
//         );
      
//       case 'industry':
//         return <span className="text-sm text-gray-600">{company.industry}</span>;
      
//       case 'location':
//         return <span className="text-sm text-gray-600">{company.company_city}, {company.company_state}</span>;
      
//       case 'employees':
//         return <span className="text-sm font-semibold text-gray-900">{company.actual_employee_size}</span>;
      
//       case 'founded':
//         return <span className="text-sm text-gray-600">{company.founded_year}</span>;
      
//       case 'company_city':
//         return <span className="text-sm text-gray-600">{company.company_city}</span>;
      
//       case 'company_state':
//         return <span className="text-sm text-gray-600">{company.company_state}</span>;
      
//       case 'company_postal_code':
//         return <span className="text-sm text-gray-600">{company.company_postal_code}</span>;
      
//       case 'company_country':
//         return <span className="text-sm text-gray-600">{company.company_country}</span>;
      
//       case 'company_linkedin_url':
//         return (
//           <a href={`https://${company.company_linkedin_url}`} target="_blank" rel="noopener noreferrer" 
//              className="text-blue-600 hover:underline text-sm truncate block">
//             {company.company_linkedin_url}
//           </a>
//         );
      
//       case 'number_of_locations':
//         return <span className="text-sm text-gray-600">{company.number_of_locations}</span>;
      
//       case 'sic_codes':
//         return <span className="text-sm text-gray-600">{company.sic_codes}</span>;
      
//       case 'naics':
//         return <span className="text-sm text-gray-600">{company.naics}</span>;
      
//       case 'hq':
//         return <span className="text-sm text-gray-600">{company.hq}</span>;
      
//       case 'associated_websites':
//         return <span className="text-sm text-gray-600">{company.associated_websites}</span>;
      
//       case 'associated_names':
//         return <span className="text-sm text-gray-600">{company.associated_names}</span>;
      
//       case 'technology_spent':
//         return <span className="text-sm text-gray-600">{company.technology_spent}</span>;
      
//       case 'web_technology_spent':
//         return <span className="text-sm text-gray-600">{company.web_technology_spent}</span>;
      
//       case 'tech_stack':
//         return <span className="text-sm text-gray-600">{company.tech_stack}</span>;
      
//       case 'ownership_type':
//         return <span className="text-sm text-gray-600">{company.ownership_type}</span>;
      
//       case 'last_updated':
//         return <span className="text-sm text-gray-600">{company.last_updated}</span>;
      
//       case 'product_based':
//         return <span className="text-sm text-gray-600">{company.product_based}</span>;
      
//       case 'industry_served':
//         return <span className="text-sm text-gray-600">{company.industry_served}</span>;
      
//       case 'specialization':
//         return <span className="text-sm text-gray-600">{company.specialization}</span>;
      
//       case 'linkedin_employees':
//         return <span className="text-sm text-gray-600">{company.linkedin_employees}</span>;
      
//       case 'actual_employee_size':
//         return <span className="text-sm text-gray-600">{company.actual_employee_size}</span>;
      
//       case 'actions':
//         return (
//           <div className="flex items-center gap-1">
//             <button className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200">
//               <Eye size={14} />
//             </button>
//             <button className="p-1.5 bg-green-50 text-green-600 rounded hover:bg-green-100 transition border border-green-200">
//               <Bookmark size={14} />
//             </button>
//             <SocialMediaIcons company={company} />
//           </div>
//         );
      
//       default:
//         return <span className="text-sm text-gray-600">-</span>;
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
//       <ExportModal
//         isOpen={showExportModal}
//         onClose={() => setShowExportModal(false)}
//         selectedCount={selectedCompanies.size}
//         type="companies"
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
//           <h1 className="text-lg font-semibold text-gray-800">Company Search</h1>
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
//         <div className="w-full lg:w-80 bg-white border-b lg:border-r border-gray-200 p-4 lg:block lg:overflow-y-auto lg:h-[calc(100vh-2rem)] lg:sticky lg:top-0">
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
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//                 <div className="flex-1 text-left">
//                   <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                     Company Search
//                   </h1>
//                   <p className="text-gray-600">
//                     Discover companies that match your investment criteria
//                   </p>
//                 </div>
                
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
//             {/* Results */}
//             {searchResults.length > 0 && (
//               <div className="space-y-6">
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
//                     onToggleColumn={handleToggleColumn}
//                     visibleColumns={visibleColumns}
//                     availableColumns={availableColumns}
//                   >
//                     <table id="company-table" className="w-full min-w-max">
//                       <thead>
//                         <tr className="bg-gray-50 border-b border-gray-300">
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
//                         {searchResults.map((company) => (
//                           <tr 
//                             key={company.id} 
//                             className={`hover:bg-gray-50 transition-colors ${
//                               selectedCompanies.has(company.id) ? 'bg-blue-50' : ''
//                             }`}
//                           >
//                             <td className="px-3 py-2 border-r border-gray-300 sticky left-0 bg-white z-10">
//                               <input
//                                 type="checkbox"
//                                 checked={selectedCompanies.has(company.id)}
//                                 onChange={() => handleSelectCompany(company.id)}
//                                 className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                               />
//                             </td>
//                             {availableColumns
//                               .filter(column => visibleColumns.includes(column.key))
//                               .map(column => (
//                                 <td key={column.key} className="px-3 py-2 border-r border-gray-300 text-sm">
//                                   {renderTableCell(company, column.key)}
//                                 </td>
//                               ))
//                             }
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </ScrollableTable>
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
//                   Use the search bar and filters to find companies that match your criteria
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
//                 <div className="flex flex-col items-center justify-center">
//                   <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
//                   <h3 className="text-lg font-semibold text-gray-900">Searching companies...</h3>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CompanySearch;