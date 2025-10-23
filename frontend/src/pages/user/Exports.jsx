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
  ChevronsUpDown
} from 'lucide-react';
import ExportService from '../../services/exportService';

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
  const [selectedRows, setSelectedRows] = useState(new Set());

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

  // Filter exports based on search term
  const filteredExports = exports.filter(exp => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (
      exp.name?.toLowerCase().includes(term) ||
      exp.type?.toLowerCase().includes(term)
    );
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

  // Row selection
  const toggleRowSelection = (id, e) => {
    e.stopPropagation();
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
  };

  const toggleAllSelection = () => {
    if (selectedRows.size === currentExports.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(currentExports.map(item => item.id)));
    }
  };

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

  // Loading state
  if (loading && exports.length === 0) {
    return (
      <div className="w-full bg-white border border-gray-300 rounded-sm shadow-sm">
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
      <div className="w-full bg-white border border-gray-300 rounded-sm shadow-sm">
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
            className="px-4 py-2 bg-blue-600 text-white text-sm rounded-sm hover:bg-blue-700 transition-colors font-medium flex items-center"
          >
            <RefreshCw size={16} className="mr-2" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Empty state
  if (!hasData && !loading) {
    return (
      <div className="w-full bg-white border border-gray-300 rounded-sm shadow-sm">
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <FileText size={24} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No exports found</h3>
          <p className="text-gray-500 text-sm mb-6 max-w-md">
            No export data is available. Create your first export to get started.
          </p>
          <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-sm hover:bg-blue-700 transition-colors font-medium">
            Create First Export
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white border border-gray-300 rounded-sm shadow-sm">
      {/* Header Section - Excel Style */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 border-b border-gray-300 bg-gray-50 gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <select className="appearance-none bg-white border border-gray-300 rounded-sm px-3 py-1.5 pr-8 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
              <option>All Types</option>
              <option>Company</option>
              <option>People</option>
            </select>
            <ChevronDown size={14} className="absolute right-2 top-2 text-gray-400 pointer-events-none" />
          </div>

          <div className="relative">
            <select className="appearance-none bg-white border border-gray-300 rounded-sm px-3 py-1.5 pr-8 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
              <option>All Time</option>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
            <ChevronDown size={14} className="absolute right-2 top-2 text-gray-400 pointer-events-none" />
          </div>

          {selectedRows.size > 0 && (
            <div className="flex items-center space-x-2 ml-2">
              <span className="text-sm text-gray-600">
                {selectedRows.size} selected
              </span>
              <button className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-sm hover:bg-blue-700 transition-colors font-medium flex items-center">
                <Download size={14} className="mr-1.5" />
                Download Selected
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-none">
            <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search exports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-sm text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-64"
            />
          </div>
          <button className="p-2 border border-gray-300 rounded-sm hover:bg-gray-100 transition-colors">
            <Filter size={16} className="text-gray-600" />
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="px-3 py-2 bg-white border-b border-gray-300">
        <p className="text-sm text-gray-600">
          Showing <span className="font-medium">{currentExports.length}</span> of{' '}
          <span className="font-medium">{sortedExports.length}</span> exports
          {searchTerm && (
            <span>
              {' '}for "<span className="font-medium">{searchTerm}</span>"
            </span>
          )}
        </p>
      </div>

      {/* Excel Style Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-300">
              <th className="w-8 py-2 px-3 border-r border-gray-300">
                <input
                  type="checkbox"
                  checked={selectedRows.size === currentExports.length && currentExports.length > 0}
                  onChange={toggleAllSelection}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <th 
                className="text-left py-2 px-3 text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center space-x-1">
                  <span>EXPORT NAME</span>
                  {getSortIcon('name')}
                </div>
              </th>
              <th 
                className="text-left py-2 px-3 text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('type')}
              >
                <div className="flex items-center space-x-1">
                  <span>TYPE</span>
                  {getSortIcon('type')}
                </div>
              </th>
              <th 
                className="text-left py-2 px-3 text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('records')}
              >
                <div className="flex items-center space-x-1">
                  <span>RECORDS</span>
                  {getSortIcon('records')}
                </div>
              </th>
              <th 
                className="text-left py-2 px-3 text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('lastModified')}
              >
                <div className="flex items-center space-x-1">
                  <span>LAST MODIFIED</span>
                  {getSortIcon('lastModified')}
                </div>
              </th>
              <th className="text-left py-2 px-3 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                ACTIONS
              </th>
            </tr>
          </thead>
          <tbody>
            {currentExports.map((exportItem) => (
              <tr 
                key={exportItem.id} 
                className={`border-b border-gray-300 hover:bg-blue-50 transition-colors ${
                  selectedRows.has(exportItem.id) ? 'bg-blue-50' : ''
                }`}
              >
                <td className="py-2 px-3 border-r border-gray-300">
                  <input
                    type="checkbox"
                    checked={selectedRows.has(exportItem.id)}
                    onChange={(e) => toggleRowSelection(exportItem.id, e)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </td>
                <td className="py-2 px-3 border-r border-gray-300">
                  <div className="flex items-center space-x-2">
                    <FileText size={16} className="text-blue-500" />
                    <span className="text-sm font-medium text-gray-900">{exportItem.name}</span>
                  </div>
                </td>
                <td className="py-2 px-3 border-r border-gray-300">
                  <div className="flex items-center space-x-2">
                    {getTypeIcon(exportItem.type)}
                    <span className="text-sm text-gray-600">{exportItem.type}</span>
                  </div>
                </td>
                <td className="py-2 px-3 border-r border-gray-300">
                  <span className="text-sm text-gray-900 font-medium">
                    {exportItem.records?.toLocaleString() || 0}
                  </span>
                </td>
                <td className="py-2 px-3 border-r border-gray-300">
                  <span className="text-sm text-gray-600">{formatDate(exportItem.lastModified)}</span>
                </td>
                <td className="py-2 px-3">
                  <button
                    onClick={(e) => handleDownload(exportItem.id, e)}
                    disabled={loading}
                    className="inline-flex items-center px-3 py-1 bg-blue-600 text-white text-sm rounded-sm hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed border border-blue-700"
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

      {/* Pagination - Excel Style */}
      {sortedExports.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between px-3 py-2 border-t border-gray-300 bg-gray-50 gap-3">
          <div className="text-sm text-gray-700">
            <span className="font-medium">
              {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, sortedExports.length)}
            </span> of <span className="font-medium">{sortedExports.length}</span> Items
          </div>
          
          <div className="flex items-center space-x-1">
            <button 
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-1.5 border border-gray-300 rounded-sm hover:bg-gray-100 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed bg-white"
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
                  className={`px-2.5 py-1 text-sm rounded-sm font-medium min-w-8 text-center border ${
                    currentPage === pageNum
                      ? 'bg-blue-600 text-white border-blue-700 hover:bg-blue-700'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
            
            <button 
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-1.5 border border-gray-300 rounded-sm hover:bg-gray-100 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed bg-white"
            >
              <ChevronRight size={16} />
            </button>
          </div>
          
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-gray-700">Go to page:</span>
            <input
              type="number"
              min="1"
              max={totalPages}
              value={currentPage}
              onChange={(e) => {
                const page = Math.max(1, Math.min(totalPages, Number(e.target.value)));
                setCurrentPage(page);
              }}
              className="w-12 px-2 py-1 border border-gray-300 rounded-sm text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-center bg-white"
            />
            <span className="text-gray-500">of {totalPages}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExportTable;