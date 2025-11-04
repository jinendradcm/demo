import React, { useState, useEffect } from 'react';
import {
  Search,
  Download,
  ChevronDown,
  Building2,
  Users,
  ChevronLeft,
  ChevronRight,
  FileText,
  RefreshCw,
  Filter,
  ChevronUp,
  ChevronsUpDown,
  User,
  Settings,
  LogOut,
  Shield,
  MoreVertical
} from 'lucide-react';
import ExportService from '../../services/exportService';

// User Profile Dropdown Component with Logout and Switch Portal
const UserProfile = ({ onLogout, user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const isAdminUser = user?.role === 'admin' || user?.role === 'superadmin';

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      // Add your logout logic here
      onLogout();
    } catch (error) {
      console.error('Logout failed:', error);
      localStorage.removeItem('ACCESS_TOKEN');
      onLogout();
    } finally {
      setIsLoggingOut(false);
      setIsOpen(false);
    }
  };

  const handleSwitchPortal = () => {
    window.location.href = '/portal-select';
    setIsOpen(false);
  };

  const handleSettings = () => {
    window.location.href = '/user/settings';
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-white border border-gray-200 hover:border-gray-300 transition-all duration-200 shadow-sm hover:shadow-md"
      >
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
            <User size={14} className="text-white sm:w-4 sm:h-4" />
          </div>
          <div className="text-left hidden sm:block">
            <p className="font-semibold text-gray-900 text-sm leading-tight max-w-[120px] truncate">
              {user?.name || 'User'}
            </p>
            <p className="text-xs text-gray-500">
              {user?.role === 'superadmin' ? 'Super Admin' : user?.role === 'admin' ? 'Admin' : 'User'}
            </p>
          </div>
        </div>
        <ChevronDown 
          size={16} 
          className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
          {isAdminUser && (
            <button 
              onClick={handleSwitchPortal}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 transition-colors"
            >
              <Shield size={16} className="text-blue-600" />
              <div className="text-left">
                <div className="font-medium text-gray-900">Switch Portal</div>
                <div className="text-xs text-gray-500 mt-0.5">Change to different portal</div>
              </div>
            </button>
          )}
          
          <button 
            onClick={handleSettings}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 transition-colors border-t border-gray-100"
          >
            <Settings size={16} className="text-blue-600" />
            <div className="text-left">
              <div className="font-medium text-gray-900">Settings</div>
              <div className="text-xs text-gray-500 mt-0.5">Manage your preferences</div>
            </div>
          </button>
          
          <button 
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 transition-colors border-t border-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <LogOut size={16} className="text-blue-600" />
            <div className="text-left">
              <div className="font-medium text-gray-900">{isLoggingOut ? 'Logging out...' : 'Logout'}</div>
              <div className="text-xs text-gray-500 mt-0.5">Sign out from system</div>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

// Mobile Export Card Component
const MobileExportCard = ({ exportItem, onDownload, loading }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getTypeIcon = (type) => {
    return type === 'Company' ? 
      <Building2 size={16} className="text-blue-600" /> : 
      <Users size={16} className="text-green-600" />;
  };

  const formatDate = (dateString) => {
    if (!dateString || dateString === 'Unknown date') return 'Unknown date';
    
    try {
      const date = new Date(dateString);
      return isNaN(date.getTime()) ? dateString : date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-3 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          <FileText size={20} className="text-blue-500 mt-0.5" />
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 text-sm truncate">{exportItem.name}</h3>
            <div className="flex items-center space-x-2 mt-1">
              {getTypeIcon(exportItem.type)}
              <span className="text-xs text-gray-600">{exportItem.type}</span>
              <span className="text-gray-300">•</span>
              <span className="text-xs text-gray-900 font-medium">
                {exportItem.records?.toLocaleString() || 0} records
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="ml-2 p-1 text-gray-400 hover:text-gray-600"
        >
          <MoreVertical size={16} />
        </button>
      </div>

      {isExpanded && (
        <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">Last Modified:</span>
            <span className="text-gray-700">{formatDate(exportItem.lastModified)}</span>
          </div>
          <button
            onClick={(e) => onDownload(exportItem.id, e)}
            disabled={loading}
            className="w-full flex items-center justify-center px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download size={14} className="mr-1.5" />
            Download CSV
          </button>
        </div>
      )}
    </div>
  );
};

const ExportTable = () => {
  const [exports, setExports] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [hasData, setHasData] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(25);
  const [isMobile, setIsMobile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [user] = useState({
    name: 'John Doe',
    role: 'user'
  });

  // Filter states
  const [typeFilter, setTypeFilter] = useState('all');
  const [timeFilter, setTimeFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // Detect mobile
  useEffect(() => {
    const checkScreenSize = () => setIsMobile(window.innerWidth < 768);
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Fetch exports from backend with retry logic
  const fetchExports = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await ExportService.listExports();
      const data = res.data || [];

      if (Array.isArray(data) && data.length > 0) {
        const transformedData = data.map(exp => ({
          id: exp.id || exp._id,
          name: exp.export_name || exp.name || 'Untitled Export',
          type: exp.record_type === 'companies' ? 'Company' : 'People',
          records: exp.processed_records || 0,
          lastModified: exp.created_at || 'Unknown date',
          file: exp.file_path || exp.fileName || `export_${exp.id}.csv`,
          // Add timestamp for date filtering
          timestamp: exp.created_at ? new Date(exp.created_at).getTime() : Date.now()
        }));

        setExports(transformedData);
        setHasData(true);
      } else {
        setExports([]);
        setHasData(false);
      }
    } catch (err) {
      console.error('Error loading exports:', err);
      setError(err.message || 'Failed to load exports. Please check your connection.');
      setHasData(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExports();
  }, [retryCount]);

  // Download export handler
  const handleDownload = async (exportId, e) => {
    if (e) e.stopPropagation();

    try {
      setLoading(true);
      const blobResponse = await ExportService.downloadExport(exportId);

      const exportItem = exports.find(exp => exp.id === exportId);
      const fileName = exportItem?.file || `export_${exportId}.csv`;

      ExportService.handleFileDownload(blobResponse, fileName);
    } catch (err) {
      console.error('Download failed:', err);
      alert('Failed to download export. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    setRetryCount(prev => prev + 1);
    setError(null);
  };

  // Sorting functionality
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Date filtering function
  const filterByDate = (exportItem) => {
    if (timeFilter === 'all') return true;
    
    const now = Date.now();
    const exportDate = exportItem.timestamp;
    const daysAgo = now - (exportDate);
    const days = Math.floor(daysAgo / (1000 * 60 * 60 * 24));

    switch (timeFilter) {
      case '7days':
        return days <= 7;
      case '30days':
        return days <= 30;
      case '90days':
        return days <= 90;
      default:
        return true;
    }
  };

  // Type filtering function
  const filterByType = (exportItem) => {
    if (typeFilter === 'all') return true;
    return exportItem.type.toLowerCase() === typeFilter.toLowerCase();
  };

  // Filter exports based on search term and filters
  const filteredExports = exports.filter(exp => {
    // Search filter
    const searchMatch = !searchTerm || 
      exp.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.type?.toLowerCase().includes(searchTerm.toLowerCase());

    // Type filter
    const typeMatch = filterByType(exp);
    
    // Time filter
    const timeMatch = filterByDate(exp);

    return searchMatch && typeMatch && timeMatch;
  });

  // Sort exports
  const sortedExports = [...filteredExports].sort((a, b) => {
    if (!sortConfig.key) return 0;

    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];

    if (sortConfig.direction === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
  });

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentExports = sortedExports.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedExports.length / itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [typeFilter, timeFilter, searchTerm]);

  const getTypeIcon = (type) => {
    return type === 'Company' ? 
      <Building2 size={16} className="text-blue-600" /> : 
      <Users size={16} className="text-green-600" />;
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString || dateString === 'Unknown date') return 'Unknown date';
    
    try {
      const date = new Date(dateString);
      return isNaN(date.getTime()) ? dateString : date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return <ChevronsUpDown size={14} className="text-gray-400" />;
    }
    return sortConfig.direction === 'asc' ? 
      <ChevronUp size={14} className="text-blue-600" /> : 
      <ChevronDown size={14} className="text-blue-600" />;
  };

  // Clear all filters
  const clearAllFilters = () => {
    setTypeFilter('all');
    setTimeFilter('all');
    setSearchTerm('');
    setShowFilters(false);
  };

  // Loading state
  if (loading && exports.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 p-4 sm:p-6 lg:p-8">
        <div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="flex items-center justify-center py-16">
            <RefreshCw size={24} className="text-blue-600 animate-spin mr-3" />
            <p className="text-gray-600 text-sm">Loading exports...</p>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 p-4 sm:p-6 lg:p-8">
        <div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <FileText size={24} className="text-red-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Failed to Load Exports</h3>
            <p className="text-gray-500 text-sm mb-6 max-w-md">
              {error}
            </p>
            <button 
              onClick={handleRetry}
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center"
            >
              <RefreshCw size={16} className="mr-2" />
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Empty state
  if (!hasData && !loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 p-4 sm:p-6 lg:p-8">
        <div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <FileText size={24} className="text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No exports found</h3>
            <p className="text-gray-500 text-sm mb-6 max-w-md">
              No export data is available. Create your first export to get started.
            </p>
            <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Create First Export
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 p-3 sm:p-4 lg:p-6">
      <div className="w-full bg-white rounded-lg shadow-sm">
        {/* Filter and Search Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 sm:p-4 border-b border-gray-200 gap-3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 w-full sm:w-auto">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="sm:hidden flex items-center gap-2 px-3 py-2 text-sm text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Filter size={16} />
              Filters
              {(typeFilter !== 'all' || timeFilter !== 'all') && (
                <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {[typeFilter, timeFilter].filter(f => f !== 'all').length}
                </span>
              )}
            </button>

            {/* Filters - Hidden on mobile unless toggled */}
            <div className={`${showFilters ? 'flex' : 'hidden'} sm:flex flex-wrap items-center gap-2 w-full sm:w-auto`}>
              {/* Type Filter */}
              <div className="relative w-full sm:w-auto">
                <select 
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full sm:w-auto appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Types</option>
                  <option value="company">Company</option>
                  <option value="people">People</option>
                </select>
                <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
              </div>

              {/* Time Filter */}
              <div className="relative w-full sm:w-auto">
                <select 
                  value={timeFilter}
                  onChange={(e) => setTimeFilter(e.target.value)}
                  className="w-full sm:w-auto appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Time</option>
                  <option value="7days">Last 7 days</option>
                  <option value="30days">Last 30 days</option>
                  <option value="90days">Last 90 days</option>
                </select>
                <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
              </div>

              {/* Clear Filters Button */}
              {(typeFilter !== 'all' || timeFilter !== 'all' || searchTerm) && (
                <button
                  onClick={clearAllFilters}
                  className="w-full sm:w-auto px-3 py-2 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none min-w-0">
              <Search size={16} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search exports..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-64"
              />
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="px-3 sm:px-4 py-3 bg-gray-50 border-b border-gray-200">
          <p className="text-sm text-gray-600">
            Showing <span className="font-medium">{currentExports.length}</span> of{' '}
            <span className="font-medium">{sortedExports.length}</span> exports
            {searchTerm && (
              <span>
                {' '}for "<span className="font-medium">{searchTerm}</span>"
              </span>
            )}
            {(typeFilter !== 'all' || timeFilter !== 'all') && (
              <span className="ml-0 sm:ml-2 block sm:inline mt-1 sm:mt-0">
                (filtered by 
                {typeFilter !== 'all' && <span className="font-medium"> {typeFilter}</span>}
                {typeFilter !== 'all' && timeFilter !== 'all' && ' and '}
                {timeFilter !== 'all' && <span className="font-medium"> {timeFilter.replace('days', ' days')}</span>})
              </span>
            )}
          </p>
        </div>

        {/* Mobile View - Card Layout */}
        {isMobile ? (
          <div className="p-3">
            {currentExports.map((exportItem) => (
              <MobileExportCard
                key={exportItem.id}
                exportItem={exportItem}
                onDownload={handleDownload}
                loading={loading}
              />
            ))}
          </div>
        ) : (
          /* Desktop View - Table Layout */
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="bg-white border-b border-gray-200">
                  <th 
                    className="text-left py-4 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => handleSort('name')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>EXPORT NAME</span>
                      {getSortIcon('name')}
                    </div>
                  </th>
                  <th 
                    className="text-left py-4 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => handleSort('type')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>TYPE</span>
                      {getSortIcon('type')}
                    </div>
                  </th>
                  <th 
                    className="text-left py-4 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => handleSort('records')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>RECORDS</span>
                      {getSortIcon('records')}
                    </div>
                  </th>
                  <th 
                    className="text-left py-4 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => handleSort('lastModified')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>LAST MODIFIED</span>
                      {getSortIcon('lastModified')}
                    </div>
                  </th>
                  <th className="text-left py-4 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    ACTIONS
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentExports.map((exportItem, index) => (
                  <tr 
                    key={exportItem.id} 
                    className={`bg-white hover:bg-gray-50 transition-colors ${
                      index < currentExports.length - 1 ? 'border-b border-gray-100' : ''
                    }`}
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <FileText size={16} className="text-blue-500" />
                        <span className="text-sm font-medium text-gray-900">{exportItem.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        {getTypeIcon(exportItem.type)}
                        <span className="text-sm text-gray-600">{exportItem.type}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-900 font-medium">
                        {exportItem.records?.toLocaleString() || 0}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-600">{formatDate(exportItem.lastModified)}</span>
                    </td>
                    <td className="py-4 px-4">
                      <button
                        onClick={(e) => handleDownload(exportItem.id, e)}
                        disabled={loading}
                        className="inline-flex items-center px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Download size={14} className="mr-1.5" />
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {sortedExports.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between px-3 sm:px-4 py-4 border-t border-gray-200 bg-white gap-3">
            <div className="text-sm text-gray-700 order-2 sm:order-1">
              <span className="font-medium">
                {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, sortedExports.length)}
              </span> of <span className="font-medium">{sortedExports.length}</span> Results
            </div>
            
            <div className="flex items-center space-x-1 order-1 sm:order-2">
              <button 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={16} />
              </button>
              
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`px-3 py-1 text-sm rounded-lg font-medium min-w-8 text-center ${
                      currentPage === pageNum
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              
              <button 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight size={16} />
              </button>
            </div>
            
            <div className="flex items-center space-x-2 order-3">
              <span className="text-sm text-gray-700 hidden xs:inline">Jump to page</span>
              <input
                type="number"
                min="1"
                max={totalPages}
                value={currentPage}
                onChange={(e) => {
                  const page = Math.max(1, Math.min(totalPages, Number(e.target.value)));
                  setCurrentPage(page);
                }}
                className="w-12 px-2 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center"
              />
              <span className="text-sm text-gray-500">of {totalPages}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExportTable;