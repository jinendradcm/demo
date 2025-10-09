import React, { useState, useEffect } from 'react';
import { 
  Bookmark, Download, Plus, Search, List, Database, 
  Calendar, Clock, Play, Pause, Edit, Trash2, Eye,
  ChevronLeft, ChevronRight, Home, Users, Building2,
  Settings, LogOut, FileText, BarChart2, Filter,
  MoreHorizontal, Mail, Phone, ChevronsLeft, ChevronsRight,
  Calendar as CalendarIcon, CheckSquare, Square, Download as DownloadIcon
} from 'lucide-react';

// Export Modal Component
const ExportModal = ({ 
  isOpen, 
  onClose, 
  selectedCount,
  type = "companies",
  onExport,
  exportData
}) => {
  const [fileName, setFileName] = useState('');
  const [includeHeaders, setIncludeHeaders] = useState(true);

  useEffect(() => {
    if (isOpen) {
      const defaultName = `${type}_export_${new Date().toISOString().split('T')[0]}`;
      setFileName(defaultName);
    }
  }, [isOpen, type]);

  const handleExport = () => {
    if (!fileName.trim()) {
      alert('Please enter a file name');
      return;
    }

    const finalFileName = fileName.endsWith('.csv') ? fileName : `${fileName}.csv`;
    onExport(finalFileName, includeHeaders, exportData);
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
            <h3 className="text-lg font-semibold text-gray-900">Export {selectedCount} {type}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              File Name
            </label>
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter file name"
            />
            <p className="text-xs text-gray-500 mt-1">File will be saved as CSV format</p>
          </div>
          
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="includeHeaders"
              checked={includeHeaders}
              onChange={(e) => setIncludeHeaders(e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="includeHeaders" className="text-sm text-gray-700">
              Include column headers
            </label>
          </div>
        </div>
        
        <div className="flex gap-3 p-6 border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </div>
    </div>
  );
};

// Success Popup Component
const SuccessPopup = ({ 
  isOpen, 
  onClose, 
  title, 
  message, 
  action = "OK",
  onAction 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full mx-auto animate-scale-in">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle size={20} className="text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>
        
        <div className="p-6">
          <p className="text-gray-600 text-center">{message}</p>
        </div>
        
        <div className="flex gap-3 p-6 border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={onAction || onClose}
            className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2"
          >
            <Check size={16} />
            {action}
          </button>
        </div>
      </div>
    </div>
  );
};

// Export Success Popup Component
const ExportSuccessPopup = ({ 
  isOpen, 
  onClose, 
  count,
  fileName,
  type = "companies"
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full mx-auto animate-scale-in">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Download size={20} className="text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Export Successful</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-green-600" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">
              Successfully exported {count} {type}!
            </h4>
            <p className="text-gray-600 mb-2">
              File: <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">{fileName}</span>
            </p>
            <p className="text-gray-600 text-sm">
              The export has been added to your exports page.
            </p>
          </div>
        </div>
        
        <div className="flex gap-3 p-6 border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Close
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
          >
            <Download size={16} />
            View Exports
          </button>
        </div>
      </div>
    </div>
  );
};

// Fixed Saved Search View
const SavedSearchView = () => {
  const [savedSearches, setSavedSearches] = useState([]);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    setSavedSearches([
      {
        id: 1,
        name: 'Tech Companies Bay Area',
        type: 'Company Search',
        criteria: 'Industry: Technology, Location: San Francisco, Employee Size: 50-500',
        results: 2450,
        lastRun: '2024-03-20',
        nextRun: '2024-03-27',
        status: 'active',
        schedule: 'weekly',
        created: '2024-01-15'
      },
      {
        id: 2,
        name: 'Healthcare Executives',
        type: 'People Search',
        criteria: 'Industry: Healthcare, Title: Director+, Experience: 10+ years',
        results: 890,
        lastRun: '2024-03-19',
        nextRun: '2024-03-26',
        status: 'active',
        schedule: 'weekly',
        created: '2024-02-10'
      }
    ]);
  }, []);

  const handleRunSearch = (searchId) => {
    console.log('Running search:', searchId);
  };

  const handleEditSearch = (searchId) => {
    console.log('Editing search:', searchId);
  };

  const handleDeleteSearch = (searchId) => {
    if (window.confirm('Are you sure you want to delete this saved search?')) {
      setSavedSearches(savedSearches.filter(search => search.id !== searchId));
    }
  };

  const handleToggleStatus = (searchId) => {
    setSavedSearches(savedSearches.map(search => 
      search.id === searchId 
        ? { ...search, status: search.status === 'active' ? 'paused' : 'active' }
        : search
    ));
  };

  const filteredSearches = savedSearches.filter(search => 
    activeTab === 'all' || search.status === activeTab
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Saved Searches</h2>
          <p className="text-gray-600 mt-1">Manage your automated and saved search queries</p>
        </div>
        <button className="mt-4 lg:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
          <Plus size={16} />
          New Saved Search
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Bookmark size={20} className="text-blue-600" />
            </div>
            <span className="text-sm text-gray-600">Total Saved</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{savedSearches.length}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Play size={20} className="text-green-600" />
            </div>
            <span className="text-sm text-gray-600">Active</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {savedSearches.filter(s => s.status === 'active').length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar size={20} className="text-purple-600" />
            </div>
            <span className="text-sm text-gray-600">Weekly</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {savedSearches.filter(s => s.schedule === 'weekly').length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <BarChart2 size={20} className="text-orange-600" />
            </div>
            <span className="text-sm text-gray-600">Monthly</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {savedSearches.filter(s => s.schedule === 'monthly').length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            {['all', 'active', 'paused'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-6 text-sm font-medium border-b-2 transition ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)} ({tab === 'all' ? savedSearches.length : savedSearches.filter(s => s.status === tab).length})
              </button>
            ))}
          </nav>
        </div>

        {/* Saved Searches List */}
        <div className="divide-y divide-gray-200">
          {filteredSearches.map((search) => (
            <div key={search.id} className="p-6 hover:bg-gray-50 transition">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-semibold text-gray-900 text-lg">{search.name}</h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      search.status === 'active' 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {search.status === 'active' ? 'Active' : 'Paused'}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {search.schedule.charAt(0).toUpperCase() + search.schedule.slice(1)}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      {search.type}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{search.criteria}</p>
                  <div className="flex gap-6 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Database size={14} />
                      {search.results.toLocaleString()} results
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      Last run: {search.lastRun}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      Next run: {search.nextRun}
                    </span>
                    <span className="flex items-center gap-1">
                      <CalendarIcon size={14} />
                      Created: {search.created}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <button
                    onClick={() => handleRunSearch(search.id)}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                  >
                    <Play size={14} />
                    Run
                  </button>
                  <button
                    onClick={() => handleToggleStatus(search.id)}
                    className={`px-3 py-2 rounded-lg transition flex items-center gap-2 ${
                      search.status === 'active'
                        ? 'bg-gray-600 text-white hover:bg-gray-700'
                        : 'bg-green-600 text-white hover:bg-green-700'
                    }`}
                  >
                    {search.status === 'active' ? <Pause size={14} /> : <Play size={14} />}
                    {search.status === 'active' ? 'Pause' : 'Activate'}
                  </button>
                  <button
                    onClick={() => handleEditSearch(search.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition"
                  >
                    <Edit size={16} className="text-gray-600" />
                  </button>
                  <button
                    onClick={() => handleDeleteSearch(search.id)}
                    className="p-2 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 size={16} className="text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSearches.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No saved searches found</h3>
            <p className="text-gray-500">
              {activeTab === 'all' 
                ? "You haven't created any saved searches yet."
                : `No ${activeTab} saved searches found.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// Updated Exports View
const ExportsView = () => {
  const [exports, setExports] = useState([]);

  useEffect(() => {
    const userExports = JSON.parse(localStorage.getItem('userExports') || '[]');
    
    if (userExports.length === 0) {
      setExports([
        {
          id: 1,
          searchType: 'People',
          team: 'Nihal Ahmed',
          records: 832,
          search: 'Current Job Location: San Francisco',
          lastModified: '19 Sep 2025',
          file: 'people_export_2024-01-15.csv',
          action: '...'
        },
        {
          id: 2,
          searchType: 'People',
          team: 'Nihal Ahmed',
          records: 830,
          search: 'Labels: Engineering, Senior Level',
          lastModified: '19 Sep 2025',
          file: 'engineering_seniors.csv',
          action: '...'
        }
      ]);
    } else {
      setExports(userExports);
    }
  }, []);

  const tableColors = {
    header: "bg-gradient-to-r from-blue-50 to-cyan-50",
    rowEven: "bg-white",
    rowOdd: "bg-gray-50",
    typePeople: "bg-green-100 text-green-800",
    typeCompany: "bg-blue-100 text-blue-800"
  };

  const handleDownload = (fileName) => {
    alert(`Downloading: ${fileName}`);
  };

  const handleDeleteExport = (exportId) => {
    if (window.confirm('Are you sure you want to delete this export?')) {
      const updatedExports = exports.filter(exp => exp.id !== exportId);
      setExports(updatedExports);
      localStorage.setItem('userExports', JSON.stringify(updatedExports));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Exports</h2>
          <p className="text-gray-600 mt-1">Manage your data exports and download history</p>
        </div>
        <div className="flex items-center gap-2 mt-4 lg:mt-0">
          <button 
            onClick={() => {
              const blob = new Blob([exports.map(exp => 
                `${exp.searchType},${exp.records},${exp.search},${exp.lastModified},${exp.file}`
              ).join('\n')], { type: 'text/csv' });
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'all_exports.csv';
              a.click();
            }}
            className="px-4 py-2 text-sm bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2"
          >
            <Download size={16} />
            Export All
          </button>
        </div>
      </div>

      {/* Enhanced Exports Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-50 to-cyan-50">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Download size={20} className="text-blue-600" />
            Export History ({exports.length})
          </h3>
          <div className="text-sm text-gray-600">
            Last updated: {new Date().toLocaleDateString()}
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={tableColors.header}>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Search Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Team
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Records
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Search Criteria
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Last Modified
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  File
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {exports.map((exportItem, index) => (
                <tr 
                  key={exportItem.id} 
                  className={`transition-all duration-200 hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 ${
                    index % 2 === 0 ? tableColors.rowEven : tableColors.rowOdd
                  }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      exportItem.searchType === 'Company' ? tableColors.typeCompany : tableColors.typePeople
                    }`}>
                      {exportItem.searchType}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-900 font-medium">{exportItem.team}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-900 font-semibold">{exportItem.records.toLocaleString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-700 text-sm max-w-xs truncate" title={exportItem.search}>
                      {exportItem.search}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-600 text-sm">{exportItem.lastModified}</p>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => handleDownload(exportItem.file)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1 transition"
                    >
                      <Download size={14} />
                      {exportItem.file}
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <button 
                        className="p-2 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all border border-blue-200 shadow-sm"
                        title="View Details"
                        onClick={() => alert(`Export Details:\nType: ${exportItem.searchType}\nRecords: ${exportItem.records}\nFile: ${exportItem.file}`)}
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        className="p-2 bg-gradient-to-br from-green-50 to-green-100 text-green-600 rounded-lg hover:from-green-100 hover:to-green-200 transition-all border border-green-200 shadow-sm"
                        title="Download"
                        onClick={() => handleDownload(exportItem.file)}
                      >
                        <Download size={16} />
                      </button>
                      <button 
                        className="p-2 bg-gradient-to-br from-red-50 to-red-100 text-red-600 rounded-lg hover:from-red-100 hover:to-red-200 transition-all border border-red-200 shadow-sm"
                        title="Delete"
                        onClick={() => handleDeleteExport(exportItem.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {exports.length} of {exports.length} exports
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 transition">
              <ChevronLeft size={16} className="text-gray-600" />
            </button>
            <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg">1</span>
            <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 transition">
              <ChevronRight size={16} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {exports.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-200">
            <Download className="h-8 w-8 text-blue-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No exports yet</h3>
          <p className="text-gray-500">Your export history will appear here after you export data from company or people search.</p>
        </div>
      )}
    </div>
  );
};

// Missing icon components
const X = (props) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>;
const CheckCircle = (props) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>;
const Check = (props) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>;

export { ExportModal, SuccessPopup, ExportSuccessPopup, SavedSearchView, ExportsView };