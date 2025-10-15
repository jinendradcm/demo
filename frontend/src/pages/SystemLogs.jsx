import React, { useState, useEffect } from "react";
import {
  Search,
  Download,
  RefreshCw,
  FileText,
  ChevronDown,
  ChevronUp,
  X,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { superAdminService } from '../services/superAdmin';

const SystemLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUserType, setSelectedUserType] = useState("all");
  const [dateRange, setDateRange] = useState({
    start: "",
    end: ""
  });
  const [sortConfig, setSortConfig] = useState({
    key: "timestamp",
    direction: "desc"
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(50);
  const [selectedLog, setSelectedLog] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [error, setError] = useState(null);
  const [totalLogs, setTotalLogs] = useState(0);
  const [downloadLoading, setDownloadLoading] = useState(null);

  const colorScheme = {
    primary: "bg-gradient-to-br from-blue-50 to-indigo-50",
    secondary: "bg-gradient-to-br from-purple-50 to-pink-50",
    success: "bg-gradient-to-br from-emerald-50 to-green-50",
    info: "bg-gradient-to-br from-sky-50 to-blue-50",
    warning: "bg-gradient-to-br from-amber-50 to-yellow-50",
    light: "bg-gradient-to-br from-gray-50 to-slate-50",
    extraLight: "bg-gradient-to-br from-blue-25 to-indigo-25",
    card: "bg-gradient-to-br from-white to-blue-25/50"
  };

  // Fetch logs from API
  const fetchLogs = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await superAdminService.fetchAllLogs(currentPage, itemsPerPage);
      
      if (response.success) {
        const transformedLogs = response.data.map(log => ({
          id: log.id,
          userId: log.user_id?.toString() || 'N/A',
          userName: log.username || 'Unknown',
          userType: formatUserType(log.usertype),
          description: log.description || 'No description',
          action: formatAction(log.action || log.event_type),
          timestamp: formatTimestamp(log.created_at),
          ipAddress: log.ip_address || 'N/A',
          status: determineStatus(log.action, log.description),
          file_path: log.file_path || null,
          log_source: log.log_source,
          details: generateDetails(log)
        }));

        setLogs(transformedLogs);
        setTotalLogs(response.total || transformedLogs.length);
      } else {
        throw new Error(response.message || 'Failed to fetch logs');
      }
    } catch (err) {
      console.error('Error fetching logs:', err);
      setError(err.message || 'Failed to load system logs');
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };

  // Helper methods for data transformation
  const formatUserType = (userType) => {
    const typeMap = {
      'superadmin': 'Super Admin',
      'admin': 'Admin',
      'user': 'User'
    };
    return typeMap[userType?.toLowerCase()] || userType || 'User';
  };

  const formatAction = (action) => {
    const actionMap = {
      'create_user': 'Create User',
      'update_user': 'Update User',
      'delete_user': 'Delete User',
      'reset_password': 'Password Reset',
      'login': 'Login',
      'logout': 'Logout',
      'export': 'Export Data',
      'upload': 'File Upload',
      'search': 'Search',
      'created': 'Export Created',
      'started': 'Export Started',
      'completed': 'Export Completed',
      'downloaded': 'File Downloaded',
      'uploaded': 'File Uploaded',
      'validated': 'File Validated',
      'inserted': 'Data Inserted',
      'failed': 'Operation Failed'
    };
    
    return actionMap[action] || 
           action?.replace(/_/g, ' ')
                  .replace(/\b\w/g, l => l.toUpperCase()) || 
           'Unknown Action';
  };

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return 'N/A';
    
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).replace(',', '');
  };

  const determineStatus = (action, description) => {
    const failedIndicators = ['fail', 'error', 'invalid', 'incorrect', 'unauthorized'];
    const desc = description?.toLowerCase() || '';
    
    if (failedIndicators.some(indicator => desc.includes(indicator))) {
      return 'Failed';
    }
    return 'Success';
  };

  const generateDetails = (log) => {
    const details = [];
    
    if (log.metadata) {
      try {
        const metadata = typeof log.metadata === 'string' ? JSON.parse(log.metadata) : log.metadata;
        details.push(`Metadata: ${JSON.stringify(metadata)}`);
      } catch (e) {
        details.push(`Metadata: ${log.metadata}`);
      }
    }
    
    if (log.file_path) {
      details.push(`File: ${log.file_path}`);
    }
    
    if (log.description) {
      details.push(`Description: ${log.description}`);
    }

    if (log.log_source) {
      details.push(`Source: ${log.log_source}`);
    }
    
    return details.length > 0 ? details.join(' | ') : 'No additional details available';
  };

  useEffect(() => {
    fetchLogs();
  }, [currentPage]);

  const userTypes = ["all", "Super Admin", "Admin", "User"];

  // Function to check if download button should be shown
  const shouldShowDownloadButton = (log) => {
    return log.log_source === 'activity' && !!log.file_path;
  };

  const filteredLogs = logs.filter(log => {
    const matchesSearch = 
      log.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesUserType = selectedUserType === "all" || log.userType === selectedUserType;

    const matchesDate = (!dateRange.start || log.timestamp >= dateRange.start) && 
                       (!dateRange.end || log.timestamp <= dateRange.end + " 23:59:59");

    return matchesSearch && matchesUserType && matchesDate;
  });

  const sortedLogs = [...filteredLogs].sort((a, b) => {
    if (sortConfig.key === "timestamp") {
      return sortConfig.direction === "asc" 
        ? new Date(a.timestamp) - new Date(b.timestamp)
        : new Date(b.timestamp) - new Date(a.timestamp);
    }
    
    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === "asc" ? -1 : 1;
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === "asc" ? 1 : -1;
    }
    return 0;
  });

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === "asc" ? "desc" : "asc"
    });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <ChevronDown size={16} className="opacity-30" />;
    return sortConfig.direction === "asc" ? <ChevronUp size={16} /> : <ChevronDown size={16} />;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Success":
        return "bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-800 border border-emerald-200 shadow-sm";
      case "Failed":
        return "bg-gradient-to-r from-rose-100 to-red-100 text-rose-800 border border-rose-200 shadow-sm";
      default:
        return "bg-gradient-to-r from-slate-100 to-gray-100 text-slate-800 border border-slate-200 shadow-sm";
    }
  };

  const getUserTypeColor = (userType) => {
    switch (userType) {
      case "Super Admin":
        return "bg-gradient-to-r from-violet-100 to-purple-100 text-violet-800 border border-violet-200 shadow-sm";
      case "Admin":
        return "bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 border border-blue-200 shadow-sm";
      case "User":
        return "bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-800 border border-emerald-200 shadow-sm";
      default:
        return "bg-gradient-to-r from-slate-100 to-gray-100 text-slate-800 border border-slate-200 shadow-sm";
    }
  };

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentLogs = sortedLogs.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedLogs.length / itemsPerPage);

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      const startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
      const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
      
      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
      }
    }
    
    return pageNumbers;
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewDetails = (log) => {
    setSelectedLog(log);
    setShowDetailsModal(true);
  };

  const handleDownloadLog = async (log) => {
    if (!shouldShowDownloadButton(log)) {
      alert("No file available for download for this log entry.");
      return;
    }

    setDownloadLoading(log.id);
    
    try {
      const response = await superAdminService.downloadFileFromLog(log.id);
      const blob = new Blob([response], { type: 'csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;

      let fileName = 'downloaded_file.csv';
      if (response.headers && response.headers['content-disposition']) {
        const match = response.headers['content-disposition'].match(/filename="?(.+)"?/);
        if (match && match[1]) fileName = match[1].endsWith('.csv') ? match[1] : `${match[1]}.csv`;
      }

      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed. Please try again.');
    } finally {
      setDownloadLoading(null);
    }
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," +
      "User ID,User Name,User Type,Description,Action,Timestamp,IP Address,Status,Log Source\n" +
      sortedLogs.map(log => 
        `"${log.userId}","${log.userName}","${log.userType}","${log.description}","${log.action}","${log.timestamp}","${log.ipAddress}","${log.status}","${log.log_source}"`
      ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "system_logs.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleRefresh = () => {
    fetchLogs();
    setCurrentPage(1);
  };

  const LogDetailsModal = () => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className={`${colorScheme.card} rounded-2xl w-full max-w-md shadow-2xl border border-blue-200/50 backdrop-blur-lg`}>
        <div className="p-5 border-b border-blue-200/50 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold text-blue-900">Log Details</h3>
              <p className="text-blue-600 text-sm mt-1">Complete activity information</p>
            </div>
            <button
              onClick={() => setShowDetailsModal(false)}
              className="p-2 hover:bg-blue-100 rounded-xl transition-all duration-200 text-blue-600 hover:text-blue-800 hover:scale-105"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        
        <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto">
          {selectedLog && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/50 p-3 rounded-xl border border-blue-100">
                  <label className="text-xs font-semibold text-blue-600 block mb-1">User ID</label>
                  <span className="text-sm font-bold text-blue-900">{selectedLog.userId}</span>
                </div>
                
                <div className="bg-white/50 p-3 rounded-xl border border-blue-100">
                  <label className="text-xs font-semibold text-blue-600 block mb-1">Username</label>
                  <span className="text-sm font-bold text-blue-900">{selectedLog.userName}</span>
                </div>
                
                <div className="bg-white/50 p-3 rounded-xl border border-purple-100">
                  <label className="text-xs font-semibold text-purple-600 block mb-1">User Type</label>
                  <span className="text-sm font-bold text-purple-900">{selectedLog.userType}</span>
                </div>
                
                <div className="bg-white/50 p-3 rounded-xl border border-amber-100">
                  <label className="text-xs font-semibold text-amber-600 block mb-1">Action</label>
                  <span className="text-sm font-bold text-amber-900">{selectedLog.action}</span>
                </div>
                
                <div className="bg-white/50 p-3 rounded-xl border border-slate-100 col-span-2">
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Timestamp</label>
                  <span className="text-sm font-bold text-slate-900">{selectedLog.timestamp}</span>
                </div>
                
                <div className="bg-white/50 p-3 rounded-xl border border-slate-100">
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Log Source</label>
                  <span className="text-sm font-bold text-slate-900">{selectedLog.log_source}</span>
                </div>
                
                <div className="bg-white/50 p-3 rounded-xl border border-emerald-100">
                  <label className="text-xs font-semibold text-emerald-600 block mb-1">Status</label>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(selectedLog.status)}`}>
                    {selectedLog.status}
                  </span>
                </div>
              </div>

              <div className={`${colorScheme.info} p-4 rounded-xl border border-blue-200 shadow-sm`}>
                <label className="text-sm font-semibold text-blue-700 block mb-2 flex items-center gap-2">
                  <FileText size={16} />
                  Description
                </label>
                <p className="text-blue-900 text-sm leading-relaxed">{selectedLog.description}</p>
              </div>
              
              <div className={`${colorScheme.light} p-4 rounded-xl border border-slate-200 shadow-sm`}>
                <label className="text-sm font-semibold text-slate-700 block mb-2 flex items-center gap-2">
                  Additional Details
                </label>
                <p className="text-slate-900 text-sm leading-relaxed font-medium">{selectedLog.details}</p>
              </div>
            </>
          )}
        </div>
        
        <div className="p-5 border-t border-blue-200/50 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-b-2xl flex justify-end gap-3">
          {selectedLog && shouldShowDownloadButton(selectedLog) && (
            <button
              onClick={() => handleDownloadLog(selectedLog)}
              disabled={downloadLoading === selectedLog.id}
              className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-4 py-2.5 rounded-xl hover:from-emerald-600 hover:to-green-700 transition-all duration-300 flex items-center gap-2 text-sm font-semibold shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
            >
              {downloadLoading === selectedLog.id ? (
                <RefreshCw size={16} className="animate-spin" />
              ) : (
                <Download size={16} />
              )}
              {downloadLoading === selectedLog.id ? 'Downloading...' : 'Download File'}
            </button>
          )}
          <button
            onClick={() => setShowDetailsModal(false)}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2.5 rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 text-sm font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${colorScheme.primary} p-6`}>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="text-center sm:text-left">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-900 to-indigo-900 bg-clip-text text-transparent">
              System Logs
            </h1>
            <p className="text-blue-600 mt-2 text-lg">Monitor and track all system activities in real-time</p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center sm:justify-end">
            <button
              onClick={handleExport}
              className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-5 py-3 rounded-xl hover:from-emerald-600 hover:to-green-700 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl font-semibold hover:scale-105 active:scale-95"
            >
              <Download size={18} />
              Export All
            </button>
            <button
              onClick={handleRefresh}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-5 py-3 rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl font-semibold hover:scale-105 active:scale-95"
            >
              <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-gradient-to-r from-rose-50 to-red-50 border border-rose-200 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-rose-100 p-2 rounded-xl">
                  <X size={20} className="text-rose-600" />
                </div>
                <div>
                  <h3 className="text-rose-800 font-bold text-lg">Error loading logs</h3>
                  <p className="text-rose-600 text-sm mt-1">{error}</p>
                </div>
              </div>
              <button
                onClick={() => setError(null)}
                className="text-rose-400 hover:text-rose-600 hover:bg-rose-100 p-2 rounded-xl transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Simplified Filters Card */}
        <div className={`${colorScheme.card} rounded-2xl shadow-xl p-6 border border-blue-200/50 backdrop-blur-sm`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500" size={20} />
              <input
                type="text"
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 bg-white/90 backdrop-blur-sm text-base transition-all duration-200"
              />
            </div>

            {/* User Type Filter */}
            <select
              value={selectedUserType}
              onChange={(e) => setSelectedUserType(e.target.value)}
              className="px-4 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 bg-white/90 backdrop-blur-sm text-base transition-all duration-200 font-medium"
            >
              <option value="all">All User Types</option>
              {userTypes.filter(type => type !== "all").map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            {/* Date Range */}
            <div className="flex gap-3">
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                className="flex-1 px-4 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 bg-white/90 backdrop-blur-sm text-base transition-all duration-200"
              />
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                className="flex-1 px-4 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 bg-white/90 backdrop-blur-sm text-base transition-all duration-200"
              />
            </div>
          </div>
        </div>

        {/* Logs Table */}
        <div className={`${colorScheme.card} rounded-2xl shadow-xl overflow-hidden border border-blue-200/50 backdrop-blur-sm`}>
          {loading ? (
            <div className="flex justify-center items-center py-16">
              <div className="flex flex-col items-center gap-3">
                <RefreshCw size={32} className="animate-spin text-blue-600" />
                <span className="text-gray-600 text-lg font-medium">Loading system logs...</span>
                <span className="text-blue-500 text-sm">Fetching {itemsPerPage} records per page</span>
              </div>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className={`${colorScheme.info} border-b-2 border-blue-300`}>
                    <tr>
                      <th 
                        className="px-5 py-4 text-left text-sm font-bold text-blue-900 uppercase tracking-wider cursor-pointer hover:bg-blue-200/50 transition-all duration-200 border-r border-blue-300"
                        onClick={() => handleSort("userId")}
                      >
                        <div className="flex items-center gap-2">
                          User ID
                          {getSortIcon("userId")}
                        </div>
                      </th>
                      <th 
                        className="px-5 py-4 text-left text-sm font-bold text-blue-900 uppercase tracking-wider cursor-pointer hover:bg-blue-200/50 transition-all duration-200 border-r border-blue-300"
                        onClick={() => handleSort("userName")}
                      >
                        <div className="flex items-center gap-2">
                          Username
                          {getSortIcon("userName")}
                        </div>
                      </th>
                      <th 
                        className="px-5 py-4 text-left text-sm font-bold text-blue-900 uppercase tracking-wider cursor-pointer hover:bg-blue-200/50 transition-all duration-200 border-r border-blue-300"
                        onClick={() => handleSort("userType")}
                      >
                        <div className="flex items-center gap-2">
                          User Type
                          {getSortIcon("userType")}
                        </div>
                      </th>
                      <th className="px-5 py-4 text-left text-sm font-bold text-blue-900 uppercase tracking-wider border-r border-blue-300">
                        Description
                      </th>
                      <th className="px-5 py-4 text-left text-sm font-bold text-blue-900 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white/80 divide-y divide-gray-200/60">
                    {currentLogs.length > 0 ? (
                      currentLogs.map((log) => (
                        <tr 
                          key={log.id} 
                          className="hover:bg-blue-50/70 transition-all duration-200 cursor-pointer group border-b border-blue-100/50"
                          onClick={() => handleViewDetails(log)}
                        >
                          <td className="px-5 py-4 whitespace-nowrap text-base font-semibold text-gray-900 border-r border-gray-200/50 group-hover:border-blue-200">
                            {log.userId}
                          </td>
                          <td className="px-5 py-4 whitespace-nowrap text-base text-gray-900 border-r border-gray-200/50 group-hover:border-blue-200">
                            {log.userName}
                          </td>
                          <td className="px-5 py-4 whitespace-nowrap text-base text-gray-900 border-r border-gray-200/50 group-hover:border-blue-200">
                            <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold ${getUserTypeColor(log.userType)}`}>
                              {log.userType}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-base text-gray-900 max-w-xs border-r border-gray-200/50 group-hover:border-blue-200">
                            <div className="flex items-center gap-3">
                              <FileText size={16} className="text-blue-500 flex-shrink-0" />
                              <span className="truncate font-medium" title={log.description}>
                                {log.description}
                              </span>
                              {log.log_source && (
                                <span className={`text-xs px-2 py-1 rounded-lg font-semibold ${
                                  log.log_source === 'activity' 
                                    ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                                    : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                }`}>
                                  {log.log_source}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-5 py-4 whitespace-nowrap text-base font-semibold">
                            {shouldShowDownloadButton(log) && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDownloadLog(log);
                                }}
                                disabled={downloadLoading === log.id}
                                className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-4 py-2.5 rounded-xl hover:from-emerald-600 hover:to-green-700 transition-all duration-300 flex items-center gap-2 shadow-md hover:shadow-lg text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
                              >
                                {downloadLoading === log.id ? (
                                  <RefreshCw size={14} className="animate-spin" />
                                ) : (
                                  <Download size={14} />
                                )}
                                {downloadLoading === log.id ? '...' : 'Download'}
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="px-6 py-16 text-center">
                          <div className="text-blue-300 mb-4">
                            <FileText size={64} className="mx-auto" />
                          </div>
                          <p className="text-blue-600 text-xl font-bold mb-2">No logs found</p>
                          <p className="text-blue-500 text-base">
                            {searchTerm || selectedUserType !== "all" || dateRange.start || dateRange.end
                              ? "Try adjusting your search criteria or filters"
                              : "No system logs available at the moment"}
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Enhanced Pagination - Bottom Right */}
              {totalPages > 1 && (
                <div className={`px-6 py-4 border-t-2 border-blue-300 flex flex-col sm:flex-row items-center justify-end gap-4 ${colorScheme.primary}`}>
                  {/* Pagination Info */}
                  <div className="flex items-center gap-4 text-sm text-blue-800 font-medium">
                    <span>
                      Page {currentPage} of {totalPages}
                    </span>
                    <span className="text-blue-600">•</span>
                    <span>
                      {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, sortedLogs.length)} of {sortedLogs.length} items
                    </span>
                  </div>

                  {/* Pagination Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="p-2 border-2 border-blue-300 rounded-xl hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 bg-white/80 text-blue-700 hover:scale-105 active:scale-95"
                      title="Previous page"
                    >
                      <ChevronLeft size={18} />
                    </button>

                    <div className="flex gap-1">
                      {getPageNumbers().map(pageNumber => (
                        <button
                          key={pageNumber}
                          onClick={() => handlePageChange(pageNumber)}
                          className={`px-3 py-2 border-2 rounded-xl transition-all duration-200 text-sm font-semibold min-w-[40px] ${
                            currentPage === pageNumber
                              ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-blue-500 shadow-lg scale-105"
                              : "border-blue-300 text-blue-700 hover:bg-blue-200 bg-white/80 hover:scale-105"
                          }`}
                        >
                          {pageNumber}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="p-2 border-2 border-blue-300 rounded-xl hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 bg-white/80 text-blue-700 hover:scale-105 active:scale-95"
                      title="Next page"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Log Details Modal */}
        {showDetailsModal && <LogDetailsModal />}
      </div>
    </div>
  );
};

export default SystemLogs;