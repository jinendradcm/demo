import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  ChevronDown,
  Database,
  MapPin,
  Hash,
  List,
  Building2,
  Users,
  Bookmark,
  Home,
  Tag,
  Download,
  Settings,
  LogOut,
  FileText,
  BarChart2,
  Plus,
  Filter,
  MoreHorizontal,
  Mail,
  Phone,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Edit,
  Trash2,
  Eye,
  Calendar,
  User,
  Briefcase,
  Globe,
  PhoneCall,
  MailIcon,
  Map,
  Star,
  TrendingUp,
  Target,
  Zap,
  CheckCircle,
  XCircle,
  MoreVertical,
  Save,
  Folder,
  FolderOpen,
  File,
  PieChart,
  BarChart,
  LineChart,
  HelpCircle,
  Shield,
  CreditCard,
  UserPlus,
  DownloadCloud,
  Upload,
  EyeOff,
  Share2,
  Copy,
  Archive,
  RefreshCw,
  Play,
  Pause,
  StopCircle,
  Calendar as CalendarIcon,
  Clock,
  AlertCircle,
  CheckSquare,
  Square,
  Filter as FilterIcon,
  SortAsc,
  SortDesc,
  Grid,
  Table,
  Layout,
  MoreHorizontal as MoreHorizontalIcon,
  GraduationCap,
  Briefcase as BriefcaseIcon,
  Award,
  Languages,
  Code,
  Eye as EyeIcon,
  Download as DownloadIcon,
  FileCode,
  BookOpen,
  Shield as ShieldIcon,
  CreditCard as CreditCardIcon,
  Menu,
  X,
  Check,
  Lock,
  Key,
  Database as DatabaseIcon,
  Monitor,
  Palette,
  Globe as GlobeIcon,
  Volume2,
  EyeOff as EyeOffIcon
} from 'lucide-react';

// Unified light color scheme
const colorScheme = {
  primary: "bg-gradient-to-br from-blue-50 to-blue-100",
  secondary: "bg-gradient-to-br from-purple-50 to-purple-100",
  success: "bg-gradient-to-br from-green-50 to-green-100",
  info: "bg-gradient-to-br from-cyan-50 to-cyan-100",
  warning: "bg-gradient-to-br from-yellow-100 to-yellow-200",
  light: "bg-gradient-to-br from-gray-100 to-gray-200"
};

// Enhanced Filter Dropdown Component with single open dropdown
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
  
  const colorSchemes = {
    blue: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      text: "text-blue-700",
      hover: "hover:bg-blue-100",
      active: "bg-blue-100"
    },
    green: {
      bg: "bg-green-50",
      border: "border-green-200",
      text: "text-green-700",
      hover: "hover:bg-green-100",
      active: "bg-green-100"
    },
    purple: {
      bg: "bg-purple-50",
      border: "border-purple-200",
      text: "text-purple-700",
      hover: "hover:bg-purple-100",
      active: "bg-purple-100"
    },
    orange: {
      bg: "bg-orange-50",
      border: "border-orange-200",
      text: "text-orange-700",
      hover: "hover:bg-orange-100",
      active: "bg-orange-100"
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

  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold text-gray-700 flex items-center gap-2">
        <Icon size={14} className={scheme.text} />
        {title}
      </label>
      <div className="relative">
        <button
          onClick={() => onToggle(dropdownId, !isOpen)}
          className={`w-full flex items-center justify-between px-3 py-2.5 ${scheme.bg} border ${scheme.border} rounded-xl text-sm text-gray-700 hover:shadow-sm transition-all duration-200`}
        >
          <span className="truncate">{selectedLabel}</span>
          <ChevronDown 
            size={16} 
            className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {isOpen && (
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-hidden">
            {searchable && (
              <div className="p-2 border-b border-gray-100">
                <div className="relative">
                  <Search size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={`Search ${title}...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>
            )}
            
            <div className="max-h-48 overflow-y-auto">
              {filteredOptions.map((option, index) => {
                const isSelected = isMulti 
                  ? value?.includes(option)
                  : value === option;
                
                return (
                  <div
                    key={index}
                    onClick={() => handleOptionClick(option)}
                    className={`flex items-center gap-3 px-3 py-2 text-sm cursor-pointer transition-all duration-150 ${
                      isSelected 
                        ? `${scheme.active} ${scheme.text} font-medium`
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {isMulti && (
                      <div className={`w-4 h-4 border rounded flex items-center justify-center ${
                        isSelected 
                          ? `bg-blue-500 border-blue-500 text-white`
                          : 'border-gray-300'
                      }`}>
                        {isSelected && <Check size={12} />}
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
              <div className="p-2 border-t border-gray-100 bg-gray-50">
                <button
                  onClick={() => {
                    onChange([]);
                    setSearchTerm('');
                  }}
                  className="w-full text-xs text-gray-600 hover:text-gray-800 py-1 transition"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Enhanced Company Search Filters with dropdown management
const CompanySearchFilters = ({ filters, setFilters, onApplyFilters }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [openDropdown, setOpenDropdown] = useState(null);

  // Enhanced filter options with more categories
  const industries = [
    'Technology', 'Healthcare', 'Finance', 'Manufacturing', 'Retail', 
    'Education', 'Real Estate', 'Energy', 'Transportation', 'Media & Entertainment',
    'Hospitality', 'Construction', 'Agriculture', 'Pharmaceuticals', 'Biotechnology',
    'E-commerce', 'SaaS', 'FinTech', 'HealthTech', 'EdTech', 'CleanTech'
  ];

  const employeeSizes = [
    '1-10', '11-50', '51-200', '201-500', '501-1000', 
    '1001-5000', '5001-10000', '10000+'
  ];

  const locations = [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France',
    'Australia', 'Japan', 'China', 'India', 'Brazil', 'Mexico',
    'Netherlands', 'Sweden', 'Singapore', 'United Arab Emirates',
    'Remote', 'Multiple Locations'
  ];

  const revenues = [
    'Less than $1M', '$1M - $10M', '$10M - $50M', '$50M - $100M',
    '$100M - $500M', '$500M - $1B', '$1B - $5B', '$5B+'
  ];

  const fundingStages = [
    'Bootstrapped', 'Pre-Seed', 'Seed', 'Series A', 'Series B',
    'Series C', 'Series D+', 'Public', 'Private Equity', 'Acquired'
  ];

  const techStacks = [
    'SaaS', 'AI/ML', 'FinTech', 'HealthTech', 'E-commerce',
    'Mobile', 'Enterprise', 'Cloud', 'Blockchain', 'IoT',
    'Cybersecurity', 'Data Analytics', 'Marketing Tech', 'HR Tech'
  ];

  const growthRates = [
    'Negative Growth', '0-10%', '10-25%', '25-50%', '50-100%', '100%+'
  ];

  const companyStages = [
    'Startup', 'Growth', 'Established', 'Enterprise', 'Public'
  ];

  const handleToggleDropdown = (dropdownId, isOpen) => {
    setOpenDropdown(isOpen ? dropdownId : null);
  };

  const updateFilter = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
  };

  const handleApply = () => {
    setFilters(localFilters);
    onApplyFilters(localFilters);
    setOpenDropdown(null);
  };

  const handleReset = () => {
    const resetFilters = {
      industry: '',
      employeeSize: '',
      location: '',
      revenue: '',
      fundingStage: '',
      techStack: [],
      growthRate: '',
      companyStage: '',
      foundedAfter: '',
      foundedBefore: ''
    };
    setLocalFilters(resetFilters);
    setFilters(resetFilters);
    setOpenDropdown(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Filter className="h-5 w-5 text-blue-600" />
          Filters
        </h3>
        <button
          onClick={handleReset}
          className="text-sm text-gray-600 hover:text-gray-800 transition"
        >
          Reset All
        </button>
      </div>

      <div className="space-y-6">
        <EnhancedFilterDropdown
          title="Industry"
          options={industries}
          value={localFilters.industry}
          onChange={(value) => updateFilter('industry', value)}
          icon={Building2}
          color="blue"
          searchable={true}
          isOpen={openDropdown === 'industry'}
          onToggle={handleToggleDropdown}
          dropdownId="industry"
        />

        <EnhancedFilterDropdown
          title="Employee Size"
          options={employeeSizes}
          value={localFilters.employeeSize}
          onChange={(value) => updateFilter('employeeSize', value)}
          icon={Users}
          color="green"
          isOpen={openDropdown === 'employeeSize'}
          onToggle={handleToggleDropdown}
          dropdownId="employeeSize"
        />

        <EnhancedFilterDropdown
          title="Location"
          options={locations}
          value={localFilters.location}
          onChange={(value) => updateFilter('location', value)}
          icon={MapPin}
          color="purple"
          searchable={true}
          isOpen={openDropdown === 'location'}
          onToggle={handleToggleDropdown}
          dropdownId="location"
        />

        <EnhancedFilterDropdown
          title="Annual Revenue"
          options={revenues}
          value={localFilters.revenue}
          onChange={(value) => updateFilter('revenue', value)}
          icon={BarChart2}
          color="orange"
          isOpen={openDropdown === 'revenue'}
          onToggle={handleToggleDropdown}
          dropdownId="revenue"
        />

        <EnhancedFilterDropdown
          title="Funding Stage"
          options={fundingStages}
          value={localFilters.fundingStage}
          onChange={(value) => updateFilter('fundingStage', value)}
          icon={TrendingUp}
          color="blue"
          isOpen={openDropdown === 'fundingStage'}
          onToggle={handleToggleDropdown}
          dropdownId="fundingStage"
        />

        <EnhancedFilterDropdown
          title="Technology Focus"
          options={techStacks}
          value={localFilters.techStack}
          onChange={(value) => updateFilter('techStack', value)}
          icon={Code}
          color="green"
          isMulti={true}
          isOpen={openDropdown === 'techStack'}
          onToggle={handleToggleDropdown}
          dropdownId="techStack"
        />

        <EnhancedFilterDropdown
          title="Growth Rate"
          options={growthRates}
          value={localFilters.growthRate}
          onChange={(value) => updateFilter('growthRate', value)}
          icon={Zap}
          color="purple"
          isOpen={openDropdown === 'growthRate'}
          onToggle={handleToggleDropdown}
          dropdownId="growthRate"
        />

        <EnhancedFilterDropdown
          title="Company Stage"
          options={companyStages}
          value={localFilters.companyStage}
          onChange={(value) => updateFilter('companyStage', value)}
          icon={Target}
          color="orange"
          isOpen={openDropdown === 'companyStage'}
          onToggle={handleToggleDropdown}
          dropdownId="companyStage"
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-gray-700 mb-2 block">
              Founded After
            </label>
            <input
              type="number"
              placeholder="Year"
              value={localFilters.foundedAfter}
              onChange={(e) => updateFilter('foundedAfter', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-700 mb-2 block">
              Founded Before
            </label>
            <input
              type="number"
              placeholder="Year"
              value={localFilters.foundedBefore}
              onChange={(e) => updateFilter('foundedBefore', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
            />
          </div>
        </div>
      </div>

      <button
        onClick={handleApply}
        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25"
      >
        <Filter size={16} />
        Apply Filters
      </button>
    </div>
  );
};

// Enhanced People Search Filters with dropdown management
const PeopleSearchFilters = ({ filters, setFilters, onApplyFilters }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [openDropdown, setOpenDropdown] = useState(null);

  // Enhanced people filter options
  const industries = [
    'Technology', 'Healthcare', 'Finance', 'Manufacturing', 'Retail',
    'Education', 'Marketing', 'Sales', 'Consulting', 'Legal',
    'Non-profit', 'Government', 'Real Estate', 'Energy', 'Transportation'
  ];

  const jobTitles = [
    'CEO', 'CTO', 'CFO', 'VP Engineering', 'Director', 'Manager',
    'Senior Engineer', 'Software Engineer', 'Product Manager',
    'Marketing Manager', 'Sales Director', 'Data Scientist',
    'UX Designer', 'Operations Manager', 'HR Manager'
  ];

  const locations = [
    'United States', 'Europe', 'Asia', 'Remote', 'Hybrid',
    'North America', 'South America', 'Africa', 'Australia'
  ];

  const experienceLevels = [
    'Intern', 'Entry (0-2 years)', 'Mid (3-5 years)', 
    'Senior (6-10 years)', 'Lead (11-15 years)', 'Executive (15+ years)'
  ];

  const educationLevels = [
    'High School', 'Associate', 'Bachelor', 'Master', 'PhD', 'MBA'
  ];

  const skillsList = [
    'JavaScript', 'Python', 'React', 'Node.js', 'AWS', 'Sales',
    'Marketing', 'Leadership', 'Project Management', 'Data Analysis',
    'Machine Learning', 'Cloud Computing', 'DevOps', 'UI/UX Design'
  ];

  const departments = [
    'Engineering', 'Product', 'Sales', 'Marketing', 'HR', 
    'Finance', 'Operations', 'Customer Support', 'Legal'
  ];

  const managementLevels = [
    'Individual Contributor', 'Team Lead', 'Manager', 
    'Director', 'VP', 'C-Level', 'Board Member'
  ];

  const handleToggleDropdown = (dropdownId, isOpen) => {
    setOpenDropdown(isOpen ? dropdownId : null);
  };

  const updateFilter = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
  };

  const handleApply = () => {
    setFilters(localFilters);
    onApplyFilters(localFilters);
    setOpenDropdown(null);
  };

  const handleReset = () => {
    const resetFilters = {
      industry: '',
      jobTitle: '',
      location: '',
      experience: '',
      education: '',
      skills: [],
      department: '',
      managementLevel: ''
    };
    setLocalFilters(resetFilters);
    setFilters(resetFilters);
    setOpenDropdown(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Filter className="h-5 w-5 text-green-600" />
          Filters
        </h3>
        <button
          onClick={handleReset}
          className="text-sm text-gray-600 hover:text-gray-800 transition"
        >
          Reset All
        </button>
      </div>

      <div className="space-y-6">
        <EnhancedFilterDropdown
          title="Industry"
          options={industries}
          value={localFilters.industry}
          onChange={(value) => updateFilter('industry', value)}
          icon={Building2}
          color="green"
          searchable={true}
          isOpen={openDropdown === 'industry'}
          onToggle={handleToggleDropdown}
          dropdownId="industry"
        />

        <EnhancedFilterDropdown
          title="Job Title"
          options={jobTitles}
          value={localFilters.jobTitle}
          onChange={(value) => updateFilter('jobTitle', value)}
          icon={BriefcaseIcon}
          color="blue"
          searchable={true}
          isOpen={openDropdown === 'jobTitle'}
          onToggle={handleToggleDropdown}
          dropdownId="jobTitle"
        />

        <EnhancedFilterDropdown
          title="Location"
          options={locations}
          value={localFilters.location}
          onChange={(value) => updateFilter('location', value)}
          icon={MapPin}
          color="purple"
          searchable={true}
          isOpen={openDropdown === 'location'}
          onToggle={handleToggleDropdown}
          dropdownId="location"
        />

        <EnhancedFilterDropdown
          title="Experience Level"
          options={experienceLevels}
          value={localFilters.experience}
          onChange={(value) => updateFilter('experience', value)}
          icon={Award}
          color="orange"
          isOpen={openDropdown === 'experience'}
          onToggle={handleToggleDropdown}
          dropdownId="experience"
        />

        <EnhancedFilterDropdown
          title="Education"
          options={educationLevels}
          value={localFilters.education}
          onChange={(value) => updateFilter('education', value)}
          icon={GraduationCap}
          color="green"
          isOpen={openDropdown === 'education'}
          onToggle={handleToggleDropdown}
          dropdownId="education"
        />

        <EnhancedFilterDropdown
          title="Skills"
          options={skillsList}
          value={localFilters.skills}
          onChange={(value) => updateFilter('skills', value)}
          icon={Zap}
          color="blue"
          isMulti={true}
          isOpen={openDropdown === 'skills'}
          onToggle={handleToggleDropdown}
          dropdownId="skills"
        />

        <EnhancedFilterDropdown
          title="Department"
          options={departments}
          value={localFilters.department}
          onChange={(value) => updateFilter('department', value)}
          icon={Users}
          color="purple"
          isOpen={openDropdown === 'department'}
          onToggle={handleToggleDropdown}
          dropdownId="department"
        />

        <EnhancedFilterDropdown
          title="Management Level"
          options={managementLevels}
          value={localFilters.managementLevel}
          onChange={(value) => updateFilter('managementLevel', value)}
          icon={TrendingUp}
          color="orange"
          isOpen={openDropdown === 'managementLevel'}
          onToggle={handleToggleDropdown}
          dropdownId="managementLevel"
        />
      </div>

      <button
        onClick={handleApply}
        className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 font-medium flex items-center justify-center gap-2 shadow-lg shadow-green-500/25"
      >
        <Filter size={16} />
        Apply Filters
      </button>
    </div>
  );
};

// Simple Sidebar Component
const SidebarUser = ({ activeView, setActiveView, handleLogout, isSidebarOpen, toggleSidebar }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'company', label: 'Company Search', icon: Building2 },
    { id: 'people', label: 'People Search', icon: Users },
    { id: 'saved-search', label: 'Saved Search', icon: Bookmark },
    { id: 'exports', label: 'Exports', icon: Download },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleMenuItemClick = (itemId) => {
    setActiveView(itemId);
    if (itemId === 'company' || itemId === 'people') {
      toggleSidebar(false);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => toggleSidebar(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed h-full bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg flex flex-col z-50
        transition-all duration-300 ease-in-out
        ${isSidebarOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full lg:translate-x-0 lg:w-20'}
      `}>
        {/* Header */}
        <div className="px-6 py-4 border-b border-blue-200 flex items-center justify-between">
          {isSidebarOpen ? (
            <>
              <img src="/image.png" alt="Company Logo" className="h-30 w-30 mb-2" />
              <button 
                onClick={() => toggleSidebar(false)}
                className="lg:hidden p-2 hover:bg-white rounded-md transition"
              >
                <X size={20} className="text-gray-600" />
              </button>
            </>
          ) : (
            <div className="w-full flex justify-center">
              <button 
                onClick={() => toggleSidebar(true)}
                className="p-2 hover:bg-white rounded-md transition"
              >
                <Menu size={20} className="text-gray-600" />
              </button>
            </div>
          )}
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleMenuItemClick(item.id)}
                className={`flex items-center gap-3 px-3 py-2 w-full rounded-md transition ${
                  activeView === item.id
                    ? 'bg-white text-blue-600 shadow-sm border border-blue-200'
                    : 'text-gray-700 hover:bg-white hover:text-blue-600 hover:shadow-sm'
                } ${!isSidebarOpen ? 'justify-center' : ''}`}
                title={!isSidebarOpen ? item.label : ''}
              >
                <Icon size={18} />
                {isSidebarOpen && item.label}
              </button>
            );
          })}
        </nav>
        
        {/* Logout */}
        <div className="p-4 border-t border-blue-200">
          <button
            onClick={handleLogout}
            className={`flex items-center gap-3 px-3 py-2 w-full rounded-md text-red-600 hover:bg-white hover:shadow-sm transition ${
              !isSidebarOpen ? 'justify-center' : ''
            }`}
            title={!isSidebarOpen ? 'Logout' : ''}
          >
            <LogOut size={18} />
            {isSidebarOpen && 'Logout'}
          </button>
        </div>
      </aside>
    </>
  );
};

// Enhanced Dashboard View
const DashboardView = ({ setActiveView }) => {
  const stats = [
    { 
      title: 'Total Companies', 
      value: '2.4M', 
      change: '+12.4%', 
      icon: Building2, 
      color: colorScheme.primary,
      iconColor: 'text-blue-600'
    },
    { 
      title: 'Active Contacts', 
      value: '184K', 
      change: '+8.2%', 
      icon: Users, 
      color: colorScheme.success,
      iconColor: 'text-green-600'
    },
    { 
      title: 'Saved Lists', 
      value: '24', 
      change: '+3.1%', 
      icon: Bookmark, 
      color: colorScheme.secondary,
      iconColor: 'text-purple-600'
    },
    { 
      title: 'Exports Used', 
      value: '156/200', 
      change: '78%', 
      icon: Download, 
      color: colorScheme.warning,
      iconColor: 'text-orange-600'
    }
  ];

  const recentActivities = [
    { action: 'Company Search', details: 'Technology sector in California', time: '2 min ago', icon: Search },
    { action: 'List Created', details: 'Enterprise Companies Q4', time: '1 hour ago', icon: List },
    { action: 'Export Completed', details: '500 companies exported', time: '3 hours ago', icon: Download },
    { action: 'Contact Saved', details: 'Added to Sales Prospects', time: '5 hours ago', icon: Bookmark }
  ];

  const quickActions = [
    { label: 'New Company Search', icon: Building2, view: 'company', color: colorScheme.primary },
    { label: 'Find People', icon: Users, view: 'people', color: colorScheme.success },
    { label: 'Create List', icon: List, view: 'saved-search', color: colorScheme.secondary },
    { label: 'Generate Export', icon: Download, view: 'exports', color: colorScheme.warning }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className={`${colorScheme.primary} rounded-2xl p-6 text-gray-800 border border-blue-200`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Welcome back, John!</h1>
            <p className="text-gray-600">Ready to discover your next business opportunity? You have 156 new company matches.</p>
          </div>
          <button className="mt-4 lg:mt-0 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:shadow-md transition-all transform hover:scale-105 border border-blue-200">
            View New Matches
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={`${stat.color} rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-green-600 text-sm font-medium mt-1">{stat.change}</p>
                </div>
                <div className="p-3 rounded-xl bg-white bg-opacity-50">
                  <Icon size={24} className={stat.iconColor} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              onClick={() => setActiveView(action.view)}
              className={`${action.color} text-gray-800 p-4 rounded-xl transition-all transform hover:scale-105 flex items-center gap-3 border border-gray-200 hover:shadow-md`}
            >
              <Icon size={20} />
              <span className="font-medium text-sm">{action.label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={index} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition border border-gray-100">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Icon size={18} className="text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.details}</p>
                  </div>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Search Performance</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Search Accuracy</span>
                <span>94%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '94%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Data Coverage</span>
                <span>87%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '87%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Export Success</span>
                <span>98%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '98%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Enhanced Company Search View with proper layout and dropdown management
const CompanySearchView = ({ setActiveView, toggleSidebar }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    industry: '',
    employeeSize: '',
    location: '',
    revenue: '',
    fundingStage: '',
    techStack: [],
    growthRate: '',
    companyStage: '',
    foundedAfter: '',
    foundedBefore: ''
  });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [activeFilters, setActiveFilters] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const dummyCompanies = [
    {
      id: 1,
      name: 'TechCorp Innovations',
      industry: 'Technology',
      employees: '250',
      location: 'San Francisco, CA',
      revenue: '$50M',
      website: 'techcorp.com',
      founded: 2015,
      status: 'Active',
      funding: 'Series B',
      growth: '45% YoY',
      techFocus: ['SaaS', 'AI/ML'],
      description: 'Enterprise AI solutions provider'
    },
    {
      id: 2,
      name: 'HealthPlus Systems',
      industry: 'Healthcare',
      employees: '150',
      location: 'Boston, MA',
      revenue: '$30M',
      website: 'healthplus.com',
      founded: 2018,
      status: 'Active',
      funding: 'Series A',
      growth: '32% YoY',
      techFocus: ['HealthTech'],
      description: 'Digital healthcare platform'
    },
    {
      id: 3,
      name: 'FinSecure Solutions',
      industry: 'Finance',
      employees: '80',
      location: 'New York, NY',
      revenue: '$15M',
      website: 'finsecure.com',
      founded: 2020,
      status: 'Active',
      funding: 'Seed',
      growth: '68% YoY',
      techFocus: ['FinTech'],
      description: 'Secure financial technology platform'
    }
  ];

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setSearchResults(dummyCompanies);
      setIsSearching(false);
    }, 1500);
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

  // Light color scheme for table
  const tableColors = {
    header: "bg-gradient-to-r from-blue-50 to-cyan-50",
    rowEven: "bg-white",
    rowOdd: "bg-gray-50",
    statusActive: "bg-green-100 text-green-800",
    fundingSeriesA: "bg-blue-100 text-blue-800",
    fundingSeriesB: "bg-purple-100 text-purple-800",
    fundingSeed: "bg-orange-100 text-orange-800",
    techTag: "bg-gradient-to-r from-cyan-50 to-blue-50 text-cyan-700 border border-cyan-200"
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white shadow-sm z-30 p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <button
            onClick={() => toggleSidebar(true)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <Menu size={20} className="text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-800">Company Search</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="p-2 hover:bg-gray-100 rounded-lg transition lg:hidden"
            >
              <Filter size={20} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      <div className="pt-16 lg:pt-0 flex flex-col lg:flex-row">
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
        <div className="w-full lg:w-80 bg-white border-b lg:border-r border-gray-200 p-6 lg:block lg:overflow-y-auto">
          <div className="lg:sticky lg:top-6">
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
          <div className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1">
                  <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">
                    Company Search
                  </h1>
                  <p className="text-gray-600">
                    Discover companies that match your investment or partnership criteria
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
                      className="w-full pl-10 pr-32 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    />
                    <button
                      onClick={handleSearch}
                      disabled={isSearching}
                      className="absolute right-1 top-1 px-4 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition flex items-center gap-1"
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
                      className="flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1.5 rounded-full text-sm"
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
            {/* Company-specific Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 shadow-sm border border-blue-200">
                <div className="flex items-center gap-2 mb-1">
                  <Database size={16} className="text-blue-600" />
                  <span className="text-xs text-gray-600">Total Companies</span>
                </div>
                <p className="text-lg font-bold text-gray-900">2.4M</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 shadow-sm border border-green-200">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp size={16} className="text-green-600" />
                  <span className="text-xs text-gray-600">High Growth</span>
                </div>
                <p className="text-lg font-bold text-gray-900">24,568</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 shadow-sm border border-purple-200">
                <div className="flex items-center gap-2 mb-1">
                  <Target size={16} className="text-purple-600" />
                  <span className="text-xs text-gray-600">Tech Companies</span>
                </div>
                <p className="text-lg font-bold text-gray-900">856K</p>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 shadow-sm border border-orange-200">
                <div className="flex items-center gap-2 mb-1">
                  <Bookmark size={16} className="text-orange-600" />
                  <span className="text-xs text-gray-600">Saved</span>
                </div>
                <p className="text-lg font-bold text-gray-900">156</p>
              </div>
            </div>

            {/* Enhanced Search Results Table */}
            {searchResults.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-50 to-cyan-50">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Building2 size={20} className="text-blue-600" />
                    Results ({searchResults.length})
                  </h3>
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 text-sm bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2">
                      <Download size={16} />
                      Export
                    </button>
                    <button className="px-4 py-2 text-sm bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition flex items-center gap-2">
                      <Bookmark size={16} />
                      Save Search
                    </button>
                  </div>
                </div>
                
                {/* Enhanced Table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className={tableColors.header}>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Company
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Industry & Location
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Financials
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Technology
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {searchResults.map((company, index) => (
                        <tr 
                          key={company.id} 
                          className={`transition-all duration-200 hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 ${
                            index % 2 === 0 ? tableColors.rowEven : tableColors.rowOdd
                          }`}
                        >
                          {/* Company Column */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-sm">
                                {company.name.charAt(0)}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <h4 className="font-semibold text-gray-900">{company.name}</h4>
                                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${tableColors.statusActive}`}>
                                    {company.status}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                    company.funding === 'Series A' ? tableColors.fundingSeriesA :
                                    company.funding === 'Series B' ? tableColors.fundingSeriesB :
                                    tableColors.fundingSeed
                                  }`}>
                                    {company.funding}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* Industry & Location Column */}
                          <td className="px-6 py-4">
                            <div className="space-y-1">
                              <p className="font-medium text-gray-900">{company.industry}</p>
                              <p className="text-sm text-gray-600 flex items-center gap-1">
                                <MapPin size={14} className="text-gray-400" />
                                {company.location}
                              </p>
                              <p className="text-sm text-gray-600 flex items-center gap-1">
                                <Users size={14} className="text-gray-400" />
                                {company.employees} employees
                              </p>
                            </div>
                          </td>

                          {/* Financials Column */}
                          <td className="px-6 py-4">
                            <div className="space-y-2">
                              <div>
                                <p className="text-xs text-gray-500">Revenue</p>
                                <p className="text-sm font-medium text-gray-900">{company.revenue}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Growth</p>
                                <p className="text-sm font-medium text-green-600">{company.growth}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Founded</p>
                                <p className="text-sm font-medium text-gray-900">{company.founded}</p>
                              </div>
                            </div>
                          </td>

                          {/* Technology Column */}
                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-1 max-w-xs">
                              {company.techFocus.map((tech, techIndex) => (
                                <span 
                                  key={techIndex} 
                                  className={`px-2 py-1 text-xs font-medium rounded-lg ${tableColors.techTag}`}
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </td>

                          {/* Actions Column */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-1">
                              <button 
                                className="p-2 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all border border-blue-200 shadow-sm"
                                title="View Details"
                              >
                                <Eye size={16} />
                              </button>
                              <button 
                                className="p-2 bg-gradient-to-br from-green-50 to-green-100 text-green-600 rounded-lg hover:from-green-100 hover:to-green-200 transition-all border border-green-200 shadow-sm"
                                title="Save Company"
                              >
                                <Bookmark size={16} />
                              </button>
                              <button 
                                className="p-2 bg-gradient-to-br from-purple-50 to-purple-100 text-purple-600 rounded-lg hover:from-purple-100 hover:to-purple-200 transition-all border border-purple-200 shadow-sm"
                                title="More Actions"
                              >
                                <MoreVertical size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Table Footer */}
                <div className="px-6 py-4 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100 flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Showing {searchResults.length} of 2.4M companies
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                      <ChevronLeft size={16} className="text-gray-600" />
                    </button>
                    <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg">1</span>
                    <button className="p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                      <ChevronRight size={16} className="text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {searchResults.length === 0 && !isSearching && (
              <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-200">
                  <Building2 className="h-8 w-8 text-blue-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to discover companies</h3>
                <p className="text-gray-500 mb-4">
                  Use the search bar and filters to find companies that match your criteria
                </p>
                <button 
                  onClick={handleSearch}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition text-sm shadow-lg shadow-blue-500/25"
                >
                  Search All Companies
                </button>
              </div>
            )}

            {isSearching && (
              <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Searching companies...</h3>
                <p className="text-gray-500">Analyzing 2.4M companies against your criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Enhanced People Search View with proper layout and dropdown management
const PeopleSearchView = ({ setActiveView, toggleSidebar }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    industry: '',
    jobTitle: '',
    location: '',
    experience: '',
    education: '',
    skills: [],
    department: '',
    managementLevel: ''
  });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [activeFilters, setActiveFilters] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const dummyPeople = [
    {
      id: 1,
      name: 'Sarah Johnson',
      title: 'Chief Technology Officer',
      company: 'TechCorp Innovations',
      industry: 'Technology',
      location: 'San Francisco, CA',
      experience: '15 years',
      education: 'PhD Computer Science',
      skills: ['Leadership', 'AI/ML', 'Cloud Architecture'],
      department: 'Engineering',
      managementLevel: 'C-Level',
      email: 'sarahj@techcorp.com',
      phone: '+1-555-0101',
      linkedIn: 'linkedin.com/in/sarahjohnson',
      status: 'Active',
      avatar: 'SJ',
      openToOpportunities: true
    },
    {
      id: 2,
      name: 'Michael Chen',
      title: 'Senior Product Manager',
      company: 'DataSystems Inc',
      industry: 'Technology',
      location: 'New York, NY',
      experience: '8 years',
      education: 'MBA, Stanford',
      skills: ['Product Strategy', 'UX Research', 'Agile'],
      department: 'Product',
      managementLevel: 'Manager',
      email: 'michael.chen@datasystems.com',
      phone: '+1-555-0102',
      linkedIn: 'linkedin.com/in/michaelchen',
      status: 'Active',
      avatar: 'MC',
      openToOpportunities: false
    }
  ];

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setSearchResults(dummyPeople);
      setIsSearching(false);
    }, 1500);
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

  // Light color scheme for table
  const tableColors = {
    header: "bg-gradient-to-r from-blue-50 to-cyan-50",
    rowEven: "bg-white",
    rowOdd: "bg-gray-50",
    statusActive: "bg-green-100 text-green-800",
    statusOpen: "bg-blue-100 text-blue-800",
    seniorityCLevel: "bg-purple-100 text-purple-800",
    senioritySenior: "bg-orange-100 text-orange-800",
    skillTag: "bg-gradient-to-r from-cyan-50 to-blue-50 text-cyan-700 border border-cyan-200"
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white shadow-sm z-30 p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <button
            onClick={() => toggleSidebar(true)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <Menu size={20} className="text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-800">People Search</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="p-2 hover:bg-gray-100 rounded-lg transition lg:hidden"
            >
              <Filter size={20} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      <div className="pt-16 lg:pt-0 flex flex-col lg:flex-row">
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
        <div className="w-full lg:w-80 bg-white border-b lg:border-r border-gray-200 p-6 lg:block lg:overflow-y-auto">
          <div className="lg:sticky lg:top-6">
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
          <div className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1">
                  <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">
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
                      className="w-full pl-10 pr-32 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    />
                    <button
                      onClick={handleSearch}
                      disabled={isSearching}
                      className="absolute right-1 top-1 px-4 py-1.5 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition flex items-center gap-1"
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
                      className="flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1.5 rounded-full text-sm"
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
            {/* People-specific Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 shadow-sm border border-blue-200">
                <div className="flex items-center gap-2 mb-1">
                  <Users size={16} className="text-blue-600" />
                  <span className="text-xs text-gray-600">Total Professionals</span>
                </div>
                <p className="text-lg font-bold text-gray-900">184K</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 shadow-sm border border-purple-200">
                <div className="flex items-center gap-2 mb-1">
                  <Award size={16} className="text-purple-600" />
                  <span className="text-xs text-gray-600">Executives</span>
                </div>
                <p className="text-lg font-bold text-gray-900">24,568</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 shadow-sm border border-green-200">
                <div className="flex items-center gap-2 mb-1">
                  <Code size={16} className="text-green-600" />
                  <span className="text-xs text-gray-600">Tech Talent</span>
                </div>
                <p className="text-lg font-bold text-gray-900">86K</p>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 shadow-sm border border-orange-200">
                <div className="flex items-center gap-2 mb-1">
                  <Bookmark size={16} className="text-orange-600" />
                  <span className="text-xs text-gray-600">Saved</span>
                </div>
                <p className="text-lg font-bold text-gray-900">89</p>
              </div>
            </div>

            {/* Enhanced Search Results Table */}
            {searchResults.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-50 to-cyan-50">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Users size={20} className="text-blue-600" />
                    Results ({searchResults.length})
                  </h3>
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 text-sm bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2">
                      <Download size={16} />
                      Export
                    </button>
                    <button className="px-4 py-2 text-sm bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition flex items-center gap-2">
                      <Bookmark size={16} />
                      Save Search
                    </button>
                  </div>
                </div>
                
                {/* Enhanced Table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className={tableColors.header}>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Profile
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Position & Company
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Department & Experience
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Skills
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Contact
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {searchResults.map((person, index) => (
                        <tr 
                          key={person.id} 
                          className={`transition-all duration-200 hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 ${
                            index % 2 === 0 ? tableColors.rowEven : tableColors.rowOdd
                          }`}
                        >
                          {/* Profile Column */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <div className="relative">
                                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm">
                                  {person.avatar}
                                </div>
                                {person.openToOpportunities && (
                                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-sm"></div>
                                )}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <h4 className="font-semibold text-gray-900">{person.name}</h4>
                                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${tableColors.statusActive}`}>
                                    {person.status}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 mt-1">
                                  {person.openToOpportunities && (
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${tableColors.statusOpen}`}>
                                      Open to Opportunities
                                    </span>
                                  )}
                                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                    person.managementLevel === 'C-Level' ? tableColors.seniorityCLevel : tableColors.senioritySenior
                                  }`}>
                                    {person.managementLevel}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* Position & Company Column */}
                          <td className="px-6 py-4">
                            <div className="space-y-1">
                              <p className="font-medium text-gray-900">{person.title}</p>
                              <p className="text-sm text-gray-600 flex items-center gap-1">
                                <Building2 size={14} className="text-gray-400" />
                                {person.company}
                              </p>
                              <p className="text-sm text-gray-600 flex items-center gap-1">
                                <MapPin size={14} className="text-gray-400" />
                                {person.location}
                              </p>
                            </div>
                          </td>

                          {/* Department & Experience Column */}
                          <td className="px-6 py-4">
                            <div className="space-y-2">
                              <div>
                                <p className="text-xs text-gray-500">Department</p>
                                <p className="text-sm font-medium text-gray-900">{person.department}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Experience</p>
                                <p className="text-sm font-medium text-gray-900">{person.experience}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Education</p>
                                <p className="text-sm font-medium text-gray-900">{person.education}</p>
                              </div>
                            </div>
                          </td>

                          {/* Skills Column */}
                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-1 max-w-xs">
                              {person.skills.map((skill, skillIndex) => (
                                <span 
                                  key={skillIndex} 
                                  className={`px-2 py-1 text-xs font-medium rounded-lg ${tableColors.skillTag}`}
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </td>

                          {/* Contact Column */}
                          <td className="px-6 py-4">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2 text-sm">
                                <Mail size={14} className="text-gray-400" />
                                <span className="text-gray-700">{person.email}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <Phone size={14} className="text-gray-400" />
                                <span className="text-gray-700">{person.phone}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <Users size={14} className="text-gray-400" />
                                <span className="text-gray-700">{person.industry}</span>
                              </div>
                            </div>
                          </td>

                          {/* Actions Column */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-1">
                              <button 
                                className="p-2 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all border border-blue-200 shadow-sm"
                                title="View Profile"
                              >
                                <Eye size={16} />
                              </button>
                              <button 
                                className="p-2 bg-gradient-to-br from-green-50 to-green-100 text-green-600 rounded-lg hover:from-green-100 hover:to-green-200 transition-all border border-green-200 shadow-sm"
                                title="Save Contact"
                              >
                                <Bookmark size={16} />
                              </button>
                              <button 
                                className="p-2 bg-gradient-to-br from-purple-50 to-purple-100 text-purple-600 rounded-lg hover:from-purple-100 hover:to-purple-200 transition-all border border-purple-200 shadow-sm"
                                title="More Actions"
                              >
                                <MoreVertical size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Table Footer */}
                <div className="px-6 py-4 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100 flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Showing {searchResults.length} of 184K professionals
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                      <ChevronLeft size={16} className="text-gray-600" />
                    </button>
                    <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg">1</span>
                    <button className="p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                      <ChevronRight size={16} className="text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {searchResults.length === 0 && !isSearching && (
              <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-200">
                  <Users className="h-8 w-8 text-blue-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Find the right professionals</h3>
                <p className="text-gray-500 mb-4">
                  Use the search bar and filters to find candidates that match your requirements
                </p>
                <button 
                  onClick={handleSearch}
                  className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-2 rounded-lg hover:from-green-700 hover:to-green-800 transition text-sm shadow-lg shadow-green-500/25"
                >
                  Search All Professionals
                </button>
              </div>
            )}

            {isSearching && (
              <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-4"></div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Searching professionals...</h3>
                <p className="text-gray-500">Analyzing 184K professionals against your criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Fixed Saved Search View
const SavedSearchView = () => {
  const [savedSearches, setSavedSearches] = useState([]);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    setSavedSearches([
      {
        id: 1,
        name: 'Tech Companies Bay Area',
        type: 'Company Search',
        criteria: 'Industry: Technology, Location: San Francisco, Employee Size: 50-500',
        results: 2450,
        lastRun: '2024-03-20',
        nextRun: '2024-03-27',
        status: 'active',
        schedule: 'weekly',
        created: '2024-01-15'
      },
      {
        id: 2,
        name: 'Healthcare Executives',
        type: 'People Search',
        criteria: 'Industry: Healthcare, Title: Director+, Experience: 10+ years',
        results: 890,
        lastRun: '2024-03-19',
        nextRun: '2024-03-26',
        status: 'active',
        schedule: 'weekly',
        created: '2024-02-10'
      }
    ]);
  }, []);

  const handleRunSearch = (searchId) => {
    console.log('Running search:', searchId);
  };

  const handleEditSearch = (searchId) => {
    console.log('Editing search:', searchId);
  };

  const handleDeleteSearch = (searchId) => {
    if (window.confirm('Are you sure you want to delete this saved search?')) {
      setSavedSearches(savedSearches.filter(search => search.id !== searchId));
    }
  };

  const handleToggleStatus = (searchId) => {
    setSavedSearches(savedSearches.map(search => 
      search.id === searchId 
        ? { ...search, status: search.status === 'active' ? 'paused' : 'active' }
        : search
    ));
  };

  const filteredSearches = savedSearches.filter(search => 
    activeTab === 'all' || search.status === activeTab
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Saved Searches</h2>
          <p className="text-gray-600 mt-1">Manage your automated and saved search queries</p>
        </div>
        <button className="mt-4 lg:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
          <Plus size={16} />
          New Saved Search
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Bookmark size={20} className="text-blue-600" />
            </div>
            <span className="text-sm text-gray-600">Total Saved</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{savedSearches.length}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Play size={20} className="text-green-600" />
            </div>
            <span className="text-sm text-gray-600">Active</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {savedSearches.filter(s => s.status === 'active').length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar size={20} className="text-purple-600" />
            </div>
            <span className="text-sm text-gray-600">Weekly</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {savedSearches.filter(s => s.schedule === 'weekly').length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <BarChart2 size={20} className="text-orange-600" />
            </div>
            <span className="text-sm text-gray-600">Monthly</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {savedSearches.filter(s => s.schedule === 'monthly').length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            {['all', 'active', 'paused'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-6 text-sm font-medium border-b-2 transition ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)} ({tab === 'all' ? savedSearches.length : savedSearches.filter(s => s.status === tab).length})
              </button>
            ))}
          </nav>
        </div>

        {/* Saved Searches List */}
        <div className="divide-y divide-gray-200">
          {filteredSearches.map((search) => (
            <div key={search.id} className="p-6 hover:bg-gray-50 transition">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-semibold text-gray-900 text-lg">{search.name}</h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      search.status === 'active' 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {search.status === 'active' ? 'Active' : 'Paused'}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {search.schedule.charAt(0).toUpperCase() + search.schedule.slice(1)}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      {search.type}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{search.criteria}</p>
                  <div className="flex gap-6 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Database size={14} />
                      {search.results.toLocaleString()} results
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      Last run: {search.lastRun}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      Next run: {search.nextRun}
                    </span>
                    <span className="flex items-center gap-1">
                      <CalendarIcon size={14} />
                      Created: {search.created}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <button
                    onClick={() => handleRunSearch(search.id)}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                  >
                    <Play size={14} />
                    Run
                  </button>
                  <button
                    onClick={() => handleToggleStatus(search.id)}
                    className={`px-3 py-2 rounded-lg transition flex items-center gap-2 ${
                      search.status === 'active'
                        ? 'bg-gray-600 text-white hover:bg-gray-700'
                        : 'bg-green-600 text-white hover:bg-green-700'
                    }`}
                  >
                    {search.status === 'active' ? <Pause size={14} /> : <Play size={14} />}
                    {search.status === 'active' ? 'Pause' : 'Activate'}
                  </button>
                  <button
                    onClick={() => handleEditSearch(search.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition"
                  >
                    <Edit size={16} className="text-gray-600" />
                  </button>
                  <button
                    onClick={() => handleDeleteSearch(search.id)}
                    className="p-2 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 size={16} className="text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSearches.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No saved searches found</h3>
            <p className="text-gray-500">
              {activeTab === 'all' 
                ? "You haven't created any saved searches yet."
                : `No ${activeTab} saved searches found.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// Clean Light Theme Settings View with Profile Only
const SettingsView = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);
  
  const [settings, setSettings] = useState({
    profile: {
      name: 'John Smith',
      email: 'john.smith@company.com',
      phone: '+1-555-0100',
      company: 'TechCorp Inc',
      role: 'Premium User',
      department: 'Sales',
      jobTitle: 'Sales Director',
      location: 'San Francisco, CA',
      bio: 'Sales professional with 8+ years of experience in enterprise software solutions. Passionate about building meaningful business relationships.'
    }
  });

  const tabs = [
    { 
      id: 'profile', 
      name: 'Profile', 
      icon: User, 
      description: 'Manage your personal information'
    }
  ];

  const handleSaveSettings = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Settings saved:', settings);
    setIsSaving(false);
  };

  const ActiveIcon = tabs.find(tab => tab.id === activeTab)?.icon;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-sm border border-gray-200 mb-4">
            <Settings className="h-8 w-8 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Account Settings</h1>
          <p className="text-gray-600">Customize your experience and manage your preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-4 w-full px-4 py-3 text-left rounded-lg transition ${
                        isActive
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-transparent'
                      }`}
                    >
                      <div className={`p-2 rounded-lg ${
                        isActive ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
                      }`}>
                        <Icon size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold">{tab.name}</div>
                        <div className="text-sm text-gray-500">{tab.description}</div>
                      </div>
                    </button>
                  );
                })}
              </nav>

              {/* Save Button */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={handleSaveSettings}
                  disabled={isSaving}
                  className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSaving ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              {/* Tab Header */}
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                    <ActiveIcon size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {tabs.find(tab => tab.id === activeTab)?.name}
                    </h3>
                    <p className="text-gray-600">
                      {tabs.find(tab => tab.id === activeTab)?.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                {activeTab === 'profile' && (
                  <div className="space-y-6">
                    {/* Profile Header */}
                    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center text-white text-xl font-bold">
                          JS
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-gray-900">{settings.profile.name}</h4>
                          <p className="text-gray-600">{settings.profile.jobTitle} • {settings.profile.department}</p>
                          <p className="text-gray-500 text-sm">{settings.profile.company} • {settings.profile.location}</p>
                        </div>
                        <button className="px-4 py-2 bg-white text-gray-700 rounded-lg border border-gray-300 hover:bg-gray-50 transition font-medium flex items-center gap-2">
                          <Edit size={16} />
                          Edit
                        </button>
                      </div>
                    </div>

                    {/* Bio Section */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-3">About</label>
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <p className="text-gray-700">{settings.profile.bio}</p>
                      </div>
                    </div>

                    {/* Form Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Full Name</label>
                        <input
                          type="text"
                          value={settings.profile.name}
                          onChange={(e) => setSettings({
                            ...settings,
                            profile: { ...settings.profile, name: e.target.value }
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                          placeholder="Enter your full name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Email Address</label>
                        <input
                          type="email"
                          value={settings.profile.email}
                          onChange={(e) => setSettings({
                            ...settings,
                            profile: { ...settings.profile, email: e.target.value }
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                          placeholder="Enter your email"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Phone Number</label>
                        <input
                          type="tel"
                          value={settings.profile.phone}
                          onChange={(e) => setSettings({
                            ...settings,
                            profile: { ...settings.profile, phone: e.target.value }
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                          placeholder="Enter your phone number"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Job Title</label>
                        <input
                          type="text"
                          value={settings.profile.jobTitle}
                          onChange={(e) => setSettings({
                            ...settings,
                            profile: { ...settings.profile, jobTitle: e.target.value }
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                          placeholder="Enter your job title"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Company</label>
                        <input
                          type="text"
                          value={settings.profile.company}
                          onChange={(e) => setSettings({
                            ...settings,
                            profile: { ...settings.profile, company: e.target.value }
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                          placeholder="Enter your company"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Department</label>
                        <select
                          value={settings.profile.department}
                          onChange={(e) => setSettings({
                            ...settings,
                            profile: { ...settings.profile, department: e.target.value }
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                        >
                          <option>Sales</option>
                          <option>Marketing</option>
                          <option>Engineering</option>
                          <option>Product</option>
                          <option>Operations</option>
                          <option>HR</option>
                          <option>Finance</option>
                        </select>
                      </div>
                      <div className="lg:col-span-2">
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Location</label>
                        <input
                          type="text"
                          value={settings.profile.location}
                          onChange={(e) => setSettings({
                            ...settings,
                            profile: { ...settings.profile, location: e.target.value }
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                          placeholder="Enter your location"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Updated Exports View with attractive table design
const ExportsView = () => {
  const [exports, setExports] = useState([]);

  useEffect(() => {
    setExports([
      {
        id: 1,
        searchType: 'People',
        team: 'Nihal Ahmed',
        records: 832,
        search: 'Current Job Location: San Francisco',
        lastModified: '19 Sep 2025',
        file: 'Download',
        action: '...'
      },
      {
        id: 2,
        searchType: 'People',
        team: 'Nihal Ahmed',
        records: 830,
        search: 'Labels: Engineering, Senior Level',
        lastModified: '19 Sep 2025',
        file: 'Download',
        action: '...'
      },
      {
        id: 3,
        searchType: 'People',
        team: 'Nihal Ahmed',
        records: 250,
        search: 'Contact Includes: Email Verified',
        lastModified: '15 Sep 2025',
        file: 'Download',
        action: '...'
      },
      {
        id: 4,
        searchType: 'People',
        team: 'Nihal Ahmed',
        records: 250,
        search: 'Contact Includes: Phone Number',
        lastModified: '15 Sep 2025',
        file: 'Download',
        action: '...'
      },
      {
        id: 5,
        searchType: 'Company',
        team: 'Nihal Ahmed',
        records: 25,
        search: 'Company HQ Location: Bay Area',
        lastModified: '13 Sep 2025',
        file: 'Download',
        action: '...'
      },
      {
        id: 6,
        searchType: 'People',
        team: 'Nihal Ahmed',
        records: 30,
        search: 'Saved Search: Sales Prospects',
        lastModified: '13 Sep 2025',
        file: 'Download',
        action: '...'
      }
    ]);
  }, []);

  // Light color scheme for exports table
  const tableColors = {
    header: "bg-gradient-to-r from-blue-50 to-cyan-50",
    rowEven: "bg-white",
    rowOdd: "bg-gray-50",
    typePeople: "bg-green-100 text-green-800",
    typeCompany: "bg-blue-100 text-blue-800"
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Exports</h2>
          <p className="text-gray-600 mt-1">Manage your data exports and download history</p>
        </div>
      </div>

      {/* Enhanced Exports Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-50 to-cyan-50">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Download size={20} className="text-blue-600" />
            Export History ({exports.length})
          </h3>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 text-sm bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2">
              <Download size={16} />
              Export All
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={tableColors.header}>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Search Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Team
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Records
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Search Criteria
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Last Modified
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  File
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {exports.map((exportItem, index) => (
                <tr 
                  key={exportItem.id} 
                  className={`transition-all duration-200 hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 ${
                    index % 2 === 0 ? tableColors.rowEven : tableColors.rowOdd
                  }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      exportItem.searchType === 'Company' ? tableColors.typeCompany : tableColors.typePeople
                    }`}>
                      {exportItem.searchType}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-900 font-medium">{exportItem.team}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-900 font-semibold">{exportItem.records.toLocaleString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-700 text-sm max-w-xs truncate" title={exportItem.search}>
                      {exportItem.search}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-600 text-sm">{exportItem.lastModified}</p>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1 transition">
                      <Download size={14} />
                      {exportItem.file}
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <button 
                        className="p-2 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all border border-blue-200 shadow-sm"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        className="p-2 bg-gradient-to-br from-purple-50 to-purple-100 text-purple-600 rounded-lg hover:from-purple-100 hover:to-purple-200 transition-all border border-purple-200 shadow-sm"
                        title="More Actions"
                      >
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {exports.length} of {exports.length} exports
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <ChevronLeft size={16} className="text-gray-600" />
            </button>
            <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg">1</span>
            <button className="p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <ChevronRight size={16} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {exports.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-200">
            <Download className="h-8 w-8 text-blue-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No exports yet</h3>
          <p className="text-gray-500">Your export history will appear here</p>
        </div>
      )}
    </div>
  );
};

// Main UserDashboard Component
const UserDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const selectedPortal = localStorage.getItem('selected_portal') || 'Default Portal';
  const [activeView, setActiveView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = (open) => {
    setIsSidebarOpen(open);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handlePortalSelect = () => {
    navigate('/portal-select');
  };

  // Render different views based on activeView state
  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView setActiveView={setActiveView} />;
      case 'company':
        return <CompanySearchView setActiveView={setActiveView} toggleSidebar={toggleSidebar} />;
      case 'people':
        return <PeopleSearchView setActiveView={setActiveView} toggleSidebar={toggleSidebar} />;
      case 'saved-search':
        return <SavedSearchView />;
      case 'exports':
        return <ExportsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView setActiveView={setActiveView} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SidebarUser 
        activeView={activeView}
        setActiveView={setActiveView}
        handleLogout={handleLogout}
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
      />

      <main className={`
        flex-1 overflow-auto transition-all duration-300
        ${isSidebarOpen ? 'ml-0 lg:ml-64' : 'ml-0 lg:ml-20'}
      `}>
        {/* Main Content - No header for saved searches, exports, and settings */}
        <div className={activeView === 'dashboard' || activeView === 'saved-search' || activeView === 'exports' || activeView === 'settings' ? 'p-6 lg:p-8' : ''}>
          {renderActiveView()}
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;