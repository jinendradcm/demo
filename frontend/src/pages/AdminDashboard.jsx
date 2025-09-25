// import React from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { useNavigate } from 'react-router-dom';

// const AdminDashboard = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const selectedPortal = localStorage.getItem('selected_portal');

//   const handleLogout = async () => {
//     await logout();
//     navigate('/login');
//   };

//   const handlePortalSelect = () => {
//     navigate('/portal-select');
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="max-w-6xl mx-auto">
//         {/* Header with buttons */}
//         <div className="flex justify-between items-center mb-8">
//           <h1 className="text-3xl font-bold text-gray-900">Welcome to Admin Dashboard</h1>
//           <div className="flex gap-4">
//             <button
//               onClick={handlePortalSelect}
//               className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
//             >
//               Select Portal
//             </button>
//             <button
//               onClick={handleLogout}
//               className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-200"
//             >
//               Logout
//             </button>
//           </div>
//         </div>

//         {/* Dashboard content */}
//         <div className="bg-white rounded-lg shadow p-6">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//             <div className="bg-purple-50 p-4 rounded-lg">
//               <h3 className="font-semibold text-purple-900">Admin Information</h3>
//               <p className="text-gray-700">Role: <span className="font-medium">{user?.role}</span></p>
//               <p className="text-gray-700">Portal: <span className="font-medium">{selectedPortal}</span></p>
//             </div>
//             <div className="bg-yellow-50 p-4 rounded-lg">
//               <h3 className="font-semibold text-yellow-900">Admin Tools</h3>
//               <p className="text-gray-700">User management and system configuration</p>
//             </div>
//             <div className="bg-red-50 p-4 rounded-lg">
//               <h3 className="font-semibold text-red-900">Statistics</h3>
//               <p className="text-gray-700">System metrics and performance data</p>
//             </div>
//           </div>
//           <p className="text-gray-600">This is the admin dashboard content. You can add admin-specific components and management tools here.</p>
//         </div>
//       </div>
//     </div>
//   );
// };
 

import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Upload, 
  Check, 
  AlertCircle, 
  Download, 
  Users, 
  Building, 
  BarChart3, 
  Settings, 
  LogOut, 
  Bell,
  ChevronRight,
  TrendingUp,
  Activity,
  PieChart,
  Target,
  Zap,
  Clock,
  Smile
} from 'lucide-react';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const selectedPortal = localStorage.getItem('selected_portal');

  const [activeTab, setActiveTab] = useState('analytics');
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [validationResult, setValidationResult] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [duplicateStrategy, setDuplicateStrategy] = useState('skip');

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handlePortalSelect = () => {
    navigate('/portal-select');
  };

  // Dashboard stats data
  const dashboardStats = [
    { 
      label: 'Total Companies', 
      value: '12,458', 
      icon: Building, 
      change: '+12%', 
      color: 'purple',
      description: 'Registered companies'
    },
    { 
      label: 'Total Contacts', 
      value: '89,234', 
      icon: Users, 
      change: '+8%', 
      color: 'blue',
      description: 'Individual contacts'
    },
    { 
      label: 'Monthly Uploads', 
      value: '1,234', 
      icon: Upload, 
      change: '+23%', 
      color: 'green',
      description: 'This month'
    },
    { 
      label: 'Export Rate', 
      value: '87%', 
      icon: Download, 
      change: '+5%', 
      color: 'yellow',
      description: 'Success rate'
    }
  ];

  // Analytics data
  const analyticsData = {
    monthlyUploads: [
      { month: 'Jan', uploads: 1200, growth: '+5%' },
      { month: 'Feb', uploads: 1900, growth: '+12%' },
      { month: 'Mar', uploads: 1500, growth: '+8%' },
      { month: 'Apr', uploads: 2000, growth: '+15%' },
      { month: 'May', uploads: 1800, growth: '+10%' },
      { month: 'Jun', uploads: 2200, growth: '+18%' }
    ],
    userActivity: [
      { day: 'Mon', uploads: 45, exports: 120 },
      { day: 'Tue', uploads: 52, exports: 145 },
      { day: 'Wed', uploads: 48, exports: 138 },
      { day: 'Thu', uploads: 61, exports: 160 },
      { day: 'Fri', uploads: 55, exports: 152 },
      { day: 'Sat', uploads: 30, exports: 90 },
      { day: 'Sun', uploads: 25, exports: 75 }
    ],
    topCompanies: [
      { name: 'TechCorp Inc.', contacts: 1245, growth: '+15%' },
      { name: 'DataSystems LLC', contacts: 987, growth: '+8%' },
      { name: 'CloudSolutions Ltd', contacts: 856, growth: '+22%' },
      { name: 'InnovateTech Co', contacts: 743, growth: '+12%' },
      { name: 'DigitalWorks Corp', contacts: 689, growth: '+18%' }
    ],
    systemMetrics: [
      { label: 'Data Accuracy', value: '98.7%', icon: Target, color: 'green' },
      { label: 'Processing Speed', value: '2.3s avg', icon: Zap, color: 'blue' },
      { label: 'Uptime', value: '99.9%', icon: Clock, color: 'purple' },
      { label: 'User Satisfaction', value: '4.8/5', icon: Smile, color: 'yellow' }
    ]
  };

  // Upload history
  const uploadHistory = [
    { id: 1, fileName: 'companies_q3_2024.csv', date: '2024-10-15', rows: 1250, status: 'completed', duplicates: 45 },
    { id: 2, fileName: 'tech_companies.xlsx', date: '2024-10-14', rows: 890, status: 'completed', duplicates: 12 },
    { id: 3, fileName: 'startup_contacts.csv', date: '2024-10-13', rows: 567, status: 'failed', duplicates: 0 },
  ];

  // Navigation items
  const navigationItems = [
    { id: 'upload', label: 'Data Upload', icon: Upload, description: 'Upload and manage company data' },
    { id: 'companies', label: 'Companies', icon: Building, description: 'Manage company information' },
    { id: 'contacts', label: 'Contacts', icon: Users, description: 'Manage contact details' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, description: 'View system analytics and reports' },
    { id: 'settings', label: 'Settings', icon: Settings, description: 'Configure system settings' }
  ];

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setValidationResult(null);
    setShowPreview(false);
    
    // Simulate file validation
    setTimeout(() => {
      setValidationResult({
        isValid: true,
        errors: [],
        warnings: ['3 rows have missing email addresses'],
        totalRows: 1567,
        validRows: 1564,
        duplicateRows: 23,
        previewData: Array(5).fill().map((_, i) => ({
          id: i + 1,
          companyName: `Company ${i + 1}`,
          industry: 'Technology',
          employeeCount: Math.floor(Math.random() * 1000) + 50,
          revenue: Math.floor(Math.random() * 10000000) + 1000000,
          contactEmail: `contact${i + 1}@company.com`,
          contactPhone: `+1-555-01${i.toString().padStart(2, '0')}`,
          website: `https://company${i + 1}.com`
        }))
      });
    }, 1500);
  };

  const handleUpload = async () => {
    if (!selectedFile || !validationResult?.isValid) return;

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setIsUploading(false);
          setShowPreview(true);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const getColorClasses = (color, type = 'bg') => {
    const colors = {
      purple: {
        bg: 'bg-purple-50 text-purple-900 border-purple-200',
        text: 'text-purple-600',
        light: 'bg-purple-100'
      },
      blue: {
        bg: 'bg-blue-50 text-blue-900 border-blue-200',
        text: 'text-blue-600',
        light: 'bg-blue-100'
      },
      green: {
        bg: 'bg-green-50 text-green-900 border-green-200',
        text: 'text-green-600',
        light: 'bg-green-100'
      },
      yellow: {
        bg: 'bg-yellow-50 text-yellow-900 border-yellow-200',
        text: 'text-yellow-600',
        light: 'bg-yellow-100'
      }
    };
    return colors[color]?.[type] || colors.purple[type];
  };

  // Render Upload Section
  const renderUploadSection = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Bulk Data Upload</h3>
        
        <div className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
          selectedFile ? 'border-green-300 bg-green-50' : 'border-gray-300 hover:border-blue-400 bg-gray-50'
        }`}>
          {!selectedFile ? (
            <div className="space-y-4">
              <Upload className="mx-auto h-12 w-12 text-gray-400" />
              <div>
                <p className="text-lg font-medium text-gray-900">Drag and drop your file</p>
                <p className="text-sm text-gray-500 mt-1">Supports CSV, XLSX files up to 50MB</p>
              </div>
              <label className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 transition-colors">
                <Upload className="w-4 h-4 mr-2" />
                Browse Files
                <input
                  type="file"
                  className="hidden"
                  accept=".csv,.xlsx,.xls"
                  onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                />
              </label>
            </div>
          ) : (
            <div className="space-y-4">
              <Check className="mx-auto h-12 w-12 text-green-500" />
              <div>
                <p className="text-lg font-medium text-gray-900">{selectedFile.name}</p>
                <p className="text-sm text-gray-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <button
                onClick={() => setSelectedFile(null)}
                className="text-sm text-red-600 hover:text-red-700"
              >
                Choose different file
              </button>
            </div>
          )}
        </div>

        {validationResult && (
          <div className="mt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-blue-700 font-medium">Total Rows</p>
                <p className="text-2xl font-bold text-blue-900">{validationResult.totalRows}</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-sm text-green-700 font-medium">Valid Rows</p>
                <p className="text-2xl font-bold text-green-900">{validationResult.validRows}</p>
              </div>
              <div className="bg-yellow-50 rounded-lg p-4">
                <p className="text-sm text-yellow-700 font-medium">Duplicates Found</p>
                <p className="text-2xl font-bold text-yellow-900">{validationResult.duplicateRows}</p>
              </div>
            </div>

            {validationResult.warnings.length > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-yellow-600 mr-2" />
                  <span className="text-yellow-800 font-medium">Validation Warnings</span>
                </div>
                <ul className="mt-2 text-sm text-yellow-700 list-disc list-inside">
                  {validationResult.warnings.map((warning, index) => (
                    <li key={index}>{warning}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-gray-50 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Duplicate Handling Strategy</label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input type="radio" value="skip" checked={duplicateStrategy === 'skip'} onChange={(e) => setDuplicateStrategy(e.target.value)} className="text-blue-600 focus:ring-blue-500" />
                  <span className="ml-2 text-sm text-gray-700">Skip duplicates</span>
                </label>
                <label className="flex items-center">
                  <input type="radio" value="override" checked={duplicateStrategy === 'override'} onChange={(e) => setDuplicateStrategy(e.target.value)} className="text-blue-600 focus:ring-blue-500" />
                  <span className="ml-2 text-sm text-gray-700">Override duplicates</span>
                </label>
              </div>
            </div>

            <button
              onClick={handleUpload}
              disabled={isUploading || !validationResult.isValid}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {isUploading ? `Uploading... ${uploadProgress}%` : 'Start Upload'}
            </button>

            {isUploading && (
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Uploads</h3>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
        </div>
        <div className="space-y-3">
          {uploadHistory.map((upload) => (
            <div key={upload.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Upload className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">{upload.fileName}</p>
                  <p className="text-sm text-gray-500">{upload.date} • {upload.rows} rows</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  upload.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {upload.status}
                </span>
                {upload.duplicates > 0 && <span className="text-sm text-yellow-600">{upload.duplicates} duplicates</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Render Analytics Section
  const renderAnalyticsSection = () => (
    <div className="space-y-6">
      {/* Analytics Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {analyticsData.systemMetrics.map((metric, index) => {
          const IconComponent = metric.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-3">
                <IconComponent className={`h-6 w-6 ${getColorClasses(metric.color, 'text')}`} />
                <span className="text-2xl font-bold text-gray-900">{metric.value}</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{metric.label}</h3>
              <p className="text-sm text-gray-600">System performance metric</p>
            </div>
          );
        })}
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Trends */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-900">Upload Trends</h3>
              <p className="text-sm text-gray-600">Monthly upload performance</p>
            </div>
            <TrendingUp className="h-5 w-5 text-blue-600" />
          </div>
          <div className="space-y-4">
            {analyticsData.monthlyUploads.map((month, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 w-16">{month.month}</span>
                <div className="flex-1 mx-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(month.uploads / 2500) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 w-20 justify-end">
                  <span className="text-sm font-medium text-gray-900">{month.uploads.toLocaleString()}</span>
                  <span className="text-xs text-green-600 font-medium">{month.growth}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-900">Weekly Activity</h3>
              <p className="text-sm text-gray-600">Last 7 days performance</p>
            </div>
            <Activity className="h-5 w-5 text-green-600" />
          </div>
          <div className="space-y-3">
            {analyticsData.userActivity.map((day, index) => (
              <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition-colors">
                <span className="text-sm font-medium text-gray-700 w-12">{day.day}</span>
                <div className="flex-1 mx-4 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Uploads: {day.uploads}</span>
                    <span className="text-gray-500">Exports: {day.exports}</span>
                  </div>
                  <div className="flex space-x-1">
                    <div 
                      className="bg-blue-500 h-1 rounded transition-all duration-300"
                      style={{ width: `${(day.uploads / 70) * 100}%` }}
                    ></div>
                    <div 
                      className="bg-green-500 h-1 rounded transition-all duration-300"
                      style={{ width: `${(day.exports / 200) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Companies */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-900">Top Companies</h3>
              <p className="text-sm text-gray-600">By contact volume</p>
            </div>
            <PieChart className="h-5 w-5 text-purple-600" />
          </div>
          <div className="space-y-3">
            {analyticsData.topCompanies.map((company, index) => (
              <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="flex items-center space-x-3 flex-1">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Building className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{company.name}</p>
                    <p className="text-xs text-gray-500">{company.contacts.toLocaleString()} contacts</p>
                  </div>
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded ${
                  company.growth.startsWith('+') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {company.growth}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-900">System Metrics</h3>
              <p className="text-sm text-gray-600">Key performance indicators</p>
            </div>
            <Target className="h-5 w-5 text-yellow-600" />
          </div>
          <div className="space-y-4">
            {analyticsData.systemMetrics.map((metric, index) => {
              const IconComponent = metric.icon;
              return (
                <div key={index} className="flex items-center justify-between p-2">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${getColorClasses(metric.color, 'light')}`}>
                      <IconComponent className={`h-4 w-4 ${getColorClasses(metric.color, 'text')}`} />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{metric.label}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">{metric.value}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  // Render Stats Section
  const renderStatsSection = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {dashboardStats.map((stat, index) => {
        const IconComponent = stat.icon;
        return (
          <div key={index} className={`${getColorClasses(stat.color, 'bg')} rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
                <p className="text-sm text-green-600 mt-1">{stat.change}</p>
                <p className="text-xs text-gray-600 mt-1">{stat.description}</p>
              </div>
              <div className={`p-3 rounded-lg ${getColorClasses(stat.color, 'light')}`}>
                <IconComponent className={`h-6 w-6 ${getColorClasses(stat.color, 'text')}`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const activeNavItem = navigationItems.find(item => item.id === activeTab);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Navigation */}
      <div className="w-64 bg-white shadow-lg border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <Building className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">DataPlatform</h1>
              <p className="text-sm text-gray-500">Admin Portal</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 text-left rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-sm'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <IconComponent className={`h-5 w-5 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                  <span className="font-medium">{item.label}</span>
                </div>
                {isActive && <ChevronRight className="h-4 w-4 text-blue-600" />}
              </button>
            );
          })}
        </nav>

        {/* User Info */}
        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-medium text-sm">A</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{user?.email}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex justify-between items-center h-16 px-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{activeNavItem?.label}</h2>
              <p className="text-sm text-gray-600">{activeNavItem?.description}</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-700 bg-gray-100 px-3 py-1 rounded-lg">
                <span className="font-medium">Portal:</span> {selectedPortal}
              </div>
              <button className="relative p-2 text-gray-400 hover:text-gray-500 bg-gray-100 rounded-lg">
                <Bell className="h-5 w-5" />
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  3
                </span>
              </button>
              <button
                onClick={handlePortalSelect}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200 text-sm font-medium"
              >
                Switch Portal
              </button>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-200 text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-8 overflow-auto">
          {/* Stats Section - Show on all pages except analytics */}
          {activeTab !== 'analytics' && renderStatsSection()}

          {/* Main Content */}
          <main>
            {activeTab === 'upload' && renderUploadSection()}
            {activeTab === 'companies' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Companies Management</h3>
                <p className="text-gray-600">Companies management interface coming soon...</p>
              </div>
            )}
            {activeTab === 'contacts' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Contacts Management</h3>
                <p className="text-gray-600">Contacts management interface coming soon...</p>
              </div>
            )}
            {activeTab === 'analytics' && renderAnalyticsSection()}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">System Settings</h3>
                <p className="text-gray-600">System configuration and settings interface coming soon...</p>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Success Modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-6">
            <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mx-auto mb-4">
              <Check className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 text-center mb-2">Upload Successful!</h3>
            <p className="text-gray-600 text-center mb-6">{validationResult?.validRows} records processed successfully.</p>
            <div className="space-y-3">
              <button onClick={() => setShowPreview(false)} className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Upload Another File
              </button>
              <button onClick={() => { setShowPreview(false); setActiveTab('companies'); }} className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                View Companies
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;