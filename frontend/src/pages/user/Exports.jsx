import React, { useState, useEffect } from 'react';
import {
  Download,
  ChevronDown,
  Building2,
  Users,
  ChevronLeft,
  ChevronRight,
  FileText,
  RefreshCw,
  ChevronUp,
  ChevronsUpDown,
} from 'lucide-react';
import ExportService from '../../services/exportService';

const ExportTable = () => {
  const [exports, setExports] = useState([]);
  const [hasData, setHasData] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(25);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Filters
  const [selectedType, setSelectedType] = useState('All Types');
  const [selectedTime, setSelectedTime] = useState('All Time');

  // Fetch exports from backend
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
      setError(err.message || 'Failed to load exports.');
      setHasData(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExports();
  }, [retryCount]);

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

  // Sort function
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Apply type filter
  const filterByType = (data) => {
    if (selectedType === 'All Types') return data;
    return data.filter(exp => exp.type === selectedType);
  };

  // Apply time filter
  const filterByTime = (data) => {
    if (selectedTime === 'All Time') return data;
    const now = new Date();
    let cutoff = new Date();

    if (selectedTime === 'Last 7 days') cutoff.setDate(now.getDate() - 7);
    else if (selectedTime === 'Last 30 days') cutoff.setDate(now.getDate() - 30);
    else if (selectedTime === 'Last 90 days') cutoff.setDate(now.getDate() - 90);

    return data.filter(exp => {
      const date = new Date(exp.lastModified);
      return date >= cutoff;
    });
  };

  // Combine filters
  const filteredExports = filterByTime(filterByType(exports));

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

  const getTypeIcon = (type) => (
    type === 'Company'
      ? <Building2 size={16} className="text-blue-600" />
      : <Users size={16} className="text-green-600" />
  );

  const formatDate = (dateString) => {
    if (!dateString || dateString === 'Unknown date') return 'Unknown date';
    try {
      const date = new Date(dateString);
      return isNaN(date.getTime())
        ? dateString
        : date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch {
      return dateString;
    }
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return <ChevronsUpDown size={14} className="text-gray-400" />;
    }
    return sortConfig.direction === 'asc'
      ? <ChevronUp size={14} className="text-blue-600" />
      : <ChevronDown size={14} className="text-blue-600" />;
  };

  if (loading && exports.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 p-6">
        <div className="flex items-center justify-center py-20 bg-white rounded-lg shadow-sm border">
          <RefreshCw size={24} className="text-blue-600 animate-spin mr-3" />
          <p className="text-gray-600 text-sm">Loading exports...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 p-6">
        <div className="flex flex-col items-center justify-center py-16 bg-white border rounded-lg shadow-sm text-center">
          <FileText size={32} className="text-red-500 mb-3" />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Failed to Load Exports</h3>
          <p className="text-gray-500 text-sm mb-4">{error}</p>
          <button
            onClick={handleRetry}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 p-6">
      <div className="bg-white rounded-lg shadow-sm border">
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between p-4 border-b gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All Types</option>
                <option>Company</option>
                <option>People</option>
              </select>
              <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All Time</option>
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
              </select>
              <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="bg-white border-b">
                {['name', 'type', 'records', 'lastModified'].map((key) => (
                  <th
                    key={key}
                    onClick={() => handleSort(key)}
                    className="py-4 px-4 text-xs font-semibold text-gray-700 uppercase text-left cursor-pointer hover:bg-gray-50 transition"
                  >
                    <div className="flex items-center space-x-1">
                      <span>{key === 'name' ? 'EXPORT NAME' : key.toUpperCase()}</span>
                      {getSortIcon(key)}
                    </div>
                  </th>
                ))}
                <th className="py-4 px-4 text-xs font-semibold text-gray-700 uppercase text-left">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {currentExports.map((exp, idx) => (
                <tr key={exp.id} className="border-b hover:bg-gray-50 transition">
                  <td className="py-4 px-4 flex items-center gap-2">
                    <FileText size={16} className="text-blue-500" />
                    <span className="text-sm font-medium text-gray-900">{exp.name}</span>
                  </td>
                  <td className="py-4 px-4 flex items-center gap-2">
                    {getTypeIcon(exp.type)}
                    <span className="text-sm text-gray-600">{exp.type}</span>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-900 font-medium">{exp.records}</td>
                  <td className="py-4 px-4 text-sm text-gray-600">{formatDate(exp.lastModified)}</td>
                  <td className="py-4 px-4">
                    <button
                      onClick={(e) => handleDownload(exp.id, e)}
                      disabled={loading}
                      className="inline-flex items-center px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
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

        {/* Pagination */}
        {sortedExports.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-4 border-t gap-3 bg-white">
            <div className="text-sm text-gray-700">
              <span className="font-medium">
                {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, sortedExports.length)}
              </span> of <span className="font-medium">{sortedExports.length}</span> Results
            </div>

            <div className="flex items-center space-x-1">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50"
              >
                <ChevronLeft size={16} />
              </button>

              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) pageNum = i + 1;
                else if (currentPage <= 3) pageNum = i + 1;
                else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                else pageNum = currentPage - 2 + i;

                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-1 text-sm rounded-lg font-medium ${
                      currentPage === pageNum
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExportTable;
