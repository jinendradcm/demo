import React, { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Download,
  RefreshCw,
  Eye,
  FileText,
  Calendar,
  ChevronDown,
  ChevronUp,
  X,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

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
  const [itemsPerPage] = useState(35);
  const [selectedLog, setSelectedLog] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Color Scheme
  const colorScheme = {
    primary: "bg-gradient-to-br from-blue-50 to-blue-100",       // light blue
    secondary: "bg-gradient-to-br from-purple-50 to-purple-100", // light purple
    success: "bg-gradient-to-br from-green-50 to-green-100",     // light green
    info: "bg-gradient-to-br from-blue-50 to-blue-100",          // light cyan
    warning: "bg-gradient-to-br from-yellow-100 to-yellow-200",  // light yellow
    light: "bg-gradient-to-br from-gray-100 to-gray-200"         // light gray
  };

  // Generate sample data with 40+ entries
  const generateSampleLogs = () => {
    const baseLogs = [
      {
        id: 1,
        userId: "USR001",
        userName: "john_doe",
        userType: "Admin",
        description: "User logged into the system",
        action: "Login",
        timestamp: "2024-01-20 14:30:25",
        ipAddress: "192.168.1.100",
        status: "Success",
        details: "Successful login from main dashboard"
      },
      {
        id: 2,
        userId: "USR002",
        userName: "jane_smith",
        userType: "User",
        description: "User updated profile information",
        action: "Update Profile",
        timestamp: "2024-01-20 14:25:10",
        ipAddress: "192.168.1.101",
        status: "Success",
        details: "Updated email and phone number"
      },
      {
        id: 3,
        userId: "USR003",
        userName: "mike_johnson",
        userType: "Super Admin",
        description: "User created new admin account",
        action: "Create User",
        timestamp: "2024-01-20 14:20:45",
        ipAddress: "192.168.1.102",
        status: "Success",
        details: "Created new admin user with ID: USR004"
      },
      {
        id: 4,
        userId: "USR001",
        userName: "john_doe",
        userType: "Admin",
        description: "Failed login attempt",
        action: "Login",
        timestamp: "2024-01-20 14:15:30",
        ipAddress: "192.168.1.100",
        status: "Failed",
        details: "Invalid password entered"
      },
      {
        id: 5,
        userId: "USR005",
        userName: "sarah_wilson",
        userType: "User",
        description: "User downloaded report",
        action: "Download Report",
        timestamp: "2024-01-20 14:10:15",
        ipAddress: "192.168.1.103",
        status: "Success",
        details: "Downloaded monthly analytics report"
      },
      {
        id: 6,
        userId: "USR003",
        userName: "mike_johnson",
        userType: "Super Admin",
        description: "System configuration changed",
        action: "Update Settings",
        timestamp: "2024-01-20 14:05:00",
        ipAddress: "192.168.1.102",
        status: "Success",
        details: "Updated system timeout settings"
      },
      {
        id: 7,
        userId: "USR002",
        userName: "jane_smith",
        userType: "User",
        description: "Password reset requested",
        action: "Password Reset",
        timestamp: "2024-01-20 14:00:25",
        ipAddress: "192.168.1.101",
        status: "Success",
        details: "Password reset link sent to email"
      },
      {
        id: 8,
        userId: "USR006",
        userName: "david_brown",
        userType: "Admin",
        description: "User permission modified",
        action: "Update Permissions",
        timestamp: "2024-01-20 13:55:40",
        ipAddress: "192.168.1.104",
        status: "Success",
        details: "Updated permissions for user USR002"
      },
      {
        id: 9,
        userId: "USR007",
        userName: "emma_watson",
        userType: "User",
        description: "User logged out of the system",
        action: "Logout",
        timestamp: "2024-01-20 13:50:20",
        ipAddress: "192.168.1.105",
        status: "Success",
        details: "User logged out successfully"
      },
      {
        id: 10,
        userId: "USR008",
        userName: "alex_cooper",
        userType: "Admin",
        description: "Report generated and exported",
        action: "Generate Report",
        timestamp: "2024-01-20 13:45:10",
        ipAddress: "192.168.1.106",
        status: "Success",
        details: "Generated quarterly financial report"
      },
      {
        id: 11,
        userId: "USR009",
        userName: "robert_martin",
        userType: "Super Admin",
        description: "Database backup completed",
        action: "Backup Database",
        timestamp: "2024-01-20 13:40:00",
        ipAddress: "192.168.1.107",
        status: "Success",
        details: "Full database backup completed successfully"
      },
      {
        id: 12,
        userId: "USR010",
        userName: "lisa_ray",
        userType: "User",
        description: "User searched for documents",
        action: "Search Documents",
        timestamp: "2024-01-20 13:35:15",
        ipAddress: "192.168.1.108",
        status: "Success",
        details: "Searched for quarterly reports"
      }
    ];

    // Generate additional logs to reach 40+ entries
    const additionalLogs = [];
    const actions = ["Login", "Logout", "Update Profile", "Download Report", "Create User", "Update Settings", "Password Reset", "Update Permissions", "Backup Database", "Search Documents"];
    const userTypes = ["Admin", "User", "Super Admin"];
    const statuses = ["Success", "Failed"];
    const users = [
      { id: "USR011", name: "tom_cruise" },
      { id: "USR012", name: "natalie_portman" },
      { id: "USR013", name: "chris_evans" },
      { id: "USR014", name: "scarlett_johansson" },
      { id: "USR015", name: "robert_downey" },
      { id: "USR016", name: "gal_gadot" },
      { id: "USR017", name: "henry_cavill" },
      { id: "USR018", name: "margot_robbie" },
      { id: "USR019", name: "leonardo_dicaprio" },
      { id: "USR020", name: "jennifer_lawrence" }
    ];

    for (let i = 13; i <= 45; i++) {
      const user = users[Math.floor(Math.random() * users.length)];
      const action = actions[Math.floor(Math.random() * actions.length)];
      const userType = userTypes[Math.floor(Math.random() * userTypes.length)];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      
      additionalLogs.push({
        id: i,
        userId: user.id,
        userName: user.name,
        userType: userType,
        description: `${userType} ${action.toLowerCase()} action performed`,
        action: action,
        timestamp: `2024-01-20 ${13 - Math.floor(i/10)}:${50 - (i % 60)}:${30 - (i % 30)}`,
        ipAddress: `192.168.1.${100 + i}`,
        status: status,
        details: `${action} action completed with status: ${status}`
      });
    }

    return [...baseLogs, ...additionalLogs];
  };

  const sampleLogs = generateSampleLogs();

  useEffect(() => {
    console.log("SystemLogs useEffect running");
    const fetchLogs = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setLogs(sampleLogs);
      setLoading(false);
    };

    fetchLogs();
  }, []);

  const userTypes = ["all", "Super Admin", "Admin", "User"];
  const actions = ["all", "Login", "Logout", "Create User", "Update Profile", "Download Report", "Update Settings", "Password Reset", "Update Permissions"];

  // Function to check if download button should be shown
  const shouldShowDownloadButton = (action) => {
    const actionsWithoutDownload = ["Login", "Logout"];
    return !actionsWithoutDownload.includes(action);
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
        return "bg-gradient-to-r from-green-100 to-green-200 text-green-800";
      case "Failed":
        return "bg-gradient-to-r from-red-100 to-red-200 text-red-800";
      default:
        return "bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800";
    }
  };

  const getUserTypeColor = (userType) => {
    switch (userType) {
      case "Super Admin":
        return "bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800";
      case "Admin":
        return "bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800";
      case "User":
        return "bg-gradient-to-r from-green-100 to-green-200 text-green-800";
      default:
        return "bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800";
    }
  };

  // Enhanced Pagination Logic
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

  const handleDownloadLog = (log) => {
    const csvContent = "data:text/csv;charset=utf-8," +
      "User ID,User Name,User Type,Description,Action,Timestamp,IP Address,Status,Details\n" +
      `"${log.userId}","${log.userName}","${log.userType}","${log.description}","${log.action}","${log.timestamp}","${log.ipAddress}","${log.status}","${log.details}"`;
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `log_${log.userId}_${log.timestamp.replace(/[: ]/g, '-')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," +
      "User ID,User Name,User Type,Description,Action,Timestamp,IP Address,Status\n" +
      sortedLogs.map(log => 
        `"${log.userId}","${log.userName}","${log.userType}","${log.description}","${log.action}","${log.timestamp}","${log.ipAddress}","${log.status}"`
      ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "system_logs.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedUserType("all");
    setDateRange({ start: "", end: "" });
    setCurrentPage(1);
  };

  const LogDetailsModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`${colorScheme.primary} rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl`}>
        <div className="p-6 border-b border-blue-200">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-blue-900">Log Details</h3>
            <button
              onClick={() => setShowDetailsModal(false)}
              className="p-1 hover:bg-blue-200 rounded-lg transition-colors text-blue-700"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        
        <div className="p-6 space-y-4">
          {selectedLog && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className={`${colorScheme.info} p-3 rounded-lg`}>
                  <label className="text-sm font-medium text-cyan-700">User ID</label>
                  <p className="text-cyan-900 font-semibold">{selectedLog.userId}</p>
                </div>
                <div className={`${colorScheme.info} p-3 rounded-lg`}>
                  <label className="text-sm font-medium text-cyan-700">Username</label>
                  <p className="text-cyan-900 font-semibold">{selectedLog.userName}</p>
                </div>
                <div className={`${colorScheme.secondary} p-3 rounded-lg`}>
                  <label className="text-sm font-medium text-purple-700">User Type</label>
                  <p className="text-purple-900 font-semibold">{selectedLog.userType}</p>
                </div>
                <div className={`${colorScheme.warning} p-3 rounded-lg`}>
                  <label className="text-sm font-medium text-yellow-700">Action</label>
                  <p className="text-yellow-900 font-semibold">{selectedLog.action}</p>
                </div>
                <div className={`${colorScheme.light} p-3 rounded-lg`}>
                  <label className="text-sm font-medium text-gray-700">Timestamp</label>
                  <p className="text-gray-900 font-semibold">{selectedLog.timestamp}</p>
                </div>
                <div className={`${colorScheme.light} p-3 rounded-lg`}>
                  <label className="text-sm font-medium text-gray-700">IP Address</label>
                  <p className="text-gray-900 font-semibold">{selectedLog.ipAddress}</p>
                </div>
                <div className={`${colorScheme.success} p-3 rounded-lg`}>
                  <label className="text-sm font-medium text-green-700">Status</label>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedLog.status)}`}>
                    {selectedLog.status}
                  </span>
                </div>
              </div>
              
              <div className={`${colorScheme.primary} p-4 rounded-lg`}>
                <label className="text-sm font-medium text-blue-700">Description</label>
                <p className="text-blue-900 mt-1 font-medium">{selectedLog.description}</p>
              </div>
              
              <div className={`${colorScheme.light} p-4 rounded-lg`}>
                <label className="text-sm font-medium text-gray-700">Details</label>
                <p className="text-gray-900 mt-1 font-medium">{selectedLog.details}</p>
              </div>
            </>
          )}
        </div>
        
        <div className="p-6 border-t border-blue-200 flex justify-end gap-3">
          {selectedLog && shouldShowDownloadButton(selectedLog.action) && (
            <button
              onClick={() => handleDownloadLog(selectedLog)}
              className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 flex items-center gap-2"
            >
              <Download size={16} />
              Download Log
            </button>
          )}
          <button
            onClick={() => setShowDetailsModal(false)}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${colorScheme.primary} p-6`}>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        
        {/* Filters */}
        <div className={`${colorScheme.info} rounded-2xl shadow-lg p-6`}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyan-500" size={18} />
              <input
                type="text"
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-cyan-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white/80 backdrop-blur-sm"
              />
            </div>

            {/* User Type Filter */}
            <select
              value={selectedUserType}
              onChange={(e) => setSelectedUserType(e.target.value)}
              className="px-3 py-2 border border-cyan-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white/80 backdrop-blur-sm"
            >
              <option value="all">All User Types</option>
              {userTypes.filter(type => type !== "all").map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            {/* Date Range */}
            <div className="flex gap-2">
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                className="flex-1 px-3 py-2 border border-cyan-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white/80 backdrop-blur-sm"
                placeholder="Start Date"
              />
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                className="flex-1 px-3 py-2 border border-cyan-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white/80 backdrop-blur-sm"
                placeholder="End Date"
              />
            </div>

            {/* Clear Filters */}
            
          </div>

          {/* Results Count */}
          <div className="flex justify-between items-center text-sm text-cyan-700">
            <span>
              Showing {currentLogs.length} of {filteredLogs.length} logs
              {filteredLogs.length > 0 && ` (Page ${currentPage} of ${totalPages})`}
            </span>
            {Object.values(dateRange).some(val => val) && (
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                Date filter applied
              </span>
            )}
          </div>
        </div>

        {/* Logs Table */}
        <div className={`${colorScheme.light} rounded-2xl shadow-lg overflow-hidden`}>
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <RefreshCw size={24} className="animate-spin text-cyan-600" />
              <span className="ml-2 text-gray-600">Loading logs...</span>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className={`${colorScheme.info} border-b border-cyan-200`}>
                    <tr>
                      <th 
                        className="px-6 py-3 text-left text-xs font-medium text-cyan-700 uppercase tracking-wider cursor-pointer hover:bg-cyan-200 transition-colors border-r border-cyan-200"
                        onClick={() => handleSort("userId")}
                      >
                        <div className="flex items-center gap-1">
                          User ID
                          {getSortIcon("userId")}
                        </div>
                      </th>
                      <th 
                        className="px-6 py-3 text-left text-xs font-medium text-cyan-700 uppercase tracking-wider cursor-pointer hover:bg-cyan-200 transition-colors border-r border-cyan-200"
                        onClick={() => handleSort("userName")}
                      >
                        <div className="flex items-center gap-1">
                          Username
                          {getSortIcon("userName")}
                        </div>
                      </th>
                      <th 
                        className="px-6 py-3 text-left text-xs font-medium text-cyan-700 uppercase tracking-wider cursor-pointer hover:bg-cyan-200 transition-colors border-r border-cyan-200"
                        onClick={() => handleSort("userType")}
                      >
                        <div className="flex items-center gap-1">
                          User Type
                          {getSortIcon("userType")}
                        </div>
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-cyan-700 uppercase tracking-wider border-r border-cyan-200">
                        Description
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-cyan-700 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white/70 divide-y divide-gray-200">
                    {currentLogs.length > 0 ? (
                      currentLogs.map((log) => (
                        <tr 
                          key={log.id} 
                          className="hover:bg-blue-50 transition-colors cursor-pointer"
                          onClick={() => handleViewDetails(log)}
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 border-r border-gray-200">
                            {log.userId}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r border-gray-200">
                            {log.userName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r border-gray-200">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getUserTypeColor(log.userType)}`}>
                              {log.userType}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900 max-w-xs border-r border-gray-200">
                            <div className="flex items-center gap-2">
                              <FileText size={14} className="text-cyan-500 flex-shrink-0" />
                              <span className="truncate" title={log.description}>
                                {log.description}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            {shouldShowDownloadButton(log.action) && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDownloadLog(log);
                                }}
                                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 flex items-center gap-1 shadow-md"
                              >
                                <Download size={14} />
                                Download
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="px-6 py-12 text-center">
                          <div className="text-cyan-400 mb-2">
                            <FileText size={48} className="mx-auto" />
                          </div>
                          <p className="text-cyan-600 text-lg font-medium">No logs found</p>
                          <p className="text-cyan-500 text-sm mt-1">
                            Try adjusting your search criteria or filters
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Enhanced Pagination - Updated to match the light blue theme */}
              {totalPages > 1 && (
                <div className={`px-6 py-4 border-t border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-4 ${colorScheme.primary}`}>
                  <div className="text-sm text-blue-700">
                    Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, sortedLogs.length)} of {sortedLogs.length} entries
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {/* Previous Button */}
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="p-2 border border-blue-300 rounded-lg hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors bg-white/80 text-blue-700"
                    >
                      <ChevronLeft size={16} />
                    </button>

                    {/* Page Numbers */}
                    <div className="flex gap-1">
                      {getPageNumbers().map(pageNumber => (
                        <button
                          key={pageNumber}
                          onClick={() => handlePageChange(pageNumber)}
                          className={`px-3 py-1 border rounded-lg transition-colors ${
                            currentPage === pageNumber
                              ? "bg-blue-500 text-white border-blue-500 shadow-md"
                              : "border-blue-300 text-blue-700 hover:bg-blue-200 bg-white/80"
                          }`}
                        >
                          {pageNumber}
                        </button>
                      ))}
                    </div>

                    {/* Next Button */}
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="p-2 border border-blue-300 rounded-lg hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors bg-white/80 text-blue-700"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>

                  {/* Items Per Page Selector */}
                  <div className="flex items-center gap-2 text-sm text-blue-700">
                    <span>Rows per page:</span>
                    <span className="font-medium">{itemsPerPage}</span>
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