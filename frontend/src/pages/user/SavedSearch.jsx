import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Bookmark, 
  Play, 
  Pause, 
  Edit, 
  Trash2, 
  Plus,
  Calendar,
  Clock,
  Database,
  BarChart2,
  Building2,
  Users,
  Filter,
  MoreVertical,
  CheckCircle,
  XCircle,
  RefreshCw,
  Download,
  Eye,
  Share2,
  Copy,
  Archive,
  Table,
  FileSpreadsheet
} from 'lucide-react';

// Excel Table View Component
const ExcelTableView = ({ searches, onAction }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [selectedRows, setSelectedRows] = useState(new Set());

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc'
    });
  };

  const toggleRowSelection = (id) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
  };

  const toggleAllSelection = () => {
    if (selectedRows.size === searches.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(searches.map(s => s.id)));
    }
  };

  const sortedSearches = React.useMemo(() => {
    if (!sortConfig.key) return searches;
    
    return [...searches].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [searches, sortConfig]);

  const getStatusColor = (status) => {
    return status === 'active' 
      ? 'bg-green-100 text-green-800 border border-green-200' 
      : 'bg-gray-100 text-gray-600 border border-gray-200';
  };

  const getTypeColor = (type) => {
    return type === 'Company' 
      ? 'bg-blue-100 text-blue-800 border border-blue-200' 
      : 'bg-purple-100 text-purple-800 border border-purple-200';
  };

  const getScheduleColor = (schedule) => {
    const colors = {
      daily: 'bg-orange-100 text-orange-800 border border-orange-200',
      weekly: 'bg-indigo-100 text-indigo-800 border border-indigo-200',
      monthly: 'bg-pink-100 text-pink-800 border border-pink-200',
      manual: 'bg-gray-100 text-gray-600 border border-gray-200'
    };
    return colors[schedule] || colors.manual;
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 ">
      {/* Table Header */}
      <div className="bg-blue-50 border-b border-blue-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileSpreadsheet className="text-blue-600" size={20} />
            <h3 className="text-lg font-semibold text-blue-900">Saved Searches Table View</h3>
            <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm">
              {searches.length} records
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
              <Download size={16} />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="w-12 px-4 py-3">
                <input
                  type="checkbox"
                  checked={selectedRows.size === searches.length && searches.length > 0}
                  onChange={toggleAllSelection}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <th 
                className="px-4 py-3 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center gap-2">
                  Search Name
                  {sortConfig.key === 'name' && (
                    <span className="text-xs">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th 
                className="px-4 py-3 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('type')}
              >
                <div className="flex items-center gap-2">
                  Type
                  {sortConfig.key === 'type' && (
                    <span className="text-xs">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th 
                className="px-4 py-3 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('status')}
              >
                <div className="flex items-center gap-2">
                  Status
                  {sortConfig.key === 'status' && (
                    <span className="text-xs">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th 
                className="px-4 py-3 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('schedule')}
              >
                <div className="flex items-center gap-2">
                  Schedule
                  {sortConfig.key === 'schedule' && (
                    <span className="text-xs">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th 
                className="px-4 py-3 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('results')}
              >
                <div className="flex items-center gap-2">
                  Results
                  {sortConfig.key === 'results' && (
                    <span className="text-xs">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th 
                className="px-4 py-3 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('lastRun')}
              >
                <div className="flex items-center gap-2">
                  Last Run
                  {sortConfig.key === 'lastRun' && (
                    <span className="text-xs">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th 
                className="px-4 py-3 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('nextRun')}
              >
                <div className="flex items-center gap-2">
                  Next Run
                  {sortConfig.key === 'nextRun' && (
                    <span className="text-xs">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedSearches.map((search, index) => (
              <tr 
                key={search.id}
                className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                } ${selectedRows.has(search.id) ? 'bg-blue-50 border-blue-200' : ''}`}
              >
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedRows.has(search.id)}
                    onChange={() => toggleRowSelection(search.id)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900">{search.name}</span>
                    <span className="text-xs text-gray-500 truncate max-w-xs">{search.criteria}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(search.type)}`}>
                    {search.type}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(search.status)}`}>
                    {search.status === 'active' ? (
                      <>
                        <CheckCircle size={12} className="mr-1" />
                        Active
                      </>
                    ) : (
                      <>
                        <Pause size={12} className="mr-1" />
                        Paused
                      </>
                    )}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getScheduleColor(search.schedule)}`}>
                    {search.schedule.charAt(0).toUpperCase() + search.schedule.slice(1)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-medium text-gray-900">
                    {search.results.toLocaleString()}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{search.lastRun}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{search.nextRun}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onAction('run', search.id)}
                      className="p-1.5 hover:bg-green-100 rounded text-green-600 transition"
                      title="Run Search"
                    >
                      <Play size={14} />
                    </button>
                    <button
                      onClick={() => onAction('view', search)}
                      className="p-1.5 hover:bg-blue-100 rounded text-blue-600 transition"
                      title="View Results"
                    >
                      <Eye size={14} />
                    </button>
                    <button
                      onClick={() => onAction('edit', search.id)}
                      className="p-1.5 hover:bg-blue-100 rounded text-blue-600 transition"
                      title="Edit Search"
                    >
                      <Edit size={14} />
                    </button>
                    <button
                      onClick={() => onAction('toggle', search.id)}
                      className="p-1.5 hover:bg-gray-100 rounded text-gray-600 transition"
                      title={search.status === 'active' ? 'Pause' : 'Activate'}
                    >
                      {search.status === 'active' ? <Pause size={14} /> : <Play size={14} />}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div>
            {selectedRows.size > 0 ? (
              <span>{selectedRows.size} of {searches.length} selected</span>
            ) : (
              <span>Showing {searches.length} saved searches</span>
            )}
          </div>
          <div className="flex items-center gap-4">
            <button className="hover:text-gray-800 transition">Previous</button>
            <span>Page 1 of 1</span>
            <button className="hover:text-gray-800 transition">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Saved Search Card Component (Updated with light colors)
const SavedSearchCard = ({ search, onRun, onEdit, onDelete, onToggleStatus, onViewResults }) => {
  const getStatusColor = (status) => {
    return status === 'active' 
      ? 'bg-green-100 text-green-800 border border-green-200' 
      : 'bg-gray-100 text-gray-600 border border-gray-200';
  };

  const getTypeColor = (type) => {
    return type === 'Company' 
      ? 'bg-blue-100 text-blue-800 border border-blue-200' 
      : 'bg-purple-100 text-purple-800 border border-purple-200';
  };

  const getScheduleColor = (schedule) => {
    const colors = {
      daily: 'bg-orange-100 text-orange-800 border border-orange-200',
      weekly: 'bg-indigo-100 text-indigo-800 border border-indigo-200',
      monthly: 'bg-pink-100 text-pink-800 border border-pink-200',
      manual: 'bg-gray-100 text-gray-600 border border-gray-200'
    };
    return colors[schedule] || colors.manual;
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h3 className="font-semibold text-gray-900 text-lg">{search.name}</h3>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(search.status)}`}>
              {search.status === 'active' ? (
                <>
                  <CheckCircle size={12} className="mr-1" />
                  Active
                </>
              ) : (
                <>
                  <Pause size={12} className="mr-1" />
                  Paused
                </>
              )}
            </span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(search.type)}`}>
              {search.type}
            </span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getScheduleColor(search.schedule)}`}>
              {search.schedule.charAt(0).toUpperCase() + search.schedule.slice(1)}
            </span>
          </div>
          
          <p className="text-gray-600 mb-3 text-sm">{search.criteria}</p>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-500">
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
              <Calendar size={14} />
              Created: {search.created}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-1 ml-4">
          <button
            onClick={() => onViewResults(search)}
            className="p-2 hover:bg-blue-50 rounded-lg transition text-blue-600 border border-blue-200"
            title="View Results"
          >
            <Eye size={16} />
          </button>
          <button
            onClick={() => onRun(search.id)}
            className="p-2 hover:bg-green-50 rounded-lg transition text-green-600 border border-green-200"
            title="Run Search"
          >
            <Play size={16} />
          </button>
          <button
            onClick={() => onToggleStatus(search.id)}
            className={`p-2 rounded-lg transition border ${
              search.status === 'active' 
                ? 'hover:bg-gray-100 text-gray-600 border-gray-200' 
                : 'hover:bg-green-50 text-green-600 border-green-200'
            }`}
            title={search.status === 'active' ? 'Pause' : 'Activate'}
          >
            {search.status === 'active' ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button
            onClick={() => onEdit(search.id)}
            className="p-2 hover:bg-blue-50 rounded-lg transition text-blue-600 border border-blue-200"
            title="Edit Search"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={() => onDelete(search.id)}
            className="p-2 hover:bg-red-50 rounded-lg transition text-red-600 border border-red-200"
            title="Delete Search"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Progress and Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center gap-4">
          {search.lastResults && (
            <span className="text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded border border-gray-200">
              Last run: <strong>{search.lastResults}</strong> new matches
            </span>
          )}
          {search.nextRun && search.status === 'active' && (
            <span className="text-sm text-gray-500 bg-blue-50 px-2 py-1 rounded border border-blue-200">
              Next auto-run: {search.nextRun}
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => onRun(search.id)}
            className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition flex items-center gap-2 border border-blue-700"
          >
            <Play size={14} />
            Run Now
          </button>
          <button
            onClick={() => onViewResults(search)}
            className="px-3 py-1.5 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition flex items-center gap-2 border border-gray-700"
          >
            <Eye size={14} />
            View Results
          </button>
        </div>
      </div>
    </div>
  );
};

// Create Saved Search Modal (Keep existing implementation)
const CreateSavedSearchModal = ({ isOpen, onClose, onSave, editSearch }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'Company',
    schedule: 'weekly',
    criteria: '',
    description: ''
  });

  useEffect(() => {
    if (editSearch && isOpen) {
      setFormData(editSearch);
    } else if (isOpen) {
      setFormData({
        name: '',
        type: 'Company',
        schedule: 'weekly',
        criteria: '',
        description: ''
      });
    }
  }, [isOpen, editSearch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.criteria.trim()) {
      alert('Please fill in all required fields');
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
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center border border-blue-200">
              <Bookmark size={20} className="text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">
              {editSearch ? 'Edit Saved Search' : 'Create Saved Search'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200"
          >
            <XCircle size={20} className="text-gray-500" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter search name"
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Type *
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Company">Company Search</option>
                <option value="People">People Search</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Schedule *
              </label>
              <select
                value={formData.schedule}
                onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="manual">Manual Only</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Criteria *
            </label>
            <textarea
              value={formData.criteria}
              onChange={(e) => setFormData({ ...formData, criteria: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Describe your search criteria..."
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Optional description..."
            />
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
            className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2 border border-blue-700"
          >
            <Bookmark size={16} />
            {editSearch ? 'Update Search' : 'Create Search'}
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Saved Search Component
const SavedSearch = () => {
  const [savedSearches, setSavedSearches] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'table'
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingSearch, setEditingSearch] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Load sample data
  useEffect(() => {
    const sampleSearches = [
      {
        id: 1,
        name: 'Tech Companies Bay Area',
        type: 'Company',
        criteria: 'Industry: Technology, Location: San Francisco Bay Area, Employee Size: 50-500, Founded After: 2015',
        description: 'Fast-growing tech companies in the Bay Area',
        results: 2450,
        lastRun: '2024-03-20',
        nextRun: '2024-03-27',
        lastResults: 12,
        status: 'active',
        schedule: 'weekly',
        created: '2024-01-15'
      },
      {
        id: 2,
        name: 'Healthcare Executives',
        type: 'People',
        criteria: 'Industry: Healthcare, Title: Director+, Experience: 10+ years, Location: United States',
        description: 'Senior healthcare executives and decision makers',
        results: 890,
        lastRun: '2024-03-19',
        nextRun: '2024-03-26',
        lastResults: 8,
        status: 'active',
        schedule: 'weekly',
        created: '2024-02-10'
      },
      {
        id: 3,
        name: 'Enterprise SaaS Companies',
        type: 'Company',
        criteria: 'Industry: SaaS, Employee Size: 200-2000, Funding: Series B+, Target Market: Enterprise',
        description: 'Established SaaS companies serving enterprise clients',
        results: 1560,
        lastRun: '2024-03-18',
        nextRun: '2024-03-25',
        lastResults: 5,
        status: 'paused',
        schedule: 'weekly',
        created: '2024-01-28'
      },
      {
        id: 4,
        name: 'Marketing Professionals',
        type: 'People',
        criteria: 'Department: Marketing, Title: Manager+, Company Size: 100+, Industry: Technology',
        description: 'Marketing professionals in tech companies',
        results: 3200,
        lastRun: '2024-03-17',
        nextRun: '2024-03-24',
        lastResults: 15,
        status: 'active',
        schedule: 'daily',
        created: '2024-02-15'
      },
      {
        id: 5,
        name: 'Early Stage Startups',
        type: 'Company',
        criteria: 'Employee Size: 1-50, Funding: Seed or Series A, Founded After: 2020',
        description: 'Early stage startups for investment opportunities',
        results: 8900,
        lastRun: '2024-03-16',
        nextRun: '2024-03-23',
        lastResults: 45,
        status: 'active',
        schedule: 'monthly',
        created: '2024-01-10'
      }
    ];
    setSavedSearches(sampleSearches);
  }, []);

  const filteredSearches = savedSearches.filter(search => {
    const matchesTab = activeTab === 'all' || search.status === activeTab;
    const matchesSearch = search.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         search.criteria.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleRunSearch = (searchId) => {
    const updatedSearches = savedSearches.map(search => {
      if (search.id === searchId) {
        const newResults = Math.floor(Math.random() * 50) + 1;
        return {
          ...search,
          lastRun: new Date().toISOString().split('T')[0],
          lastResults: newResults
        };
      }
      return search;
    });
    setSavedSearches(updatedSearches);
    alert(`Search executed successfully! Found ${updatedSearches.find(s => s.id === searchId)?.lastResults} new results.`);
  };

  const handleEditSearch = (searchId) => {
    const search = savedSearches.find(s => s.id === searchId);
    setEditingSearch(search);
    setShowCreateModal(true);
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

  const handleSaveSearch = (searchData) => {
    if (editingSearch) {
      setSavedSearches(savedSearches.map(search =>
        search.id === editingSearch.id
          ? { ...search, ...searchData }
          : search
      ));
      setEditingSearch(null);
    } else {
      const newSearch = {
        id: Date.now(),
        results: 0,
        lastRun: 'Never',
        nextRun: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        lastResults: 0,
        status: 'active',
        ...searchData
      };
      setSavedSearches([newSearch, ...savedSearches]);
    }
  };

  const handleViewResults = (search) => {
    alert(`Would navigate to ${search.type} Search with criteria: ${search.criteria}`);
  };

  const handleTableAction = (action, searchId) => {
    switch (action) {
      case 'run':
        handleRunSearch(searchId);
        break;
      case 'view':
        handleViewResults(savedSearches.find(s => s.id === searchId));
        break;
      case 'edit':
        handleEditSearch(searchId);
        break;
      case 'toggle':
        handleToggleStatus(searchId);
        break;
    }
  };

  const stats = {
    total: savedSearches.length,
    active: savedSearches.filter(s => s.status === 'active').length,
    paused: savedSearches.filter(s => s.status === 'paused').length,
    company: savedSearches.filter(s => s.type === 'Company').length,
    people: savedSearches.filter(s => s.type === 'People').length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 p-6">
      <CreateSavedSearchModal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          setEditingSearch(null);
        }}
        onSave={handleSaveSearch}
        editSearch={editingSearch}
      />

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Saved Searches
            </h1>
            <p className="text-gray-600 mt-1">Manage your automated and saved search queries</p>
          </div>
          <div className="flex items-center gap-3 mt-4 lg:mt-0">
            {/* View Mode Toggle */}
            <div className="flex bg-gray-100 p-1 rounded-lg border border-gray-200">
              <button
                onClick={() => setViewMode('cards')}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2 ${
                  viewMode === 'cards'
                    ? 'bg-white text-gray-900 shadow-sm border border-gray-200'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Bookmark size={16} />
                Cards
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2 ${
                  viewMode === 'table'
                    ? 'bg-white text-gray-900 shadow-sm border border-gray-200'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Table size={16} />
                Table
              </button>
            </div>
            
            <button 
              onClick={() => setShowCreateModal(true)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition flex items-center gap-2 shadow-lg shadow-blue-500/25 border border-blue-700"
            >
              <Plus size={20} />
              New Saved Search
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center border border-blue-200">
                <Bookmark size={20} className="text-blue-600" />
              </div>
              <span className="text-sm text-gray-600">Total Saved</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center border border-green-200">
                <Play size={20} className="text-green-600" />
              </div>
              <span className="text-sm text-gray-600">Active</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.active}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center border border-purple-200">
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
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center border border-orange-200">
                <BarChart2 size={20} className="text-orange-600" />
              </div>
              <span className="text-sm text-gray-600">Monthly</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {savedSearches.filter(s => s.schedule === 'monthly').length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center border border-red-200">
                <Database size={20} className="text-red-600" />
              </div>
              <span className="text-sm text-gray-600">Daily</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {savedSearches.filter(s => s.schedule === 'daily').length}
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            {/* Tabs */}
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg border border-gray-200">
              {[
                { id: 'all', label: 'All', count: stats.total },
                { id: 'active', label: 'Active', count: stats.active },
                { id: 'paused', label: 'Paused', count: stats.paused }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                    activeTab === tab.id
                      ? 'bg-white text-gray-900 shadow-sm border border-gray-200'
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
                placeholder="Search saved searches..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Content based on view mode */}
          {viewMode === 'cards' ? (
            /* Card View */
            <div className="space-y-4">
              {filteredSearches.map((search) => (
                <SavedSearchCard
                  key={search.id}
                  search={search}
                  onRun={handleRunSearch}
                  onEdit={handleEditSearch}
                  onDelete={handleDeleteSearch}
                  onToggleStatus={handleToggleStatus}
                  onViewResults={handleViewResults}
                />
              ))}
            </div>
          ) : (
            /* Table View */
            <ExcelTableView 
              searches={filteredSearches} 
              onAction={handleTableAction}
            />
          )}

          {filteredSearches.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-200">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No saved searches found</h3>
              <p className="text-gray-500 mb-6">
                {searchTerm 
                  ? "No searches match your search criteria."
                  : activeTab === 'all' 
                    ? "You haven't created any saved searches yet."
                    : `No ${activeTab} saved searches found.`
                }
              </p>
              {!searchTerm && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition flex items-center gap-2 mx-auto border border-blue-700"
                >
                  <Plus size={16} />
                  Create Your First Search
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
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center border border-blue-200">
                <Plus size={20} className="text-blue-600" />
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-900">New Search</p>
                <p className="text-sm text-gray-600">Create from scratch</p>
              </div>
            </button>
            
            <button className="p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center border border-green-200">
                <Copy size={20} className="text-green-600" />
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-900">Duplicate</p>
                <p className="text-sm text-gray-600">Copy existing search</p>
              </div>
            </button>
            
            <button className="p-4 border border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center border border-purple-200">
                <Share2 size={20} className="text-purple-600" />
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-900">Share</p>
                <p className="text-sm text-gray-600">Share with team</p>
              </div>
            </button>
            
            <button className="p-4 border border-gray-200 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center border border-orange-200">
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

export default SavedSearch;