import React, { useState, useEffect } from "react";
import {
  Download,
  RefreshCw,
  FileText,
  ChevronDown,
  ChevronUp,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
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
  const [exportLoading, setExportLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timestamp = new Date().toISOString().split('T')[0];
      setFileName(`system_logs_${timestamp}`);
      const end = new Date();
      const start = new Date();
      start.setDate(end.getDate() - 30);
      setStartDate(start.toISOString().split('T')[0]);
      setEndDate(end.toISOString().split('T')[0]);
      setUserType("all");
      setActivityType("all");
    }
  }, [isOpen]);

  const handleExport = async () => {
    if (!fileName.trim() || !startDate || !endDate) {
      alert("Please fill in all required fields");
      return;
    }
    setExportLoading(true);
    try {
      // ✅ Updated to match backend API exactly
      const exportData = {
        file_name: fileName,
        types: userType, // ✅ "all", "admin", "user", or comma-separated string
        from: startDate,
        to: endDate,
        activityType: activityType // ✅ Must be "all", "login", "upload", or "exported"
      };
      await onExport(exportData);
      onClose();
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setExportLoading(false);
    }
  };

  const handleClose = () => {
    setFileName("");
    setUserType("all");
    setActivityType("all");
    setExportLoading(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card w-full max-w-lg overflow-hidden border-none shadow-2xl">
        <div className="bg-slate-900 p-5 border-b border-white/[0.06]">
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
              disabled={exportLoading}
              className="w-8 h-8 bg-white/50 hover:bg-white/70 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 hover:rotate-90 backdrop-blur-sm border border-blue-300 disabled:opacity-50"
            >
              <X size={16} className="text-blue-700" />
            </button>
          </div>
        </div>
        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto custom-scrollbar">
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
              <FileText size={14} className="text-brand-500" />
              File Name *
            </label>
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              placeholder="e.g. usage_report_march"
              disabled={exportLoading}
              className="input-base"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Calendar size={14} />
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                disabled={exportLoading}
                className="input-base"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Calendar size={14} />
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                disabled={exportLoading}
                className="input-base"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Users size={14} />
                User Type
              </label>
              <select
                value={userType}
                onChange={(e) => setUserType(e.target.value)}
                disabled={exportLoading}
                className="select-base"
              >
                <option value="all">All Users</option>
                <option value="admin">Admin Only</option>
                <option value="user">User Only</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Activity size={14} />
                Activity
              </label>
              <select
                value={activityType}
                onChange={(e) => setActivityType(e.target.value)}
                disabled={exportLoading}
                className="select-base"
              >
                <option value="all">All Activities</option>
                <option value="login">Login</option>
                <option value="upload">Uploads</option>
                <option value="exported">Export</option>
              </select>
            </div>
          </div>
          <div className="bg-gradient-to-r from-blue-50 to-sky-50 p-3 rounded-lg border border-blue-200">
            <h4 className="text-xs font-semibold text-blue-800 mb-2">Export Summary</h4>
            <div className="text-xs text-blue-600 space-y-1">
              <p>• File: <span className="font-semibold">{fileName || 'Not specified'}</span></p>
              <p>• Date Range: <span className="font-semibold">{startDate} to {endDate}</span></p>
              <p>• User Type: <span className="font-semibold">{userType === 'all' ? 'All Users' : userType}</span></p>
              <p>• Activity Type: <span className="font-semibold">{activityType === 'all' ? 'All Activities' : activityType}</span></p>
              <p>• Total Logs Available: <span className="font-semibold">{totalLogs.toLocaleString()}</span></p>
            </div>
          </div>
        </div>
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex gap-3">
          <button
            onClick={handleClose}
            disabled={exportLoading}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            disabled={!fileName.trim() || !startDate || !endDate || exportLoading}
            className="btn-primary flex-1"
          >
            {exportLoading ? (
              <>
                <RefreshCw size={14} className="animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <DownloadCloud size={14} />
                Start Export
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

const SystemLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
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
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportAllLoading, setExportAllLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);

  const fetchLogs = async (page = 1) => {
    try {
      setLoading(true);
      setError(null);
      const response = await superAdminService.fetchAllLogs(page);
      
      if (response.success && response.data) {
        const { data, page: currentPageFromAPI, totalPages, total } = response.data;
        
        if (!Array.isArray(data)) throw new Error('Invalid logs data format');
        
        const transformedLogs = data.map(log => ({
          id: log.id,
          userId: log.user_id?.toString() || 'N/A',
          userName: log.username || 'Unknown',
          userType: log.usertype || 'N/A',
          description: log.description || '-',
          action: log.action || 'N/A',
          timestamp: new Date(log.created_at).toLocaleString(),
          // ✅ Preserve critical fields for download & status
          log_source: log.log_source,
          file_path: log.file_path,
          status: determineStatusFromAction(log.action, log.description),
          created_at: log.created_at // Keep original for sorting
        }));
        
        setLogs(transformedLogs);
        setCurrentPage(currentPageFromAPI);
        setTotalPages(totalPages);
        setTotalLogs(total);
      } else {
        throw new Error(response.message || 'Failed to fetch logs');
      }
    } catch (err) {
      console.error('Error fetching logs:', err);
      setError(err.message || 'Failed to load system logs');
      setLogs([]);
      setTotalLogs(0);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Helper to determine status from action/description
  const determineStatusFromAction = (action, description) => {
    const failedActions = ['failed'];
    const failedDescKeywords = ['fail', 'error', 'invalid', 'incorrect'];
    if (failedActions.includes(action)) return 'Failed';
    if (description && failedDescKeywords.some(kw => description.toLowerCase().includes(kw))) {
      return 'Failed';
    }
    return 'Success';
  };

  const formatUserType = (userType) => {
    const typeMap = {
      'superadmin': 'Admin',
      'admin': 'Admin',
      'user': 'User'
    };
    return typeMap[userType?.toLowerCase()] || 'User';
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
      'created': 'Export Created',
      'started': 'Export Started',
      'completed': 'Export Completed',
      'downloaded': 'File Downloaded',
      'uploaded': 'File Uploaded',
      'validated': 'File Validated',
      'inserted': 'Data Inserted',
      'failed': 'Operation Failed',
      'exported': 'Data Exported'
    };
    return actionMap[action] || 
          action?.replace(/_/g, ' ')
                  .replace(/\b\w/g, l => l.toUpperCase()) || 
          'Unknown Action';
  };

  const shouldShowDownloadButton = (log) => {
    return log.log_source === 'activity' && !!log.file_path;
  };

  useEffect(() => {
    fetchLogs(currentPage);
  }, [currentPage]);

  // Client-side sorting only (since we have all data for current page)
  const sortedLogs = [...logs].sort((a, b) => {
    if (sortConfig.key === "timestamp") {
      return sortConfig.direction === "asc" 
        ? new Date(a.created_at) - new Date(b.created_at)
        : new Date(b.created_at) - new Date(a.created_at);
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
        return "bg-brand-50 text-brand-700 border-brand-100";
      case "User":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  const handleDownloadLog = async (log) => {
    if (!shouldShowDownloadButton(log)) {
      alert("No file available for download for this log entry.");
      return;
    }
    setDownloadLoading(log.id);
    try {
      await superAdminService.downloadFileFromLog(log.id);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed. Please try again.');
    } finally {
      setDownloadLoading(null);
    }
  };

  const handleExportData = async (exportData) => {
    try {
      setExportAllLoading(true);
      await superAdminService.exportLogs(exportData);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setExportAllLoading(false);
    }
  };

  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
      let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
      
      // Adjust if we're at the end
      if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
      }
      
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
    setSelectedLog({ ...log, details: log.description });
    setShowDetailsModal(true);
  };

  const handleExport = () => {
    setIsExportModalOpen(true);
  };

  const handleRefresh = () => {
    fetchLogs(currentPage);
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
                  <span className="text-sm font-bold text-purple-900">{formatUserType(selectedLog.userType)}</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-amber-100">
                  <label className="text-xs font-semibold text-amber-600 block mb-1">Action</label>
                  <span className="text-sm font-bold text-amber-900">{formatAction(selectedLog.action)}</span>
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
              {selectedLog.file_path && (
                <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-3 rounded-xl border border-emerald-200">
                  <label className="text-xs font-semibold text-emerald-700 block mb-2 flex items-center gap-2">
                    <Download size={14} />
                    File Information
                  </label>
                  <p className="text-emerald-900 text-xs font-medium">Path: {selectedLog.file_path}</p>
                </div>
              )}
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
    <div className="p-5 lg:p-6 space-y-6 max-w-[1400px] mx-auto animate-fade-in">
      {/* Header section modernized */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-6">
        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center border border-brand-100 shadow-sm transition-transform hover:scale-105 duration-300">
              <Activity size={24} className="text-brand-600" />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">System Event Stream</h1>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Comprehensive audit trail of global platform operations</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
            <button
              onClick={handleExport}
              disabled={exportAllLoading}
              className="flex items-center gap-2 px-6 py-2.5 bg-white text-slate-700 rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 font-bold text-xs shadow-sm active:scale-95 disabled:opacity-50"
            >
              <DownloadCloud size={16} className={exportAllLoading ? "animate-spin text-brand-500" : "text-slate-400"} />
              <span>Export History</span>
            </button>
            <button
              onClick={handleRefresh}
              disabled={loading}
              className="flex items-center gap-2 px-6 py-2.5 bg-brand-500 text-white rounded-xl hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/20 transition-all duration-300 font-bold text-xs active:scale-95 disabled:opacity-50"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
              <span>Refresh Stream</span>
            </button>
          </div>
        </div>
      </div>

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

        {/* Removed the summary block completely */}

      <div className="data-table-container">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <RefreshCw size={24} className="animate-spin text-brand-500" />
          </div>
        ) : (
          <>
            <table className="data-table">
              <thead>
                <tr>
                  <th onClick={() => handleSort("userId")} className="cursor-pointer group">
                    <div className="flex items-center gap-2">
                       ID {getSortIcon("userId")}
                    </div>
                  </th>
                  <th onClick={() => handleSort("userName")} className="cursor-pointer group">
                    <div className="flex items-center gap-2">
                      User {getSortIcon("userName")}
                    </div>
                  </th>
                  <th onClick={() => handleSort("userType")} className="cursor-pointer group">
                    <div className="flex items-center gap-2">
                      Role {getSortIcon("userType")}
                    </div>
                  </th>
                  <th onClick={() => handleSort("action")} className="cursor-pointer group">
                    <div className="flex items-center gap-2">
                      Action {getSortIcon("action")}
                    </div>
                  </th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                    {sortedLogs.length > 0 ? (
                      sortedLogs.map((log) => (
                        <tr 
                          key={log.id} 
                          className="hover:bg-slate-50 transition-colors cursor-pointer group"
                          onClick={() => handleViewDetails(log)}
                        >
                          <td className="font-mono text-[11px] text-slate-500">#{log.userId?.slice(-6).toUpperCase()}</td>
                          <td>
                            <div className="flex items-center gap-2">
                              <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500 uppercase">
                                {log.userName?.[0]}
                              </div>
                              <span className="text-xs font-semibold text-slate-900">{log.userName}</span>
                            </div>
                          </td>
                          <td>
                            <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wider ${getUserTypeColor(formatUserType(log.userType))}`}>
                              {formatUserType(log.userType)}
                            </span>
                          </td>
                          <td>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-medium text-slate-600 truncate max-w-[200px]" title={log.action}>
                                {formatAction(log.action)}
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
                                className="group/dl relative flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:bg-brand-50 hover:border-brand-200 hover:text-brand-600 transition-all duration-300 active:scale-95 disabled:opacity-50"
                              >
                                <div className="p-1 rounded-md bg-white border border-slate-100 group-hover/dl:bg-brand-100 group-hover/dl:border-brand-200 transition-colors">
                                  {downloadLoading === log.id ? (
                                    <RefreshCw size={12} className="animate-spin text-brand-500" />
                                  ) : (
                                    <Download size={12} className="text-slate-400 group-hover/dl:text-brand-500" />
                                  )}
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-wider">Download</span>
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
                            No system logs available at the moment
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              
              {/* Pagination cleaned up */}
            {totalPages > 1 && (
              <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Page {currentPage} of {totalPages} <span className="mx-2 opacity-30">•</span> {totalLogs.toLocaleString()} logs
                </p>
                <div className="flex items-center gap-1">
                  <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} className="btn-secondary p-2 w-10 h-10 flex-shrink-0 disabled:opacity-30">
                    <ChevronLeft size={16} />
                  </button>
                  <div className="flex gap-1 overflow-x-auto max-w-[200px] no-scrollbar">
                    {getPageNumbers().map(num => (
                      <button key={num} onClick={() => handlePageChange(num)} className={`w-10 h-10 rounded-xl text-xs font-bold transition-all ${currentPage === num ? "bg-brand-500 text-white shadow-brand-sm" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"}`}>
                        {num}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} className="btn-secondary p-2 w-10 h-10 flex-shrink-0 disabled:opacity-30">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
      
      {showDetailsModal && <LogDetailsModal />}
      {isExportModalOpen && (
        <ExportModal 
          isOpen={isExportModalOpen} 
          onClose={() => setIsExportModalOpen(false)}
          onExport={handleExportData} 
          totalLogs={totalLogs} 
        />
      )}
    </div>
  );
};

export default SystemLogs;