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
  Bell,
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
  Bell as BellIcon,
  Menu,
  X
} from 'lucide-react';

// Unified light color scheme
const colorScheme = {
  primary: "bg-gradient-to-br from-blue-50 to-blue-100",       // light blue
  secondary: "bg-gradient-to-br from-purple-50 to-purple-100", // light purple
  success: "bg-gradient-to-br from-green-50 to-green-100",     // light green
  info: "bg-gradient-to-br from-cyan-50 to-cyan-100",          // light cyan
  warning: "bg-gradient-to-br from-yellow-100 to-yellow-200",  // light yellow
  light: "bg-gradient-to-br from-gray-100 to-gray-200"         // light gray
};

// Simple Sidebar Component (as requested)
const SidebarUser = ({ activeView, setActiveView, handleLogout, isSidebarOpen, toggleSidebar }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'company', label: 'Company Search', icon: Building2 },
    { id: 'people', label: 'People Search', icon: Users },
    { id: 'saved-search', label: 'Saved Search', icon: Bookmark },
    { id: 'exports', label: 'Exports', icon: Download },
    { id: 'docs', label: 'Docs', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleMenuItemClick = (itemId) => {
    setActiveView(itemId);
    // Close sidebar when clicking on company or people search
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

// Enhanced Company Search View
const CompanySearchView = ({ setActiveView, toggleSidebar }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    industry: '',
    employeeSize: '',
    location: '',
    revenue: ''
  });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const industries = ['Technology', 'Healthcare', 'Finance', 'Manufacturing', 'Retail', 'Education'];
  const employeeSizes = ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'];
  const locations = ['United States', 'Europe', 'Asia', 'North America', 'South America'];
  const revenues = ['<$1M', '$1M-$10M', '$10M-$50M', '$50M-$100M', '$100M+'];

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
      status: 'Active'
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
      status: 'Active'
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
      status: 'Active'
    }
  ];

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setSearchResults(dummyCompanies);
      setIsSearching(false);
    }, 1500);
  };

  const FilterDropdown = ({ title, options, value, onChange, icon: Icon }) => (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white appearance-none"
      >
        <option value="">{title}</option>
        {options.map((option, index) => (
          <option key={index} value={option}>{option}</option>
        ))}
      </select>
      <Icon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
      <ChevronDown className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
    </div>
  );

  return (
    <div className="flex h-full bg-gray-50">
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
          <div className="w-8"></div> {/* Spacer for balance */}
        </div>
      </div>

      {/* Filters Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 w-80 bg-white shadow-lg border-r border-gray-200 overflow-y-auto z-20
        transition-transform duration-300 ease-in-out
        ${true ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `} style={{ top: '64px' }}>
        <div className="p-6 border-b border-gray-200">
          <div className="flex gap-2 mb-6">
            <button className={`${colorScheme.primary} text-gray-800 px-4 py-2 rounded-lg text-sm font-medium flex-1 border border-blue-200`}>
              Company Search
            </button>
            <button
              onClick={() => setActiveView('people')}
              className="bg-white text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 flex-1 border border-gray-300"
            >
              People Search
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>

            <FilterDropdown
              title="All Industries"
              options={industries}
              value={filters.industry}
              onChange={(value) => setFilters({...filters, industry: value})}
              icon={Building2}
            />

            <FilterDropdown
              title="Employee Size"
              options={employeeSizes}
              value={filters.employeeSize}
              onChange={(value) => setFilters({...filters, employeeSize: value})}
              icon={Users}
            />

            <FilterDropdown
              title="Location"
              options={locations}
              value={filters.location}
              onChange={(value) => setFilters({...filters, location: value})}
              icon={MapPin}
            />

            <FilterDropdown
              title="Revenue"
              options={revenues}
              value={filters.revenue}
              onChange={(value) => setFilters({...filters, revenue: value})}
              icon={BarChart2}
            />
          </div>

          <button
            onClick={handleSearch}
            disabled={isSearching}
            className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2 font-medium border border-blue-700"
          >
            {isSearching ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                Searching...
              </>
            ) : (
              <>
                <Search size={16} />
                Search Companies
              </>
            )}
          </button>
        </div>
      </div>
      
      {/* Results Area */}
      <div className="flex-1 p-6 overflow-y-auto lg:mt-0 mt-16">
        <div className="max-w-6xl mx-auto">
          {/* Search Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Find Your Perfect <span className="text-blue-600">Business Partners</span>
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover companies that match your criteria with our advanced search technology
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Database size={20} className="text-blue-600" />
                </div>
                <span className="text-sm text-gray-600">Total Companies</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">2.4M</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <TrendingUp size={20} className="text-purple-600" />
                </div>
                <span className="text-sm text-gray-600">New This Month</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">24,568</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Bookmark size={20} className="text-green-600" />
                    </div>
                    <span className="text-sm text-gray-600">Saved Companies</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">156</p>
                </div>
                <button className="text-blue-600 text-sm font-medium hover:underline">
                  View →
                </button>
              </div>
            </div>
          </div>

          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Search Results ({searchResults.length})
                </h3>
              </div>
              <div className="divide-y divide-gray-200">
                {searchResults.map((company) => (
                  <div key={company.id} className="p-6 hover:bg-gray-50 transition">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                          {company.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 text-lg">{company.name}</h4>
                          <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Building2 size={14} />
                              {company.industry}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users size={14} />
                              {company.employees} employees
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin size={14} />
                              {company.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <BarChart2 size={14} />
                              {company.revenue}
                            </span>
                          </div>
                          <div className="flex gap-2 mt-3">
                            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                              {company.status}
                            </span>
                            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                              Founded {company.founded}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                          <Eye size={16} className="text-gray-600" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                          <Bookmark size={16} className="text-gray-600" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                          <MoreVertical size={16} className="text-gray-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {searchResults.length === 0 && !isSearching && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No search performed</h3>
              <p className="text-gray-500">
                Enter your search criteria and click "Search Companies" to find matching companies.
              </p>
            </div>
          )}

          {isSearching && (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Searching companies...</h3>
              <p className="text-gray-500">This may take a few seconds</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Enhanced People Search View
const PeopleSearchView = ({ setActiveView, toggleSidebar }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    industry: '',
    jobTitle: '',
    location: '',
    experience: '',
    education: '',
    skills: ''
  });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // People-specific filter options
  const industries = ['Technology', 'Healthcare', 'Finance', 'Manufacturing', 'Retail', 'Education', 'Marketing', 'Sales'];
  const jobTitles = ['CEO', 'CTO', 'Software Engineer', 'Product Manager', 'Data Scientist', 'Marketing Director', 'Sales Manager', 'HR Manager'];
  const locations = ['United States', 'Europe', 'Asia', 'North America', 'South America', 'Remote'];
  const experienceLevels = ['Entry Level (0-2 years)', 'Mid Level (3-5 years)', 'Senior Level (6-10 years)', 'Executive (10+ years)'];
  const educationLevels = ['High School', 'Bachelor\'s Degree', 'Master\'s Degree', 'PhD', 'MBA'];
  const skillsList = ['JavaScript', 'Python', 'React', 'Node.js', 'AWS', 'Sales', 'Marketing', 'Management'];

  const dummyPeople = [
    {
      id: 1,
      name: 'Sarah Johnson',
      title: 'Chief Technology Officer',
      company: 'TechCorp Innovations',
      industry: 'Technology',
      location: 'San Francisco, CA',
      experience: '15 years',
      education: 'PhD in Computer Science',
      skills: ['Leadership', 'AI/ML', 'Cloud Architecture'],
      email: 'sarah.j@techcorp.com',
      phone: '+1-555-0101',
      linkedIn: 'linkedin.com/in/sarahjohnson',
      status: 'Active',
      avatar: 'SJ'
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
      email: 'michael.chen@datasystems.com',
      phone: '+1-555-0102',
      linkedIn: 'linkedin.com/in/michaelchen',
      status: 'Active',
      avatar: 'MC'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      title: 'Sales Director',
      company: 'HealthPlus Systems',
      industry: 'Healthcare',
      location: 'Boston, MA',
      experience: '12 years',
      education: 'Bachelor\'s in Business',
      skills: ['Enterprise Sales', 'CRM', 'Team Leadership'],
      email: 'emily.rodriguez@healthplus.com',
      phone: '+1-555-0103',
      linkedIn: 'linkedin.com/in/emilyrodriguez',
      status: 'Active',
      avatar: 'ER'
    }
  ];

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setSearchResults(dummyPeople);
      setIsSearching(false);
    }, 1500);
  };

  const FilterDropdown = ({ title, options, value, onChange, icon: Icon }) => (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white appearance-none"
      >
        <option value="">{title}</option>
        {options.map((option, index) => (
          <option key={index} value={option}>{option}</option>
        ))}
      </select>
      <Icon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
      <ChevronDown className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
    </div>
  );

  return (
    <div className="flex h-full bg-gray-50">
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
          <div className="w-8"></div> {/* Spacer for balance */}
        </div>
      </div>

      {/* Filters Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 w-80 bg-white shadow-lg border-r border-gray-200 overflow-y-auto z-20
        transition-transform duration-300 ease-in-out
        ${true ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `} style={{ top: '64px' }}>
        <div className="p-6 border-b border-gray-200">
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveView('company')}
              className="bg-white text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 flex-1 border border-gray-300"
            >
              Company Search
            </button>
            <button className={`${colorScheme.success} text-gray-800 px-4 py-2 rounded-lg text-sm font-medium flex-1 border border-green-200`}>
              People Search
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search people by name, title, company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>

            <FilterDropdown
              title="All Industries"
              options={industries}
              value={filters.industry}
              onChange={(value) => setFilters({...filters, industry: value})}
              icon={Building2}
            />

            <FilterDropdown
              title="Job Title"
              options={jobTitles}
              value={filters.jobTitle}
              onChange={(value) => setFilters({...filters, jobTitle: value})}
              icon={BriefcaseIcon}
            />

            <FilterDropdown
              title="Location"
              options={locations}
              value={filters.location}
              onChange={(value) => setFilters({...filters, location: value})}
              icon={MapPin}
            />

            <FilterDropdown
              title="Experience Level"
              options={experienceLevels}
              value={filters.experience}
              onChange={(value) => setFilters({...filters, experience: value})}
              icon={Award}
            />

            <FilterDropdown
              title="Education"
              options={educationLevels}
              value={filters.education}
              onChange={(value) => setFilters({...filters, education: value})}
              icon={GraduationCap}
            />

            <FilterDropdown
              title="Skills"
              options={skillsList}
              value={filters.skills}
              onChange={(value) => setFilters({...filters, skills: value})}
              icon={Zap}
            />
          </div>

          <button
            onClick={handleSearch}
            disabled={isSearching}
            className="w-full mt-4 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2 font-medium border border-green-700"
          >
            {isSearching ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                Searching...
              </>
            ) : (
              <>
                <Search size={16} />
                Search People
              </>
            )}
          </button>
        </div>
      </div>
      
      {/* Results Area */}
      <div className="flex-1 p-6 overflow-y-auto lg:mt-0 mt-16">
        <div className="max-w-6xl mx-auto">
          {/* Search Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Find Your Perfect <span className="text-green-600">Professional Contacts</span>
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover professionals that match your criteria with our advanced people search technology
            </p>
          </div>

          {/* Stats Cards - People-specific */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users size={20} className="text-blue-600" />
                </div>
                <span className="text-sm text-gray-600">Total Professionals</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">184K</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <TrendingUp size={20} className="text-purple-600" />
                </div>
                <span className="text-sm text-gray-600">New This Month</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">8,245</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Bookmark size={20} className="text-green-600" />
                    </div>
                    <span className="text-sm text-gray-600">Saved Contacts</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">89</p>
                </div>
                <button className="text-green-600 text-sm font-medium hover:underline">
                  View →
                </button>
              </div>
            </div>
          </div>

          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Search Results ({searchResults.length})
                </h3>
              </div>
              <div className="divide-y divide-gray-200">
                {searchResults.map((person) => (
                  <div key={person.id} className="p-6 hover:bg-gray-50 transition">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                          {person.avatar}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold text-gray-900 text-lg">{person.name}</h4>
                            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                              {person.status}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-2">{person.title} at {person.company}</p>
                          
                          <div className="flex flex-wrap gap-4 mb-3 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Building2 size={14} />
                              {person.industry}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin size={14} />
                              {person.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Award size={14} />
                              {person.experience}
                            </span>
                            <span className="flex items-center gap-1">
                              <GraduationCap size={14} />
                              {person.education}
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-3">
                            {person.skills.map((skill, index) => (
                              <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                                {skill}
                              </span>
                            ))}
                          </div>

                          <div className="flex gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Mail size={12} />
                              {person.email}
                            </span>
                            <span className="flex items-center gap-1">
                              <Phone size={12} />
                              {person.phone}
                            </span>
                            <span className="flex items-center gap-1">
                              <Globe size={12} />
                              {person.linkedIn}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                          <Eye size={16} className="text-gray-600" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                          <Bookmark size={16} className="text-gray-600" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                          <MoreVertical size={16} className="text-gray-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {searchResults.length === 0 && !isSearching && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No search performed</h3>
              <p className="text-gray-500">
                Enter your search criteria and click "Search People" to find matching professionals.
              </p>
            </div>
          )}

          {isSearching && (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Searching professionals...</h3>
              <p className="text-gray-500">This may take a few seconds</p>
            </div>
          )}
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
      },
      {
        id: 3,
        name: 'Enterprise SaaS Companies',
        type: 'Company Search',
        criteria: 'Industry: Software, Revenue: $10M-$100M, Employee Size: 50-500',
        results: 1560,
        lastRun: '2024-03-18',
        nextRun: '2024-04-01',
        status: 'paused',
        schedule: 'monthly',
        created: '2024-01-20'
      },
      {
        id: 4,
        name: 'Startup Founders',
        type: 'People Search',
        criteria: 'Title: Founder/CEO, Company Age: 0-3 years, Location: United States',
        results: 234,
        lastRun: '2024-03-15',
        nextRun: '2024-03-22',
        status: 'active',
        schedule: 'weekly',
        created: '2024-03-01'
      }
    ]);
  }, []);

  const handleRunSearch = (searchId) => {
    console.log('Running search:', searchId);
    // Implementation would go here
  };

  const handleEditSearch = (searchId) => {
    console.log('Editing search:', searchId);
    // Implementation would go here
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

// Fixed Documentation View
const DocumentationView = () => {
  const [activeCategory, setActiveCategory] = useState('getting-started');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'getting-started', name: 'Getting Started', icon: Play, description: 'Begin your DataScope journey' },
    { id: 'search-guide', name: 'Search Guide', icon: Search, description: 'Master search functionality' },
    { id: 'data-management', name: 'Data Management', icon: Database, description: 'Organize and manage data' },
    { id: 'exports-reports', name: 'Exports & Reports', icon: Download, description: 'Export data and generate reports' },
    { id: 'api', name: 'API Documentation', icon: Code, description: 'Integrate with our API' },
    { id: 'faq', name: 'FAQ', icon: HelpCircle, description: 'Frequently asked questions' }
  ];

  const articles = {
    'getting-started': [
      { title: 'Welcome to DataScope', content: 'Learn about the platform and its capabilities. Get familiar with the interface and basic navigation.' },
      { title: 'Setting Up Your Account', content: 'Complete guide to configuring your account, setting preferences, and customizing your workspace.' },
      { title: 'First Search Tutorial', content: 'Step-by-step guide to performing your first data search and understanding the results.' }
    ],
    'search-guide': [
      { title: 'Advanced Search Techniques', content: 'Master the search functionality with advanced filters, boolean operators, and complex queries.' },
      { title: 'Boolean Search Operators', content: 'Learn how to use AND, OR, NOT operators to refine your searches and get precise results.' },
      { title: 'Saving Search Queries', content: 'How to save and schedule your search queries for automated updates and notifications.' }
    ],
    'data-management': [
      { title: 'List Management', content: 'Create, organize, and manage your company and people lists effectively.' },
      { title: 'Label System', content: 'Learn how to use labels to categorize and organize your data for better management.' },
      { title: 'Data Quality', content: 'Understand how we maintain data quality and accuracy across our database.' }
    ]
  };

  const featuredArticles = [
    { title: 'How to Export Data', category: 'exports-reports', readTime: '5 min' },
    { title: 'API Rate Limits', category: 'api', readTime: '3 min' },
    { title: 'Troubleshooting Common Issues', category: 'faq', readTime: '7 min' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Documentation</h2>
          <p className="text-gray-600 mt-1">Learn how to make the most of DataScope</p>
        </div>
        <div className="mt-4 lg:mt-0 relative max-w-md w-full">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search documentation..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Featured Articles */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-6 text-white">
        <h3 className="text-lg font-semibold mb-4">Featured Articles</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredArticles.map((article, index) => (
            <div key={index} className="bg-white bg-opacity-10 rounded-lg p-4 hover:bg-opacity-20 transition">
              <h4 className="font-medium mb-2">{article.title}</h4>
              <div className="flex items-center justify-between text-sm text-blue-100">
                <span>{categories.find(cat => cat.id === article.category)?.name}</span>
                <span>{article.readTime} read</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
            <nav className="space-y-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`flex items-center gap-3 w-full px-3 py-3 text-left rounded-lg transition ${
                      activeCategory === category.id
                        ? 'bg-blue-50 text-blue-600 border border-blue-200'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon size={18} />
                    <div className="flex-1">
                      <div className="font-medium">{category.name}</div>
                      <div className="text-xs text-gray-500 mt-1">{category.description}</div>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              {(() => {
                const Icon = categories.find(cat => cat.id === activeCategory)?.icon;
                return Icon ? <Icon size={24} className="text-blue-600" /> : null;
              })()}
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {categories.find(cat => cat.id === activeCategory)?.name}
                </h3>
                <p className="text-gray-600">
                  {categories.find(cat => cat.id === activeCategory)?.description}
                </p>
              </div>
            </div>
            
            <div className="space-y-4">
              {(articles[activeCategory] || []).map((article, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                  <h4 className="font-semibold text-gray-900 mb-2">{article.title}</h4>
                  <p className="text-gray-600 text-sm mb-3">{article.content}</p>
                  <button className="text-blue-600 text-sm font-medium hover:text-blue-700 transition flex items-center gap-1">
                    Read more
                    <ChevronRight size={14} />
                  </button>
                </div>
              ))}
            </div>

            {!articles[activeCategory] && (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">Documentation Coming Soon</h4>
                <p className="text-gray-600 mb-4">We're working on comprehensive documentation for this section.</p>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Contact Support
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Enhanced Settings View with Industry-Standard UI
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
    },
    notifications: {
      email: true,
      push: true,
      weeklyReports: false,
      newMatches: true,
      exportComplete: true,
      systemUpdates: false,
      securityAlerts: true,
      productUpdates: true,
      newsletter: false
    }
  });

  const tabs = [
    { 
      id: 'profile', 
      name: 'Profile Settings', 
      icon: User, 
      description: 'Manage your personal information and account details',
      color: 'blue'
    },
    { 
      id: 'notifications', 
      name: 'Notifications', 
      icon: Bell, 
      description: 'Control your notification preferences',
      color: 'purple'
    }
  ];

  const handleSaveSettings = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Settings saved:', settings);
    setIsSaving(false);
  };

  const handleResetSettings = () => {
    if (window.confirm('Are you sure you want to reset all settings to default?')) {
      console.log('Resetting settings...');
    }
  };

  const ActiveIcon = tabs.find(tab => tab.id === activeTab)?.icon;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-800">Account Settings</h2>
          <p className="text-gray-600 mt-2">Manage your preferences and customize your experience</p>
        </div>
        <div className="flex gap-3 mt-4 lg:mt-0">
          <button
            onClick={handleResetSettings}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200 font-medium flex items-center gap-2"
          >
            <RefreshCw size={18} />
            Reset
          </button>
          <button
            onClick={handleSaveSettings}
            disabled={isSaving}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/25"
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

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Enhanced Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 text-lg mb-2">Preferences</h3>
              <p className="text-sm text-gray-600">Customize your experience</p>
            </div>
            
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-4 w-full px-4 py-4 text-left rounded-xl transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border border-blue-200 shadow-sm'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-transparent'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${
                      isActive ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
                    }`}>
                      <Icon size={18} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm">{tab.name}</div>
                      <div className="text-xs text-gray-500 mt-1">{tab.description}</div>
                    </div>
                    {isActive && (
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Enhanced Content Area */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            {/* Tab Header */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                {ActiveIcon && (
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                    <ActiveIcon size={20} className="text-white" />
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {tabs.find(tab => tab.id === activeTab)?.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {tabs.find(tab => tab.id === activeTab)?.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6">
              {activeTab === 'profile' && (
                <div className="space-y-8">
                  {/* Profile Header */}
                  <div className="flex items-center gap-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
                      JS
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-900">{settings.profile.name}</h4>
                      <p className="text-gray-600">{settings.profile.jobTitle} • {settings.profile.department}</p>
                      <p className="text-sm text-gray-500 mt-1">{settings.profile.company} • {settings.profile.location}</p>
                    </div>
                    <button className="px-4 py-2 bg-white text-gray-700 rounded-lg border border-gray-300 hover:bg-gray-50 transition font-medium">
                      <Edit size={16} className="inline mr-2" />
                      Edit Profile
                    </button>
                  </div>

                  {/* Bio Section */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-3">About</label>
                    <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                      <p className="text-gray-700 leading-relaxed">{settings.profile.bio}</p>
                    </div>
                  </div>

                  {/* Form Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Full Name</label>
                      <input
                        type="text"
                        value={settings.profile.name}
                        onChange={(e) => setSettings({
                          ...settings,
                          profile: { ...settings.profile, name: e.target.value }
                        })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
                        placeholder="Enter your location"
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Email Notifications */}
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                          <Mail size={20} className="text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">Email Notifications</h4>
                          <p className="text-sm text-gray-600">Manage your email preferences</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        {Object.entries(settings.notifications)
                          .filter(([key]) => ['email', 'weeklyReports', 'newMatches', 'exportComplete', 'newsletter'].includes(key))
                          .map(([key, value]) => (
                          <div key={key} className="flex items-center justify-between py-2">
                            <div>
                              <p className="font-medium text-gray-900 capitalize">
                                {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                              </p>
                              <p className="text-sm text-gray-600">
                                Receive email alerts for {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                              </p>
                            </div>
                            <button
                              onClick={() => setSettings({
                                ...settings,
                                notifications: {
                                  ...settings.notifications,
                                  [key]: !value
                                }
                              })}
                              className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                                value ? 'bg-blue-600' : 'bg-gray-300'
                              }`}
                            >
                              <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                                  value ? 'translate-x-6' : 'translate-x-1'
                                }`}
                              />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* System Notifications */}
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                          <Bell size={20} className="text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">System Notifications</h4>
                          <p className="text-sm text-gray-600">App and security alerts</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        {Object.entries(settings.notifications)
                          .filter(([key]) => ['push', 'systemUpdates', 'securityAlerts', 'productUpdates'].includes(key))
                          .map(([key, value]) => (
                          <div key={key} className="flex items-center justify-between py-2">
                            <div>
                              <p className="font-medium text-gray-900 capitalize">
                                {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                              </p>
                              <p className="text-sm text-gray-600">
                                Get notified about {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                              </p>
                            </div>
                            <button
                              onClick={() => setSettings({
                                ...settings,
                                notifications: {
                                  ...settings.notifications,
                                  [key]: !value
                                }
                              })}
                              className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                                value ? 'bg-purple-600' : 'bg-gray-300'
                              }`}
                            >
                              <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                                  value ? 'translate-x-6' : 'translate-x-1'
                                }`}
                              />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Notification Summary */}
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-4">Notification Summary</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                      <div className="bg-white rounded-xl p-4 border border-gray-200">
                        <div className="text-2xl font-bold text-blue-600">
                          {Object.values(settings.notifications).filter(Boolean).length}
                        </div>
                        <div className="text-sm text-gray-600">Active Notifications</div>
                      </div>
                      <div className="bg-white rounded-xl p-4 border border-gray-200">
                        <div className="text-2xl font-bold text-green-600">
                          {Object.entries(settings.notifications).filter(([key]) => ['email', 'weeklyReports', 'newMatches'].includes(key) && settings.notifications[key]).length}
                        </div>
                        <div className="text-sm text-gray-600">Email Alerts</div>
                      </div>
                      <div className="bg-white rounded-xl p-4 border border-gray-200">
                        <div className="text-2xl font-bold text-purple-600">
                          {Object.entries(settings.notifications).filter(([key]) => ['push', 'systemUpdates', 'securityAlerts'].includes(key) && settings.notifications[key]).length}
                        </div>
                        <div className="text-sm text-gray-600">System Alerts</div>
                      </div>
                    </div>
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

// Updated Exports View to match the provided design
const ExportsView = () => {
  const [exports, setExports] = useState([]);

  useEffect(() => {
    setExports([
      {
        id: 1,
        searchType: 'People',
        team: 'Nihal Ahmed',
        records: 832,
        search: '?Current Job L...',
        lastModified: '19 Sep 2025',
        file: 'Download',
        action: '...'
      },
      {
        id: 2,
        searchType: 'People',
        team: 'Nihal Ahmed',
        records: 830,
        search: '?Labels Conta...',
        lastModified: '19 Sep 2025',
        file: 'Download',
        action: '...'
      },
      {
        id: 3,
        searchType: 'People',
        team: 'Nihal Ahmed',
        records: 250,
        search: '?Contact Inclu...',
        lastModified: '15 Sep 2025',
        file: 'Download',
        action: '...'
      },
      {
        id: 4,
        searchType: 'People',
        team: 'Nihal Ahmed',
        records: 250,
        search: '?Contact Inclu...',
        lastModified: '15 Sep 2025',
        file: 'Download',
        action: '...'
      },
      {
        id: 5,
        searchType: 'Company',
        team: 'Nihal Ahmed',
        records: 25,
        search: '?Company Hq ...',
        lastModified: '13 Sep 2025',
        file: 'Download',
        action: '...'
      },
      {
        id: 6,
        searchType: 'People',
        team: 'Nihal Ahmed',
        records: 30,
        search: '?Modality=Sav...',
        lastModified: '13 Sep 2025',
        file: 'Download',
        action: '...'
      }
    ]);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Exports</h2>
          <p className="text-gray-600 mt-1">Manage your data exports and download history</p>
        </div>
      </div>

      {/* Exports Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-900">Search Type</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-900">Team</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-900">Records</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-900">Search</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-900">Last Modified</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-900">File</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-900">Action</th>
              </tr>
            </thead>
            <tbody>
              {exports.map((exportItem) => (
                <tr key={exportItem.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      exportItem.searchType === 'Company' 
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {exportItem.searchType}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <p className="text-gray-900">{exportItem.team}</p>
                  </td>
                  <td className="py-4 px-6">
                    <p className="text-gray-900">{exportItem.records}</p>
                  </td>
                  <td className="py-4 px-6">
                    <p className="text-gray-900">{exportItem.search}</p>
                  </td>
                  <td className="py-4 px-6">
                    <p className="text-gray-900">{exportItem.lastModified}</p>
                  </td>
                  <td className="py-4 px-6">
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      {exportItem.file}
                    </button>
                  </td>
                  <td className="py-4 px-6">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                      <MoreHorizontal size={16} className="text-gray-600" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="text-sm text-gray-700">
              <span>1-6 of 6 Results</span>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-200 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed">
                <ChevronLeft size={16} className="text-gray-600" />
              </button>
              
              <button className="w-8 h-8 bg-blue-600 text-white rounded-lg text-sm font-medium">
                1
              </button>
              
              <button className="p-2 hover:bg-gray-200 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed">
                <ChevronRight size={16} className="text-gray-600" />
              </button>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-700">Jump to page</span>
              <input 
                type="number" 
                min="1" 
                max="1"
                className="w-16 px-2 py-1 border border-gray-300 rounded text-sm"
                defaultValue="1"
              />
              <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300 transition">
                Go
              </button>
            </div>
          </div>
        </div>
      </div>

      {exports.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Download className="h-8 w-8 text-gray-400" />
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
      case 'docs':
        return <DocumentationView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView setActiveView={setActiveView} />;
    }
  };

  // Always show sidebar with main content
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
        flex-1 p-6 lg:p-8 overflow-auto transition-all duration-300
        ${isSidebarOpen ? 'ml-0 lg:ml-64' : 'ml-0 lg:ml-20'}
      `}>
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-800">
              Welcome back, {user?.name || 'Guest'}!
            </h2>
            <p className="text-gray-600 mt-1">Here's what's happening with your data today.</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 flex items-center gap-2">
              <Building2 size={16} className="text-gray-400" />
              <span className="text-gray-700 font-medium">{selectedPortal}</span>
            </div>
            <button
              onClick={handlePortalSelect}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2 border border-blue-700"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-globe sm:w-4 sm:h-4" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                <path d="M2 12h20"></path>
              </svg>
              Switch Portal
            </button>
          </div>
        </div>

        {/* Main Content */}
        {renderActiveView()}
      </main>
    </div>
  );
};

export default UserDashboard; 