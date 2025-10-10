import  { useState,  useRef } from 'react';
import { 
  Search,  
  Building2, 
  Filter,
  X,
  Eye,
  Bookmark,
  Menu,
 
 
} from 'lucide-react';
import ExportModal from '../../components/companysearch/ExportModal';
import EnhancedFilterDropdown from "../../components/companysearch/EnhancedFilterDropdown"
import CompanySearchFilters from '../../components/companysearch/CompanySearchFilters';
import ColumnSelector from '../../components/companysearch/ColumnSelector';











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
        <a href={`https://${company.company_linkedin_url}`} target="_blank" rel="noopener noreferrer" 
           className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition border border-blue-200" title="LinkedIn">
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
        return (
          <a href={`https://${company.company_linkedin_url}`} target="_blank" rel="noopener noreferrer" 
             className="text-blue-600 hover:underline text-sm truncate block">
            {company.company_linkedin_url}
          </a>
        );
      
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