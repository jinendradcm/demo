import { useState, useEffect, useRef } from "react";
import {
  Filter,
  Building2,
  Users,
  BarChart2,
  Building,
  Shield,
  MapPin,
  Globe2,
  Map,
  Link2,
  FileText,
  Database,
  Tag,
} from "lucide-react";
import CollapsibleFilterSection from "./CollapsibleFilter";
import EnhancedFilterDropdown from "./EnhancedFilterDropdown";

const CompanySearchFilters = ({ filters, setFilters, onApplyFilters }) => {
  // Sync localFilters with parent filters
  const [localFilters, setLocalFilters] = useState(filters);

  // Update localFilters when parent filters change
  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  // All sections start collapsed for consistent UX
  const [openSections, setOpenSections] = useState({
    basicInfo: false,
    industry: false,
    sizeScale: false,
    companyType: false,
    geography: false,
    socialMedia: false,
    associatedInfo: false,
  });

  // Active dropdown (only one open at a time)
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Handle section toggle
  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Handle dropdown toggle
  const handleToggleDropdown = (id) => {
    setActiveDropdown((prev) => (prev === id ? null : id));
  };

  // Close dropdown on outside click
  const dropdownRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const updateFilter = (key, value) => {
    setLocalFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleApply = () => {
    setFilters(localFilters);
    onApplyFilters(localFilters);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    const resetFilters = {
      company_name: "",
      website: "",
      hq: "",
      industry: [],
      sub_industry: [],
      ownership_type: [],
      linkedin_employees_min: "",
      linkedin_employees_max: "",
      employee_size_min: "",
      employee_size_max: "",
      founded_year_min: "",
      founded_year_max: "",
      company_country: [],
      company_state: [],
      company_city: "",
      company_linkedin_url: "",
      associated_names: "",
      associated_websites: "",
    };
    setLocalFilters(resetFilters);
    setFilters(resetFilters);
    onApplyFilters(resetFilters);
    setActiveDropdown(null);
  };

  // Filter options
  const industries = [
    "Technology",
    "Healthcare",
    "Finance",
    "Manufacturing",
    "Retail",
    "Education",
    "Real Estate",
    "Energy",
    "Transportation",
  ];

  const subIndustries = [
    "Software Development",
    "Hardware Manufacturing",
    "IT Services",
    "Cloud Computing",
    "Digital Marketing",
    "Medical Devices",
    "Insurance",
    "Investment Banking",
  ];

  const ownershipTypes = [
    "Public",
    "Private",
    "Non-profit",
    "Partnership",
    "Sole Proprietorship",
    "LLC",
    "Corporation",
    "Startup",
  ];

  const countries = [
    "United States",
    "Canada",
    "United Kingdom",
    "Germany",
    "France",
    "Australia",
    "Japan",
    "China",
    "India",
  ];

  const states = [
    "California",
    "New York",
    "Texas",
    "Florida",
    "Illinois",
    "Washington",
    "Massachusetts",
    "Georgia",
  ];

  const employeeRanges = [
    "1-10",
    "11-50",
    "51-200",
    "201-500",
    "501-1000",
    "1001-5000",
    "5000+",
  ];

  return (
    <div className="space-y-4" ref={dropdownRef}>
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
        {/* === BASIC INFO === */}
        <CollapsibleFilterSection
          title="Basic Info"
          icon={Building2}
          isOpen={openSections.basicInfo}
          onToggle={() => toggleSection("basicInfo")}
          color="blue"
        >
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">
                Company Name
              </label>
              <input
                type="text"
                placeholder="Enter company name"
                value={localFilters.company_name || ""}
                onChange={(e) => updateFilter("company_name", e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">
                Website
              </label>
              <input
                type="text"
                placeholder="e.g., company.com"
                value={localFilters.website || ""}
                onChange={(e) => updateFilter("website", e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">
                HQ Location
              </label>
              <input
                type="text"
                placeholder="Headquarters location"
                value={localFilters.hq || ""}
                onChange={(e) => updateFilter("hq", e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
          </div>
        </CollapsibleFilterSection>

        {/* === INDUSTRY === */}
        <CollapsibleFilterSection
          title="Industry"
          icon={BarChart2}
          isOpen={openSections.industry}
          onToggle={() => toggleSection("industry")}
          color="green"
        >
          <div className="space-y-3">
            <EnhancedFilterDropdown
              title="Industry"
              options={industries}
              value={localFilters.industry || []}
              onChange={(value) => updateFilter("industry", value)}
              icon={Building2}
              color="green"
              searchable
              isMulti
              isOpen={activeDropdown === "industry"}
              onToggle={() => handleToggleDropdown("industry")}
            />
            <EnhancedFilterDropdown
              title="Sub Industry"
              options={subIndustries}
              value={localFilters.sub_industry || []}
              onChange={(value) => updateFilter("sub_industry", value)}
              icon={Tag}
              color="green"
              searchable
              isMulti
              isOpen={activeDropdown === "sub_industry"}
              onToggle={() => handleToggleDropdown("sub_industry")}
            />
          </div>
        </CollapsibleFilterSection>

        {/* === SIZE & SCALE === */}
        <CollapsibleFilterSection
          title="Size & Scale"
          icon={Users}
          isOpen={openSections.sizeScale}
          onToggle={() => toggleSection("sizeScale")}
          color="purple"
        >
          <div className="space-y-3">
            <EnhancedFilterDropdown
              title="Employee Range"
              options={employeeRanges}
              value={localFilters.linkedin_employees_min || ""}
              onChange={(value) => updateFilter("linkedin_employees_min", value)}
              icon={Database}
              color="purple"
              isOpen={activeDropdown === "employee_range"}
              onToggle={() => handleToggleDropdown("employee_range")}
            />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">
                  Employees Min
                </label>
                <input
                  type="number"
                  placeholder="Min"
                  value={localFilters.employee_size_min || ""}
                  onChange={(e) =>
                    updateFilter("employee_size_min", e.target.value)
                  }
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">
                  Employees Max
                </label>
                <input
                  type="number"
                  placeholder="Max"
                  value={localFilters.employee_size_max || ""}
                  onChange={(e) =>
                    updateFilter("employee_size_max", e.target.value)
                  }
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 bg-white"
                />
              </div>
            </div>
          </div>
        </CollapsibleFilterSection>

        {/* === COMPANY TYPE === */}
        <CollapsibleFilterSection
          title="Company Type & Ownership"
          icon={Building}
          isOpen={openSections.companyType}
          onToggle={() => toggleSection("companyType")}
          color="orange"
        >
          <div className="space-y-3">
            <EnhancedFilterDropdown
              title="Ownership Type"
              options={ownershipTypes}
              value={localFilters.ownership_type || []}
              onChange={(value) => updateFilter("ownership_type", value)}
              icon={Shield}
              color="orange"
              isMulti
              isOpen={activeDropdown === "ownership_type"}
              onToggle={() => handleToggleDropdown("ownership_type")}
            />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">
                  Founded Year Min
                </label>
                <input
                  type="number"
                  placeholder="e.g., 2000"
                  value={localFilters.founded_year_min || ""}
                  onChange={(e) =>
                    updateFilter("founded_year_min", e.target.value)
                  }
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-2 block">
                  Founded Year Max
                </label>
                <input
                  type="number"
                  placeholder="e.g., 2023"
                  value={localFilters.founded_year_max || ""}
                  onChange={(e) =>
                    updateFilter("founded_year_max", e.target.value)
                  }
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 bg-white"
                />
              </div>
            </div>
          </div>
        </CollapsibleFilterSection>

        {/* === GEOGRAPHY === */}
        <CollapsibleFilterSection
          title="Geography"
          icon={MapPin}
          isOpen={openSections.geography}
          onToggle={() => toggleSection("geography")}
          color="cyan"
        >
          <div className="space-y-3">
            <EnhancedFilterDropdown
              title="Country"
              options={countries}
              value={localFilters.company_country || []}
              onChange={(value) => updateFilter("company_country", value)}
              icon={Globe2}
              color="cyan"
              searchable
              isMulti
              isOpen={activeDropdown === "company_country"}
              onToggle={() => handleToggleDropdown("company_country")}
            />
            <EnhancedFilterDropdown
              title="State"
              options={states}
              value={localFilters.company_state || []}
              onChange={(value) => updateFilter("company_state", value)}
              icon={Map}
              color="cyan"
              searchable
              isMulti
              isOpen={activeDropdown === "company_state"}
              onToggle={() => handleToggleDropdown("company_state")}
            />
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">
                City
              </label>
              <input
                type="text"
                placeholder="Enter city"
                value={localFilters.company_city || ""}
                onChange={(e) =>
                  updateFilter("company_city", e.target.value)
                }
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
          </div>
        </CollapsibleFilterSection>

        {/* === SOCIAL MEDIA === */}
        <CollapsibleFilterSection
          title="Social Media Presence"
          icon={Link2}
          isOpen={openSections.socialMedia}
          onToggle={() => toggleSection("socialMedia")}
          color="blue"
        >
          <div>
            <label className="text-xs font-semibold text-gray-700 mb-2 block">
              LinkedIn URL
            </label>
            <input
              type="text"
              placeholder="LinkedIn company page URL"
              value={localFilters.company_linkedin_url || ""}
              onChange={(e) =>
                updateFilter("company_linkedin_url", e.target.value)
              }
              className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 bg-white"
            />
          </div>
        </CollapsibleFilterSection>

        {/* === ASSOCIATED INFO === */}
        <CollapsibleFilterSection
          title="Associated Info"
          icon={FileText}
          isOpen={openSections.associatedInfo}
          onToggle={() => toggleSection("associatedInfo")}
          color="purple"
        >
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">
                Associated Names
              </label>
              <input
                type="text"
                placeholder="Other company names"
                value={localFilters.associated_names || ""}
                onChange={(e) =>
                  updateFilter("associated_names", e.target.value)
                }
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">
                Associated Websites
              </label>
              <input
                type="text"
                placeholder="Other company websites"
                value={localFilters.associated_websites || ""}
                onChange={(e) =>
                  updateFilter("associated_websites", e.target.value)
                }
                className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 bg-white"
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

export default CompanySearchFilters;