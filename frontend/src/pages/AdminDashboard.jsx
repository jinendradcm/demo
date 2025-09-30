// import React, { useState } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { useNavigate } from 'react-router-dom';
// import { 
//   Check, 
//   AlertCircle, 
//   Download, 
//   Users, 
//   Building, 
//   BarChart3, 
//   Settings, 
//   Bell,
//   Globe,
//   Menu,
//   TrendingUp,
//   Activity,
//   PieChart,
//   Target,
//   Zap,
//   Clock,
//   Smile,
//   Search,
//   Filter,
//   Upload,
//   Edit,
//   Plus,
//   Eye,
//   Trash2,
//   MoreHorizontal,
//   Mail,
//   Phone,
//   MapPin,
//   Database,
//   RefreshCw,
//   FileText,
//   Calendar,
//   User,
//   DownloadCloud,
//   History,
//   ChevronLeft,
//   ChevronRight,
//   ChevronsLeft,
//   ChevronsRight
// } from 'lucide-react';
// import SidebarAdmin from './SidebarAdmin';

// // Unified light color scheme
// const colorScheme = {
//   primary: 'from-blue-100 to-blue-200',
//   secondary: 'from-purple-100 to-purple-200',
//   success: 'from-green-100 to-green-200',
//   warning: 'from-yellow-100 to-yellow-200',
//   info: 'from-cyan-100 to-cyan-200',
//   light: 'from-gray-100 to-gray-200'
// };

// const StatCard = ({ icon: Icon, title, value, subtitle, trend, gradient }) => (
//   <div className={`bg-gradient-to-br ${gradient} p-4 rounded-2xl shadow-lg border border-white border-opacity-50 backdrop-blur-sm hover:scale-105 transition-transform duration-300 transform-gpu hover:shadow-2xl hover:z-10 relative`}>
//     <div className="flex items-center justify-between">
//       <div>
//         <p className="text-gray-700 text-sm font-medium">{title}</p>
//         <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
//         {subtitle && <p className="text-gray-600 text-xs mt-1">{subtitle}</p>}
//         {trend && (
//           <div className="flex items-center gap-1 mt-1">
//             <TrendingUp size={12} className="text-gray-700" />
//             <p className="text-gray-700 text-xs font-medium">{trend}</p>
//           </div>
//         )}
//       </div>
//       <div className="p-2 rounded-2xl bg-white bg-opacity-50">
//         <Icon size={24} className="text-gray-700" />
//       </div>
//     </div>
//   </div>
// );

// // Enhanced Pagination Component
// const Pagination = ({ 
//   currentPage, 
//   totalPages, 
//   onPageChange, 
//   totalItems, 
//   itemsPerPage,
//   onItemsPerPageChange 
// }) => {
//   const pages = [];
//   const maxVisiblePages = 5;
  
//   let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
//   let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
  
//   if (endPage - startPage + 1 < maxVisiblePages) {
//     startPage = Math.max(1, endPage - maxVisiblePages + 1);
//   }

//   for (let i = startPage; i <= endPage; i++) {
//     pages.push(i);
//   }

//   const startItem = (currentPage - 1) * itemsPerPage + 1;
//   const endItem = Math.min(currentPage * itemsPerPage, totalItems);

//   return (
//     <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
//       {/* Items per page selector */}
//       <div className="flex items-center gap-2">
//         <span className="text-sm text-gray-700">Show</span>
//         <select
//           value={itemsPerPage}
//           onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
//           className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
//         >
//           <option value={5}>5</option>
//           <option value={10}>10</option>
//           <option value={25}>25</option>
//           <option value={50}>50</option>
//         </select>
//         <span className="text-sm text-gray-700">per page</span>
//       </div>

//       {/* Page info */}
//       <div className="text-sm text-gray-700">
//         Showing <span className="font-semibold">{startItem}-{endItem}</span> of{' '}
//         <span className="font-semibold">{totalItems.toLocaleString()}</span> results
//       </div>

//       {/* Pagination controls */}
//       <div className="flex items-center gap-1">
//         {/* First page */}
//         <button
//           onClick={() => onPageChange(1)}
//           disabled={currentPage === 1}
//           className="p-2 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//         >
//           <ChevronsLeft size={16} />
//         </button>

//         {/* Previous page */}
//         <button
//           onClick={() => onPageChange(currentPage - 1)}
//           disabled={currentPage === 1}
//           className="p-2 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//         >
//           <ChevronLeft size={16} />
//         </button>

//         {/* Page numbers */}
//         {pages.map(page => (
//           <button
//             key={page}
//             onClick={() => onPageChange(page)}
//             className={`min-w-[2.5rem] px-3 py-2 text-sm font-medium rounded-lg border transition-all duration-200 ${
//               currentPage === page
//                 ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
//                 : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
//             }`}
//           >
//             {page}
//           </button>
//         ))}

//         {/* Next page */}
//         <button
//           onClick={() => onPageChange(currentPage + 1)}
//           disabled={currentPage === totalPages}
//           className="p-2 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//         >
//           <ChevronRight size={16} />
//         </button>

//         {/* Last page */}
//         <button
//           onClick={() => onPageChange(totalPages)}
//           disabled={currentPage === totalPages}
//           className="p-2 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//         >
//           <ChevronsRight size={16} />
//         </button>
//       </div>
//     </div>
//   );
// };

// // Upload Logs Component
// const UploadLogsModal = ({ isOpen, onClose, uploadData }) => {
//   if (!isOpen) return null;

//   const logs = [
//     { id: 1, timestamp: '2024-01-15 10:30:23', action: 'File validated', status: 'success' },
//     { id: 2, timestamp: '2024-01-15 10:30:25', action: 'Data processing started', status: 'success' },
//     { id: 3, timestamp: '2024-01-15 10:31:10', action: '3 duplicate records found', status: 'warning' },
//     { id: 4, timestamp: '2024-01-15 10:31:45', action: 'Data import completed', status: 'success' },
//     { id: 5, timestamp: '2024-01-15 10:31:46', action: '1564 records imported successfully', status: 'success' }
//   ];

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
//         <div className="flex items-center justify-between p-6 border-b border-gray-200">
//           <div>
//             <h3 className="text-lg font-semibold text-gray-900">Upload Logs</h3>
//             <p className="text-sm text-gray-600 mt-1">{uploadData?.fileName || 'Upload details'}</p>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
//           >
//             <Trash2 size={20} className="text-gray-400" />
//           </button>
//         </div>
        
//         <div className="p-6 overflow-y-auto">
//           <div className="space-y-4">
//             {logs.map((log) => (
//               <div key={log.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
//                 <div className={`w-2 h-2 rounded-full mt-2 ${
//                   log.status === 'success' ? 'bg-green-500' : 
//                   log.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
//                 }`} />
//                 <div className="flex-1">
//                   <p className="text-sm text-gray-900">{log.action}</p>
//                   <p className="text-xs text-gray-500 mt-1">{log.timestamp}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
        
//         <div className="flex justify-end p-6 border-t border-gray-200">
//           <button
//             onClick={onClose}
//             className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Data Upload Component with Insert and Update modes
// const DataUploadSection = ({ type, onUploadComplete }) => {
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const [isUploading, setIsUploading] = useState(false);
//   const [validationResult, setValidationResult] = useState(null);
//   const [duplicateStrategy, setDuplicateStrategy] = useState('skip');
//   const [operationType, setOperationType] = useState('insert'); // 'insert' or 'update'

//   const handleFileSelect = (file) => {
//     setSelectedFile(file);
//     setValidationResult(null);
    
//     // Simulate file validation
//     setTimeout(() => {
//       setValidationResult({
//         isValid: true,
//         errors: [],
//         warnings: operationType === 'insert' 
//           ? ['3 rows have missing email addresses'] 
//           : ['2 records will be updated with new information'],
//         totalRows: 1567,
//         validRows: 1564,
//         duplicateRows: operationType === 'insert' ? 23 : 0,
//         updateRows: operationType === 'update' ? 45 : 0,
//         previewData: Array(5).fill().map((_, i) => ({
//           id: i + 1,
//           ...(type === 'companies' ? {
//             name: `Company ${i + 1}`,
//             industry: 'Technology',
//             employeeCount: Math.floor(Math.random() * 1000) + 50,
//             revenue: Math.floor(Math.random() * 10000000) + 1000000,
//             website: `https://company${i + 1}.com`
//           } : {
//             firstName: `John`,
//             lastName: `Doe ${i + 1}`,
//             position: 'Manager',
//             company: `Company ${i + 1}`,
//             email: `john.doe${i + 1}@company.com`,
//             phone: `+1-555-01${i.toString().padStart(2, '0')}`
//           })
//         }))
//       });
//     }, 1500);
//   };

//   const handleUpload = async () => {
//     if (!selectedFile || !validationResult?.isValid) return;

//     setIsUploading(true);
//     setUploadProgress(0);

//     // Simulate upload progress
//     const progressInterval = setInterval(() => {
//       setUploadProgress(prev => {
//         if (prev >= 100) {
//           clearInterval(progressInterval);
//           setIsUploading(false);
//           onUploadComplete?.();
//           return 100;
//         }
//         return prev + 10;
//       });
//     }, 300);
//   };

//   return (
//     <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-xl transition-all duration-300">
//       <div className="flex items-center justify-between mb-6">
//         <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
//           <Upload size={20} />
//           {operationType === 'insert' ? 'Insert Data' : 'Update Data'} - {type === 'companies' ? 'Companies' : 'Contacts'}
//         </h3>
        
//         {/* Operation Type Toggle */}
//         <div className="flex bg-gray-100 rounded-xl p-1">
//           <button
//             onClick={() => setOperationType('insert')}
//             className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
//               operationType === 'insert'
//                 ? 'bg-white text-blue-600 shadow-sm'
//                 : 'text-gray-600 hover:text-gray-900'
//             }`}
//           >
//             <Database size={16} />
//             Insert Data
//           </button>
//           <button
//             onClick={() => setOperationType('update')}
//             className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
//               operationType === 'update'
//                 ? 'bg-white text-green-600 shadow-sm'
//                 : 'text-gray-600 hover:text-gray-900'
//             }`}
//           >
//             <RefreshCw size={16} />
//             Update Data
//           </button>
//         </div>
//       </div>

//       {/* Operation Description */}
//       <div className={`mb-6 p-4 rounded-xl border ${
//         operationType === 'insert' 
//           ? 'bg-blue-50 border-blue-200' 
//           : 'bg-green-50 border-green-200'
//       }`}>
//         <div className="flex items-start gap-3">
//           <div className={`p-2 rounded-lg ${
//             operationType === 'insert' ? 'bg-blue-100' : 'bg-green-100'
//           }`}>
//             {operationType === 'insert' ? (
//               <Database className="w-5 h-5 text-blue-600" />
//             ) : (
//               <RefreshCw className="w-5 h-5 text-green-600" />
//             )}
//           </div>
//           <div>
//             <h4 className={`font-semibold ${
//               operationType === 'insert' ? 'text-blue-900' : 'text-green-900'
//             }`}>
//               {operationType === 'insert' ? 'Insert New Records' : 'Update Existing Records'}
//             </h4>
//             <p className={`text-sm mt-1 ${
//               operationType === 'insert' ? 'text-blue-700' : 'text-green-700'
//             }`}>
//               {operationType === 'insert' 
//                 ? 'Add new records to the database. Duplicate records will be handled according to your selected strategy.'
//                 : 'Update existing records in the database. Records will be matched based on unique identifiers.'
//               }
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* File Upload Area */}
//       <div className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-200 ${
//         selectedFile 
//           ? operationType === 'insert' ? 'border-green-300 bg-green-50' : 'border-blue-300 bg-blue-50'
//           : 'border-gray-300 hover:border-blue-400 bg-gray-50'
//       }`}>
//         {!selectedFile ? (
//           <div className="space-y-4">
//             {operationType === 'insert' ? (
//               <Upload className="mx-auto h-12 w-12 text-gray-400" />
//             ) : (
//               <RefreshCw className="mx-auto h-12 w-12 text-gray-400" />
//             )}
//             <div>
//               <p className="text-lg font-medium text-gray-900">
//                 {operationType === 'insert' 
//                   ? `Upload ${type === 'companies' ? 'Company' : 'Contact'} Data to Insert`
//                   : `Upload ${type === 'companies' ? 'Company' : 'Contact'} Data to Update`
//                 }
//               </p>
//               <p className="text-sm text-gray-500 mt-1">
//                 {operationType === 'insert'
//                   ? `Supports CSV, XLSX files with ${type === 'companies' ? 'company' : 'contact'} information up to 50MB`
//                   : `Supports CSV, XLSX files with ${type === 'companies' ? 'company' : 'contact'} updates up to 50MB`
//                 }
//               </p>
//             </div>
//             <label className={`inline-flex items-center px-4 py-2 rounded-xl cursor-pointer hover:shadow-lg transition-all duration-300 ${
//               operationType === 'insert'
//                 ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700'
//                 : 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700'
//             }`}>
//               <Upload className="w-4 h-4 mr-2" />
//               Browse Files
//               <input
//                 type="file"
//                 className="hidden"
//                 accept=".csv,.xlsx,.xls"
//                 onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
//               />
//             </label>
//           </div>
//         ) : (
//           <div className="space-y-4">
//             <Check className="mx-auto h-12 w-12 text-green-500" />
//             <div>
//               <p className="text-lg font-medium text-gray-900">{selectedFile.name}</p>
//               <p className="text-sm text-gray-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
//               <p className={`text-sm font-medium mt-1 ${
//                 operationType === 'insert' ? 'text-blue-600' : 'text-green-600'
//               }`}>
//                 {operationType === 'insert' 
//                   ? `${type === 'companies' ? 'Company' : 'Contact'} Data File - Insert Mode`
//                   : `${type === 'companies' ? 'Company' : 'Contact'} Data File - Update Mode`
//                 }
//               </p>
//             </div>
//             <button
//               onClick={() => setSelectedFile(null)}
//               className="text-sm text-red-600 hover:text-red-700"
//             >
//               Choose different file
//             </button>
//           </div>
//         )}
//       </div>

//       {/* File Requirements */}
//       <div className={`mt-4 p-4 rounded-xl border ${
//         operationType === 'insert' ? 'bg-blue-50 border-blue-200' : 'bg-green-50 border-green-200'
//       }`}>
//         <h4 className={`font-medium mb-2 ${
//           operationType === 'insert' ? 'text-blue-900' : 'text-green-900'
//         }`}>
//           File Requirements for {operationType === 'insert' ? 'Inserting' : 'Updating'} {type === 'companies' ? 'Companies' : 'Contacts'}:
//         </h4>
//         <ul className={`text-sm space-y-1 ${
//           operationType === 'insert' ? 'text-blue-800' : 'text-green-800'
//         }`}>
//           {type === 'companies' ? (
//             operationType === 'insert' ? (
//               <>
//                 <li>• Required columns: Company Name, Industry, Website</li>
//                 <li>• Optional columns: Employee Count, Revenue, Contact Email</li>
//                 <li>• Unique identifier: Company Name + Website</li>
//                 <li>• Maximum file size: 50MB • Supported formats: CSV, XLSX</li>
//               </>
//             ) : (
//               <>
//                 <li>• Required columns: Company ID (or Company Name + Website)</li>
//                 <li>• Updateable columns: Industry, Employee Count, Revenue, Contact Email</li>
//                 <li>• Records will be matched by Company ID or unique combination</li>
//                 <li>• Maximum file size: 50MB • Supported formats: CSV, XLSX</li>
//               </>
//             )
//           ) : (
//             operationType === 'insert' ? (
//               <>
//                 <li>• Required columns: First Name, Last Name, Email</li>
//                 <li>• Optional columns: Phone, Company, Position</li>
//                 <li>• Unique identifier: Email address</li>
//                 <li>• Maximum file size: 50MB • Supported formats: CSV, XLSX</li>
//               </>
//             ) : (
//               <>
//                 <li>• Required columns: Contact ID (or Email address)</li>
//                 <li>• Updateable columns: First Name, Last Name, Phone, Company, Position</li>
//                 <li>• Records will be matched by Contact ID or Email address</li>
//                 <li>• Maximum file size: 50MB • Supported formats: CSV, XLSX</li>
//               </>
//             )
//           )}
//         </ul>
//       </div>

//       {validationResult && (
//         <div className="mt-6 space-y-4">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <div className={`bg-gradient-to-br ${colorScheme.info} rounded-xl p-4 border border-blue-200`}>
//               <p className="text-sm text-gray-700 font-medium">Total Rows</p>
//               <p className="text-xl font-bold text-gray-900">{validationResult.totalRows}</p>
//             </div>
//             <div className={`bg-gradient-to-br ${colorScheme.success} rounded-xl p-4 border border-green-200`}>
//               <p className="text-sm text-gray-700 font-medium">
//                 {operationType === 'insert' ? 'Valid Rows' : 'Rows to Update'}
//               </p>
//               <p className="text-xl font-bold text-gray-900">
//                 {operationType === 'insert' ? validationResult.validRows : validationResult.updateRows}
//               </p>
//             </div>
//             <div className={`bg-gradient-to-br ${
//               operationType === 'insert' ? colorScheme.warning : colorScheme.secondary
//             } rounded-xl p-4 border ${
//               operationType === 'insert' ? 'border-yellow-200' : 'border-purple-200'
//             }`}>
//               <p className="text-sm text-gray-700 font-medium">
//                 {operationType === 'insert' ? 'Duplicates Found' : 'Records Matched'}
//               </p>
//               <p className="text-xl font-bold text-gray-900">
//                 {operationType === 'insert' ? validationResult.duplicateRows : validationResult.updateRows}
//               </p>
//             </div>
//           </div>

//           {validationResult.warnings.length > 0 && (
//             <div className={`bg-gradient-to-br ${
//               operationType === 'insert' ? colorScheme.warning : colorScheme.info
//             } border ${
//               operationType === 'insert' ? 'border-yellow-200' : 'border-blue-200'
//             } rounded-xl p-4`}>
//               <div className="flex items-center">
//                 <AlertCircle className={`h-5 w-5 mr-2 ${
//                   operationType === 'insert' ? 'text-yellow-600' : 'text-blue-600'
//                 }`} />
//                 <span className="text-gray-700 font-medium">
//                   {operationType === 'insert' ? 'Validation Warnings' : 'Update Preview'}
//                 </span>
//               </div>
//               <ul className="mt-2 text-sm text-gray-600 list-disc list-inside">
//                 {validationResult.warnings.map((warning, index) => (
//                   <li key={index}>{warning}</li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {operationType === 'insert' && (
//             <div className={`bg-gradient-to-br ${colorScheme.light} rounded-xl p-4 border border-gray-200`}>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Duplicate Handling Strategy</label>
//               <div className="flex space-x-4">
//                 <label className="flex items-center">
//                   <input 
//                     type="radio" 
//                     value="skip" 
//                     checked={duplicateStrategy === 'skip'} 
//                     onChange={(e) => setDuplicateStrategy(e.target.value)} 
//                     className="text-blue-600 focus:ring-blue-500" 
//                   />
//                   <span className="ml-2 text-sm text-gray-700">Skip duplicates</span>
//                 </label>
//                 <label className="flex items-center">
//                   <input 
//                     type="radio" 
//                     value="override" 
//                     checked={duplicateStrategy === 'override'} 
//                     onChange={(e) => setDuplicateStrategy(e.target.value)} 
//                     className="text-blue-600 focus:ring-blue-500" 
//                   />
//                   <span className="ml-2 text-sm text-gray-700">Override duplicates</span>
//                 </label>
//               </div>
//             </div>
//           )}

//           <button
//             onClick={handleUpload}
//             disabled={isUploading || !validationResult?.isValid}
//             className={`w-full text-white py-3 px-4 rounded-xl font-medium disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:scale-105 transform-gpu ${
//               operationType === 'insert'
//                 ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700'
//                 : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700'
//             }`}
//           >
//             {isUploading 
//               ? `${operationType === 'insert' ? 'Inserting' : 'Updating'} ${type}... ${uploadProgress}%` 
//               : `${operationType === 'insert' ? 'Insert' : 'Update'} ${type === 'companies' ? 'Companies' : 'Contacts'}`
//             }
//           </button>

//           {isUploading && (
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div 
//                 className={`h-2 rounded-full transition-all duration-300 ${
//                   operationType === 'insert'
//                     ? 'bg-gradient-to-r from-blue-500 to-blue-600'
//                     : 'bg-gradient-to-r from-green-500 to-green-600'
//                 }`} 
//                 style={{ width: `${uploadProgress}%` }}
//               ></div>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// const AdminDashboard = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const selectedPortal = localStorage.getItem('selected_portal');

//   const [activeTab, setActiveTab] = useState('companies');
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedType, setSelectedType] = useState('all');
//   const [selectedStatus, setSelectedStatus] = useState('all');
//   const [logsModalOpen, setLogsModalOpen] = useState(false);
//   const [selectedUpload, setSelectedUpload] = useState(null);
  
//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(5);

//   // Sample data for upload history
//   const [uploadHistory, setUploadHistory] = useState([
//     {
//       id: 1,
//       fileName: 'companies_q1_2024.csv',
//       type: 'company',
//       records: 1567,
//       status: 'completed',
//       date: '2024-01-15 10:30:45',
//       uploadedBy: 'John Smith',
//       fileSize: '2.4 MB',
//       validRecords: 1564,
//       duplicateRecords: 3,
//       duration: '45s'
//     },
//     {
//       id: 2,
//       fileName: 'contacts_january.csv',
//       type: 'contact',
//       records: 2345,
//       status: 'completed',
//       date: '2024-01-14 14:22:18',
//       uploadedBy: 'Sarah Johnson',
//       fileSize: '3.1 MB',
//       validRecords: 2310,
//       duplicateRecords: 35,
//       duration: '1m 23s'
//     },
//     {
//       id: 3,
//       fileName: 'company_updates.xlsx',
//       type: 'company',
//       records: 450,
//       status: 'processing',
//       date: '2024-01-15 09:15:33',
//       uploadedBy: 'Mike Chen',
//       fileSize: '1.2 MB',
//       validRecords: 445,
//       duplicateRecords: 5,
//       duration: 'Processing...'
//     },
//     {
//       id: 4,
//       fileName: 'new_contacts.csv',
//       type: 'contact',
//       records: 1200,
//       status: 'failed',
//       date: '2024-01-13 16:45:12',
//       uploadedBy: 'Emily Davis',
//       fileSize: '2.8 MB',
//       validRecords: 0,
//       duplicateRecords: 0,
//       error: 'Invalid file format',
//       duration: '12s'
//     },
//     {
//       id: 5,
//       fileName: 'enterprise_companies.csv',
//       type: 'company',
//       records: 890,
//       status: 'completed',
//       date: '2024-01-12 11:30:22',
//       uploadedBy: 'Alex Wilson',
//       fileSize: '1.9 MB',
//       validRecords: 890,
//       duplicateRecords: 0,
//       duration: '28s'
//     },
//     {
//       id: 6,
//       fileName: 'global_contacts_update.csv',
//       type: 'contact',
//       records: 5678,
//       status: 'completed',
//       date: '2024-01-11 08:15:09',
//       uploadedBy: 'Maria Garcia',
//       fileSize: '4.2 MB',
//       validRecords: 5645,
//       duplicateRecords: 33,
//       duration: '2m 15s'
//     },
//     {
//       id: 7,
//       fileName: 'startup_companies.xlsx',
//       type: 'company',
//       records: 234,
//       status: 'completed',
//       date: '2024-01-10 15:40:33',
//       uploadedBy: 'David Kim',
//       fileSize: '0.8 MB',
//       validRecords: 234,
//       duplicateRecords: 0,
//       duration: '18s'
//     }
//   ]);

//   // Dashboard stats data with unified colors
//   const dashboardStats = [
//     { 
//       label: 'Total Companies', 
//       value: '12,458', 
//       icon: Building, 
//       change: '+12%', 
//       description: 'Registered companies',
//       gradient: colorScheme.primary
//     },
//     { 
//       label: 'Total Contacts', 
//       value: '89,234', 
//       icon: Users, 
//       change: '+8%', 
//       description: 'Individual contacts',
//       gradient: colorScheme.secondary
//     },
//     { 
//       label: 'Active Records', 
//       value: '98,456', 
//       icon: Check, 
//       change: '+15%', 
//       description: 'Verified data',
//       gradient: colorScheme.success
//     },
//     { 
//       label: 'Data Quality', 
//       value: '96.7%', 
//       icon: TrendingUp, 
//       change: '+2.3%', 
//       description: 'Accuracy score',
//       gradient: colorScheme.info
//     }
//   ];

//   // Handle download
//   const handleDownload = (upload) => {
//     // Simulate download
//     console.log('Downloading:', upload.fileName);
//     // In real implementation, this would trigger file download
//   };

//   // Handle view logs
//   const handleViewLogs = (upload) => {
//     setSelectedUpload(upload);
//     setLogsModalOpen(true);
//   };

//   // Filter uploads based on search and filters
//   const filteredUploads = uploadHistory.filter(upload => {
//     const matchesSearch = upload.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
//                          upload.uploadedBy.toLowerCase().includes(searchQuery.toLowerCase());
//     const matchesType = selectedType === 'all' || upload.type === selectedType;
//     const matchesStatus = selectedStatus === 'all' || upload.status === selectedStatus;
    
//     return matchesSearch && matchesType && matchesStatus;
//   });

//   // Pagination calculations
//   const totalItems = filteredUploads.length;
//   const totalPages = Math.ceil(totalItems / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const currentItems = filteredUploads.slice(startIndex, startIndex + itemsPerPage);

//   // Reset to first page when filters change
//   React.useEffect(() => {
//     setCurrentPage(1);
//   }, [searchQuery, selectedType, selectedStatus]);

//   // Enhanced table row with better styling
//   const TableRow = ({ upload }) => (
//     <tr className="group hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-25 transition-all duration-200 border-b border-gray-100 last:border-b-0">
//       <td className="py-4 px-4">
//         <div className="flex items-center space-x-3">
//           <div className={`p-2 rounded-lg ${
//             upload.type === 'company' ? 'bg-blue-100' : 'bg-purple-100'
//           }`}>
//             {upload.type === 'company' ? (
//               <Building size={16} className="text-blue-600" />
//             ) : (
//               <User size={16} className="text-purple-600" />
//             )}
//           </div>
//           <div>
//             <p className="font-medium text-gray-900 group-hover:text-blue-900 transition-colors">
//               {upload.fileName}
//             </p>
//             <div className="flex items-center gap-2 mt-1">
//               <p className="text-xs text-gray-500">{upload.fileSize}</p>
//               <span className="text-gray-300">•</span>
//               <div className="flex items-center gap-1">
//                 <Clock size={12} className="text-gray-400" />
//                 <p className="text-xs text-gray-500">{upload.duration}</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </td>
//       <td className="py-4 px-4">
//         <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
//           upload.type === 'company' 
//             ? 'bg-blue-100 text-blue-800 border border-blue-200' 
//             : 'bg-purple-100 text-purple-800 border border-purple-200'
//         }`}>
//           {upload.type === 'company' ? 'Companies' : 'Contacts'}
//         </span>
//       </td>
//       <td className="py-4 px-4">
//         <div>
//           <p className="text-sm font-medium text-gray-900">{upload.records.toLocaleString()}</p>
//           <div className="flex items-center gap-2 mt-1">
//             <div className="flex items-center gap-1">
//               <Check size={12} className="text-green-500" />
//               <p className="text-xs text-gray-500">{upload.validRecords} valid</p>
//             </div>
//             {upload.duplicateRecords > 0 && (
//               <>
//                 <span className="text-gray-300">•</span>
//                 <div className="flex items-center gap-1">
//                   <AlertCircle size={12} className="text-yellow-500" />
//                   <p className="text-xs text-gray-500">{upload.duplicateRecords} dupes</p>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       </td>
//       <td className="py-4 px-4">
//         <div className="flex flex-col gap-1">
//           <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
//             upload.status === 'completed' 
//               ? 'bg-green-100 text-green-800 border border-green-200'
//               : upload.status === 'processing'
//               ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
//               : 'bg-red-100 text-red-800 border border-red-200'
//           }`}>
//             {upload.status === 'completed' && <Check size={12} className="mr-1" />}
//             {upload.status === 'processing' && <RefreshCw size={12} className="mr-1 animate-spin" />}
//             {upload.status === 'failed' && <AlertCircle size={12} className="mr-1" />}
//             {upload.status.charAt(0).toUpperCase() + upload.status.slice(1)}
//           </span>
//           {upload.error && (
//             <p className="text-xs text-red-600 truncate max-w-[120px]" title={upload.error}>
//               {upload.error}
//             </p>
//           )}
//         </div>
//       </td>
//       <td className="py-4 px-4">
//         <div>
//           <p className="text-sm font-medium text-gray-900">
//             {new Date(upload.date).toLocaleDateString()}
//           </p>
//           <p className="text-xs text-gray-500">
//             {new Date(upload.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
//           </p>
//         </div>
//       </td>
//       <td className="py-4 px-4">
//         <div className="flex items-center gap-2">
//           <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-medium">
//             {upload.uploadedBy.split(' ').map(n => n[0]).join('')}
//           </div>
//           <p className="text-sm text-gray-900">{upload.uploadedBy}</p>
//         </div>
//       </td>
//       <td className="py-4 px-4">
//         <div className="flex items-center space-x-1">
//           <button
//             onClick={() => handleDownload(upload)}
//             className="p-2 hover:bg-blue-50 rounded-lg transition-all duration-200 text-blue-600 hover:scale-110 hover:shadow-sm group/action"
//             title="Download file"
//           >
//             <DownloadCloud size={16} />
//           </button>
//           <button
//             onClick={() => handleViewLogs(upload)}
//             className="p-2 hover:bg-gray-50 rounded-lg transition-all duration-200 text-gray-600 hover:scale-110 hover:shadow-sm group/action"
//             title="View logs"
//           >
//             <History size={16} />
//           </button>
//           <button 
//             className="p-2 hover:bg-red-50 rounded-lg transition-all duration-200 text-red-600 hover:scale-110 hover:shadow-sm group/action" 
//             title="Delete upload"
//           >
//             <Trash2 size={16} />
//           </button>
//           <button className="p-2 hover:bg-gray-50 rounded-lg transition-all duration-200 text-gray-600 hover:scale-110 hover:shadow-sm group/action">
//             <MoreHorizontal size={16} />
//           </button>
//         </div>
//       </td>
//     </tr>
//   );

//   // Render Recent Uploads Section with Enhanced Table and Pagination
//   const renderRecentUploadsSection = () => (
//     <div className="space-y-6">
//       {/* Stats Overview */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//         <div className={`bg-gradient-to-br ${colorScheme.primary} rounded-xl p-4 border border-blue-200`}>
//           <p className="text-sm text-gray-700 font-medium">Total Uploads</p>
//           <p className="text-xl font-bold text-gray-900">{uploadHistory.length}</p>
//           <p className="text-xs text-gray-600 mt-1">This month</p>
//         </div>
//         <div className={`bg-gradient-to-br ${colorScheme.success} rounded-xl p-4 border border-green-200`}>
//           <p className="text-sm text-gray-700 font-medium">Successful</p>
//           <p className="text-xl font-bold text-gray-900">
//             {uploadHistory.filter(u => u.status === 'completed').length}
//           </p>
//           <p className="text-xs text-gray-600 mt-1">Uploads</p>
//         </div>
//         <div className={`bg-gradient-to-br ${colorScheme.secondary} rounded-xl p-4 border border-purple-200`}>
//           <p className="text-sm text-gray-700 font-medium">Total Records</p>
//           <p className="text-xl font-bold text-gray-900">
//             {uploadHistory.reduce((sum, upload) => sum + upload.records, 0).toLocaleString()}
//           </p>
//           <p className="text-xs text-gray-600 mt-1">Imported</p>
//         </div>
//         <div className={`bg-gradient-to-br ${colorScheme.info} rounded-xl p-4 border border-cyan-200`}>
//           <p className="text-sm text-gray-700 font-medium">Success Rate</p>
//           <p className="text-xl font-bold text-gray-900">98.5%</p>
//           <p className="text-xs text-gray-600 mt-1">Upload success</p>
//         </div>
//       </div>

//       {/* Upload History Table */}
//       <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300">
//         <div className="flex flex-col lg:flex-row lg:items-center justify-between p-6 border-b border-gray-200">
//           <div>
//             <h3 className="text-lg font-semibold text-gray-900">Recent Uploads</h3>
//             <p className="text-sm text-gray-600 mt-1">Manage and monitor your data uploads</p>
//           </div>
          
//           <div className="flex flex-col sm:flex-row gap-3 mt-4 lg:mt-0">
//             {/* Search */}
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
//               <input
//                 type="text"
//                 placeholder="Search uploads..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
//               />
//             </div>
            
//             {/* Filters */}
//             <div className="flex gap-2">
//               <select 
//                 value={selectedType}
//                 onChange={(e) => setSelectedType(e.target.value)}
//                 className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
//               >
//                 <option value="all">All Types</option>
//                 <option value="company">Companies</option>
//                 <option value="contact">Contacts</option>
//               </select>
              
//               <select 
//                 value={selectedStatus}
//                 onChange={(e) => setSelectedStatus(e.target.value)}
//                 className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
//               >
//                 <option value="all">All Status</option>
//                 <option value="completed">Completed</option>
//                 <option value="processing">Processing</option>
//                 <option value="failed">Failed</option>
//               </select>
//             </div>
//           </div>
//         </div>

//         {/* Table Container */}
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr className="bg-gray-50 border-b border-gray-200">
//                 <th className="text-left py-4 px-4 text-sm font-semibold text-gray-900 uppercase tracking-wider">
//                   File Details
//                 </th>
//                 <th className="text-left py-4 px-4 text-sm font-semibold text-gray-900 uppercase tracking-wider">
//                   Type
//                 </th>
//                 <th className="text-left py-4 px-4 text-sm font-semibold text-gray-900 uppercase tracking-wider">
//                   Records
//                 </th>
//                 <th className="text-left py-4 px-4 text-sm font-semibold text-gray-900 uppercase tracking-wider">
//                   Status
//                 </th>
//                 <th className="text-left py-4 px-4 text-sm font-semibold text-gray-900 uppercase tracking-wider">
//                   Date & Time
//                 </th>
//                 <th className="text-left py-4 px-4 text-sm font-semibold text-gray-900 uppercase tracking-wider">
//                   Uploaded By
//                 </th>
//                 <th className="text-left py-4 px-4 text-sm font-semibold text-gray-900 uppercase tracking-wider">
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {currentItems.map((upload) => (
//                 <TableRow key={upload.id} upload={upload} />
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Empty State */}
//         {filteredUploads.length === 0 && (
//           <div className="text-center py-12">
//             <FileText className="mx-auto h-12 w-12 text-gray-400" />
//             <h3 className="mt-4 text-lg font-medium text-gray-900">No uploads found</h3>
//             <p className="mt-2 text-sm text-gray-500">
//               No uploads match your current search and filters.
//             </p>
//           </div>
//         )}

//         {/* Pagination */}
//         {filteredUploads.length > 0 && (
//           <Pagination
//             currentPage={currentPage}
//             totalPages={totalPages}
//             onPageChange={setCurrentPage}
//             totalItems={totalItems}
//             itemsPerPage={itemsPerPage}
//             onItemsPerPageChange={(newItemsPerPage) => {
//               setItemsPerPage(newItemsPerPage);
//               setCurrentPage(1);
//             }}
//           />
//         )}
//       </div>

//       {/* Upload Logs Modal */}
//       <UploadLogsModal 
//         isOpen={logsModalOpen}
//         onClose={() => setLogsModalOpen(false)}
//         uploadData={selectedUpload}
//       />
//     </div>
//   );

//   // Rest of the component remains the same...
//   // [Previous code for other sections remains unchanged]

//   // Update activeNavItem to include all sections
//   const activeNavItem = [
//     { id: 'companies', label: 'Companies', description: 'Manage company data and uploads' },
//     { id: 'contacts', label: 'Contacts', description: 'Manage contact data and uploads' },
//     { id: 'saved-search', label: 'Saved Search', description: 'Search and filter saved data' },
//     { id: 'recent-uploads', label: 'Recent Uploads', description: 'View recent upload history' },
//     { id: 'analytics', label: 'Analytics', description: 'View system analytics and reports' },
//     { id: 'settings', label: 'Settings', description: 'Configure system settings' }
//   ].find(item => item.id === activeTab);

//   const Header = () => (
//     <header className="bg-white border-b border-gray-200 sticky top-0 z-30 backdrop-blur-sm bg-white/95">
//       <div className="flex items-center justify-between px-4 py-2 lg:px-6 lg:py-3">
//         <div className="flex items-center gap-4">
//           <button 
//             onClick={() => setIsSidebarOpen(true)}
//             className="lg:hidden p-2 hover:bg-gray-100 rounded-xl hover:scale-105 transition-all duration-200"
//           >
//             <Menu size={20} />
//           </button>
//           <h1 className="text-2xl font-bold text-gray-900">
//             {activeNavItem?.label || "Admin Dashboard"}
//           </h1>
//           <p className="text-gray-600 hidden lg:block">{activeNavItem?.description}</p>
//         </div>
        
//         <div className="flex items-center gap-3">
//           <div className="relative">
//             <button 
//               onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
//               className="p-2 hover:bg-gray-100 rounded-xl relative hover:scale-105 transition-all duration-200"
//             >
//               <Bell size={20} />
//               <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
//             </button>
//           </div>

//           <div className="text-sm text-gray-700 bg-gray-100 px-3 py-1 rounded-lg">
//             <span className="font-medium">Portal:</span> {selectedPortal}
//           </div>

//           <button
//             onClick={() => navigate('/portal-select')}
//             className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2.5 rounded-xl hover:from-blue-600 hover:to-blue-700 hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-2"
//           >
//             <Globe size={18} />
//             Switch Portal
//           </button>
//         </div>
//       </div>
//     </header>
//   );

//   return (
//     <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
//       <SidebarAdmin 
//         activeTab={activeTab}
//         setActiveTab={setActiveTab}
//         isSidebarOpen={isSidebarOpen}
//         setIsSidebarOpen={setIsSidebarOpen}
//       />
      
//       <main className="flex-1 lg:ml-0 min-w-0">
//         <Header />
//         <div className="p-4 lg:p-6">
//           {/* Stats Section - Show on all pages except analytics */}
//           {activeTab !== 'analytics' && (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//               {dashboardStats.map((stat, index) => {
//                 const IconComponent = stat.icon;
//                 return (
//                   <StatCard 
//                     key={index}
//                     icon={IconComponent}
//                     title={stat.label}
//                     value={stat.value}
//                     subtitle={stat.description}
//                     trend={stat.change}
//                     gradient={stat.gradient}
//                   />
//                 );
//               })}
//             </div>
//           )}

//           {/* Main Content */}
//           <main>
//             {activeTab === 'companies' && (
//               <div className="space-y-6">
//                 {/* Stats Overview */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//                   <div className={`bg-gradient-to-br ${colorScheme.primary} rounded-xl p-4 border border-blue-200`}>
//                     <p className="text-sm text-gray-700 font-medium">Total Companies</p>
//                     <p className="text-xl font-bold text-gray-900">12,458</p>
//                     <p className="text-xs text-gray-600 mt-1">+245 this month</p>
//                   </div>
//                   <div className={`bg-gradient-to-br ${colorScheme.secondary} rounded-xl p-4 border border-purple-200`}>
//                     <p className="text-sm text-gray-700 font-medium">Active Companies</p>
//                     <p className="text-xl font-bold text-gray-900">10,234</p>
//                     <p className="text-xs text-gray-600 mt-1">82% active rate</p>
//                   </div>
//                   <div className={`bg-gradient-to-br ${colorScheme.success} rounded-xl p-4 border border-green-200`}>
//                     <p className="text-sm text-gray-700 font-medium">Verified Data</p>
//                     <p className="text-xl font-bold text-gray-900">92%</p>
//                     <p className="text-xs text-gray-600 mt-1">+5% from last month</p>
//                   </div>
//                   <div className={`bg-gradient-to-br ${colorScheme.info} rounded-xl p-4 border border-cyan-200`}>
//                     <p className="text-sm text-gray-700 font-medium">Industries</p>
//                     <p className="text-xl font-bold text-gray-900">24</p>
//                     <p className="text-xs text-gray-600 mt-1">Different sectors</p>
//                   </div>
//                 </div>

//                 {/* Upload Companies Section */}
//                 <DataUploadSection 
//                   type="companies"
//                   onUploadComplete={() => {
//                     console.log('Companies upload completed');
//                   }}
//                 />
//               </div>
//             )}
//             {activeTab === 'contacts' && (
//               <div className="space-y-6">
//                 {/* Stats Overview */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//                   <div className={`bg-gradient-to-br ${colorScheme.primary} rounded-xl p-4 border border-blue-200`}>
//                     <p className="text-sm text-gray-700 font-medium">Total Contacts</p>
//                     <p className="text-xl font-bold text-gray-900">89,234</p>
//                     <p className="text-xs text-gray-600 mt-1">+1,234 this month</p>
//                   </div>
//                   <div className={`bg-gradient-to-br ${colorScheme.secondary} rounded-xl p-4 border border-purple-200`}>
//                     <p className="text-sm text-gray-700 font-medium">Verified Contacts</p>
//                     <p className="text-xl font-bold text-gray-900">78,456</p>
//                     <p className="text-xs text-gray-600 mt-1">88% verified rate</p>
//                   </div>
//                   <div className={`bg-gradient-to-br ${colorScheme.success} rounded-xl p-4 border border-green-200`}>
//                     <p className="text-sm text-gray-700 font-medium">Active Contacts</p>
//                     <p className="text-xl font-bold text-gray-900">85,123</p>
//                     <p className="text-xs text-gray-600 mt-1">95% active rate</p>
//                   </div>
//                   <div className={`bg-gradient-to-br ${colorScheme.info} rounded-xl p-4 border border-cyan-200`}>
//                     <p className="text-sm text-gray-700 font-medium">Companies</p>
//                     <p className="text-xl font-bold text-gray-900">12.4K</p>
//                     <p className="text-xs text-gray-600 mt-1">Associated companies</p>
//                   </div>
//                 </div>

//                 {/* Upload Contacts Section */}
//                 <DataUploadSection 
//                   type="contacts"
//                   onUploadComplete={() => {
//                     console.log('Contacts upload completed');
//                   }}
//                 />
//               </div>
//             )}
//             {activeTab === 'saved-search' && (
//               <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-4">Saved Search</h3>
//                 <p className="text-gray-600">Advanced search and filter functionality coming soon...</p>
//               </div>
//             )}
//             {activeTab === 'recent-uploads' && renderRecentUploadsSection()}
//             {activeTab === 'analytics' && (
//               <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-4">Analytics</h3>
//                 <p className="text-gray-600">Advanced analytics and reporting coming soon...</p>
//               </div>
//             )}
//             {activeTab === 'settings' && (
//               <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-4">System Settings</h3>
//                 <p className="text-gray-600">System configuration and settings interface coming soon...</p>
//               </div>
//             )}
//           </main>
//         </div>
//       </main>

//       {/* Overlay for mobile sidebar */}
//       {isSidebarOpen && (
//         <div 
//           className="fixed inset-0 z-30 bg-black bg-opacity-50 lg:hidden"
//           onClick={() => setIsSidebarOpen(false)}
//         />
//       )}
//     </div>
//   );
// };

// export default AdminDashboard;



import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Check, 
  AlertCircle, 
  Download, 
  Users, 
  Building, 
  BarChart3, 
  Settings, 
  Bell,
  Globe,
  Menu,
  TrendingUp,
  Activity,
  PieChart,
  Target,
  Zap,
  Clock,
  Smile,
  Search,
  Filter,
  Upload,
  Edit,
  Plus,
  Eye,
  Trash2,
  MoreHorizontal,
  Mail,
  Phone,
  MapPin,
  Database,
  RefreshCw,
  FileText,
  Calendar,
  User,
  DownloadCloud,
  History,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight
} from 'lucide-react';
import SidebarAdmin from './SidebarAdmin';
import { adminServices } from '../services/admin';

// Unified light color scheme
const colorScheme = {
  primary: 'from-blue-100 to-blue-200',
  secondary: 'from-purple-100 to-purple-200',
  success: 'from-green-100 to-green-200',
  warning: 'from-yellow-100 to-yellow-200',
  info: 'from-cyan-100 to-cyan-200',
  light: 'from-gray-100 to-gray-200'
};

const StatCard = ({ icon: Icon, title, value, subtitle, trend, gradient }) => (
  <div className={`bg-gradient-to-br ${gradient} p-4 rounded-2xl shadow-lg border border-white border-opacity-50 backdrop-blur-sm hover:scale-105 transition-transform duration-300 transform-gpu hover:shadow-2xl hover:z-10 relative`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-700 text-sm font-medium">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        {subtitle && <p className="text-gray-600 text-xs mt-1">{subtitle}</p>}
        {trend && (
          <div className="flex items-center gap-1 mt-1">
            <TrendingUp size={12} className="text-gray-700" />
            <p className="text-gray-700 text-xs font-medium">{trend}</p>
          </div>
        )}
      </div>
      <div className="p-2 rounded-2xl bg-white bg-opacity-50">
        <Icon size={24} className="text-gray-700" />
      </div>
    </div>
  </div>
);

// Enhanced Pagination Component
const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  totalItems, 
  itemsPerPage,
  onItemsPerPageChange 
}) => {
  const pages = [];
  const maxVisiblePages = 5;
  
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
  
  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
      {/* Items per page selector */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-700">Show</span>
        <select
          value={itemsPerPage}
          onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
          className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
        </select>
        <span className="text-sm text-gray-700">per page</span>
      </div>

      {/* Page info */}
      <div className="text-sm text-gray-700">
        Showing <span className="font-semibold">{startItem}-{endItem}</span> of{' '}
        <span className="font-semibold">{totalItems.toLocaleString()}</span> results
      </div>

      {/* Pagination controls */}
      <div className="flex items-center gap-1">
        {/* First page */}
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronsLeft size={16} />
        </button>

        {/* Previous page */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={16} />
        </button>

        {/* Page numbers */}
        {pages.map(page => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`min-w-[2.5rem] px-3 py-2 text-sm font-medium rounded-lg border transition-all duration-200 ${
              currentPage === page
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            {page}
          </button>
        ))}

        {/* Next page */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight size={16} />
        </button>

        {/* Last page */}
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronsRight size={16} />
        </button>
      </div>
    </div>
  );
};

// Upload Logs Component
const UploadLogsModal = ({ isOpen, onClose, uploadData }) => {
  if (!isOpen) return null;

  const logs = [
    { id: 1, timestamp: '2024-01-15 10:30:23', action: 'File validated', status: 'success' },
    { id: 2, timestamp: '2024-01-15 10:30:25', action: 'Data processing started', status: 'success' },
    { id: 3, timestamp: '2024-01-15 10:31:10', action: '3 duplicate records found', status: 'warning' },
    { id: 4, timestamp: '2024-01-15 10:31:45', action: 'Data import completed', status: 'success' },
    { id: 5, timestamp: '2024-01-15 10:31:46', action: '1564 records imported successfully', status: 'success' }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Upload Logs</h3>
            <p className="text-sm text-gray-600 mt-1">{uploadData?.fileName || 'Upload details'}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Trash2 size={20} className="text-gray-400" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto">
          <div className="space-y-4">
            {logs.map((log) => (
              <div key={log.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  log.status === 'success' ? 'bg-green-500' : 
                  log.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{log.action}</p>
                  <p className="text-xs text-gray-500 mt-1">{log.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex justify-end p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

// Data Upload Component with Insert and Update modes
const DataUploadSection = ({ type, onUploadComplete }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [validationResult, setValidationResult] = useState(null);
  const [duplicateStrategy, setDuplicateStrategy] = useState('skip');
  const [operationType, setOperationType] = useState('insert');
  const [uploadError, setUploadError] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState(null);

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setValidationResult(null);
    setUploadError(null);
    setUploadSuccess(null);
    
    // Simulate file validation
    setTimeout(() => {
      setValidationResult({
        isValid: true,
        errors: [],
        warnings: operationType === 'insert' 
          ? ['3 rows have missing email addresses'] 
          : ['2 records will be updated with new information'],
        totalRows: 1567,
        validRows: 1564,
        duplicateRows: operationType === 'insert' ? 23 : 0,
        updateRows: operationType === 'update' ? 45 : 0,
        previewData: Array(5).fill().map((_, i) => ({
          id: i + 1,
          ...(type === 'companies' ? {
            name: `Company ${i + 1}`,
            industry: 'Technology',
            employeeCount: Math.floor(Math.random() * 1000) + 50,
            revenue: Math.floor(Math.random() * 10000000) + 1000000,
            website: `https://company${i + 1}.com`
          } : {
            firstName: `John`,
            lastName: `Doe ${i + 1}`,
            position: 'Manager',
            company: `Company ${i + 1}`,
            email: `john.doe${i + 1}@company.com`,
            phone: `+1-555-01${i.toString().padStart(2, '0')}`
          })
        }))
      });
    }, 1500);
  };

  const handleUpload = async () => {
    if (!selectedFile || !validationResult?.isValid) return;

    setIsUploading(true);
    setUploadProgress(0);
    setUploadError(null);
    setUploadSuccess(null);

    try {
      let response;
      
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) { // Stop at 90% to wait for API response
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 300);

      // Call the appropriate API based on type
      if (type === 'companies') {
        response = await adminServices.uploadCompanies(selectedFile);
      } else {
        response = await adminServices.uploadContacts(selectedFile);
      }

      clearInterval(progressInterval);
      setUploadProgress(100);
      
      // Handle successful upload
      setUploadSuccess({
        message: `${type === 'companies' ? 'Companies' : 'Contacts'} uploaded successfully!`,
        details: response.data || response
      });

      // Reset form after successful upload
      setTimeout(() => {
        setSelectedFile(null);
        setValidationResult(null);
        setIsUploading(false);
        setUploadProgress(0);
        onUploadComplete?.();
      }, 2000);

    } catch (error) {
      setUploadError({
        message: `Failed to upload ${type === 'companies' ? 'companies' : 'contacts'}`,
        details: error.response?.data?.message || error.message || 'Unknown error occurred'
      });
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Upload size={20} />
          {operationType === 'insert' ? 'Insert Data' : 'Update Data'} - {type === 'companies' ? 'Companies' : 'Contacts'}
        </h3>
        
        {/* Operation Type Toggle */}
        <div className="flex bg-gray-100 rounded-xl p-1">
          <button
            onClick={() => setOperationType('insert')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              operationType === 'insert'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Database size={16} />
            Insert Data
          </button>
          <button
            onClick={() => setOperationType('update')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              operationType === 'update'
                ? 'bg-white text-green-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <RefreshCw size={16} />
            Update Data
          </button>
        </div>
      </div>

      {/* Operation Description */}
      <div className={`mb-6 p-4 rounded-xl border ${
        operationType === 'insert' 
          ? 'bg-blue-50 border-blue-200' 
          : 'bg-green-50 border-green-200'
      }`}>
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-lg ${
            operationType === 'insert' ? 'bg-blue-100' : 'bg-green-100'
          }`}>
            {operationType === 'insert' ? (
              <Database className="w-5 h-5 text-blue-600" />
            ) : (
              <RefreshCw className="w-5 h-5 text-green-600" />
            )}
          </div>
          <div>
            <h4 className={`font-semibold ${
              operationType === 'insert' ? 'text-blue-900' : 'text-green-900'
            }`}>
              {operationType === 'insert' ? 'Insert New Records' : 'Update Existing Records'}
            </h4>
            <p className={`text-sm mt-1 ${
              operationType === 'insert' ? 'text-blue-700' : 'text-green-700'
            }`}>
              {operationType === 'insert' 
                ? 'Add new records to the database. Duplicate records will be handled according to your selected strategy.'
                : 'Update existing records in the database. Records will be matched based on unique identifiers.'
              }
            </p>
          </div>
        </div>
      </div>

      {/* File Upload Area */}
      <div className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-200 ${
        selectedFile 
          ? operationType === 'insert' ? 'border-green-300 bg-green-50' : 'border-blue-300 bg-blue-50'
          : 'border-gray-300 hover:border-blue-400 bg-gray-50'
      }`}>
        {!selectedFile ? (
          <div className="space-y-4">
            {operationType === 'insert' ? (
              <Upload className="mx-auto h-12 w-12 text-gray-400" />
            ) : (
              <RefreshCw className="mx-auto h-12 w-12 text-gray-400" />
            )}
            <div>
              <p className="text-lg font-medium text-gray-900">
                {operationType === 'insert' 
                  ? `Upload ${type === 'companies' ? 'Company' : 'Contact'} Data to Insert`
                  : `Upload ${type === 'companies' ? 'Company' : 'Contact'} Data to Update`
                }
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {operationType === 'insert'
                  ? `Supports CSV, XLSX files with ${type === 'companies' ? 'company' : 'contact'} information up to 50MB`
                  : `Supports CSV, XLSX files with ${type === 'companies' ? 'company' : 'contact'} updates up to 50MB`
                }
              </p>
            </div>
            <label className={`inline-flex items-center px-4 py-2 rounded-xl cursor-pointer hover:shadow-lg transition-all duration-300 ${
              operationType === 'insert'
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700'
                : 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700'
            }`}>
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
              <p className={`text-sm font-medium mt-1 ${
                operationType === 'insert' ? 'text-blue-600' : 'text-green-600'
              }`}>
                {operationType === 'insert' 
                  ? `${type === 'companies' ? 'Company' : 'Contact'} Data File - Insert Mode`
                  : `${type === 'companies' ? 'Company' : 'Contact'} Data File - Update Mode`
                }
              </p>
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

      {/* File Requirements */}
      <div className={`mt-4 p-4 rounded-xl border ${
        operationType === 'insert' ? 'bg-blue-50 border-blue-200' : 'bg-green-50 border-green-200'
      }`}>
        <h4 className={`font-medium mb-2 ${
          operationType === 'insert' ? 'text-blue-900' : 'text-green-900'
        }`}>
          File Requirements for {operationType === 'insert' ? 'Inserting' : 'Updating'} {type === 'companies' ? 'Companies' : 'Contacts'}:
        </h4>
        <ul className={`text-sm space-y-1 ${
          operationType === 'insert' ? 'text-blue-800' : 'text-green-800'
        }`}>
          {type === 'companies' ? (
            operationType === 'insert' ? (
              <>
                <li>• Required columns: Company Name, Industry, Website</li>
                <li>• Optional columns: Employee Count, Revenue, Contact Email</li>
                <li>• Unique identifier: Company Name + Website</li>
                <li>• Maximum file size: 50MB • Supported formats: CSV, XLSX</li>
              </>
            ) : (
              <>
                <li>• Required columns: Company ID (or Company Name + Website)</li>
                <li>• Updateable columns: Industry, Employee Count, Revenue, Contact Email</li>
                <li>• Records will be matched by Company ID or unique combination</li>
                <li>• Maximum file size: 50MB • Supported formats: CSV, XLSX</li>
              </>
            )
          ) : (
            operationType === 'insert' ? (
              <>
                <li>• Required columns: First Name, Last Name, Email</li>
                <li>• Optional columns: Phone, Company, Position</li>
                <li>• Unique identifier: Email address</li>
                <li>• Maximum file size: 50MB • Supported formats: CSV, XLSX</li>
              </>
            ) : (
              <>
                <li>• Required columns: Contact ID (or Email address)</li>
                <li>• Updateable columns: First Name, Last Name, Phone, Company, Position</li>
                <li>• Records will be matched by Contact ID or Email address</li>
                <li>• Maximum file size: 50MB • Supported formats: CSV, XLSX</li>
              </>
            )
          )}
        </ul>
      </div>

      {/* Upload Success Message */}
      {uploadSuccess && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-xl">
          <div className="flex items-center">
            <Check className="h-5 w-5 text-green-600 mr-2" />
            <span className="text-green-800 font-medium">{uploadSuccess.message}</span>
          </div>
          {uploadSuccess.details && (
            <p className="text-sm text-green-700 mt-1">{JSON.stringify(uploadSuccess.details)}</p>
          )}
        </div>
      )}

      {/* Upload Error Message */}
      {uploadError && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl">
          <div className="flex items-center">
            <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
            <span className="text-red-800 font-medium">{uploadError.message}</span>
          </div>
          <p className="text-sm text-red-700 mt-1">{uploadError.details}</p>
        </div>
      )}

      {validationResult && (
        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`bg-gradient-to-br ${colorScheme.info} rounded-xl p-4 border border-blue-200`}>
              <p className="text-sm text-gray-700 font-medium">Total Rows</p>
              <p className="text-xl font-bold text-gray-900">{validationResult.totalRows}</p>
            </div>
            <div className={`bg-gradient-to-br ${colorScheme.success} rounded-xl p-4 border border-green-200`}>
              <p className="text-sm text-gray-700 font-medium">
                {operationType === 'insert' ? 'Valid Rows' : 'Rows to Update'}
              </p>
              <p className="text-xl font-bold text-gray-900">
                {operationType === 'insert' ? validationResult.validRows : validationResult.updateRows}
              </p>
            </div>
            <div className={`bg-gradient-to-br ${
              operationType === 'insert' ? colorScheme.warning : colorScheme.secondary
            } rounded-xl p-4 border ${
              operationType === 'insert' ? 'border-yellow-200' : 'border-purple-200'
            }`}>
              <p className="text-sm text-gray-700 font-medium">
                {operationType === 'insert' ? 'Duplicates Found' : 'Records Matched'}
              </p>
              <p className="text-xl font-bold text-gray-900">
                {operationType === 'insert' ? validationResult.duplicateRows : validationResult.updateRows}
              </p>
            </div>
          </div>

          {validationResult.warnings.length > 0 && (
            <div className={`bg-gradient-to-br ${
              operationType === 'insert' ? colorScheme.warning : colorScheme.info
            } border ${
              operationType === 'insert' ? 'border-yellow-200' : 'border-blue-200'
            } rounded-xl p-4`}>
              <div className="flex items-center">
                <AlertCircle className={`h-5 w-5 mr-2 ${
                  operationType === 'insert' ? 'text-yellow-600' : 'text-blue-600'
                }`} />
                <span className="text-gray-700 font-medium">
                  {operationType === 'insert' ? 'Validation Warnings' : 'Update Preview'}
                </span>
              </div>
              <ul className="mt-2 text-sm text-gray-600 list-disc list-inside">
                {validationResult.warnings.map((warning, index) => (
                  <li key={index}>{warning}</li>
                ))}
              </ul>
            </div>
          )}

          {operationType === 'insert' && (
            <div className={`bg-gradient-to-br ${colorScheme.light} rounded-xl p-4 border border-gray-200`}>
              <label className="block text-sm font-medium text-gray-700 mb-2">Duplicate Handling Strategy</label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input 
                    type="radio" 
                    value="skip" 
                    checked={duplicateStrategy === 'skip'} 
                    onChange={(e) => setDuplicateStrategy(e.target.value)} 
                    className="text-blue-600 focus:ring-blue-500" 
                  />
                  <span className="ml-2 text-sm text-gray-700">Skip duplicates</span>
                </label>
                <label className="flex items-center">
                  <input 
                    type="radio" 
                    value="override" 
                    checked={duplicateStrategy === 'override'} 
                    onChange={(e) => setDuplicateStrategy(e.target.value)} 
                    className="text-blue-600 focus:ring-blue-500" 
                  />
                  <span className="ml-2 text-sm text-gray-700">Override duplicates</span>
                </label>
              </div>
            </div>
          )}

          <button
            onClick={handleUpload}
            disabled={isUploading || !validationResult?.isValid}
            className={`w-full text-white py-3 px-4 rounded-xl font-medium disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:scale-105 transform-gpu ${
              operationType === 'insert'
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700'
                : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700'
            }`}
          >
            {isUploading 
              ? `${operationType === 'insert' ? 'Inserting' : 'Updating'} ${type}... ${uploadProgress}%` 
              : `${operationType === 'insert' ? 'Insert' : 'Update'} ${type === 'companies' ? 'Companies' : 'Contacts'}`
            }
          </button>

          {isUploading && (
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${
                  operationType === 'insert'
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600'
                    : 'bg-gradient-to-r from-green-500 to-green-600'
                }`} 
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const selectedPortal = localStorage.getItem('selected_portal');

  const [activeTab, setActiveTab] = useState('companies');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [logsModalOpen, setLogsModalOpen] = useState(false);
  const [selectedUpload, setSelectedUpload] = useState(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Sample data for upload history
  const [uploadHistory, setUploadHistory] = useState([
    {
      id: 1,
      fileName: 'companies_q1_2024.csv',
      type: 'company',
      records: 1567,
      status: 'completed',
      date: '2024-01-15 10:30:45',
      uploadedBy: 'John Smith',
      fileSize: '2.4 MB',
      validRecords: 1564,
      duplicateRecords: 3,
      duration: '45s'
    },
    {
      id: 2,
      fileName: 'contacts_january.csv',
      type: 'contact',
      records: 2345,
      status: 'completed',
      date: '2024-01-14 14:22:18',
      uploadedBy: 'Sarah Johnson',
      fileSize: '3.1 MB',
      validRecords: 2310,
      duplicateRecords: 35,
      duration: '1m 23s'
    },
    {
      id: 3,
      fileName: 'company_updates.xlsx',
      type: 'company',
      records: 450,
      status: 'processing',
      date: '2024-01-15 09:15:33',
      uploadedBy: 'Mike Chen',
      fileSize: '1.2 MB',
      validRecords: 445,
      duplicateRecords: 5,
      duration: 'Processing...'
    },
    {
      id: 4,
      fileName: 'new_contacts.csv',
      type: 'contact',
      records: 1200,
      status: 'failed',
      date: '2024-01-13 16:45:12',
      uploadedBy: 'Emily Davis',
      fileSize: '2.8 MB',
      validRecords: 0,
      duplicateRecords: 0,
      error: 'Invalid file format',
      duration: '12s'
    },
    {
      id: 5,
      fileName: 'enterprise_companies.csv',
      type: 'company',
      records: 890,
      status: 'completed',
      date: '2024-01-12 11:30:22',
      uploadedBy: 'Alex Wilson',
      fileSize: '1.9 MB',
      validRecords: 890,
      duplicateRecords: 0,
      duration: '28s'
    },
    {
      id: 6,
      fileName: 'global_contacts_update.csv',
      type: 'contact',
      records: 5678,
      status: 'completed',
      date: '2024-01-11 08:15:09',
      uploadedBy: 'Maria Garcia',
      fileSize: '4.2 MB',
      validRecords: 5645,
      duplicateRecords: 33,
      duration: '2m 15s'
    },
    {
      id: 7,
      fileName: 'startup_companies.xlsx',
      type: 'company',
      records: 234,
      status: 'completed',
      date: '2024-01-10 15:40:33',
      uploadedBy: 'David Kim',
      fileSize: '0.8 MB',
      validRecords: 234,
      duplicateRecords: 0,
      duration: '18s'
    }
  ]);

  // Dashboard stats data with unified colors
  const dashboardStats = [
    { 
      label: 'Total Companies', 
      value: '12,458', 
      icon: Building, 
      change: '+12%', 
      description: 'Registered companies',
      gradient: colorScheme.primary
    },
    { 
      label: 'Total Contacts', 
      value: '89,234', 
      icon: Users, 
      change: '+8%', 
      description: 'Individual contacts',
      gradient: colorScheme.secondary
    },
    { 
      label: 'Active Records', 
      value: '98,456', 
      icon: Check, 
      change: '+15%', 
      description: 'Verified data',
      gradient: colorScheme.success
    },
    { 
      label: 'Data Quality', 
      value: '96.7%', 
      icon: TrendingUp, 
      change: '+2.3%', 
      description: 'Accuracy score',
      gradient: colorScheme.info
    }
  ];

  // Handle download
  const handleDownload = (upload) => {
    // Simulate download
    console.log('Downloading:', upload.fileName);
    // In real implementation, this would trigger file download
  };

  // Handle view logs
  const handleViewLogs = (upload) => {
    setSelectedUpload(upload);
    setLogsModalOpen(true);
  };

  // Filter uploads based on search and filters
  const filteredUploads = uploadHistory.filter(upload => {
    const matchesSearch = upload.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         upload.uploadedBy.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || upload.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || upload.status === selectedStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  // Pagination calculations
  const totalItems = filteredUploads.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredUploads.slice(startIndex, startIndex + itemsPerPage);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedType, selectedStatus]);

  // Enhanced table row with better styling
  const TableRow = ({ upload }) => (
    <tr className="group hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-25 transition-all duration-200 border-b border-gray-100 last:border-b-0">
      <td className="py-4 px-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${
            upload.type === 'company' ? 'bg-blue-100' : 'bg-purple-100'
          }`}>
            {upload.type === 'company' ? (
              <Building size={16} className="text-blue-600" />
            ) : (
              <User size={16} className="text-purple-600" />
            )}
          </div>
          <div>
            <p className="font-medium text-gray-900 group-hover:text-blue-900 transition-colors">
              {upload.fileName}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-xs text-gray-500">{upload.fileSize}</p>
              <span className="text-gray-300">•</span>
              <div className="flex items-center gap-1">
                <Clock size={12} className="text-gray-400" />
                <p className="text-xs text-gray-500">{upload.duration}</p>
              </div>
            </div>
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
          upload.type === 'company' 
            ? 'bg-blue-100 text-blue-800 border border-blue-200' 
            : 'bg-purple-100 text-purple-800 border border-purple-200'
        }`}>
          {upload.type === 'company' ? 'Companies' : 'Contacts'}
        </span>
      </td>
      <td className="py-4 px-4">
        <div>
          <p className="text-sm font-medium text-gray-900">{upload.records.toLocaleString()}</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center gap-1">
              <Check size={12} className="text-green-500" />
              <p className="text-xs text-gray-500">{upload.validRecords} valid</p>
            </div>
            {upload.duplicateRecords > 0 && (
              <>
                <span className="text-gray-300">•</span>
                <div className="flex items-center gap-1">
                  <AlertCircle size={12} className="text-yellow-500" />
                  <p className="text-xs text-gray-500">{upload.duplicateRecords} dupes</p>
                </div>
              </>
            )}
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="flex flex-col gap-1">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
            upload.status === 'completed' 
              ? 'bg-green-100 text-green-800 border border-green-200'
              : upload.status === 'processing'
              ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}>
            {upload.status === 'completed' && <Check size={12} className="mr-1" />}
            {upload.status === 'processing' && <RefreshCw size={12} className="mr-1 animate-spin" />}
            {upload.status === 'failed' && <AlertCircle size={12} className="mr-1" />}
            {upload.status.charAt(0).toUpperCase() + upload.status.slice(1)}
          </span>
          {upload.error && (
            <p className="text-xs text-red-600 truncate max-w-[120px]" title={upload.error}>
              {upload.error}
            </p>
          )}
        </div>
      </td>
      <td className="py-4 px-4">
        <div>
          <p className="text-sm font-medium text-gray-900">
            {new Date(upload.date).toLocaleDateString()}
          </p>
          <p className="text-xs text-gray-500">
            {new Date(upload.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-medium">
            {upload.uploadedBy.split(' ').map(n => n[0]).join('')}
          </div>
          <p className="text-sm text-gray-900">{upload.uploadedBy}</p>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="flex items-center space-x-1">
          <button
            onClick={() => handleDownload(upload)}
            className="p-2 hover:bg-blue-50 rounded-lg transition-all duration-200 text-blue-600 hover:scale-110 hover:shadow-sm group/action"
            title="Download file"
          >
            <DownloadCloud size={16} />
          </button>
          <button
            onClick={() => handleViewLogs(upload)}
            className="p-2 hover:bg-gray-50 rounded-lg transition-all duration-200 text-gray-600 hover:scale-110 hover:shadow-sm group/action"
            title="View logs"
          >
            <History size={16} />
          </button>
          <button 
            className="p-2 hover:bg-red-50 rounded-lg transition-all duration-200 text-red-600 hover:scale-110 hover:shadow-sm group/action" 
            title="Delete upload"
          >
            <Trash2 size={16} />
          </button>
          <button className="p-2 hover:bg-gray-50 rounded-lg transition-all duration-200 text-gray-600 hover:scale-110 hover:shadow-sm group/action">
            <MoreHorizontal size={16} />
          </button>
        </div>
      </td>
    </tr>
  );

  // Render Recent Uploads Section with Enhanced Table and Pagination
  const renderRecentUploadsSection = () => (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className={`bg-gradient-to-br ${colorScheme.primary} rounded-xl p-4 border border-blue-200`}>
          <p className="text-sm text-gray-700 font-medium">Total Uploads</p>
          <p className="text-xl font-bold text-gray-900">{uploadHistory.length}</p>
          <p className="text-xs text-gray-600 mt-1">This month</p>
        </div>
        <div className={`bg-gradient-to-br ${colorScheme.success} rounded-xl p-4 border border-green-200`}>
          <p className="text-sm text-gray-700 font-medium">Successful</p>
          <p className="text-xl font-bold text-gray-900">
            {uploadHistory.filter(u => u.status === 'completed').length}
          </p>
          <p className="text-xs text-gray-600 mt-1">Uploads</p>
        </div>
        <div className={`bg-gradient-to-br ${colorScheme.secondary} rounded-xl p-4 border border-purple-200`}>
          <p className="text-sm text-gray-700 font-medium">Total Records</p>
          <p className="text-xl font-bold text-gray-900">
            {uploadHistory.reduce((sum, upload) => sum + upload.records, 0).toLocaleString()}
          </p>
          <p className="text-xs text-gray-600 mt-1">Imported</p>
        </div>
        <div className={`bg-gradient-to-br ${colorScheme.info} rounded-xl p-4 border border-cyan-200`}>
          <p className="text-sm text-gray-700 font-medium">Success Rate</p>
          <p className="text-xl font-bold text-gray-900">98.5%</p>
          <p className="text-xs text-gray-600 mt-1">Upload success</p>
        </div>
      </div>

      {/* Upload History Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Recent Uploads</h3>
            <p className="text-sm text-gray-600 mt-1">Manage and monitor your data uploads</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 mt-4 lg:mt-0">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search uploads..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            
            {/* Filters */}
            <div className="flex gap-2">
              <select 
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
              >
                <option value="all">All Types</option>
                <option value="company">Companies</option>
                <option value="contact">Contacts</option>
              </select>
              
              <select 
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="processing">Processing</option>
                <option value="failed">Failed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  File Details
                </th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Type
                </th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Records
                </th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Uploaded By
                </th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((upload) => (
                <TableRow key={upload.id} upload={upload} />
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredUploads.length === 0 && (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-4 text-lg font-medium text-gray-900">No uploads found</h3>
            <p className="mt-2 text-sm text-gray-500">
              No uploads match your current search and filters.
            </p>
          </div>
        )}

        {/* Pagination */}
        {filteredUploads.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={(newItemsPerPage) => {
              setItemsPerPage(newItemsPerPage);
              setCurrentPage(1);
            }}
          />
        )}
      </div>

      {/* Upload Logs Modal */}
      <UploadLogsModal 
        isOpen={logsModalOpen}
        onClose={() => setLogsModalOpen(false)}
        uploadData={selectedUpload}
      />
    </div>
  );

  // Rest of the component remains the same...
  // [Previous code for other sections remains unchanged]

  // Update activeNavItem to include all sections
  const activeNavItem = [
    { id: 'companies', label: 'Companies', description: 'Manage company data and uploads' },
    { id: 'contacts', label: 'Contacts', description: 'Manage contact data and uploads' },
    { id: 'saved-search', label: 'Saved Search', description: 'Search and filter saved data' },
    { id: 'recent-uploads', label: 'Recent Uploads', description: 'View recent upload history' },
    { id: 'analytics', label: 'Analytics', description: 'View system analytics and reports' },
    { id: 'settings', label: 'Settings', description: 'Configure system settings' }
  ].find(item => item.id === activeTab);

  const Header = () => (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30 backdrop-blur-sm bg-white/95">
      <div className="flex items-center justify-between px-4 py-2 lg:px-6 lg:py-3">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-xl hover:scale-105 transition-all duration-200"
          >
            <Menu size={20} />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            {activeNavItem?.label || "Admin Dashboard"}
          </h1>
          <p className="text-gray-600 hidden lg:block">{activeNavItem?.description}</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <button 
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="p-2 hover:bg-gray-100 rounded-xl relative hover:scale-105 transition-all duration-200"
            >
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>

          <div className="text-sm text-gray-700 bg-gray-100 px-3 py-1 rounded-lg">
            <span className="font-medium">Portal:</span> {selectedPortal}
          </div>

          <button
            onClick={() => navigate('/portal-select')}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2.5 rounded-xl hover:from-blue-600 hover:to-blue-700 hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-2"
          >
            <Globe size={18} />
            Switch Portal
          </button>
        </div>
      </div>
    </header>
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <SidebarAdmin 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
      
      <main className="flex-1 lg:ml-0 min-w-0">
        <Header />
        <div className="p-4 lg:p-6">
          {/* Stats Section - Show on all pages except analytics */}
          {activeTab !== 'analytics' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {dashboardStats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <StatCard 
                    key={index}
                    icon={IconComponent}
                    title={stat.label}
                    value={stat.value}
                    subtitle={stat.description}
                    trend={stat.change}
                    gradient={stat.gradient}
                  />
                );
              })}
            </div>
          )}

          {/* Main Content */}
          <main>
            {activeTab === 'companies' && (
              <div className="space-y-6">
                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className={`bg-gradient-to-br ${colorScheme.primary} rounded-xl p-4 border border-blue-200`}>
                    <p className="text-sm text-gray-700 font-medium">Total Companies</p>
                    <p className="text-xl font-bold text-gray-900">12,458</p>
                    <p className="text-xs text-gray-600 mt-1">+245 this month</p>
                  </div>
                  <div className={`bg-gradient-to-br ${colorScheme.secondary} rounded-xl p-4 border border-purple-200`}>
                    <p className="text-sm text-gray-700 font-medium">Active Companies</p>
                    <p className="text-xl font-bold text-gray-900">10,234</p>
                    <p className="text-xs text-gray-600 mt-1">82% active rate</p>
                  </div>
                  <div className={`bg-gradient-to-br ${colorScheme.success} rounded-xl p-4 border border-green-200`}>
                    <p className="text-sm text-gray-700 font-medium">Verified Data</p>
                    <p className="text-xl font-bold text-gray-900">92%</p>
                    <p className="text-xs text-gray-600 mt-1">+5% from last month</p>
                  </div>
                  <div className={`bg-gradient-to-br ${colorScheme.info} rounded-xl p-4 border border-cyan-200`}>
                    <p className="text-sm text-gray-700 font-medium">Industries</p>
                    <p className="text-xl font-bold text-gray-900">24</p>
                    <p className="text-xs text-gray-600 mt-1">Different sectors</p>
                  </div>
                </div>

                {/* Upload Companies Section */}
                <DataUploadSection 
                  type="companies"
                  onUploadComplete={() => {
                    console.log('Companies upload completed');
                    // You can add additional logic here like refreshing the upload history
                  }}
                />
              </div>
            )}
            {activeTab === 'contacts' && (
              <div className="space-y-6">
                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className={`bg-gradient-to-br ${colorScheme.primary} rounded-xl p-4 border border-blue-200`}>
                    <p className="text-sm text-gray-700 font-medium">Total Contacts</p>
                    <p className="text-xl font-bold text-gray-900">89,234</p>
                    <p className="text-xs text-gray-600 mt-1">+1,234 this month</p>
                  </div>
                  <div className={`bg-gradient-to-br ${colorScheme.secondary} rounded-xl p-4 border border-purple-200`}>
                    <p className="text-sm text-gray-700 font-medium">Verified Contacts</p>
                    <p className="text-xl font-bold text-gray-900">78,456</p>
                    <p className="text-xs text-gray-600 mt-1">88% verified rate</p>
                  </div>
                  <div className={`bg-gradient-to-br ${colorScheme.success} rounded-xl p-4 border border-green-200`}>
                    <p className="text-sm text-gray-700 font-medium">Active Contacts</p>
                    <p className="text-xl font-bold text-gray-900">85,123</p>
                    <p className="text-xs text-gray-600 mt-1">95% active rate</p>
                  </div>
                  <div className={`bg-gradient-to-br ${colorScheme.info} rounded-xl p-4 border border-cyan-200`}>
                    <p className="text-sm text-gray-700 font-medium">Companies</p>
                    <p className="text-xl font-bold text-gray-900">12.4K</p>
                    <p className="text-xs text-gray-600 mt-1">Associated companies</p>
                  </div>
                </div>

                {/* Upload Contacts Section */}
                <DataUploadSection 
                  type="contacts"
                  onUploadComplete={() => {
                    console.log('Contacts upload completed');
                    // You can add additional logic here like refreshing the upload history
                  }}
                />
              </div>
            )}
            {activeTab === 'saved-search' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Saved Search</h3>
                <p className="text-gray-600">Advanced search and filter functionality coming soon...</p>
              </div>
            )}
            {activeTab === 'recent-uploads' && renderRecentUploadsSection()}
            {activeTab === 'analytics' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Analytics</h3>
                <p className="text-gray-600">Advanced analytics and reporting coming soon...</p>
              </div>
            )}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">System Settings</h3>
                <p className="text-gray-600">System configuration and settings interface coming soon...</p>
              </div>
            )}
          </main>
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;