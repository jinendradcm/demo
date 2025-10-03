import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Check, 
  AlertCircle, 
  Download, 
  Users, 
  Building, 
  BarChart3, 
  Settings, 
  Bell,
  Globe,
  Menu,
  TrendingUp,
  Activity,
  PieChart,
  Target,
  Zap,
  Clock,
  Smile,
  Search,
  Filter,
  Upload,
  Edit,
  Plus,
  Eye,
  Trash2,
  MoreHorizontal,
  Mail,
  Phone,
  MapPin,
  Database,
  RefreshCw,
  FileText,
  Calendar,
  User,
  DownloadCloud,
  History,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight
} from 'lucide-react';
import SidebarAdmin from './SidebarAdmin';
import { adminServices } from '../services/admin';

// Unified light color scheme
const colorScheme = {
  primary: 'from-blue-100 to-blue-200',
  secondary: 'from-purple-100 to-purple-200',
  success: 'from-green-100 to-green-200',
  warning: 'from-yellow-100 to-yellow-200',
  info: 'from-cyan-100 to-cyan-200',
  light: 'from-gray-100 to-gray-200'
};

// Chart Components
const IndustryPieChart = () => {
  const industryData = [
    { name: 'Technology', value: 28, color: '#3B82F6' },
    { name: 'Healthcare', value: 22, color: '#10B981' },
    { name: 'Finance', value: 18, color: '#8B5CF6' },
    { name: 'Manufacturing', value: 12, color: '#F59E0B' },
    { name: 'Retail', value: 10, color: '#EF4444' },
    { name: 'Energy', value: 6, color: '#06B6D4' },
    { name: 'Other', value: 4, color: '#6B7280' }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Industry Distribution</h3>
      <div className="flex flex-col lg:flex-row items-center gap-4 sm:gap-6">
        <div className="relative w-40 h-40 sm:w-48 sm:h-48">
          <svg width="100%" height="100%" viewBox="0 0 42 42" className="rotate-[-90deg]">
            {industryData.reduce((acc, sector, index) => {
              const previousValue = acc;
              const percentage = sector.value;
              const angle = (percentage / 100) * 360;
              const x1 = 21 + 21 * Math.cos((previousValue * 3.6 * Math.PI) / 180);
              const y1 = 21 + 21 * Math.sin((previousValue * 3.6 * Math.PI) / 180);
              const x2 = 21 + 21 * Math.cos(((previousValue + percentage) * 3.6 * Math.PI) / 180);
              const y2 = 21 + 21 * Math.sin(((previousValue + percentage) * 3.6 * Math.PI) / 180);
              const largeArc = percentage > 50 ? 1 : 0;
              
              const path = `M 21 21 L ${x1} ${y1} A 21 21 0 ${largeArc} 1 ${x2} ${y2} Z`;
              
              acc += percentage;
              
              return (
                <React.Fragment key={sector.name}>
                  <path d={path} fill={sector.color} stroke="white" strokeWidth="1" />
                  {acc}
                </React.Fragment>
              );
            }, 0)}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-gray-900">100%</div>
              <div className="text-xs sm:text-sm text-gray-600">Total</div>
            </div>
          </div>
        </div>
        <div className="flex-1 min-w-0 w-full">
          <div className="space-y-2 sm:space-y-3">
            {industryData.map((sector) => (
              <div key={sector.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                  <div 
                    className="w-3 h-3 rounded-full flex-shrink-0" 
                    style={{ backgroundColor: sector.color }}
                  />
                  <span className="text-sm font-medium text-gray-700 truncate">{sector.name}</span>
                </div>
                <div className="flex items-center gap-2 ml-2">
                  <span className="text-sm font-semibold text-gray-900 whitespace-nowrap">{sector.value}%</span>
                  <div className="w-16 sm:w-20 bg-gray-200 rounded-full h-2 flex-shrink-0">
                    <div 
                      className="h-2 rounded-full" 
                      style={{ 
                        width: `${sector.value}%`,
                        backgroundColor: sector.color 
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const GrowthBarChart = () => {
  const growthData = [
    { month: 'Jan', new: 1200, existing: 4500, growth: 15 },
    { month: 'Feb', new: 1350, existing: 4700, growth: 18 },
    { month: 'Mar', new: 980, existing: 4900, growth: 12 },
    { month: 'Apr', new: 1650, existing: 5100, growth: 22 },
    { month: 'May', new: 1420, existing: 5300, growth: 19 },
    { month: 'Jun', new: 1890, existing: 5600, growth: 25 }
  ];

  const maxValue = Math.max(...growthData.map(d => d.new + d.existing));

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Growth & Performance</h3>
      <div className="space-y-3 sm:space-y-4">
        {growthData.map((item) => (
          <div key={item.month} className="space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
              <span className="text-sm font-medium text-gray-700">{item.month}</span>
              <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
                <span className="text-xs text-gray-500 whitespace-nowrap">
                  New: {item.new.toLocaleString()}
                </span>
                <span className="text-xs text-gray-500 whitespace-nowrap">
                  Existing: {item.existing.toLocaleString()}
                </span>
                <span className={`text-xs font-medium whitespace-nowrap ${
                  item.growth >= 20 ? 'text-green-600' : 
                  item.growth >= 15 ? 'text-blue-600' : 'text-yellow-600'
                }`}>
                  +{item.growth}%
                </span>
              </div>
            </div>
            <div className="flex h-4 sm:h-6 bg-gray-100 rounded-lg overflow-hidden">
              <div 
                className="bg-blue-500 transition-all duration-500"
                style={{ width: `${(item.new / maxValue) * 100}%` }}
                title={`New: ${item.new}`}
              />
              <div 
                className="bg-green-500 transition-all duration-500"
                style={{ width: `${(item.existing / maxValue) * 100}%` }}
                title={`Existing: ${item.existing}`}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded"></div>
          <span className="text-xs text-gray-600">New Customers</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span className="text-xs text-gray-600">Existing Customers</span>
        </div>
      </div>
    </div>
  );
};

const IndustryTreemap = () => {
  const treemapData = [
    { name: 'Technology', value: 3500, subSectors: ['Software', 'Hardware', 'IT Services'] },
    { name: 'Healthcare', value: 2800, subSectors: ['Pharmaceuticals', 'Medical Devices', 'Healthcare Services'] },
    { name: 'Finance', value: 2200, subSectors: ['Banking', 'Insurance', 'Investment'] },
    { name: 'Manufacturing', value: 1800, subSectors: ['Automotive', 'Electronics', 'Industrial'] },
    { name: 'Retail', value: 1500, subSectors: ['E-commerce', 'Brick & Mortar', 'Wholesale'] },
    { name: 'Energy', value: 1200, subSectors: ['Oil & Gas', 'Renewable', 'Utilities'] }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Industry Market Share Treemap</h3>
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-3">
        {treemapData.map((industry, index) => (
          <div 
            key={industry.name}
            className={`p-3 sm:p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 cursor-pointer ${
              index % 3 === 0 ? 'bg-blue-50 border-blue-200' :
              index % 3 === 1 ? 'bg-green-50 border-green-200' :
              'bg-purple-50 border-purple-200'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-gray-900 text-sm sm:text-base">{industry.name}</span>
              <span className="text-xs sm:text-sm font-bold text-gray-700">
                {((industry.value / treemapData.reduce((sum, d) => sum + d.value, 0)) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              {industry.value.toLocaleString()}
            </div>
            <div className="space-y-1">
              {industry.subSectors.map((subSector, subIndex) => (
                <div key={subSector} className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    subIndex === 0 ? 'bg-blue-500' :
                    subIndex === 1 ? 'bg-green-500' : 'bg-purple-500'
                  }`} />
                  <span className="text-xs text-gray-600 truncate">{subSector}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// New Detailed Pie Chart Component
const DetailedPieChart = () => {
  const detailedData = [
    { name: 'Enterprise Software', value: 35, color: '#3B82F6' },
    { name: 'Healthcare IT', value: 20, color: '#10B981' },
    { name: 'FinTech', value: 15, color: '#8B5CF6' },
    { name: 'E-commerce', value: 12, color: '#F59E0B' },
    { name: 'Manufacturing Tech', value: 8, color: '#EF4444' },
    { name: 'Clean Energy', value: 6, color: '#06B6D4' },
    { name: 'Other Sectors', value: 4, color: '#6B7280' }
  ];

  const total = detailedData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Sub-Sector Distribution</h3>
      <div className="flex flex-col lg:flex-row items-center gap-4 sm:gap-6">
        <div className="relative w-40 h-40 sm:w-48 sm:h-48">
          <svg width="100%" height="100%" viewBox="0 0 42 42" className="rotate-[-90deg]">
            {detailedData.reduce((acc, sector, index) => {
              const previousValue = acc;
              const percentage = sector.value;
              const angle = (percentage / 100) * 360;
              const x1 = 21 + 21 * Math.cos((previousValue * 3.6 * Math.PI) / 180);
              const y1 = 21 + 21 * Math.sin((previousValue * 3.6 * Math.PI) / 180);
              const x2 = 21 + 21 * Math.cos(((previousValue + percentage) * 3.6 * Math.PI) / 180);
              const y2 = 21 + 21 * Math.sin(((previousValue + percentage) * 3.6 * Math.PI) / 180);
              const largeArc = percentage > 50 ? 1 : 0;
              
              const path = `M 21 21 L ${x1} ${y1} A 21 21 0 ${largeArc} 1 ${x2} ${y2} Z`;
              
              acc += percentage;
              
              return (
                <React.Fragment key={sector.name}>
                  <path d={path} fill={sector.color} stroke="white" strokeWidth="1" />
                  {acc}
                </React.Fragment>
              );
            }, 0)}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-gray-900">{total}%</div>
              <div className="text-xs sm:text-sm text-gray-600">Coverage</div>
            </div>
          </div>
        </div>
        <div className="flex-1 min-w-0 w-full">
          <div className="space-y-2 sm:space-y-3">
            {detailedData.map((sector) => (
              <div key={sector.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                  <div 
                    className="w-3 h-3 rounded-full flex-shrink-0" 
                    style={{ backgroundColor: sector.color }}
                  />
                  <span className="text-sm font-medium text-gray-700 truncate">{sector.name}</span>
                </div>
                <div className="flex items-center gap-2 ml-2">
                  <span className="text-sm font-semibold text-gray-900 whitespace-nowrap">{sector.value}%</span>
                  <div className="w-16 sm:w-20 bg-gray-200 rounded-full h-2 flex-shrink-0">
                    <div 
                      className="h-2 rounded-full" 
                      style={{ 
                        width: `${sector.value}%`,
                        backgroundColor: sector.color 
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Customer Flow Pie Chart - Replacing SankeyDiagram
const CustomerFlowPieChart = () => {
  const customerData = [
    { 
      name: 'Technology', 
      newCustomers: 450, 
      existingCustomers: 1250,
      color: '#3B82F6',
      newColor: '#60A5FA',
      existingColor: '#1D4ED8'
    },
    { 
      name: 'Healthcare', 
      newCustomers: 320, 
      existingCustomers: 980,
      color: '#10B981',
      newColor: '#34D399',
      existingColor: '#047857'
    },
    { 
      name: 'Finance', 
      newCustomers: 280, 
      existingCustomers: 750,
      color: '#8B5CF6',
      newColor: '#A78BFA',
      existingColor: '#7C3AED'
    },
    { 
      name: 'Manufacturing', 
      newCustomers: 190, 
      existingCustomers: 620,
      color: '#F59E0B',
      newColor: '#FBBF24',
      existingColor: '#D97706'
    },
    { 
      name: 'Retail', 
      newCustomers: 210, 
      existingCustomers: 480,
      color: '#EF4444',
      newColor: '#F87171',
      existingColor: '#DC2626'
    },
    { 
      name: 'Energy', 
      newCustomers: 150, 
      existingCustomers: 320,
      color: '#06B6D4',
      newColor: '#22D3EE',
      existingColor: '#0891B2'
    }
  ];

  const totalNew = customerData.reduce((sum, item) => sum + item.newCustomers, 0);
  const totalExisting = customerData.reduce((sum, item) => sum + item.existingCustomers, 0);
  const totalCustomers = totalNew + totalExisting;

  // Prepare data for the pie chart - showing total customers by industry
  const pieData = customerData.map(item => ({
    name: item.name,
    value: item.newCustomers + item.existingCustomers,
    color: item.color,
    newCustomers: item.newCustomers,
    existingCustomers: item.existingCustomers
  }));

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Distribution by Industry</h3>
      
      {/* Overall Stats */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className="bg-blue-50 p-3 sm:p-4 rounded-xl border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm text-blue-700 font-medium">New Customers</p>
              <p className="text-lg sm:text-xl font-bold text-blue-900">{totalNew.toLocaleString()}</p>
            </div>
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-green-50 p-3 sm:p-4 rounded-xl border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm text-green-700 font-medium">Existing Customers</p>
              <p className="text-lg sm:text-xl font-bold text-green-900">{totalExisting.toLocaleString()}</p>
            </div>
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Users className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-4 sm:gap-6">
        {/* Pie Chart */}
        <div className="relative w-40 h-40 sm:w-48 sm:h-48">
          <svg width="100%" height="100%" viewBox="0 0 42 42" className="rotate-[-90deg]">
            {pieData.reduce((acc, sector, index) => {
              const previousValue = acc;
              const percentage = (sector.value / totalCustomers) * 100;
              const angle = (percentage / 100) * 360;
              const x1 = 21 + 21 * Math.cos((previousValue * 3.6 * Math.PI) / 180);
              const y1 = 21 + 21 * Math.sin((previousValue * 3.6 * Math.PI) / 180);
              const x2 = 21 + 21 * Math.cos(((previousValue + percentage) * 3.6 * Math.PI) / 180);
              const y2 = 21 + 21 * Math.sin(((previousValue + percentage) * 3.6 * Math.PI) / 180);
              const largeArc = percentage > 50 ? 1 : 0;
              
              const path = `M 21 21 L ${x1} ${y1} A 21 21 0 ${largeArc} 1 ${x2} ${y2} Z`;
              
              acc += percentage;
              
              return (
                <React.Fragment key={sector.name}>
                  <path d={path} fill={sector.color} stroke="white" strokeWidth="1" />
                  {acc}
                </React.Fragment>
              );
            }, 0)}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-gray-900">{totalCustomers.toLocaleString()}</div>
              <div className="text-xs sm:text-sm text-gray-600">Total</div>
            </div>
          </div>
        </div>

        {/* Legend and Details */}
        <div className="flex-1 min-w-0 w-full">
          <div className="space-y-2 sm:space-y-3">
            {pieData.map((sector) => {
              const percentage = ((sector.value / totalCustomers) * 100).toFixed(1);
              const newPercentage = ((sector.newCustomers / sector.value) * 100).toFixed(1);
              const existingPercentage = ((sector.existingCustomers / sector.value) * 100).toFixed(1);
              
              return (
                <div key={sector.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                      <div 
                        className="w-3 h-3 rounded-full flex-shrink-0" 
                        style={{ backgroundColor: sector.color }}
                      />
                      <span className="text-sm font-medium text-gray-700 truncate">{sector.name}</span>
                    </div>
                    <div className="flex items-center gap-2 ml-2">
                      <span className="text-sm font-semibold text-gray-900 whitespace-nowrap">{percentage}%</span>
                      <div className="w-16 sm:w-20 bg-gray-200 rounded-full h-2 flex-shrink-0">
                        <div 
                          className="h-2 rounded-full" 
                          style={{ 
                            width: `${percentage}%`,
                            backgroundColor: sector.color 
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Breakdown within each sector */}
                  <div className="flex items-center justify-between text-xs text-gray-600 pl-5">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                      <span>New: {sector.newCustomers.toLocaleString()}</span>
                      <span>({newPercentage}%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span>Existing: {sector.existingCustomers.toLocaleString()}</span>
                      <span>({existingPercentage}%)</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Color Legend */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mt-4 pt-4 border-t border-gray-200 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-400 rounded"></div>
          <span>New Customers</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span>Existing Customers</span>
        </div>
      </div>
    </div>
  );
};

// Fixed StatCard component - corrected 'trend' spelling
const StatCard = ({ icon: Icon, title, value, subtitle, trend, gradient }) => (
  <div className={`bg-gradient-to-br ${gradient} p-4 rounded-2xl shadow-lg border border-white border-opacity-50 backdrop-blur-sm hover:scale-105 transition-transform duration-300 transform-gpu hover:shadow-2xl hover:z-10 relative`}>
    <div className="flex items-center justify-between">
      <div className="min-w-0 flex-1">
        <p className="text-gray-700 text-sm font-medium truncate">{title}</p>
        <p className="text-xl sm:text-2xl font-bold text-gray-900 mt-1 truncate">{value}</p>
        {subtitle && <p className="text-gray-600 text-xs mt-1 truncate">{subtitle}</p>}
        {trend && (
          <div className="flex items-center gap-1 mt-1">
            <TrendingUp size={12} className="text-gray-700 flex-shrink-0" />
            <p className="text-gray-700 text-xs font-medium truncate">{trend}</p>
          </div>
        )}
      </div>
      <div className="p-2 rounded-2xl bg-white bg-opacity-50 ml-3 flex-shrink-0">
        <Icon size={20} className="text-gray-700 sm:w-6 sm:h-6" />
      </div>
    </div>
  </div>
);

// Enhanced Pagination Component
const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  totalItems, 
  itemsPerPage,
  onItemsPerPageChange 
}) => {
  const pages = [];
  const maxVisiblePages = 5;
  
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
  
  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
      {/* Items per page selector */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-700 whitespace-nowrap">Show</span>
        <select
          value={itemsPerPage}
          onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
          className="px-2 sm:px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
        </select>
        <span className="text-sm text-gray-700 whitespace-nowrap">per page</span>
      </div>

      {/* Page info */}
      <div className="text-sm text-gray-700 text-center sm:text-left">
        Showing <span className="font-semibold">{startItem}-{endItem}</span> of{' '}
        <span className="font-semibold">{totalItems.toLocaleString()}</span> results
      </div>

      {/* Pagination controls */}
      <div className="flex items-center gap-1">
        {/* First page */}
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronsLeft size={14} className="sm:w-4 sm:h-4" />
        </button>

        {/* Previous page */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={14} className="sm:w-4 sm:h-4" />
        </button>

        {/* Page numbers */}
        {pages.map(page => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`min-w-[2rem] sm:min-w-[2.5rem] px-2 sm:px-3 py-1.5 sm:py-2 text-sm font-medium rounded-lg border transition-all duration-200 ${
              currentPage === page
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            {page}
          </button>
        ))}

        {/* Next page */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight size={14} className="sm:w-4 sm:h-4" />
        </button>

        {/* Last page */}
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronsRight size={14} className="sm:w-4 sm:h-4" />
        </button>
      </div>
    </div>
  );
};

// Upload Logs Component
const UploadLogsModal = ({ isOpen, onClose, uploadData }) => {
  if (!isOpen) return null;

  const logs = [
    { id: 1, timestamp: '2024-01-15 10:30:23', action: 'File validated', status: 'success' },
    { id: 2, timestamp: '2024-01-15 10:30:25', action: 'Data processing started', status: 'success' },
    { id: 3, timestamp: '2024-01-15 10:31:10', action: '3 duplicate records found', status: 'warning' },
    { id: 4, timestamp: '2024-01-15 10:31:45', action: 'Data import completed', status: 'success' },
    { id: 5, timestamp: '2024-01-15 10:31:46', action: '1564 records imported successfully', status: 'success' }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 truncate">Upload Logs</h3>
            <p className="text-sm text-gray-600 mt-1 truncate">{uploadData?.fileName || 'Upload details'}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0 ml-4"
          >
            <Trash2 size={20} className="text-gray-400" />
          </button>
        </div>
        
        <div className="p-4 sm:p-6 overflow-y-auto">
          <div className="space-y-3 sm:space-y-4">
            {logs.map((log) => (
              <div key={log.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  log.status === 'success' ? 'bg-green-500' : 
                  log.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                }`} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-gray-900 break-words">{log.action}</p>
                  <p className="text-xs text-gray-500 mt-1">{log.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex justify-end p-4 sm:p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

// Data Upload Component with Insert and Update modes
const DataUploadSection = ({ type, onUploadComplete }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [validationResult, setValidationResult] = useState(null);
  const [duplicateStrategy, setDuplicateStrategy] = useState('skip');
  const [operationType, setOperationType] = useState('insert');
  const [uploadError, setUploadError] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState(null);

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setValidationResult(null);
    setUploadError(null);
    setUploadSuccess(null);
    
    // Simulate file validation
    setTimeout(() => {
      setValidationResult({
        isValid: true,
        errors: [],
        warnings: operationType === 'insert' 
          ? ['3 rows have missing email addresses'] 
          : ['2 records will be updated with new information'],
        totalRows: 1567,
        validRows: 1564,
        duplicateRows: operationType === 'insert' ? 23 : 0,
        updateRows: operationType === 'update' ? 45 : 0,
        previewData: Array(5).fill().map((_, i) => ({
          id: i + 1,
          ...(type === 'companies' ? {
            name: `Company ${i + 1}`,
            industry: 'Technology',
            employeeCount: Math.floor(Math.random() * 1000) + 50,
            revenue: Math.floor(Math.random() * 10000000) + 1000000,
            website: `https://company${i + 1}.com`
          } : {
            firstName: `John`,
            lastName: `Doe ${i + 1}`,
            position: 'Manager',
            company: `Company ${i + 1}`,
            email: `john.doe${i + 1}@company.com`,
            phone: `+1-555-01${i.toString().padStart(2, '0')}`
          })
        }))
      });
    }, 1500);
  };

  const handleUpload = async () => {
    if (!selectedFile || !validationResult?.isValid) return;

    setIsUploading(true);
    setUploadProgress(0);
    setUploadError(null);
    setUploadSuccess(null);

    try {
      let response;
      
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) { // Stop at 90% to wait for API response
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 300);

      // Call the appropriate API based on type
      if (type === 'companies') {
        response = await adminServices.uploadCompanies(selectedFile);
      } else {
        response = await adminServices.uploadContacts(selectedFile);
      }

      clearInterval(progressInterval);
      setUploadProgress(100);
      
      // Handle successful upload
      setUploadSuccess({
        message: `${type === 'companies' ? 'Companies' : 'Contacts'} uploaded successfully!`,
        details: response.data || response
      });

      // Reset form after successful upload
      setTimeout(() => {
        setSelectedFile(null);
        setValidationResult(null);
        setIsUploading(false);
        setUploadProgress(0);
        onUploadComplete?.();
      }, 2000);

    } catch (error) {
      setUploadError({
        message: `Failed to upload ${type === 'companies' ? 'companies' : 'contacts'}`,
        details: error.response?.data?.message || error.message || 'Unknown error occurred'
      });
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 hover:shadow-xl transition-all duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 gap-3 sm:gap-0">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Upload size={20} />
          <span className="truncate">{operationType === 'insert' ? 'Insert Data' : 'Update Data'} - {type === 'companies' ? 'Companies' : 'Contacts'}</span>
        </h3>
        
        {/* Operation Type Toggle */}
        <div className="flex bg-gray-100 rounded-xl p-1 self-start">
          <button
            onClick={() => setOperationType('insert')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg transition-all duration-200 text-xs sm:text-sm ${
              operationType === 'insert'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Database size={14} className="sm:w-4 sm:h-4" />
            <span className="whitespace-nowrap">Insert Data</span>
          </button>
          <button
            onClick={() => setOperationType('update')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg transition-all duration-200 text-xs sm:text-sm ${
              operationType === 'update'
                ? 'bg-white text-green-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <RefreshCw size={14} className="sm:w-4 sm:h-4" />
            <span className="whitespace-nowrap">Update Data</span>
          </button>
        </div>
      </div>

      {/* Operation Description */}
      <div className={`mb-4 sm:mb-6 p-3 sm:p-4 rounded-xl border ${
        operationType === 'insert' 
          ? 'bg-blue-50 border-blue-200' 
          : 'bg-green-50 border-green-200'
      }`}>
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-lg flex-shrink-0 ${
            operationType === 'insert' ? 'bg-blue-100' : 'bg-green-100'
          }`}>
            {operationType === 'insert' ? (
              <Database className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            ) : (
              <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <h4 className={`font-semibold text-sm sm:text-base ${
              operationType === 'insert' ? 'text-blue-900' : 'text-green-900'
            }`}>
              {operationType === 'insert' ? 'Insert New Records' : 'Update Existing Records'}
            </h4>
            <p className={`text-xs sm:text-sm mt-1 ${
              operationType === 'insert' ? 'text-blue-700' : 'text-green-700'
            }`}>
              {operationType === 'insert' 
                ? 'Add new records to the database. Duplicate records will be handled according to your selected strategy.'
                : 'Update existing records in the database. Records will be matched based on unique identifiers.'
              }
            </p>
          </div>
        </div>
      </div>

      {/* File Upload Area */}
      <div className={`border-2 border-dashed rounded-2xl p-4 sm:p-6 md:p-8 text-center transition-all duration-200 ${
        selectedFile 
          ? operationType === 'insert' ? 'border-green-300 bg-green-50' : 'border-blue-300 bg-blue-50'
          : 'border-gray-300 hover:border-blue-400 bg-gray-50'
      }`}>
        {!selectedFile ? (
          <div className="space-y-3 sm:space-y-4">
            {operationType === 'insert' ? (
              <Upload className="mx-auto h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-gray-400" />
            ) : (
              <RefreshCw className="mx-auto h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-gray-400" />
            )}
            <div>
              <p className="text-base sm:text-lg font-medium text-gray-900">
                {operationType === 'insert' 
                  ? `Upload ${type === 'companies' ? 'Company' : 'Contact'} Data to Insert`
                  : `Upload ${type === 'companies' ? 'Company' : 'Contact'} Data to Update`
                }
              </p>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {operationType === 'insert'
                  ? `Supports CSV, XLSX files with ${type === 'companies' ? 'company' : 'contact'} information up to 50MB`
                  : `Supports CSV, XLSX files with ${type === 'companies' ? 'company' : 'contact'} updates up to 50MB`
                }
              </p>
            </div>
            <label className={`inline-flex items-center px-3 sm:px-4 py-2 rounded-xl cursor-pointer hover:shadow-lg transition-all duration-300 text-xs sm:text-sm ${
              operationType === 'insert'
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700'
                : 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700'
            }`}>
              <Upload className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
              Browse Files
              <input
                type="file"
                className="hidden"
                accept=".csv,.xlsx,.xls"
                onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
              />
            </label>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            <Check className="mx-auto h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-green-500" />
            <div>
              <p className="text-base sm:text-lg font-medium text-gray-900 truncate">{selectedFile.name}</p>
              <p className="text-xs sm:text-sm text-gray-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
              <p className={`text-xs sm:text-sm font-medium mt-1 ${
                operationType === 'insert' ? 'text-blue-600' : 'text-green-600'
              }`}>
                {operationType === 'insert' 
                  ? `${type === 'companies' ? 'Company' : 'Contact'} Data File - Insert Mode`
                  : `${type === 'companies' ? 'Company' : 'Contact'} Data File - Update Mode`
                }
              </p>
            </div>
            <button
              onClick={() => setSelectedFile(null)}
              className="text-xs sm:text-sm text-red-600 hover:text-red-700"
            >
              Choose different file
            </button>
          </div>
        )}
      </div>

      {/* File Requirements */}
      <div className={`mt-3 sm:mt-4 p-3 sm:p-4 rounded-xl border ${
        operationType === 'insert' ? 'bg-blue-50 border-blue-200' : 'bg-green-50 border-green-200'
      }`}>
        <h4 className={`font-medium mb-2 text-sm sm:text-base ${
          operationType === 'insert' ? 'text-blue-900' : 'text-green-900'
        }`}>
          File Requirements for {operationType === 'insert' ? 'Inserting' : 'Updating'} {type === 'companies' ? 'Companies' : 'Contacts'}:
        </h4>
        <ul className={`text-xs sm:text-sm space-y-1 ${
          operationType === 'insert' ? 'text-blue-800' : 'text-green-800'
        }`}>
          {type === 'companies' ? (
            operationType === 'insert' ? (
              <>
                <li>• Required columns: Company Name, Industry, Website</li>
                <li>• Optional columns: Employee Count, Revenue, Contact Email</li>
                <li>• Unique identifier: Company Name + Website</li>
                <li>• Maximum file size: 50MB • Supported formats: CSV, XLSX</li>
              </>
            ) : (
              <>
                <li>• Required columns: Company ID (or Company Name + Website)</li>
                <li>• Updateable columns: Industry, Employee Count, Revenue, Contact Email</li>
                <li>• Records will be matched by Company ID or unique combination</li>
                <li>• Maximum file size: 50MB • Supported formats: CSV, XLSX</li>
              </>
            )
          ) : (
            operationType === 'insert' ? (
              <>
                <li>• Required columns: First Name, Last Name, Email</li>
                <li>• Optional columns: Phone, Company, Position</li>
                <li>• Unique identifier: Email address</li>
                <li>• Maximum file size: 50MB • Supported formats: CSV, XLSX</li>
              </>
            ) : (
              <>
                <li>• Required columns: Contact ID (or Email address)</li>
                <li>• Updateable columns: First Name, Last Name, Phone, Company, Position</li>
                <li>• Records will be matched by Contact ID or Email address</li>
                <li>• Maximum file size: 50MB • Supported formats: CSV, XLSX</li>
              </>
            )
          )}
        </ul>
      </div>

      {/* Upload Success Message */}
      {uploadSuccess && (
        <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-green-50 border border-green-200 rounded-xl">
          <div className="flex items-center">
            <Check className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 mr-2 flex-shrink-0" />
            <span className="text-green-800 font-medium text-sm sm:text-base">{uploadSuccess.message}</span>
          </div>
          {uploadSuccess.details && (
            <p className="text-xs sm:text-sm text-green-700 mt-1">{JSON.stringify(uploadSuccess.details)}</p>
          )}
        </div>
      )}

      {/* Upload Error Message */}
      {uploadError && (
        <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-red-50 border border-red-200 rounded-xl">
          <div className="flex items-center">
            <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 text-red-600 mr-2 flex-shrink-0" />
            <span className="text-red-800 font-medium text-sm sm:text-base">{uploadError.message}</span>
          </div>
          <p className="text-xs sm:text-sm text-red-700 mt-1">{uploadError.details}</p>
        </div>
      )}

      {validationResult && (
        <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <div className={`bg-gradient-to-br ${colorScheme.info} rounded-xl p-3 sm:p-4 border border-blue-200`}>
              <p className="text-xs sm:text-sm text-gray-700 font-medium">Total Rows</p>
              <p className="text-lg sm:text-xl font-bold text-gray-900">{validationResult.totalRows}</p>
            </div>
            <div className={`bg-gradient-to-br ${colorScheme.success} rounded-xl p-3 sm:p-4 border border-green-200`}>
              <p className="text-xs sm:text-sm text-gray-700 font-medium">
                {operationType === 'insert' ? 'Valid Rows' : 'Rows to Update'}
              </p>
              <p className="text-lg sm:text-xl font-bold text-gray-900">
                {operationType === 'insert' ? validationResult.validRows : validationResult.updateRows}
              </p>
            </div>
            <div className={`bg-gradient-to-br ${
              operationType === 'insert' ? colorScheme.warning : colorScheme.secondary
            } rounded-xl p-3 sm:p-4 border ${
              operationType === 'insert' ? 'border-yellow-200' : 'border-purple-200'
            }`}>
              <p className="text-xs sm:text-sm text-gray-700 font-medium">
                {operationType === 'insert' ? 'Duplicates Found' : 'Records Matched'}
              </p>
              <p className="text-lg sm:text-xl font-bold text-gray-900">
                {operationType === 'insert' ? validationResult.duplicateRows : validationResult.updateRows}
              </p>
            </div>
          </div>

          {validationResult.warnings.length > 0 && (
            <div className={`bg-gradient-to-br ${
              operationType === 'insert' ? colorScheme.warning : colorScheme.info
            } border ${
              operationType === 'insert' ? 'border-yellow-200' : 'border-blue-200'
            } rounded-xl p-3 sm:p-4`}>
              <div className="flex items-center">
                <AlertCircle className={`h-4 w-4 sm:h-5 sm:w-5 mr-2 ${
                  operationType === 'insert' ? 'text-yellow-600' : 'text-blue-600'
                }`} />
                <span className="text-gray-700 font-medium text-sm sm:text-base">
                  {operationType === 'insert' ? 'Validation Warnings' : 'Update Preview'}
                </span>
              </div>
              <ul className="mt-2 text-xs sm:text-sm text-gray-600 list-disc list-inside space-y-1">
                {validationResult.warnings.map((warning, index) => (
                  <li key={index}>{warning}</li>
                ))}
              </ul>
            </div>
          )}

          {operationType === 'insert' && (
            <div className={`bg-gradient-to-br ${colorScheme.light} rounded-xl p-3 sm:p-4 border border-gray-200`}>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Duplicate Handling Strategy</label>
              <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-2 sm:space-y-0">
                <label className="flex items-center">
                  <input 
                    type="radio" 
                    value="skip" 
                    checked={duplicateStrategy === 'skip'} 
                    onChange={(e) => setDuplicateStrategy(e.target.value)} 
                    className="text-blue-600 focus:ring-blue-500" 
                  />
                  <span className="ml-2 text-xs sm:text-sm text-gray-700">Skip duplicates</span>
                </label>
                <label className="flex items-center">
                  <input 
                    type="radio" 
                    value="override" 
                    checked={duplicateStrategy === 'override'} 
                    onChange={(e) => setDuplicateStrategy(e.target.value)} 
                    className="text-blue-600 focus:ring-blue-500" 
                  />
                  <span className="ml-2 text-xs sm:text-sm text-gray-700">Override duplicates</span>
                </label>
              </div>
            </div>
          )}

          <button
            onClick={handleUpload}
            disabled={isUploading || !validationResult?.isValid}
            className={`w-full text-white py-2 sm:py-3 px-4 rounded-xl font-medium disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:scale-105 transform-gpu text-sm sm:text-base ${
              operationType === 'insert'
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700'
                : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700'
            }`}
          >
            {isUploading 
              ? `${operationType === 'insert' ? 'Inserting' : 'Updating'} ${type}... ${uploadProgress}%` 
              : `${operationType === 'insert' ? 'Insert' : 'Update'} ${type === 'companies' ? 'Companies' : 'Contacts'}`
            }
          </button>

          {isUploading && (
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${
                  operationType === 'insert'
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600'
                    : 'bg-gradient-to-r from-green-500 to-green-600'
                }`} 
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const selectedPortal = localStorage.getItem('selected_portal');

  const [activeTab, setActiveTab] = useState('companies');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [logsModalOpen, setLogsModalOpen] = useState(false);
  const [selectedUpload, setSelectedUpload] = useState(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Sample data for upload history
  const [uploadHistory, setUploadHistory] = useState([
    {
      id: 1,
      fileName: 'companies_q1_2024.csv',
      type: 'company',
      records: 1567,
      status: 'completed',
      date: '2024-01-15 10:30:45',
      uploadedBy: 'John Smith',
      fileSize: '2.4 MB',
      validRecords: 1564,
      duplicateRecords: 3,
      duration: '45s'
    },
    {
      id: 2,
      fileName: 'contacts_january.csv',
      type: 'contact',
      records: 2345,
      status: 'completed',
      date: '2024-01-14 14:22:18',
      uploadedBy: 'Sarah Johnson',
      fileSize: '3.1 MB',
      validRecords: 2310,
      duplicateRecords: 35,
      duration: '1m 23s'
    },
    {
      id: 3,
      fileName: 'company_updates.xlsx',
      type: 'company',
      records: 450,
      status: 'processing',
      date: '2024-01-15 09:15:33',
      uploadedBy: 'Mike Chen',
      fileSize: '1.2 MB',
      validRecords: 445,
      duplicateRecords: 5,
      duration: 'Processing...'
    },
    {
      id: 4,
      fileName: 'new_contacts.csv',
      type: 'contact',
      records: 1200,
      status: 'failed',
      date: '2024-01-13 16:45:12',
      uploadedBy: 'Emily Davis',
      fileSize: '2.8 MB',
      validRecords: 0,
      duplicateRecords: 0,
      error: 'Invalid file format',
      duration: '12s'
    },
    {
      id: 5,
      fileName: 'enterprise_companies.csv',
      type: 'company',
      records: 890,
      status: 'completed',
      date: '2024-01-12 11:30:22',
      uploadedBy: 'Alex Wilson',
      fileSize: '1.9 MB',
      validRecords: 890,
      duplicateRecords: 0,
      duration: '28s'
    },
    {
      id: 6,
      fileName: 'global_contacts_update.csv',
      type: 'contact',
      records: 5678,
      status: 'completed',
      date: '2024-01-11 08:15:09',
      uploadedBy: 'Maria Garcia',
      fileSize: '4.2 MB',
      validRecords: 5645,
      duplicateRecords: 33,
      duration: '2m 15s'
    },
    {
      id: 7,
      fileName: 'startup_companies.xlsx',
      type: 'company',
      records: 234,
      status: 'completed',
      date: '2024-01-10 15:40:33',
      uploadedBy: 'David Kim',
      fileSize: '0.8 MB',
      validRecords: 234,
      duplicateRecords: 0,
      duration: '18s'
    }
  ]);

  // Dashboard stats data with unified colors
  const dashboardStats = [
    { 
      label: 'Total Companies', 
      value: '12,458', 
      icon: Building, 
      change: '+12%', 
      description: 'Registered companies',
      gradient: colorScheme.primary
    },
    { 
      label: 'Total Contacts', 
      value: '89,234', 
      icon: Users, 
      change: '+8%', 
      description: 'Individual contacts',
      gradient: colorScheme.secondary
    },
    { 
      label: 'Active Records', 
      value: '98,456', 
      icon: Check, 
      change: '+15%', 
      description: 'Verified data',
      gradient: colorScheme.success
    },
    { 
      label: 'Data Quality', 
      value: '96.7%', 
      icon: TrendingUp, 
      change: '+2.3%', 
      description: 'Accuracy score',
      gradient: colorScheme.info
    }
  ];

  // Analytics-specific stats
  const analyticsStats = [
    { 
      label: 'Industry Coverage', 
      value: '24', 
      icon: PieChart, 
      change: '+3', 
      description: 'Different sectors',
      gradient: colorScheme.primary
    },
    { 
      label: 'Market Growth', 
      value: '18.5%', 
      icon: TrendingUp, 
      change: '+2.1%', 
      description: 'YoY growth',
      gradient: colorScheme.success
    },
    { 
      label: 'New Customers', 
      value: '1,890', 
      icon: Target, 
      change: '+25%', 
      description: 'This month',
      gradient: colorScheme.secondary
    },
    { 
      label: 'Retention Rate', 
      value: '94.2%', 
      icon: Zap, 
      change: '+1.8%', 
      description: 'Customer retention',
      gradient: colorScheme.info
    }
  ];

  // Handle download
  const handleDownload = (upload) => {
    // Simulate download
    console.log('Downloading:', upload.fileName);
    // In real implementation, this would trigger file download
  };

  // Handle view logs
  const handleViewLogs = (upload) => {
    setSelectedUpload(upload);
    setLogsModalOpen(true);
  };

  // Filter uploads based on search and filters
  const filteredUploads = uploadHistory.filter(upload => {
    const matchesSearch = upload.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         upload.uploadedBy.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || upload.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || upload.status === selectedStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  // Pagination calculations
  const totalItems = filteredUploads.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredUploads.slice(startIndex, startIndex + itemsPerPage);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedType, selectedStatus]);

  // Enhanced table row with better styling
  const TableRow = ({ upload }) => (
    <tr className="group hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-25 transition-all duration-200 border-b border-gray-100 last:border-b-0">
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className={`p-1.5 sm:p-2 rounded-lg flex-shrink-0 ${
            upload.type === 'company' ? 'bg-blue-100' : 'bg-purple-100'
          }`}>
            {upload.type === 'company' ? (
              <Building size={14} className="sm:w-4 sm:h-4 text-blue-600" />
            ) : (
              <User size={14} className="sm:w-4 sm:h-4 text-purple-600" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-gray-900 group-hover:text-blue-900 transition-colors truncate text-sm sm:text-base">
              {upload.fileName}
            </p>
            <div className="flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
              <p className="text-xs text-gray-500">{upload.fileSize}</p>
              <span className="text-gray-300 hidden sm:inline">•</span>
              <div className="flex items-center gap-1">
                <Clock size={10} className="sm:w-3 sm:h-3 text-gray-400" />
                <p className="text-xs text-gray-500">{upload.duration}</p>
              </div>
            </div>
          </div>
        </div>
      </td>
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <span className={`inline-flex items-center px-2 sm:px-2.5 py-1 rounded-full text-xs font-medium ${
          upload.type === 'company' 
            ? 'bg-blue-100 text-blue-800 border border-blue-200' 
            : 'bg-purple-100 text-purple-800 border border-purple-200'
        }`}>
          {upload.type === 'company' ? 'Companies' : 'Contacts'}
        </span>
      </td>
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <div>
          <p className="text-sm font-medium text-gray-900">{upload.records.toLocaleString()}</p>
          <div className="flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
            <div className="flex items-center gap-1">
              <Check size={10} className="sm:w-3 sm:h-3 text-green-500" />
              <p className="text-xs text-gray-500">{upload.validRecords} valid</p>
            </div>
            {upload.duplicateRecords > 0 && (
              <>
                <span className="text-gray-300 hidden sm:inline">•</span>
                <div className="flex items-center gap-1">
                  <AlertCircle size={10} className="sm:w-3 sm:h-3 text-yellow-500" />
                  <p className="text-xs text-gray-500">{upload.duplicateRecords} dupes</p>
                </div>
              </>
            )}
          </div>
        </div>
      </td>
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <div className="flex flex-col gap-1">
          <span className={`inline-flex items-center px-2 sm:px-2.5 py-1 rounded-full text-xs font-medium ${
            upload.status === 'completed' 
              ? 'bg-green-100 text-green-800 border border-green-200'
              : upload.status === 'processing'
              ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}>
            {upload.status === 'completed' && <Check size={10} className="sm:w-3 sm:h-3 mr-1" />}
            {upload.status === 'processing' && <RefreshCw size={10} className="sm:w-3 sm:h-3 mr-1 animate-spin" />}
            {upload.status === 'failed' && <AlertCircle size={10} className="sm:w-3 sm:h-3 mr-1" />}
            <span className="truncate">{upload.status.charAt(0).toUpperCase() + upload.status.slice(1)}</span>
          </span>
          {upload.error && (
            <p className="text-xs text-red-600 truncate max-w-[100px] sm:max-w-[120px]" title={upload.error}>
              {upload.error}
            </p>
          )}
        </div>
      </td>
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <div>
          <p className="text-sm font-medium text-gray-900 whitespace-nowrap">
            {new Date(upload.date).toLocaleDateString()}
          </p>
          <p className="text-xs text-gray-500 whitespace-nowrap">
            {new Date(upload.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </td>
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-medium flex-shrink-0">
            {upload.uploadedBy.split(' ').map(n => n[0]).join('')}
          </div>
          <p className="text-sm text-gray-900 truncate">{upload.uploadedBy}</p>
        </div>
      </td>
      <td className="py-3 sm:py-4 px-3 sm:px-4">
        <div className="flex items-center space-x-1">
          <button
            onClick={() => handleDownload(upload)}
            className="p-1.5 sm:p-2 hover:bg-blue-50 rounded-lg transition-all duration-200 text-blue-600 hover:scale-110 hover:shadow-sm group/action"
            title="Download file"
          >
            <DownloadCloud size={14} className="sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={() => handleViewLogs(upload)}
            className="p-1.5 sm:p-2 hover:bg-gray-50 rounded-lg transition-all duration-200 text-gray-600 hover:scale-110 hover:shadow-sm group/action"
            title="View logs"
          >
            <History size={14} className="sm:w-4 sm:h-4" />
          </button>
          <button 
            className="p-1.5 sm:p-2 hover:bg-red-50 rounded-lg transition-all duration-200 text-red-600 hover:scale-110 hover:shadow-sm group/action" 
            title="Delete upload"
          >
            <Trash2 size={14} className="sm:w-4 sm:h-4" />
          </button>
          <button className="p-1.5 sm:p-2 hover:bg-gray-50 rounded-lg transition-all duration-200 text-gray-600 hover:scale-110 hover:shadow-sm group/action">
            <MoreHorizontal size={14} className="sm:w-4 sm:h-4" />
          </button>
        </div>
      </td>
    </tr>
  );

  // Render Recent Uploads Section with Enhanced Table and Pagination
  const renderRecentUploadsSection = () => (
    <div className="space-y-4 sm:space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className={`bg-gradient-to-br ${colorScheme.primary} rounded-xl p-3 sm:p-4 border border-blue-200`}>
          <p className="text-xs sm:text-sm text-gray-700 font-medium">Total Uploads</p>
          <p className="text-lg sm:text-xl font-bold text-gray-900">{uploadHistory.length}</p>
          <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">This month</p>
        </div>
        <div className={`bg-gradient-to-br ${colorScheme.success} rounded-xl p-3 sm:p-4 border border-green-200`}>
          <p className="text-xs sm:text-sm text-gray-700 font-medium">Successful</p>
          <p className="text-lg sm:text-xl font-bold text-gray-900">
            {uploadHistory.filter(u => u.status === 'completed').length}
          </p>
          <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">Uploads</p>
        </div>
        <div className={`bg-gradient-to-br ${colorScheme.secondary} rounded-xl p-3 sm:p-4 border border-purple-200`}>
          <p className="text-xs sm:text-sm text-gray-700 font-medium">Total Records</p>
          <p className="text-lg sm:text-xl font-bold text-gray-900">
            {uploadHistory.reduce((sum, upload) => sum + upload.records, 0).toLocaleString()}
          </p>
          <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">Imported</p>
        </div>
        <div className={`bg-gradient-to-br ${colorScheme.info} rounded-xl p-3 sm:p-4 border border-cyan-200`}>
          <p className="text-xs sm:text-sm text-gray-700 font-medium">Success Rate</p>
          <p className="text-lg sm:text-xl font-bold text-gray-900">98.5%</p>
          <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">Upload success</p>
        </div>
      </div>

      {/* Upload History Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between p-4 sm:p-6 border-b border-gray-200 gap-3 sm:gap-0">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-gray-900">Recent Uploads</h3>
            <p className="text-sm text-gray-600 mt-1 truncate">Manage and monitor your data uploads</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
            {/* Search */}
            <div className="relative w-full sm:w-48 lg:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search uploads..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
              />
            </div>
            
            {/* Filters */}
            <div className="flex gap-2">
              <select 
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-sm flex-1 sm:flex-none"
              >
                <option value="all">All Types</option>
                <option value="company">Companies</option>
                <option value="contact">Contacts</option>
              </select>
              
              <select 
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-sm flex-1 sm:flex-none"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="processing">Processing</option>
                <option value="failed">Failed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left py-3 sm:py-4 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  File Details
                </th>
                <th className="text-left py-3 sm:py-4 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Type
                </th>
                <th className="text-left py-3 sm:py-4 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Records
                </th>
                <th className="text-left py-3 sm:py-4 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left py-3 sm:py-4 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="text-left py-3 sm:py-4 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Uploaded By
                </th>
                <th className="text-left py-3 sm:py-4 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((upload) => (
                <TableRow key={upload.id} upload={upload} />
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredUploads.length === 0 && (
          <div className="text-center py-8 sm:py-12">
            <FileText className="mx-auto h-8 w-8 sm:h-12 sm:w-12 text-gray-400" />
            <h3 className="mt-2 sm:mt-4 text-base sm:text-lg font-medium text-gray-900">No uploads found</h3>
            <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-gray-500">
              No uploads match your current search and filters.
            </p>
          </div>
        )}

        {/* Pagination */}
        {filteredUploads.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={(newItemsPerPage) => {
              setItemsPerPage(newItemsPerPage);
              setCurrentPage(1);
            }}
          />
        )}
      </div>

      {/* Upload Logs Modal */}
      <UploadLogsModal 
        isOpen={logsModalOpen}
        onClose={() => setLogsModalOpen(false)}
        uploadData={selectedUpload}
      />
    </div>
  );

  // Update activeNavItem to include all sections
  const activeNavItem = [
    { id: 'companies', label: 'Companies', description: 'Manage company data and uploads' },
    { id: 'contacts', label: 'Contacts', description: 'Manage contact data and uploads' },
    { id: 'recent-uploads', label: 'Recent Uploads', description: 'View recent upload history' },
    { id: 'analytics', label: 'Analytics', description: 'View system analytics and reports' },
    { id: 'settings', label: 'Settings', description: 'Configure system settings' }
  ].find(item => item.id === activeTab);

  const Header = () => (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30 backdrop-blur-sm bg-white/95">
      <div className="flex items-center justify-between px-3 sm:px-4 lg:px-6 py-2 lg:py-3">
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-1.5 sm:p-2 hover:bg-gray-100 rounded-xl hover:scale-105 transition-all duration-200 flex-shrink-0"
          >
            <Menu size={18} className="sm:w-5 sm:h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 truncate">
              {activeNavItem?.label || "Admin Dashboard"}
            </h1>
            <p className="text-gray-600 hidden lg:block text-sm truncate">{activeNavItem?.description}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <div className="relative">
            <button 
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-xl relative hover:scale-105 transition-all duration-200"
            >
              <Bell size={18} className="sm:w-5 sm:h-5" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>

          <div className="text-xs sm:text-sm text-gray-700 bg-gray-100 px-2 sm:px-3 py-1 rounded-lg hidden sm:block">
            <span className="font-medium">Portal:</span> {selectedPortal}
          </div>

          <button
            onClick={() => navigate('/portal-select')}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 sm:px-4 py-1.5 sm:py-2.5 rounded-xl hover:from-blue-600 hover:to-blue-700 hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-1 sm:gap-2 text-xs sm:text-sm"
          >
            <Globe size={14} className="sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">Switch Portal</span>
          </button>
        </div>
      </div>
    </header>
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <SidebarAdmin 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
      
      <main className="flex-1 lg:ml-0 min-w-0">
        <Header />
        <div className="p-3 sm:p-4 lg:p-6">
          {/* Stats Section - Show different stats for analytics */}
          {activeTab !== 'analytics' && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
              {dashboardStats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <StatCard 
                    key={index}
                    icon={IconComponent}
                    title={stat.label}
                    value={stat.value}
                    subtitle={stat.description}
                    trend={stat.change}
                    gradient={stat.gradient}
                  />
                );
              })}
            </div>
          )}

          {/* Analytics-specific stats */}
          {activeTab === 'analytics' && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
              {analyticsStats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <StatCard 
                    key={index}
                    icon={IconComponent}
                    title={stat.label}
                    value={stat.value}
                    subtitle={stat.description}
                    trend={stat.change}
                    gradient={stat.gradient}
                  />
                );
              })}
            </div>
          )}

          {/* Main Content */}
          <main>
            {activeTab === 'companies' && (
              <div className="space-y-4 sm:space-y-6">
                {/* Stats Overview */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  <div className={`bg-gradient-to-br ${colorScheme.primary} rounded-xl p-3 sm:p-4 border border-blue-200`}>
                    <p className="text-xs sm:text-sm text-gray-700 font-medium">Total Companies</p>
                    <p className="text-lg sm:text-xl font-bold text-gray-900">12,458</p>
                    <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">+245 this month</p>
                  </div>
                  <div className={`bg-gradient-to-br ${colorScheme.secondary} rounded-xl p-3 sm:p-4 border border-purple-200`}>
                    <p className="text-xs sm:text-sm text-gray-700 font-medium">Active Companies</p>
                    <p className="text-lg sm:text-xl font-bold text-gray-900">10,234</p>
                    <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">82% active rate</p>
                  </div>
                  <div className={`bg-gradient-to-br ${colorScheme.success} rounded-xl p-3 sm:p-4 border border-green-200`}>
                    <p className="text-xs sm:text-sm text-gray-700 font-medium">Verified Data</p>
                    <p className="text-lg sm:text-xl font-bold text-gray-900">92%</p>
                    <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">+5% from last month</p>
                  </div>
                  <div className={`bg-gradient-to-br ${colorScheme.info} rounded-xl p-3 sm:p-4 border border-cyan-200`}>
                    <p className="text-xs sm:text-sm text-gray-700 font-medium">Industries</p>
                    <p className="text-lg sm:text-xl font-bold text-gray-900">24</p>
                    <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">Different sectors</p>
                  </div>
                </div>

                {/* Upload Companies Section */}
                <DataUploadSection 
                  type="companies"
                  onUploadComplete={() => {
                    console.log('Companies upload completed');
                    // You can add additional logic here like refreshing the upload history
                  }}
                />
              </div>
            )}
            {activeTab === 'contacts' && (
              <div className="space-y-4 sm:space-y-6">
                {/* Stats Overview */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  <div className={`bg-gradient-to-br ${colorScheme.primary} rounded-xl p-3 sm:p-4 border border-blue-200`}>
                    <p className="text-xs sm:text-sm text-gray-700 font-medium">Total Contacts</p>
                    <p className="text-lg sm:text-xl font-bold text-gray-900">89,234</p>
                    <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">+1,234 this month</p>
                  </div>
                  <div className={`bg-gradient-to-br ${colorScheme.secondary} rounded-xl p-3 sm:p-4 border border-purple-200`}>
                    <p className="text-xs sm:text-sm text-gray-700 font-medium">Verified Contacts</p>
                    <p className="text-lg sm:text-xl font-bold text-gray-900">78,456</p>
                    <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">88% verified rate</p>
                  </div>
                  <div className={`bg-gradient-to-br ${colorScheme.success} rounded-xl p-3 sm:p-4 border border-green-200`}>
                    <p className="text-xs sm:text-sm text-gray-700 font-medium">Active Contacts</p>
                    <p className="text-lg sm:text-xl font-bold text-gray-900">85,123</p>
                    <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">95% active rate</p>
                  </div>
                  <div className={`bg-gradient-to-br ${colorScheme.info} rounded-xl p-3 sm:p-4 border border-cyan-200`}>
                    <p className="text-xs sm:text-sm text-gray-700 font-medium">Companies</p>
                    <p className="text-lg sm:text-xl font-bold text-gray-900">12.4K</p>
                    <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">Associated companies</p>
                  </div>
                </div>

                {/* Upload Contacts Section */}
                <DataUploadSection 
                  type="contacts"
                  onUploadComplete={() => {
                    console.log('Contacts upload completed');
                    // You can add additional logic here like refreshing the upload history
                  }}
                />
              </div>
            )}
           
            {activeTab === 'recent-uploads' && renderRecentUploadsSection()}
            {activeTab === 'analytics' && (
              <div className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                  <IndustryPieChart />
                  <GrowthBarChart />
                </div>
                
                <IndustryTreemap />
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                  <DetailedPieChart />
                  <CustomerFlowPieChart />
                </div>

                {/* Additional Analytics Insights */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Insights & Trends</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    <div className="p-3 sm:p-4 bg-blue-50 rounded-xl border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                        <span className="font-semibold text-blue-900 text-sm sm:text-base">Top Performer</span>
                      </div>
                      <p className="text-xs sm:text-sm text-blue-800">Technology sector shows 25% growth with high new customer acquisition</p>
                    </div>
                    <div className="p-3 sm:p-4 bg-green-50 rounded-xl border border-green-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                        <span className="font-semibold text-green-900 text-sm sm:text-base">Growth Opportunity</span>
                      </div>
                      <p className="text-xs sm:text-sm text-green-800">Healthcare sector has 94% retention rate with steady expansion</p>
                    </div>
                    <div className="p-3 sm:p-4 bg-purple-50 rounded-xl border border-purple-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
                        <span className="font-semibold text-purple-900 text-sm sm:text-base">Market Shift</span>
                      </div>
                      <p className="text-xs sm:text-sm text-purple-800">Energy sector shows emerging potential with 150 new enterprise clients</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">System Settings</h3>
                <p className="text-gray-600 text-sm sm:text-base">System configuration and settings interface coming soon...</p>
              </div>
            )}
          </main>
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;