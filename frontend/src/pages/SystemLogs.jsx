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
  ChevronRight,
  Calendar,
  FileDown,
  DownloadCloud,
  Shield,
  Users,
  Activity,
  Filter
} from "lucide-react";
import { superAdminService } from '../services/superAdmin';

// Updated ExportModal Component for System Logs
const ExportModal = ({ isOpen, onClose, onExport, totalLogs }) => {
  const [fileName, setFileName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [userType, setUserType] = useState("all");
  const [activityType, setActivityType] = useState("all");

  useEffect(() => {
    if (isOpen) {
      // Set default filename with timestamp
      const timestamp = new Date().toISOString().split('T')[0];
      setFileName(`system_logs_${timestamp}`);
      
      // Set default dates (last 30 days)
      const end = new Date();
      const start = new Date();
      start.setDate(end.getDate() - 30);
      
      setStartDate(start.toISOString().split('T')[0]);
      setEndDate(end.toISOString().split('T')[0]);
      
      // Reset filters
      setUserType("all");
      setActivityType("all");
    }
  }, [isOpen]);

  const handleExport = () => {
    const exportData = {
      fileName,
      startDate,
      endDate,
      userType,
      activityType,
      timestamp: new Date().toISOString(),
      totalLogs: totalLogs
    };
    
    onExport(exportData);
    onClose();
  };

  const handleClose = () => {
    setFileName("");
    setUserType("all");
    setActivityType("all");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-blue-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-200 to-blue-300 p-4 border-b border-blue-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/50 backdrop-blur-sm rounded-xl flex items-center justify-center border border-blue-300">
                <DownloadCloud size={20} className="text-blue-700" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-blue-900">Export System Logs</h2>
                <p className="text-blue-700 text-xs">Configure export preferences</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="w-8 h-8 bg-white/50 hover:bg-white/70 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 hover:rotate-90 backdrop-blur-sm border border-blue-300"
            >
              <X size={16} className="text-blue-700" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
          {/* File Name */}
          <div className="space-y-2 bg-white/50 p-3 rounded-xl border border-blue-200">
            <label className="block text-sm font-semibold text-blue-800 flex items-center gap-2">
              <FileText size={16} className="text-blue-600" />
              File Name *
            </label>
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              placeholder="Enter file name..."
              className="w-full px-3 py-2 border border-blue-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-300 focus:border-blue-400 text-blue-900 placeholder-blue-400 bg-white text-sm font-medium transition-all duration-200 hover:border-blue-300"
            />
          </div>

          {/* Date Range */}
          <div className="space-y-2 bg-gradient-to-br from-cyan-50 to-cyan-100 p-3 rounded-xl border border-cyan-200">
            <label className="block text-sm font-semibold text-cyan-800 flex items-center gap-2">
              <Calendar size={16} className="text-cyan-600" />
              Date Range *
            </label>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="block text-xs font-medium text-cyan-700">From</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-2 py-2 border border-cyan-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-cyan-300 focus:border-cyan-400 text-cyan-900 bg-white text-sm font-medium"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-cyan-700">To</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-2 py-2 border border-cyan-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-cyan-300 focus:border-cyan-400 text-cyan-900 bg-white text-sm font-medium"
                />
              </div>
            </div>
          </div>

          {/* User Type and Activity Filters in Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* User Type Filter */}
            <div className="space-y-2 bg-gradient-to-br from-purple-50 to-purple-100 p-3 rounded-xl border border-purple-200">
              <label className="block text-sm font-semibold text-purple-800 flex items-center gap-2">
                <Users size={16} className="text-purple-600" />
                User Type
              </label>
              <select
                value={userType}
                onChange={(e) => setUserType(e.target.value)}
                className="w-full px-3 py-2 border border-purple-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-300 focus:border-purple-400 text-purple-900 bg-white text-sm font-medium"
              >
                <option value="all">All Users</option>
                <option value="Admin">Admin Only</option>
                <option value="User">User Only</option>
              </select>
            </div>

            {/* Activity Filters */}
            <div className="space-y-2 bg-gradient-to-br from-green-50 to-green-100 p-3 rounded-xl border border-green-200">
              <label className="block text-sm font-semibold text-green-800 flex items-center gap-2">
                <Activity size={16} className="text-green-600" />
                Activity Filters
              </label>
              <select
                value={activityType}
                onChange={(e) => setActivityType(e.target.value)}
                className="w-full px-3 py-2 border border-green-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-300 focus:border-green-400 text-green-900 bg-white text-sm font-medium"
              >
                <option value="all">All Activities</option>
                <option value="login">All Login</option>
                <option value="download">All Download</option>
                <option value="upload">All Upload</option>
              </select>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 bg-gradient-to-r from-blue-100 to-cyan-100 border-t border-blue-300 flex gap-2">
          <button
            onClick={handleClose}
            className="flex-1 bg-white border border-blue-300 text-blue-700 py-2 px-3 rounded-lg font-medium hover:bg-blue-50 transition-all duration-200 text-sm flex items-center justify-center gap-1"
          >
            <X size={14} />
            Cancel
          </button>
          <button
            onClick={handleExport}
            disabled={!fileName.trim() || !startDate || !endDate}
            className="flex-1 bg-gradient-to-r from-blue-400 to-cyan-500 text-white py-2 px-3 rounded-lg font-medium hover:from-blue-500 hover:to-cyan-600 transition-all duration-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1"
          >
            <DownloadCloud size={14} />
            Export
          </button>
        </div>
      </div>
    </div>
  );
};

const SystemLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUserType, setSelectedUserType] = useState("all");
  const [sortConfig, setSortConfig] = useState({
    key: "timestamp",
    direction: "desc"
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(25);
  const [selectedLog, setSelectedLog] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [error, setError] = useState(null);
  const [totalLogs, setTotalLogs] = useState(0);
  const [downloadLoading, setDownloadLoading] = useState(null);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  // Enhanced sample data for demonstration
  const sampleLogs = [
    {
      id: 1,
      userId: "4",
      userName: "Super Admin",
      userType: "Admin",
      action: "Login user",
      timestamp: "2024-01-15 10:30:25",
      ipAddress: "192.168.1.1",
      status: "Success",
      log_source: "activity",
      details: "User logged in successfully"
    },
    {
      id: 2,
      userId: "4",
      userName: "Super Admin",
      userType: "Admin",
      action: "Login user",
      timestamp: "2024-01-15 09:15:10",
      ipAddress: "192.168.1.1",
      status: "Success",
      log_source: "activity",
      details: "User logged in successfully"
    },
    {
      id: 3,
      userId: "5",
      userName: "John Doe",
      userType: "User",
      action: "File Download",
      timestamp: "2024-01-15 08:45:30",
      ipAddress: "192.168.1.2",
      status: "Success",
      log_source: "activity",
      details: "File downloaded successfully",
      file_path: "/files/document.pdf"
    },
    {
      id: 4,
      userId: "6",
      userName: "Jane Smith",
      userType: "User",
      action: "File Upload",
      timestamp: "2024-01-14 16:20:15",
      ipAddress: "192.168.1.3",
      status: "Success",
      log_source: "activity",
      details: "File uploaded successfully"
    },
    {
      id: 5,
      userId: "4",
      userName: "Super Admin",
      userType: "Admin",
      action: "User Created",
      timestamp: "2024-01-14 14:10:05",
      ipAddress: "192.168.1.1",
      status: "Success",
      log_source: "activity",
      details: "New user created successfully"
    },
    {
      id: 6,
      userId: "7",
      userName: "Mike Johnson",
      userType: "User",
      action: "Failed Login",
      timestamp: "2024-01-14 12:05:20",
      ipAddress: "192.168.1.4",
      status: "Failed",
      log_source: "activity",
      details: "Invalid credentials provided"
    },
    {
      id: 7,
      userId: "8",
      userName: "Sarah Wilson",
      userType: "User",
      action: "File Download",
      timestamp: "2024-01-14 11:30:45",
      ipAddress: "192.168.1.5",
      status: "Failed",
      log_source: "activity",
      details: "Download failed - file not found"
    },
    {
      id: 8,
      userId: "4",
      userName: "Super Admin",
      userType: "Admin",
      action: "Logout",
      timestamp: "2024-01-14 10:15:30",
      ipAddress: "192.168.1.1",
      status: "Success",
      log_source: "activity",
      details: "User logged out successfully"
    },
    {
      id: 9,
      userId: "9",
      userName: "David Brown",
      userType: "User",
      action: "File Upload",
      timestamp: "2024-01-13 15:45:10",
      ipAddress: "192.168.1.6",
      status: "Failed",
      log_source: "activity",
      details: "Upload failed - file size too large"
    },
    {
      id: 10,
      userId: "10",
      userName: "Emily Davis",
      userType: "User",
      action: "Login user",
      timestamp: "2024-01-13 14:20:35",
      ipAddress: "192.168.1.7",
      status: "Success",
      log_source: "activity",
      details: "User logged in successfully"
    },
    // Adding more sample data to demonstrate pagination
    ...Array.from({ length: 40 }, (_, i) => ({
      id: i + 11,
      userId: `${i + 11}`,
      userName: `User ${i + 11}`,
      userType: i % 3 === 0 ? "Admin" : "User",
      action: i % 4 === 0 ? "Login user" : i % 4 === 1 ? "File Download" : i % 4 === 2 ? "File Upload" : "User Created",
      timestamp: `2024-01-${12 - Math.floor(i / 10)} ${10 + (i % 10)}:${(i * 5) % 60}:${(i * 3) % 60}`,
      ipAddress: `192.168.1.${(i % 50) + 1}`,
      status: i % 5 === 0 ? "Failed" : "Success",
      log_source: "activity",
      details: i % 4 === 0 ? "User logged in successfully" : 
               i % 4 === 1 ? "File downloaded successfully" : 
               i % 4 === 2 ? "File uploaded successfully" : 
               "User action completed",
      ...(i % 4 === 1 ? { file_path: `/files/document_${i}.pdf` } : {})
    }))
  ];

  // Fetch logs from API
  const fetchLogs = async () => {
    try {
      setLoading(true);
      setError(null);
      // Using sample data for demonstration
      setTimeout(() => {
        const transformedLogs = sampleLogs.map(log => ({
          ...log,
          timestamp: formatTimestamp(log.timestamp)
        }));
        setLogs(transformedLogs);
        setTotalLogs(transformedLogs.length);
        setLoading(false);
      }, 1000);
      
    } catch (err) {
      console.error('Error fetching logs:', err);
      setError(err.message || 'Failed to load system logs');
      setLogs([]);
      setLoading(false);
    }
  };

  // Helper methods for data transformation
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

  useEffect(() => {
    fetchLogs();
  }, [currentPage]);

  // Function to check if download button should be shown
  const shouldShowDownloadButton = (log) => {
    return log.log_source === 'activity' && !!log.file_path;
  };

  const filteredLogs = logs.filter(log => {
    const matchesSearch = 
      log.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesUserType = selectedUserType === "all" || log.userType === selectedUserType;

    return matchesSearch && matchesUserType;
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
    if (sortConfig.key !== key) return <ChevronDown size={14} className="opacity-30" />;
    return sortConfig.direction === "asc" ? <ChevronUp size={14} /> : <ChevronDown size={14} />;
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
      // Simulate download
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert(`Downloading file: ${log.file_path}`);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed. Please try again.');
    } finally {
      setDownloadLoading(null);
    }
  };

  const handleExport = () => {
    setIsExportModalOpen(true);
  };

  const handleExportData = (exportData) => {
    console.log('Exporting system logs:', exportData);
    
    // Filter logs based on export criteria
    const filteredExportLogs = sortedLogs.filter(log => {
      const logDate = new Date(log.timestamp).toISOString().split('T')[0];
      const matchesDate = (!exportData.startDate || logDate >= exportData.startDate) && 
                         (!exportData.endDate || logDate <= exportData.endDate);
      
      const matchesUserType = exportData.userType === "all" || log.userType === exportData.userType;
      
      // Activity type filter
      const matchesActivity = exportData.activityType === "all" || 
        (exportData.activityType === "login" && log.action.toLowerCase().includes("login")) ||
        (exportData.activityType === "download" && log.action.toLowerCase().includes("download")) ||
        (exportData.activityType === "upload" && log.action.toLowerCase().includes("upload"));
      
      return matchesDate && matchesUserType && matchesActivity;
    });
    
    const content = "User ID,User Name,User Type,Action,Timestamp,IP Address,Status,Log Source\n" +
      filteredExportLogs.map(log => 
        `"${log.userId}","${log.userName}","${log.userType}","${log.action}","${log.timestamp}","${log.ipAddress}","${log.status}","${log.log_source}"`
      ).join("\n");
    
    const blob = new Blob([content], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${exportData.fileName || 'system_logs'}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const handleRefresh = () => {
    fetchLogs();
    setCurrentPage(1);
  };

  const LogDetailsModal = () => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden border border-blue-200">
        <div className="bg-gradient-to-r from-blue-600 to-sky-600 p-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold text-white">Log Details</h3>
              <p className="text-blue-100 text-xs mt-1">Complete activity information</p>
            </div>
            <button
              onClick={() => setShowDetailsModal(false)}
              className="p-2 hover:bg-blue-500 rounded-lg transition-all duration-200 text-white hover:text-white hover:scale-105"
            >
              <X size={16} />
            </button>
          </div>
        </div>
        
        <div className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
          {selectedLog && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-3 rounded-xl border border-blue-100">
                  <label className="text-xs font-semibold text-blue-600 block mb-1">User ID</label>
                  <span className="text-sm font-bold text-blue-900">{selectedLog.userId}</span>
                </div>
                
                <div className="bg-white p-3 rounded-xl border border-blue-100">
                  <label className="text-xs font-semibold text-blue-600 block mb-1">Username</label>
                  <span className="text-sm font-bold text-blue-900">{selectedLog.userName}</span>
                </div>
                
                <div className="bg-white p-3 rounded-xl border border-purple-100">
                  <label className="text-xs font-semibold text-purple-600 block mb-1">User Type</label>
                  <span className="text-sm font-bold text-purple-900">{selectedLog.userType}</span>
                </div>
                
                <div className="bg-white p-3 rounded-xl border border-amber-100">
                  <label className="text-xs font-semibold text-amber-600 block mb-1">Action</label>
                  <span className="text-sm font-bold text-amber-900">{selectedLog.action}</span>
                </div>
                
                <div className="bg-white p-3 rounded-xl border border-slate-100 col-span-2">
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Timestamp</label>
                  <span className="text-sm font-bold text-slate-900">{selectedLog.timestamp}</span>
                </div>
                
                <div className="bg-white p-3 rounded-xl border border-slate-100">
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Log Source</label>
                  <span className="text-sm font-bold text-slate-900">{selectedLog.log_source}</span>
                </div>
                
                <div className="bg-white p-3 rounded-xl border border-emerald-100">
                  <label className="text-xs font-semibold text-emerald-600 block mb-1">Status</label>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(selectedLog.status)}`}>
                    {selectedLog.status}
                  </span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-3 rounded-xl border border-slate-200">
                <label className="text-xs font-semibold text-slate-700 block mb-2 flex items-center gap-2">
                  Additional Details
                </label>
                <p className="text-slate-900 text-xs leading-relaxed font-medium">{selectedLog.details}</p>
              </div>
            </>
          )}
        </div>
        
        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-t border-blue-200 flex justify-end gap-2">
          {selectedLog && shouldShowDownloadButton(selectedLog) && (
            <button
              onClick={() => handleDownloadLog(selectedLog)}
              disabled={downloadLoading === selectedLog.id}
              className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-3 py-2 rounded-lg hover:from-emerald-600 hover:to-green-700 transition-all duration-300 flex items-center gap-2 text-xs font-semibold shadow hover:shadow disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
            >
              {downloadLoading === selectedLog.id ? (
                <RefreshCw size={14} className="animate-spin" />
              ) : (
                <Download size={14} />
              )}
              {downloadLoading === selectedLog.id ? 'Downloading...' : 'Download File'}
            </button>
          )}
          <button
            onClick={() => setShowDetailsModal(false)}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-3 py-2 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 text-xs font-semibold shadow hover:shadow hover:scale-105 active:scale-95"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-200 to-blue-300 rounded-2xl p-6 text-blue-900 shadow-xl">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div className="text-center lg:text-left">
              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <div className="w-12 h-12 bg-white/50 backdrop-blur-sm rounded-xl flex items-center justify-center border border-blue-300">
                  <Activity size={24} className="text-blue-700" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-blue-900">System Logs</h1>
                  <p className="text-blue-700 text-sm mt-1">Monitor and track all system activities</p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 justify-center lg:justify-end">
              <button
                onClick={handleExport}
                className="bg-white/50 backdrop-blur-sm border border-blue-300 text-blue-700 px-4 py-3 rounded-xl hover:bg-white/70 transition-all duration-300 flex items-center gap-2 shadow font-semibold hover:scale-105 active:scale-95 text-sm"
              >
                <DownloadCloud size={18} />
                Export All
              </button>
              <button
                onClick={handleRefresh}
                className="bg-emerald-400 border border-emerald-300 text-white px-4 py-3 rounded-xl hover:bg-emerald-500 transition-all duration-300 flex items-center gap-2 shadow font-semibold hover:scale-105 active:scale-95 text-sm"
              >
                <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
                Refresh
              </button>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-gradient-to-r from-rose-50 to-red-50 border border-rose-200 rounded-xl p-4 shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-rose-100 rounded-lg flex items-center justify-center">
                  <X size={16} className="text-rose-600" />
                </div>
                <div>
                  <h3 className="text-rose-800 font-bold text-sm">Error loading logs</h3>
                  <p className="text-rose-600 text-xs mt-1">{error}</p>
                </div>
              </div>
              <button
                onClick={() => setError(null)}
                className="text-rose-400 hover:text-rose-600 hover:bg-rose-100 p-1 rounded transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Filters Card */}
        <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-xl p-6 border border-blue-200">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500" size={20} />
              <input
                type="text"
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 bg-white text-sm font-medium transition-all duration-300 hover:border-blue-300"
              />
            </div>

            {/* User Type Filter */}
            <div className="relative">
              <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500" size={20} />
              <select
                value={selectedUserType}
                onChange={(e) => setSelectedUserType(e.target.value)}
                className="w-full pl-10 pr-6 py-3 border border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 bg-white text-sm font-medium appearance-none transition-all duration-300 hover:border-blue-300"
              >
                <option value="all">All Users</option>
                <option value="Admin">Admin Only</option>
                <option value="User">User Only</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-500" size={16} />
            </div>
          </div>
        </div>

        {/* Logs Table */}
        <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-xl overflow-hidden border border-blue-200">
          {loading ? (
            <div className="flex justify-center items-center py-16">
              <div className="flex flex-col items-center gap-3">
                <RefreshCw size={32} className="animate-spin text-blue-600" />
                <span className="text-gray-600 text-sm font-medium">Loading system logs...</span>
                <span className="text-blue-500 text-xs">Fetching {itemsPerPage} records per page</span>
              </div>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-blue-200 to-blue-300 border-b border-blue-300">
                    <tr>
                      <th 
                        className="px-4 py-3 text-left text-xs font-bold text-blue-900 uppercase tracking-wider cursor-pointer hover:bg-blue-200 transition-all duration-200 border-r border-blue-300"
                        onClick={() => handleSort("userId")}
                      >
                        <div className="flex items-center gap-2">
                          <Shield size={16} />
                          User ID
                          {getSortIcon("userId")}
                        </div>
                      </th>
                      <th 
                        className="px-4 py-3 text-left text-xs font-bold text-blue-900 uppercase tracking-wider cursor-pointer hover:bg-blue-200 transition-all duration-200 border-r border-blue-300"
                        onClick={() => handleSort("userName")}
                      >
                        <div className="flex items-center gap-2">
                          <Users size={16} />
                          Username
                          {getSortIcon("userName")}
                        </div>
                      </th>
                      <th 
                        className="px-4 py-3 text-left text-xs font-bold text-blue-900 uppercase tracking-wider cursor-pointer hover:bg-blue-200 transition-all duration-200 border-r border-blue-300"
                        onClick={() => handleSort("userType")}
                      >
                        <div className="flex items-center gap-2">
                          <Filter size={16} />
                          User Type
                          {getSortIcon("userType")}
                        </div>
                      </th>
                      <th 
                        className="px-4 py-3 text-left text-xs font-bold text-blue-900 uppercase tracking-wider cursor-pointer hover:bg-blue-200 transition-all duration-200 border-r border-blue-300"
                        onClick={() => handleSort("action")}
                      >
                        <div className="flex items-center gap-2">
                          <Activity size={16} />
                          Action
                          {getSortIcon("action")}
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-blue-900 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white/80 divide-y divide-blue-200/60">
                    {currentLogs.length > 0 ? (
                      currentLogs.map((log) => (
                        <tr 
                          key={log.id} 
                          className="hover:bg-blue-50/70 transition-all duration-200 cursor-pointer group border-b border-blue-100/50"
                          onClick={() => handleViewDetails(log)}
                        >
                          <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold text-blue-900 border-r border-blue-200/50 group-hover:border-blue-200">
                            {log.userId}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-blue-900 border-r border-blue-200/50 group-hover:border-blue-200">
                            {log.userName}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-blue-900 border-r border-blue-200/50 group-hover:border-blue-200">
                            <span className={`inline-flex items-center px-3 py-1 rounded-xl text-xs font-bold ${getUserTypeColor(log.userType)}`}>
                              {log.userType}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-blue-900 border-r border-blue-200/50 group-hover:border-blue-200">
                            <div className="flex items-center gap-2">
                              <Activity size={14} className="text-blue-500 flex-shrink-0" />
                              <span className="truncate font-medium" title={log.action}>
                                {log.action}
                              </span>
                              <span className={`inline-flex items-center px-2 py-1 rounded-lg text-xs font-bold ${getStatusColor(log.status)}`}>
                                {log.status}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold">
                            {shouldShowDownloadButton(log) && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDownloadLog(log);
                                }}
                                disabled={downloadLoading === log.id}
                                className="bg-gradient-to-r from-emerald-400 to-green-500 text-white px-3 py-2 rounded-xl hover:from-emerald-500 hover:to-green-600 transition-all duration-300 flex items-center gap-2 shadow hover:shadow text-xs font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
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
                        <td colSpan="5" className="px-4 py-16 text-center">
                          <div className="text-blue-300 mb-4">
                            <FileText size={48} className="mx-auto" />
                          </div>
                          <p className="text-blue-600 text-lg font-bold mb-2">No logs found</p>
                          <p className="text-blue-500 text-sm">
                            {searchTerm || selectedUserType !== "all"
                              ? "Try adjusting your search criteria or filters"
                              : "No system logs available at the moment"}
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Enhanced Pagination */}
              {totalPages > 1 && (
                <div className="px-4 py-4 border-t border-blue-300 bg-gradient-to-r from-blue-50 to-sky-50 flex flex-col lg:flex-row items-center justify-between gap-4">
                  {/* Pagination Info */}
                  <div className="flex items-center gap-3 text-xs text-blue-800 font-semibold">
                    <span>
                      Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, sortedLogs.length)} of {sortedLogs.length} items
                    </span>
                  </div>

                  {/* Pagination Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="p-2 border border-blue-300 rounded-xl hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 bg-white text-blue-700 hover:scale-105 active:scale-95"
                      title="Previous page"
                    >
                      <ChevronLeft size={16} />
                    </button>

                    <div className="flex gap-1">
                      {getPageNumbers().map(pageNumber => (
                        <button
                          key={pageNumber}
                          onClick={() => handlePageChange(pageNumber)}
                          className={`px-3 py-2 border rounded-xl transition-all duration-300 text-xs font-semibold min-w-[40px] ${
                            currentPage === pageNumber
                              ? "bg-gradient-to-r from-blue-400 to-cyan-500 text-white border-blue-400 shadow scale-105"
                              : "border-blue-300 text-blue-700 hover:bg-blue-200 bg-white hover:scale-105"
                          }`}
                        >
                          {pageNumber}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="p-2 border border-blue-300 rounded-xl hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 bg-white text-blue-700 hover:scale-105 active:scale-95"
                      title="Next page"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Log Details Modal */}
        {showDetailsModal && <LogDetailsModal />}

        {/* Export Modal */}
        <ExportModal 
          isOpen={isExportModalOpen}
          onClose={() => setIsExportModalOpen(false)}
          onExport={handleExportData}
          totalLogs={sortedLogs.length}
        />
      </div>
    </div>
  );
};

export default SystemLogs;