import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Eye, 
  Trash2, 
  Filter,
  Search,
  Calendar,
  FileText,
  Building2,
  Users,
  MoreVertical,
  ChevronDown,
  CheckCircle,
  XCircle,
  RefreshCw,
  Share2,
  Copy,
  Archive,
  BarChart3,
  HardDrive,
  Clock,
  User,
  Plus,
  Upload,
  Database
} from 'lucide-react';

// Export Card Component
const ExportCard = ({ exportItem, onDownload, onView, onDelete, onRegenerate }) => {
  const getTypeColor = (type) => {
    return type === 'Company' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800';
  };

  const getStatusColor = (status) => {
    const colors = {
      completed: 'bg-green-100 text-green-800',
      processing: 'bg-yellow-100 text-yellow-800',
      failed: 'bg-red-100 text-red-800',
      queued: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || colors.queued;
  };

  const getFileIcon = (fileType) => {
    if (fileType.includes('csv')) return <FileText size={16} className="text-green-600" />;
    if (fileType.includes('xlsx')) return <BarChart3 size={16} className="text-green-600" />;
    return <FileText size={16} className="text-gray-600" />;
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return 'N/A';
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-50 to-cyan-100 rounded-lg flex items-center justify-center border border-blue-200">
              {getFileIcon(exportItem.file)}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 truncate">{exportItem.file}</h3>
              <p className="text-sm text-gray-600 truncate">{exportItem.search}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 mb-3">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(exportItem.searchType)}`}>
              {exportItem.searchType}
            </span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(exportItem.status)}`}>
              {exportItem.status.charAt(0).toUpperCase() + exportItem.status.slice(1)}
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
              {exportItem.records.toLocaleString()} records
            </span>
          </div>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <User size={14} />
              {exportItem.team}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              {exportItem.lastModified}
            </span>
            <span className="flex items-center gap-1">
              <HardDrive size={14} />
              {formatFileSize(exportItem.fileSize)}
            </span>
            {exportItem.duration && (
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {exportItem.duration}
              </span>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-1 ml-4">
          <button
            onClick={() => onView(exportItem)}
            className="p-2 hover:bg-blue-50 rounded-lg transition text-blue-600"
            title="View Details"
          >
            <Eye size={16} />
          </button>
          <button
            onClick={() => onDownload(exportItem)}
            className="p-2 hover:bg-green-50 rounded-lg transition text-green-600"
            title="Download"
          >
            <Download size={16} />
          </button>
          <button
            onClick={() => onRegenerate(exportItem)}
            className="p-2 hover:bg-orange-50 rounded-lg transition text-orange-600"
            title="Regenerate"
          >
            <RefreshCw size={16} />
          </button>
          <button
            onClick={() => onDelete(exportItem.id)}
            className="p-2 hover:bg-red-50 rounded-lg transition text-red-600"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Progress and Actions */}
      {exportItem.status === 'processing' && (
        <div className="pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Generating export...</span>
            <span className="text-sm font-medium text-gray-900">{exportItem.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${exportItem.progress}%` }}
            ></div>
          </div>
        </div>
      )}
      
      {exportItem.status === 'completed' && (
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <CheckCircle size={16} className="text-green-500" />
            Export ready for download
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onDownload(exportItem)}
              className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
            >
              <Download size={14} />
              Download
            </button>
            <button
              onClick={() => onRegenerate(exportItem)}
              className="px-3 py-1.5 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition flex items-center gap-2"
            >
              <RefreshCw size={14} />
              Regenerate
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Create Export Modal
const CreateExportModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    searchType: 'Company',
    format: 'csv',
    includeHeaders: true,
    description: ''
  });

  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: '',
        searchType: 'Company',
        format: 'csv',
        includeHeaders: true,
        description: ''
      });
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('Please enter a file name');
      return;
    }
    
    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-auto animate-scale-in">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Download size={20} className="text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Create New Export</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <XCircle size={20} className="text-gray-500" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Export Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter export name"
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Type *
              </label>
              <select
                value={formData.searchType}
                onChange={(e) => setFormData({ ...formData, searchType: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Company">Company Data</option>
                <option value="People">People Data</option>
                <option value="Both">Both</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Format *
              </label>
              <select
                value={formData.format}
                onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="csv">CSV</option>
                <option value="xlsx">Excel</option>
                <option value="json">JSON</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Describe what this export contains..."
            />
          </div>
          
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="includeHeaders"
              checked={formData.includeHeaders}
              onChange={(e) => setFormData({ ...formData, includeHeaders: e.target.checked })}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="includeHeaders" className="text-sm text-gray-700">
              Include column headers
            </label>
          </div>
        </form>
        
        <div className="flex gap-3 p-6 border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
          >
            <Download size={16} />
            Create Export
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Exports Component
const Exports = () => {
  const [exports, setExports] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Load sample data
  useEffect(() => {
    const sampleExports = [
      {
        id: 1,
        searchType: 'People',
        team: 'Nihal Ahmed',
        records: 832,
        search: 'Current Job Location: San Francisco',
        lastModified: '19 Sep 2025',
        file: 'people_export_2024-01-15.csv',
        fileSize: 245760,
        status: 'completed',
        duration: '45s',
        progress: 100
      },
      {
        id: 2,
        searchType: 'People',
        team: 'Nihal Ahmed',
        records: 830,
        search: 'Labels: Engineering, Senior Level',
        lastModified: '19 Sep 2025',
        file: 'engineering_seniors.csv',
        fileSize: 228352,
        status: 'completed',
        duration: '38s',
        progress: 100
      },
      {
        id: 3,
        searchType: 'People',
        team: 'Nihal Ahmed',
        records: 250,
        search: 'Contact Includes: Email Verified',
        lastModified: '15 Sep 2025',
        file: 'verified_contacts.csv',
        fileSize: 81920,
        status: 'completed',
        duration: '15s',
        progress: 100
      },
      {
        id: 4,
        searchType: 'People',
        team: 'Nihal Ahmed',
        records: 250,
        search: 'Contact Includes: Phone Number',
        lastModified: '15 Sep 2025',
        file: 'phone_contacts.csv',
        fileSize: 90112,
        status: 'processing',
        duration: '25s',
        progress: 65
      },
      {
        id: 5,
        searchType: 'Company',
        team: 'Nihal Ahmed',
        records: 25,
        search: 'Company HQ Location: Bay Area',
        lastModified: '13 Sep 2025',
        file: 'bay_area_companies.csv',
        fileSize: 15360,
        status: 'completed',
        duration: '8s',
        progress: 100
      },
      {
        id: 6,
        searchType: 'People',
        team: 'Nihal Ahmed',
        records: 30,
        search: 'Saved Search: Sales Prospects',
        lastModified: '13 Sep 2025',
        file: 'sales_prospects.csv',
        fileSize: 10240,
        status: 'failed',
        duration: '12s',
        progress: 100
      },
      {
        id: 7,
        searchType: 'Company',
        team: 'Nihal Ahmed',
        records: 1500,
        search: 'Industry: Technology, Employee Size: 50-500',
        lastModified: '10 Sep 2025',
        file: 'tech_companies_export.csv',
        fileSize: 512000,
        status: 'completed',
        duration: '2m 15s',
        progress: 100
      },
      {
        id: 8,
        searchType: 'Both',
        team: 'Nihal Ahmed',
        records: 2500,
        search: 'Complete Database Export',
        lastModified: '08 Sep 2025',
        file: 'full_database_backup.json',
        fileSize: 1048576,
        status: 'completed',
        duration: '5m 30s',
        progress: 100
      }
    ];
    setExports(sampleExports);
  }, []);

  const filteredExports = exports.filter(exportItem => {
    const matchesTab = activeTab === 'all' || exportItem.status === activeTab;
    const matchesSearch = exportItem.file.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exportItem.search.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleDownload = (exportItem) => {
    if (exportItem.status !== 'completed') {
      alert('Export is not ready for download yet.');
      return;
    }
    
    // Simulate download
    alert(`Downloading: ${exportItem.file}`);
    
    // Update download count
    setExports(exports.map(item => 
      item.id === exportItem.id 
        ? { ...item, lastDownloaded: new Date().toISOString() }
        : item
    ));
  };

  const handleView = (exportItem) => {
    alert(`Export Details:\nFile: ${exportItem.file}\nRecords: ${exportItem.records}\nType: ${exportItem.searchType}\nStatus: ${exportItem.status}`);
  };

  const handleDelete = (exportId) => {
    if (window.confirm('Are you sure you want to delete this export? This action cannot be undone.')) {
      setExports(exports.filter(exportItem => exportItem.id !== exportId));
    }
  };

  const handleRegenerate = (exportItem) => {
    // Simulate regeneration
    const updatedExports = exports.map(item => {
      if (item.id === exportItem.id) {
        return {
          ...item,
          status: 'processing',
          progress: 0,
          lastModified: new Date().toLocaleDateString('en-GB', { 
            day: 'numeric', 
            month: 'short', 
            year: 'numeric' 
          })
        };
      }
      return item;
    });
    setExports(updatedExports);
    
    // Simulate progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setExports(currentExports => 
        currentExports.map(item => 
          item.id === exportItem.id 
            ? { 
                ...item, 
                progress,
                status: progress === 100 ? 'completed' : 'processing'
              }
            : item
        )
      );
      
      if (progress === 100) {
        clearInterval(interval);
      }
    }, 200);
  };

  const handleSaveExport = (exportData) => {
    const newExport = {
      id: Date.now(),
      searchType: exportData.searchType,
      team: 'Nihal Ahmed',
      records: 0,
      search: exportData.description || 'Custom export',
      lastModified: new Date().toLocaleDateString('en-GB', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
      }),
      file: `${exportData.name}.${exportData.format}`,
      fileSize: 0,
      status: 'processing',
      duration: '0s',
      progress: 0
    };
    
    setExports([newExport, ...exports]);
    
    // Simulate processing
    setTimeout(() => handleRegenerate(newExport), 1000);
  };

  const handleExportAll = () => {
    const exportData = exports.filter(exp => exp.status === 'completed');
    if (exportData.length === 0) {
      alert('No completed exports available to download.');
      return;
    }
    
    // Create a combined export
    alert(`Preparing combined export of ${exportData.length} files...`);
  };

  const stats = {
    total: exports.length,
    completed: exports.filter(e => e.status === 'completed').length,
    processing: exports.filter(e => e.status === 'processing').length,
    failed: exports.filter(e => e.status === 'failed').length,
    totalRecords: exports.reduce((sum, exp) => sum + exp.records, 0),
    totalSize: exports.reduce((sum, exp) => sum + (exp.fileSize || 0), 0)
  };

  const formatTotalSize = (bytes) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-cyan-50/30 p-6">
      <CreateExportModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSave={handleSaveExport}
      />

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Exports
            </h1>
            <p className="text-gray-600 mt-1">Manage your data exports and download history</p>
          </div>
          <div className="flex items-center gap-2 mt-4 lg:mt-0">
            <button 
              onClick={handleExportAll}
              className="px-4 py-2.5 text-sm bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2"
            >
              <Download size={16} />
              Export All
            </button>
            <button 
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-sm rounded-lg hover:from-cyan-700 hover:to-blue-700 transition flex items-center gap-2 shadow-lg shadow-cyan-500/25"
            >
              <Plus size={16} />
              New Export
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Database size={20} className="text-blue-600" />
              </div>
              <span className="text-sm text-gray-600">Total Exports</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle size={20} className="text-green-600" />
              </div>
              <span className="text-sm text-gray-600">Completed</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.completed}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <RefreshCw size={20} className="text-yellow-600" />
              </div>
              <span className="text-sm text-gray-600">Processing</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.processing}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <BarChart3 size={20} className="text-purple-600" />
              </div>
              <span className="text-sm text-gray-600">Total Records</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.totalRecords.toLocaleString()}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center">
                <HardDrive size={20} className="text-cyan-600" />
              </div>
              <span className="text-sm text-gray-600">Total Size</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{formatTotalSize(stats.totalSize)}</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            {/* Tabs */}
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              {[
                { id: 'all', label: 'All', count: stats.total },
                { id: 'completed', label: 'Completed', count: stats.completed },
                { id: 'processing', label: 'Processing', count: stats.processing },
                { id: 'failed', label: 'Failed', count: stats.failed }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                    activeTab === tab.id
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
            </div>

            {/* Search Box */}
            <div className="relative lg:w-64">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search exports..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Exports List */}
          <div className="space-y-4">
            {filteredExports.map((exportItem) => (
              <ExportCard
                key={exportItem.id}
                exportItem={exportItem}
                onDownload={handleDownload}
                onView={handleView}
                onDelete={handleDelete}
                onRegenerate={handleRegenerate}
              />
            ))}
          </div>

          {filteredExports.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No exports found</h3>
              <p className="text-gray-500 mb-6">
                {searchTerm 
                  ? "No exports match your search criteria."
                  : activeTab === 'all' 
                    ? "You haven't created any exports yet."
                    : `No ${activeTab} exports found.`
                }
              </p>
              {!searchTerm && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-cyan-700 hover:to-blue-700 transition flex items-center gap-2 mx-auto"
                >
                  <Plus size={16} />
                  Create Your First Export
                </button>
              )}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <button 
              onClick={() => setShowCreateModal(true)}
              className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Plus size={20} className="text-blue-600" />
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-900">New Export</p>
                <p className="text-sm text-gray-600">Create custom export</p>
              </div>
            </button>
            
            <button 
              onClick={handleExportAll}
              className="p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Download size={20} className="text-green-600" />
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-900">Export All</p>
                <p className="text-sm text-gray-600">Download all exports</p>
              </div>
            </button>
            
            <button className="p-4 border border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Share2 size={20} className="text-purple-600" />
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-900">Share</p>
                <p className="text-sm text-gray-600">Share exports</p>
              </div>
            </button>
            
            <button className="p-4 border border-gray-200 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Archive size={20} className="text-orange-600" />
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-900">Archive</p>
                <p className="text-sm text-gray-600">Manage archives</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exports;