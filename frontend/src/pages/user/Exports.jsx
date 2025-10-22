import React, { useState, useEffect } from 'react';
import {
  Search,
  Download,
  MoreVertical,
  ChevronDown,
  Building2,
  Users,
  ChevronLeft,
  ChevronRight,
  Edit,
  Eye,
  Share2,
  FileText,
  Filter,
  RefreshCw,
  ChevronsUpDown
} from 'lucide-react';
import ExportService from '../../services/exportService';

const ExportTable = () => {
  const [exports, setExports] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showActionMenu, setShowActionMenu] = useState(null);
  const [hasData, setHasData] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(25);
  const [isMobile, setIsMobile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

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
      console.log('Fetching exports...');
      
      const res = await ExportService.listExports();
      const data = res.data || [];

      console.log('Exports data received:', data);

      if (Array.isArray(data) && data.length > 0) {
        const transformedData = data.map(exp => ({
          id: exp.id || exp._id,
          name: exp.export_name || exp.name || 'Untitled Export',
          type: exp.record_type === 'companies' ? 'Company' : 'People',
          records: exp.processed_records || 0,
          searchCriteria: exp.criteria || exp.searchCriteria || 'No criteria specified',
          lastModified: exp.created_at || 'Unknown date',
          file: exp.file_path || exp.fileName || `export_${exp.id}.csv`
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

  const handleActionMenu = (id, e) => {
    e.stopPropagation();
    setShowActionMenu(showActionMenu === id ? null : id);
  };

  const handleAction = (action, exportItem, e) => {
    e.stopPropagation();
    console.log(`${action} for ${exportItem.name}`);
    setShowActionMenu(null);
  };

  const handleRetry = () => {
    setRetryCount(prev => prev + 1);
    setError(null);
  };

  // Sorting function
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Filter and sort exports
  const filteredExports = exports
    .filter(exp => {
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      return (
        exp.name?.toLowerCase().includes(term) ||
        exp.searchCriteria?.toLowerCase().includes(term) ||
        exp.type?.toLowerCase().includes(term)
      );
    })
    .sort((a, b) => {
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
  const currentExports = filteredExports.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredExports.length / itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const getTypeIcon = (type) => {
    return type === 'Company' ? 
      <Building2 size={16} className="text-blue-600" /> : 
      <Users size={16} className="text-green-600" />;
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setShowActionMenu(null);
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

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

  // Sort indicator component
  const SortIndicator = ({ columnKey }) => {
    if (sortConfig.key !== columnKey) {
      return <ChevronsUpDown size={14} className="text-gray-400" />;
    }
    return sortConfig.direction === 'asc' ? 
      <ChevronsUpDown size={14} className="text-blue-600" /> : 
      <ChevronsUpDown size={14} className="text-blue-600 transform rotate-180" />;
  };

  // Mobile Card View
  const MobileCardView = ({ exportItem }) => (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-3 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <FileText size={18} className="text-blue-500" />
          <span className="font-semibold text-gray-900 text-sm">{exportItem.name}</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${
            exportItem.type === 'Company' 
              ? 'bg-blue-50 text-blue-700 border-blue-200' 
              : 'bg-green-50 text-green-700 border-green-200'
          }`}>
            {getTypeIcon(exportItem.type)}
            <span className="ml-1">{exportItem.type}</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
        <div>
          <span className="text-gray-500 text-xs">Records</span>
          <div className="font-medium text-gray-900">{exportItem.records?.toLocaleString() || 0}</div>
        </div>
        <div>
          <span className="text-gray-500 text-xs">Last Modified</span>
          <div className="font-medium text-gray-900">{formatDate(exportItem.lastModified)}</div>
        </div>
      </div>

      <div className="mb-3">
        <span className="text-gray-500 text-xs block mb-1">Search Criteria</span>
        <p className="text-gray-700 text-sm line-clamp-2 bg-gray-50 p-2 rounded border border-gray-200">
          {exportItem.searchCriteria}
        </p>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <button
          onClick={(e) => handleDownload(exportItem.id, e)}
          disabled={loading}
          className="inline-flex items-center px-3 py-1.5 bg-white border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Download size={14} className="mr-1.5" />
          {loading ? 'Downloading...' : 'Download'}
        </button>
        
        <div className="relative">
          <button 
            onClick={(e) => handleActionMenu(exportItem.id, e)}
            className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <MoreVertical size={16} />
          </button>
          
          {showActionMenu === exportItem.id && (
            <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg z-10 w-36 py-1">
              <button
                onClick={(e) => handleAction('edit', exportItem, e)}
                className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                <Edit size={14} />
                <span>Edit</span>
              </button>
              <button
                onClick={(e) => handleAction('view', exportItem, e)}
                className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                <Eye size={14} />
                <span>View</span>
              </button>
              <button
                onClick={(e) => handleAction('share', exportItem, e)}
                className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                <Share2 size={14} />
                <span>Share</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Loading state
  if (loading && exports.length === 0) {
    return (
      <div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border-b border-gray-200 gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="h-9 w-32 bg-gray-200 rounded-lg animate-pulse"></div>
            <div className="h-9 w-28 bg-gray-200 rounded-lg animate-pulse"></div>
            <div className="h-9 w-32 bg-gray-200 rounded-lg animate-pulse"></div>
          </div>
          <div className="h-9 w-64 bg-gray-200 rounded-lg animate-pulse"></div>
        </div>
        <div className="flex items-center justify-center py-16">
          <RefreshCw size={24} className="text-blue-600 animate-spin mr-3" />
          <p className="text-gray-600 text-sm">Loading exports...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <FileText size={24} className="text-red-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Failed to Load Exports</h3>
          <p className="text-gray-500 text-sm mb-6 max-w-md">
            {error}
          </p>
          <div className="flex gap-3">
            <button 
              onClick={handleRetry}
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center"
            >
              <RefreshCw size={16} className="mr-2" />
              Try Again
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-700 text-sm rounded-lg hover:bg-gray-300 transition-colors font-medium">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Empty state
  if (!hasData && !loading) {
    return (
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
    );
  }

  return (
    <div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border-b border-gray-200 gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <select className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option>All Types</option>
              <option>Company</option>
              <option>People</option>
            </select>
            <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
          </div>

          <div className="relative">
            <select className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option>All Time</option>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
            <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <div className="relative w-full sm:w-auto">
          <Search size={16} className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or criteria..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-64"
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="px-4 py-2 bg-gray-50 border-b border-gray-200">
        <p className="text-sm text-gray-600">
          Showing <span className="font-medium">{currentExports.length}</span> of{' '}
          <span className="font-medium">{filteredExports.length}</span> exports
          {searchTerm && (
            <span>
              {' '}for "<span className="font-medium">{searchTerm}</span>"
            </span>
          )}
        </p>
      </div>

      {/* Mobile Card View */}
      {isMobile ? (
        <div className="p-4 space-y-3">
          {currentExports.map((exportItem) => (
            <MobileCardView key={exportItem.id} exportItem={exportItem} />
          ))}
        </div>
      ) : (
        /* Desktop Excel-style Table View */
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="bg-gray-50 border-b border-t border-gray-200">
                <th 
                  className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleSort('name')}
                >
                  <div className="flex items-center space-x-1">
                    <span>Export Name</span>
                    <SortIndicator columnKey="name" />
                  </div>
                </th>
                <th 
                  className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleSort('type')}
                >
                  <div className="flex items-center space-x-1">
                    <span>Type</span>
                    <SortIndicator columnKey="type" />
                  </div>
                </th>
                <th 
                  className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleSort('records')}
                >
                  <div className="flex items-center space-x-1">
                    <span>Records</span>
                    <SortIndicator columnKey="records" />
                  </div>
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider min-w-[300px]">
                  Search Criteria
                </th>
                <th 
                  className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleSort('lastModified')}
                >
                  <div className="flex items-center space-x-1">
                    <span>Last Modified</span>
                    <SortIndicator columnKey="lastModified" />
                  </div>
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentExports.map((exportItem, index) => (
                <tr 
                  key={exportItem.id} 
                  className={`hover:bg-gray-50 transition-colors ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  }`}
                >
                  <td className="py-3 px-4 border-b border-gray-200">
                    <div className="flex items-center space-x-2">
                      <FileText size={16} className="text-blue-500 flex-shrink-0" />
                      <span className="text-sm font-medium text-gray-900">{exportItem.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 border-b border-gray-200">
                    <div className="flex items-center space-x-2">
                      {getTypeIcon(exportItem.type)}
                      <span className="text-sm text-gray-600">{exportItem.type}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 border-b border-gray-200">
                    <span className="text-sm text-gray-900 font-medium">
                      {exportItem.records?.toLocaleString() || 0}
                    </span>
                  </td>
                  <td className="py-3 px-4 border-b border-gray-200">
                    <span className="text-sm text-gray-600 line-clamp-2">
                      {exportItem.searchCriteria}
                    </span>
                  </td>
                  <td className="py-3 px-4 border-b border-gray-200">
                    <span className="text-sm text-gray-600">{formatDate(exportItem.lastModified)}</span>
                  </td>
                  <td className="py-3 px-4 border-b border-gray-200">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={(e) => handleDownload(exportItem.id, e)}
                        disabled={loading}
                        className="inline-flex items-center px-3 py-1.5 bg-white border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Download size={14} className="mr-1.5" />
                        {loading ? '...' : 'Download'}
                      </button>
                      
                      {/* Action Menu */}
                      <div className="relative">
                        <button 
                          onClick={(e) => handleActionMenu(exportItem.id, e)}
                          className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors border border-transparent hover:border-gray-300"
                        >
                          <MoreVertical size={16} />
                        </button>
                        
                        {showActionMenu === exportItem.id && (
                          <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg z-10 w-36 py-1">
                            <button
                              onClick={(e) => handleAction('edit', exportItem, e)}
                              className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Edit size={14} />
                              <span>Edit</span>
                            </button>
                            <button
                              onClick={(e) => handleAction('view', exportItem, e)}
                              className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Eye size={14} />
                              <span>View</span>
                            </button>
                            <button
                              onClick={(e) => handleAction('share', exportItem, e)}
                              className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Share2 size={14} />
                              <span>Share</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {filteredExports.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-3 border-t border-gray-200 bg-white gap-3">
          <div className="text-sm text-gray-700">
            <span className="font-medium">
              {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredExports.length)}
            </span> of <span className="font-medium">{filteredExports.length}</span> Results
          </div>
          
          <div className="flex items-center space-x-1">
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
                      ? 'bg-blue-600 text-white hover:bg-blue-700 border border-blue-600'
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
          
          <div className="flex items-center space-x-2">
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
  );
};

export default ExportTable;