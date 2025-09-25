import React, { useState, useMemo } from "react";
import {
  Search,
  Filter,
  RefreshCw,
  Download,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  X,
  ChevronDown,
  FileText,
  Eye,
  MoreVertical
} from "lucide-react";

const LogLevelBadge = ({ level }) => {
  const getLevelStyles = (level) => {
    switch (level.toLowerCase()) {
      case 'success':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'error':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'info':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getLevelIcon = (level) => {
    switch (level.toLowerCase()) {
      case 'success':
        return <CheckCircle size={14} />;
      case 'error':
        return <AlertCircle size={14} />;
      case 'warning':
        return <AlertCircle size={14} />;
      case 'info':
        return <Clock size={14} />;
      default:
        return <FileText size={14} />;
    }
  };

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getLevelStyles(level)}`}>
      {getLevelIcon(level)}
      {level}
    </span>
  );
};

const LogDetailsModal = ({ log, onClose }) => {
  if (!log) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-900">Log Details</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Timestamp</label>
              <p className="text-gray-900 font-mono">{log.timestamp}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
              <LogLevelBadge level={log.level} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">User</label>
              <p className="text-gray-900">{log.user}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">IP Address</label>
              <p className="text-gray-900 font-mono">{log.ip}</p>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Action</label>
            <p className="text-gray-900 font-medium">{log.action}</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Details</label>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-900 whitespace-pre-wrap">{log.details}</p>
            </div>
          </div>
          
          {log.additionalInfo && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Additional Information</label>
              <div className="bg-blue-50 rounded-lg p-4">
                <pre className="text-sm text-gray-900 whitespace-pre-wrap">{JSON.stringify(log.additionalInfo, null, 2)}</pre>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex justify-end gap-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
          >
            Close
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200">
            Export Log
          </button>
        </div>
      </div>
    </div>
  );
};

const LogFilters = ({ filters, onFiltersChange }) => {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const levelOptions = ['All', 'Success', 'Error', 'Warning', 'Info'];
  const actionOptions = ['All', 'Login', 'Logout', 'User Creation', 'User Update', 'Password Change', 'System Backup', 'Database Query'];

  return (
    <div className="relative">
      <button
        onClick={() => setIsFiltersOpen(!isFiltersOpen)}
        className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all duration-200"
      >
        <Filter size={18} />
        Filters
        <ChevronDown size={16} className={`transform transition-transform ${isFiltersOpen ? 'rotate-180' : ''}`} />
      </button>

      {isFiltersOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 z-10 p-4">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
              <select
                value={filters.level}
                onChange={(e) => onFiltersChange({ ...filters, level: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {levelOptions.map(option => (
                  <option key={option} value={option === 'All' ? '' : option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Action Type</label>
              <select
                value={filters.action}
                onChange={(e) => onFiltersChange({ ...filters, action: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {actionOptions.map(option => (
                  <option key={option} value={option === 'All' ? '' : option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
              <div className="flex gap-2">
                <input
                  type="date"
                  value={filters.startDate}
                  onChange={(e) => onFiltersChange({ ...filters, startDate: e.target.value })}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="date"
                  value={filters.endDate}
                  onChange={(e) => onFiltersChange({ ...filters, endDate: e.target.value })}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => onFiltersChange({
                  level: '',
                  action: '',
                  startDate: '',
                  endDate: '',
                  search: ''
                })}
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors duration-200"
              >
                Clear All
              </button>
              <button
                onClick={() => setIsFiltersOpen(false)}
                className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const SystemLogs = () => {
  const [logs, setLogs] = useState([
    {
      id: 1,
      timestamp: "2024-01-20 14:30:23",
      user: "john@example.com",
      action: "User login",
      level: "Success",
      ip: "192.168.1.100",
      details: "Successful authentication from IP 192.168.1.100",
      additionalInfo: {
        browser: "Chrome 120.0",
        os: "Windows 10",
        location: "New York, US"
      }
    },
    {
      id: 2,
      timestamp: "2024-01-20 14:25:11",
      user: "system",
      action: "Database backup",
      level: "Success",
      ip: "127.0.0.1",
      details: "Automatic backup completed successfully. Size: 2.4GB",
      additionalInfo: {
        backupType: "Full",
        duration: "00:15:23",
        size: "2.4 GB"
      }
    },
    {
      id: 3,
      timestamp: "2024-01-20 14:15:47",
      user: "jane@example.com",
      action: "Password change",
      level: "Success",
      ip: "192.168.1.101",
      details: "Password updated successfully",
      additionalInfo: {
        changeType: "Regular Update",
        strength: "Strong"
      }
    },
    {
      id: 4,
      timestamp: "2024-01-20 13:45:32",
      user: "unknown",
      action: "Failed login",
      level: "Error",
      ip: "203.0.113.45",
      details: "Invalid credentials provided from suspicious IP",
      additionalInfo: {
        attempts: 3,
        riskLevel: "High",
        blocked: true
      }
    },
    {
      id: 5,
      timestamp: "2024-01-20 13:30:15",
      user: "admin@system",
      action: "User Creation",
      level: "Success",
      ip: "192.168.1.50",
      details: "New user created: michael@example.com",
      additionalInfo: {
        role: "Admin",
        createdBy: "superadmin"
      }
    },
    {
      id: 6,
      timestamp: "2024-01-20 13:15:28",
      user: "system",
      action: "System Update",
      level: "Warning",
      ip: "127.0.0.1",
      details: "Security patches applied. Restart required.",
      additionalInfo: {
        version: "2.1.0",
        patches: 5,
        restartRequired: true
      }
    },
    {
      id: 7,
      timestamp: "2024-01-20 12:45:19",
      user: "robert@example.com",
      action: "Database Query",
      level: "Info",
      ip: "192.168.1.102",
      details: "Complex report generated",
      additionalInfo: {
        queryTime: "00:00:45",
        records: 12500,
        cache: "Miss"
      }
    },
    {
      id: 8,
      timestamp: "2024-01-20 12:30:42",
      user: "system",
      action: "Performance Alert",
      level: "Warning",
      ip: "127.0.0.1",
      details: "High memory usage detected",
      additionalInfo: {
        memoryUsage: "85%",
        recommendation: "Consider scaling"
      }
    }
  ]);

  const [filters, setFilters] = useState({
    level: '',
    action: '',
    startDate: '',
    endDate: '',
    search: ''
  });

  const [selectedLog, setSelectedLog] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const logsPerPage = 10;

  // Filter logs based on current filters
  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      const matchesLevel = !filters.level || log.level.toLowerCase() === filters.level.toLowerCase();
      const matchesAction = !filters.action || log.action.toLowerCase().includes(filters.action.toLowerCase());
      const matchesSearch = !filters.search || 
        Object.values(log).some(value => 
          value.toString().toLowerCase().includes(filters.search.toLowerCase())
        );
      
      const logDate = new Date(log.timestamp);
      const matchesStartDate = !filters.startDate || logDate >= new Date(filters.startDate);
      const matchesEndDate = !filters.endDate || logDate <= new Date(filters.endDate + 'T23:59:59');

      return matchesLevel && matchesAction && matchesSearch && matchesStartDate && matchesEndDate;
    });
  }, [logs, filters]);

  // Pagination
  const indexOfLastLog = currentPage * logsPerPage;
  const indexOfFirstLog = indexOfLastLog - logsPerPage;
  const currentLogs = filteredLogs.slice(indexOfFirstLog, indexOfLastLog);
  const totalPages = Math.ceil(filteredLogs.length / logsPerPage);

  const handleRefreshLogs = () => {
    // Simulate refreshing logs
    setLogs(prevLogs => [...prevLogs].sort(() => Math.random() - 0.5));
  };

  const handleExportLogs = () => {
    const csvContent = [
      ['Timestamp', 'User', 'Action', 'Level', 'IP Address', 'Details'],
      ...filteredLogs.map(log => [
        log.timestamp,
        log.user,
        log.action,
        log.level,
        log.ip,
        log.details
      ])
    ].map(row => row.map(field => `"${field}"`).join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `system-logs-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleClearLogs = () => {
    if (window.confirm('Are you sure you want to clear all logs? This action cannot be undone.')) {
      setLogs([]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">System Logs</h2>
          <p className="text-gray-600">Monitor system activities and security events</p>
        </div>
        <div className="flex gap-3 flex-wrap">
          <button 
            onClick={handleRefreshLogs}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2.5 rounded-xl hover:from-blue-700 hover:to-indigo-700 hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-2"
          >
            <RefreshCw size={18} />
            Refresh Logs
          </button>
          <button 
            onClick={handleExportLogs}
            className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2.5 rounded-xl hover:from-green-700 hover:to-emerald-700 hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-2"
          >
            <Download size={18} />
            Export CSV
          </button>
          <button 
            onClick={handleClearLogs}
            className="bg-gradient-to-r from-red-600 to-pink-600 text-white px-4 py-2.5 rounded-xl hover:from-red-700 hover:to-pink-700 hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-2"
          >
            <X size={18} />
            Clear Logs
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-xl">
          <div className="text-2xl font-bold">{logs.length}</div>
          <div className="text-blue-100 text-sm">Total Logs</div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-xl">
          <div className="text-2xl font-bold">{logs.filter(l => l.level === 'Success').length}</div>
          <div className="text-green-100 text-sm">Successful</div>
        </div>
        <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-4 rounded-xl">
          <div className="text-2xl font-bold">{logs.filter(l => l.level === 'Error').length}</div>
          <div className="text-red-100 text-sm">Errors</div>
        </div>
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white p-4 rounded-xl">
          <div className="text-2xl font-bold">{logs.filter(l => l.level === 'Warning').length}</div>
          <div className="text-yellow-100 text-sm">Warnings</div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search logs..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full transition-all duration-200"
          />
        </div>
        <LogFilters filters={filters} onFiltersChange={setFilters} />
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Level</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">IP Address</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentLogs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50 transition-colors duration-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{log.timestamp.split(' ')[0]}</div>
                    <div className="text-xs text-gray-500">{log.timestamp.split(' ')[1]}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{log.user}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{log.action}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <LogLevelBadge level={log.level} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-mono text-gray-900">{log.ip}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-xs truncate">{log.details}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedLog(log)}
                        className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all duration-200"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      <button className="p-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-all duration-200"
                        title="More Options"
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

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-white">
            <div className="text-sm text-gray-700">
              Showing {indexOfFirstLog + 1}-{Math.min(indexOfLastLog, filteredLogs.length)} of {filteredLogs.length} logs
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                <ChevronDown size={16} className="transform rotate-90" />
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`min-w-[40px] h-10 rounded-lg border transition-all duration-200 ${
                    page === currentPage
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                <ChevronDown size={16} className="transform -rotate-90" />
              </button>
            </div>
          </div>
        )}

        {filteredLogs.length === 0 && (
          <div className="text-center py-12">
            <FileText className="mx-auto text-gray-300 mb-4" size={48} />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No logs found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Log Details Modal */}
      {selectedLog && (
        <LogDetailsModal 
          log={selectedLog} 
          onClose={() => setSelectedLog(null)} 
        />
      )}
    </div>
  );
};

export default SystemLogs;