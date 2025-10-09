import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, ChevronDown, Filter, Building2, Users, X, 
  Bookmark, Download, Eye, Share2, Mail, ChevronLeft, 
  ChevronRight, Menu, Check, CheckCircle, Map, Globe2,
  BarChart2, Tag, Database, Shield, MapPinned, FileText,
  Linkedin, Twitter, Facebook, BriefcaseIcon, Award, Calendar,
  UserCheck, Clock, BarChart
} from 'lucide-react';

// Enhanced Filter Dropdown Component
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

// Enhanced Company Search Filters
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

        <CollapsibleFilterSection
          title="Company Type & Ownership"
          icon={Building2}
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

        <CollapsibleFilterSection
          title="Social Media Presence"
          icon={Linkedin}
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

// Enhanced People Search Filters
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

export { CompanySearchFilters, PeopleSearchFilters };