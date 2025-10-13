// import React, { useState, useEffect } from 'react';
// import { 
//   Search,
//   Download,
//   MoreVertical,
//   ChevronDown,
//   Building2,
//   Users,
//   ChevronLeft,
//   ChevronRight,
//   Edit,
//   Trash2,
//   Share2,
//   Eye,
//   FileText,
//   Filter
// } from 'lucide-react';

// const ExportTable = () => {
//   const [exports, setExports] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [showActionMenu, setShowActionMenu] = useState(null);
//   const [hasData, setHasData] = useState(true);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage] = useState(5);
//   const [isMobile, setIsMobile] = useState(false);

//   // Check screen size on mount and resize
//   useEffect(() => {
//     const checkScreenSize = () => {
//       setIsMobile(window.innerWidth < 768);
//     };

//     checkScreenSize();
//     window.addEventListener('resize', checkScreenSize);
//     return () => window.removeEventListener('resize', checkScreenSize);
//   }, []);

//   // Sample data with proper search criteria
//   useEffect(() => {
//     const sampleData = [
//       {
//         id: 1,
//         name: "Company Export",
//         type: "Company",
//         records: 2,
//         searchCriteria: "Company HQ Location: San Francisco, Industry: Technology",
//         lastModified: "09 Oct 2025",
//         file: "company_export.csv"
//       },
//       {
//         id: 2,
//         name: "People Export",
//         type: "People",
//         records: 832,
//         searchCriteria: "Current Job Industry: Engineering, Location: Bay Area",
//         lastModified: "19 Sep 2025",
//         file: "people_export.csv"
//       },
//       {
//         id: 3,
//         name: "People Export",
//         type: "People",
//         records: 830,
//         searchCriteria: "Labels: Contact Information, Status: Active",
//         lastModified: "19 Sep 2025",
//         file: "people_contacts.csv"
//       },
//       {
//         id: 4,
//         name: "People Export",
//         type: "People",
//         records: 250,
//         searchCriteria: "Contact Includes: Email Verified, Phone Number",
//         lastModified: "15 Sep 2025",
//         file: "email_contacts.csv"
//       },
//       {
//         id: 5,
//         name: "People Export",
//         type: "People",
//         records: 250,
//         searchCriteria: "Contact Includes: Phone Number, Location: United States",
//         lastModified: "15 Sep 2025",
//         file: "phone_contacts.csv"
//       },
//       {
//         id: 6,
//         name: "Company Export",
//         type: "Company",
//         records: 25,
//         searchCriteria: "Company HQ Location: New York, Size: 50-200 employees",
//         lastModified: "13 Sep 2025",
//         file: "companies_hq.csv"
//       },
//       {
//         id: 7,
//         name: "People Export",
//         type: "People",
//         records: 30,
//         searchCriteria: "Modality: Saved Search, Department: Sales",
//         lastModified: "13 Sep 2025",
//         file: "saved_search.csv"
//       }
//     ];
//     setExports(sampleData);
//     setHasData(sampleData.length > 0);
//   }, []);

//   const filteredExports = exports.filter(exp => {
//     return exp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//            exp.searchCriteria.toLowerCase().includes(searchTerm.toLowerCase());
//   });

//   // Pagination logic
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentExports = filteredExports.slice(indexOfFirstItem, indexOfLastItem);
//   const totalPages = Math.ceil(filteredExports.length / itemsPerPage);

//   const getTypeIcon = (type) => {
//     return type === 'Company' ? 
//       <Building2 size={16} className="text-blue-600" /> : 
//       <Users size={16} className="text-green-600" />;
//   };

//   const getTypeBadge = (type) => {
//     return type === 'Company' ? 
//       "bg-blue-100 text-blue-800 border border-blue-200" : 
//       "bg-green-100 text-green-800 border border-green-200";
//   };

//   const handleDownload = (file, e) => {
//     e.stopPropagation();
//     console.log(`Downloading: ${file}`);
//   };

//   const handleActionMenu = (id, e) => {
//     e.stopPropagation();
//     setShowActionMenu(showActionMenu === id ? null : id);
//   };

//   const handleAction = (action, exportItem, e) => {
//     e.stopPropagation();
//     console.log(`${action} for ${exportItem.name}`);
//     setShowActionMenu(null);
//   };

//   const handlePageChange = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   // Close menu when clicking outside
//   useEffect(() => {
//     const handleClickOutside = () => {
//       setShowActionMenu(null);
//     };
//     document.addEventListener('click', handleClickOutside);
//     return () => document.removeEventListener('click', handleClickOutside);
//   }, []);

//   // Mobile Card View
//   const MobileCardView = ({ exportItem }) => (
//     <div className="bg-white border border-gray-200 rounded-lg p-4 mb-3 shadow-sm hover:shadow-md transition-shadow">
//       <div className="flex items-start justify-between mb-3">
//         <div className="flex items-center space-x-2">
//           <FileText size={18} className="text-blue-500" />
//           <span className="font-semibold text-gray-900 text-sm">{exportItem.name}</span>
//         </div>
//         <div className="flex items-center space-x-1">
//           <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTypeBadge(exportItem.type)}`}>
//             {getTypeIcon(exportItem.type)}
//             <span className="ml-1">{exportItem.type}</span>
//           </span>
//         </div>
//       </div>

//       <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
//         <div>
//           <span className="text-gray-500 text-xs">Records</span>
//           <div className="font-medium text-gray-900">{exportItem.records.toLocaleString()}</div>
//         </div>
//         <div>
//           <span className="text-gray-500 text-xs">Last Modified</span>
//           <div className="font-medium text-gray-900">{exportItem.lastModified}</div>
//         </div>
//       </div>

//       <div className="mb-3">
//         <span className="text-gray-500 text-xs block mb-1">Search Criteria</span>
//         <p className="text-gray-700 text-sm line-clamp-2 bg-gray-50 p-2 rounded border border-gray-200">
//           {exportItem.searchCriteria}
//         </p>
//       </div>

//       <div className="flex items-center justify-between pt-2 border-t border-gray-100">
//         <button
//           onClick={(e) => handleDownload(exportItem.file, e)}
//           className="inline-flex items-center px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors font-medium"
//         >
//           <Download size={14} className="mr-1.5" />
//           Download
//         </button>
        
//         <div className="relative">
//           <button 
//             onClick={(e) => handleActionMenu(exportItem.id, e)}
//             className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
//           >
//             <MoreVertical size={16} />
//           </button>
          
//           {showActionMenu === exportItem.id && (
//             <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg z-10 w-36 py-1">
//               <button
//                 onClick={(e) => handleAction('edit', exportItem, e)}
//                 className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
//               >
//                 <Edit size={14} />
//                 <span>Edit</span>
//               </button>
//               <button
//                 onClick={(e) => handleAction('view', exportItem, e)}
//                 className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
//               >
//                 <Eye size={14} />
//                 <span>View</span>
//               </button>
//               <button
//                 onClick={(e) => handleAction('share', exportItem, e)}
//                 className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
//               >
//                 <Share2 size={14} />
//                 <span>Share</span>
//               </button>
//               <div className="border-t border-gray-100 my-1"></div>
              
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );

//   if (!hasData) {
//     return (
//       <div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
//         <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border-b border-gray-200 gap-3">
//           <div className="flex flex-wrap items-center gap-2">
//             <div className="relative">
//               <Filter size={14} className="absolute left-3 top-3 text-gray-400" />
//               <select className="appearance-none bg-white border border-gray-300 rounded-lg pl-9 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
//                 <option>All Status</option>
//                 <option>Completed</option>
//                 <option>Processing</option>
//                 <option>Failed</option>
//               </select>
//               <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
//             </div>

//             <div className="relative">
//               <select className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
//                 <option>All Types</option>
//                 <option>Company</option>
//                 <option>People</option>
//               </select>
//               <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
//             </div>

//             <div className="relative">
//               <select className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
//                 <option>All Time</option>
//                 <option>Last 7 days</option>
//                 <option>Last 30 days</option>
//                 <option>Last 90 days</option>
//               </select>
//               <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
//             </div>
//           </div>

//           <div className="relative w-full sm:w-auto">
//             <Search size={16} className="absolute left-3 top-3 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search by name or criteria..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-64"
//             />
//           </div>
//         </div>

//         {/* Empty State */}
//         <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
//           <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
//             <FileText size={24} className="text-gray-400" />
//           </div>
//           <h3 className="text-lg font-medium text-gray-900 mb-2">No exports found</h3>
//           <p className="text-gray-500 text-sm mb-6 max-w-md">
//             No export data is available. Create your first export to get started.
//           </p>
//           <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors font-medium">
//             Create First Export
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
//       {/* Header Section */}
//       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border-b border-gray-200 gap-3">
//         <div className="flex flex-wrap items-center gap-2">
//           <div className="relative">
//             <Filter size={14} className="absolute left-3 top-3 text-gray-400" />
//             <select className="appearance-none bg-white border border-gray-300 rounded-lg pl-9 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
//               <option>All Status</option>
//               <option>Completed</option>
//               <option>Processing</option>
//               <option>Failed</option>
//             </select>
//             <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
//           </div>

//           <div className="relative">
//             <select className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
//               <option>All Types</option>
//               <option>Company</option>
//               <option>People</option>
//             </select>
//             <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
//           </div>

//           <div className="relative">
//             <select className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
//               <option>All Time</option>
//               <option>Last 7 days</option>
//               <option>Last 30 days</option>
//               <option>Last 90 days</option>
//             </select>
//             <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
//           </div>
//         </div>

//         <div className="relative w-full sm:w-auto">
//           <Search size={16} className="absolute left-3 top-3 text-gray-400" />
//           <input
//             type="text"
//             placeholder="Search by name or criteria..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-64"
//           />
//         </div>
//       </div>

//       {/* Mobile Card View */}
//       {isMobile ? (
//         <div className="p-4 space-y-3">
//           {currentExports.map((exportItem) => (
//             <MobileCardView key={exportItem.id} exportItem={exportItem} />
//           ))}
//         </div>
//       ) : (
//         /* Desktop Table View */
//         <div className="w-full overflow-x-auto">
//           <table className="w-full min-w-[800px]">
//             <thead>
//               <tr className="bg-gray-50 border-b border-gray-200">
//                 <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                   Export Name
//                 </th>
//                 <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                   Type
//                 </th>
//                 <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                   Records
//                 </th>
//                 <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider min-w-[300px]">
//                   Search Criteria
//                 </th>
//                 <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                   Last Modified
//                 </th>
//                 <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-200">
//               {currentExports.map((exportItem) => (
//                 <tr key={exportItem.id} className="hover:bg-gray-50 transition-colors">
//                   <td className="py-3 px-4">
//                     <div className="flex items-center space-x-2">
//                       <FileText size={16} className="text-blue-500" />
//                       <span className="text-sm font-medium text-gray-900">{exportItem.name}</span>
//                     </div>
//                   </td>
//                   <td className="py-3 px-4">
//                     <div className="flex items-center space-x-2">
//                       {getTypeIcon(exportItem.type)}
//                       <span className="text-sm text-gray-600">{exportItem.type}</span>
//                     </div>
//                   </td>
//                   <td className="py-3 px-4">
//                     <span className="text-sm text-gray-900 font-medium">
//                       {exportItem.records.toLocaleString()}
//                     </span>
//                   </td>
//                   <td className="py-3 px-4">
//                     <span className="text-sm text-gray-600 line-clamp-2">
//                       {exportItem.searchCriteria}
//                     </span>
//                   </td>
//                   <td className="py-3 px-4">
//                     <span className="text-sm text-gray-600">{exportItem.lastModified}</span>
//                   </td>
//                   <td className="py-3 px-4">
//                     <div className="flex items-center space-x-2">
//                       <button
//                         onClick={(e) => handleDownload(exportItem.file, e)}
//                         className="inline-flex items-center px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors font-medium"
//                       >
//                         <Download size={14} className="mr-1.5" />
//                         Download
//                       </button>
                      
//                       {/* Action Menu */}
//                       <div className="relative">
//                         <button 
//                           onClick={(e) => handleActionMenu(exportItem.id, e)}
//                           className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
//                         >
//                           <MoreVertical size={16} />
//                         </button>
                        
//                         {showActionMenu === exportItem.id && (
//                           <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg z-10 w-36 py-1">
//                             <button
//                               onClick={(e) => handleAction('edit', exportItem, e)}
//                               className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
//                             >
//                               <Edit size={14} />
//                               <span>Edit</span>
//                             </button>
//                             {/* <button
//                               onClick={(e) => handleAction('view', exportItem, e)}
//                               className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
//                             >
//                               <Eye size={14} />
//                               <span>View</span>
//                             </button>
//                              */}
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* Pagination */}
//       <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50 gap-3">
//         <div className="text-sm text-gray-700">
//           <span className="font-medium">
//             {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredExports.length)}
//           </span> of <span className="font-medium">{filteredExports.length}</span> Results
//         </div>
        
//         <div className="flex items-center space-x-1">
//           <button 
//             onClick={() => handlePageChange(currentPage - 1)}
//             disabled={currentPage === 1}
//             className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             <ChevronLeft size={16} />
//           </button>
          
//           {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
//             let pageNum;
//             if (totalPages <= 5) {
//               pageNum = i + 1;
//             } else if (currentPage <= 3) {
//               pageNum = i + 1;
//             } else if (currentPage >= totalPages - 2) {
//               pageNum = totalPages - 4 + i;
//             } else {
//               pageNum = currentPage - 2 + i;
//             }
            
//             return (
//               <button
//                 key={pageNum}
//                 onClick={() => handlePageChange(pageNum)}
//                 className={`px-3 py-1 text-sm rounded-lg font-medium min-w-8 text-center ${
//                   currentPage === pageNum
//                     ? 'bg-blue-600 text-white hover:bg-blue-700'
//                     : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
//                 }`}
//               >
//                 {pageNum}
//               </button>
//             );
//           })}
          
//           <button 
//             onClick={() => handlePageChange(currentPage + 1)}
//             disabled={currentPage === totalPages}
//             className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             <ChevronRight size={16} />
//           </button>
//         </div>
        
//         <div className="flex items-center space-x-2">
//           <span className="text-sm text-gray-700 hidden xs:inline">Jump to page</span>
//           <input
//             type="number"
//             min="1"
//             max={totalPages}
//             value={currentPage}
//             onChange={(e) => {
//               const page = Math.max(1, Math.min(totalPages, Number(e.target.value)));
//               setCurrentPage(page);
//             }}
//             className="w-12 px-2 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center"
//           />
//           <span className="text-sm text-gray-500">of {totalPages}</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ExportTable;

import React, { useState, useEffect } from 'react';
import {
  Search,
  Download,
  MoreVertical,
  ChevronDown,
  Building2,
  Users,
  ChevronLeft,
  ChevronRight,
  Edit,
  Eye,
  Share2,
  FileText,
  Filter,
  RefreshCw
} from 'lucide-react';
import ExportService from '../../services/exportService';

const ExportTable = () => {
  const [exports, setExports] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showActionMenu, setShowActionMenu] = useState(null);
  const [hasData, setHasData] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [isMobile, setIsMobile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  // Detect mobile
  useEffect(() => {
    const checkScreenSize = () => setIsMobile(window.innerWidth < 768);
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Fetch exports from backend with retry logic
  const fetchExports = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log('Fetching exports...');
      const data = await ExportService.listExports();
      console.log('Exports data received:', data);
      
      if (data && Array.isArray(data)) {
        if (data.length > 0) {
          // Transform API data to match expected format
          const transformedData = data.map(exp => ({
            id: exp.id || exp._id,
            name: exp.name || exp.exportName || 'Untitled Export',
            type: exp.type || 'People',
            records: exp.records || exp.recordCount || 0,
            searchCriteria: exp.searchCriteria || exp.criteria || 'No criteria specified',
            lastModified: exp.lastModified || exp.updatedAt || exp.createdAt || 'Unknown date',
            file: exp.file || exp.fileName || `export_${exp.id}.csv`
          }));
          
          setExports(transformedData);
          setHasData(true);
        } else {
          setExports([]);
          setHasData(false);
        }
      } else if (data && data.success === false) {
        throw new Error(data.message || 'Failed to load exports');
      } else {
        setExports([]);
        setHasData(false);
      }
    } catch (err) {
      console.error('Error loading exports:', err);
      const errorMessage = err.message || 'Failed to load exports. Please check your connection.';
      setError(errorMessage);
      setHasData(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExports();
  }, [retryCount]);

  // Download export handler
  const handleDownload = async (exportId, e) => {
    if (e) e.stopPropagation();
    
    try {
      setLoading(true);
      const blobResponse = await ExportService.downloadExport(exportId);
      
      if (blobResponse && blobResponse instanceof Blob) {
        // Create download link
        const url = window.URL.createObjectURL(blobResponse);
        const link = document.createElement('a');
        link.href = url;
        
        // Find the export to get filename
        const exportItem = exports.find(exp => exp.id === exportId);
        const fileName = exportItem?.file || `export_${exportId}.csv`;
        link.download = fileName;
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      } else {
        throw new Error('Invalid file response');
      }
    } catch (err) {
      console.error('Download failed:', err);
      alert('Failed to download export. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleActionMenu = (id, e) => {
    e.stopPropagation();
    setShowActionMenu(showActionMenu === id ? null : id);
  };

  const handleAction = (action, exportItem, e) => {
    e.stopPropagation();
    console.log(`${action} for ${exportItem.name}`);
    setShowActionMenu(null);
  };

  const handleRetry = () => {
    setRetryCount(prev => prev + 1);
    setError(null);
  };

  // Filter exports based on search term
  const filteredExports = exports.filter(exp => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (
      exp.name?.toLowerCase().includes(term) ||
      exp.searchCriteria?.toLowerCase().includes(term) ||
      exp.type?.toLowerCase().includes(term)
    );
  });

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentExports = filteredExports.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredExports.length / itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const getTypeIcon = (type) => {
    return type === 'Company' ? 
      <Building2 size={16} className="text-blue-600" /> : 
      <Users size={16} className="text-green-600" />;
  };

  const getTypeBadge = (type) => {
    return type === 'Company' ? 
      "bg-blue-100 text-blue-800 border border-blue-200" : 
      "bg-green-100 text-green-800 border border-green-200";
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setShowActionMenu(null);
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString || dateString === 'Unknown date') return 'Unknown date';
    
    try {
      const date = new Date(dateString);
      return isNaN(date.getTime()) ? dateString : date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  // Mobile Card View
  const MobileCardView = ({ exportItem }) => (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-3 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <FileText size={18} className="text-blue-500" />
          <span className="font-semibold text-gray-900 text-sm">{exportItem.name}</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTypeBadge(exportItem.type)}`}>
            {getTypeIcon(exportItem.type)}
            <span className="ml-1">{exportItem.type}</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
        <div>
          <span className="text-gray-500 text-xs">Records</span>
          <div className="font-medium text-gray-900">{exportItem.records?.toLocaleString() || 0}</div>
        </div>
        <div>
          <span className="text-gray-500 text-xs">Last Modified</span>
          <div className="font-medium text-gray-900">{formatDate(exportItem.lastModified)}</div>
        </div>
      </div>

      <div className="mb-3">
        <span className="text-gray-500 text-xs block mb-1">Search Criteria</span>
        <p className="text-gray-700 text-sm line-clamp-2 bg-gray-50 p-2 rounded border border-gray-200">
          {exportItem.searchCriteria}
        </p>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <button
          onClick={(e) => handleDownload(exportItem.id, e)}
          disabled={loading}
          className="inline-flex items-center px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Download size={14} className="mr-1.5" />
          {loading ? 'Downloading...' : 'Download'}
        </button>
        
        <div className="relative">
          <button 
            onClick={(e) => handleActionMenu(exportItem.id, e)}
            className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <MoreVertical size={16} />
          </button>
          
          {showActionMenu === exportItem.id && (
            <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg z-10 w-36 py-1">
              <button
                onClick={(e) => handleAction('edit', exportItem, e)}
                className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                <Edit size={14} />
                <span>Edit</span>
              </button>
              <button
                onClick={(e) => handleAction('view', exportItem, e)}
                className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                <Eye size={14} />
                <span>View</span>
              </button>
              <button
                onClick={(e) => handleAction('share', exportItem, e)}
                className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                <Share2 size={14} />
                <span>Share</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Loading state
  if (loading && exports.length === 0) {
    return (
      <div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border-b border-gray-200 gap-3">
          {/* Header skeleton */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="h-9 w-32 bg-gray-200 rounded-lg animate-pulse"></div>
            <div className="h-9 w-28 bg-gray-200 rounded-lg animate-pulse"></div>
            <div className="h-9 w-32 bg-gray-200 rounded-lg animate-pulse"></div>
          </div>
          <div className="h-9 w-64 bg-gray-200 rounded-lg animate-pulse"></div>
        </div>
        <div className="flex items-center justify-center py-16">
          <RefreshCw size={24} className="text-blue-600 animate-spin mr-3" />
          <p className="text-gray-600 text-sm">Loading exports...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border-b border-gray-200 gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Filter size={14} className="absolute left-3 top-3 text-gray-400" />
              <select className="appearance-none bg-white border border-gray-300 rounded-lg pl-9 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option>All Status</option>
                <option>Completed</option>
                <option>Processing</option>
                <option>Failed</option>
              </select>
              <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <FileText size={24} className="text-red-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Failed to Load Exports</h3>
          <p className="text-gray-500 text-sm mb-6 max-w-md">
            {error}
          </p>
          <div className="flex gap-3">
            <button 
              onClick={handleRetry}
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center"
            >
              <RefreshCw size={16} className="mr-2" />
              Try Again
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-700 text-sm rounded-lg hover:bg-gray-300 transition-colors font-medium">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Empty state
  if (!hasData && !loading) {
    return (
      <div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border-b border-gray-200 gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Filter size={14} className="absolute left-3 top-3 text-gray-400" />
              <select className="appearance-none bg-white border border-gray-300 rounded-lg pl-9 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option>All Status</option>
                <option>Completed</option>
                <option>Processing</option>
                <option>Failed</option>
              </select>
              <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <FileText size={24} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No exports found</h3>
          <p className="text-gray-500 text-sm mb-6 max-w-md">
            No export data is available. Create your first export to get started.
          </p>
          <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Create First Export
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border-b border-gray-200 gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Filter size={14} className="absolute left-3 top-3 text-gray-400" />
            <select className="appearance-none bg-white border border-gray-300 rounded-lg pl-9 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option>All Status</option>
              <option>Completed</option>
              <option>Processing</option>
              <option>Failed</option>
            </select>
            <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
          </div>

          <div className="relative">
            <select className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option>All Types</option>
              <option>Company</option>
              <option>People</option>
            </select>
            <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
          </div>

          <div className="relative">
            <select className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option>All Time</option>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
            <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <div className="relative w-full sm:w-auto">
          <Search size={16} className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or criteria..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-64"
          />
        </div>
      </div>

      {/* Mobile Card View */}
      {isMobile ? (
        <div className="p-4 space-y-3">
          {currentExports.map((exportItem) => (
            <MobileCardView key={exportItem.id} exportItem={exportItem} />
          ))}
        </div>
      ) : (
        /* Desktop Table View */
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Export Name
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Type
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Records
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider min-w-[300px]">
                  Search Criteria
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Last Modified
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentExports.map((exportItem) => (
                <tr key={exportItem.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <FileText size={16} className="text-blue-500" />
                      <span className="text-sm font-medium text-gray-900">{exportItem.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      {getTypeIcon(exportItem.type)}
                      <span className="text-sm text-gray-600">{exportItem.type}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-900 font-medium">
                      {exportItem.records?.toLocaleString() || 0}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-600 line-clamp-2">
                      {exportItem.searchCriteria}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-600">{formatDate(exportItem.lastModified)}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={(e) => handleDownload(exportItem.id, e)}
                        disabled={loading}
                        className="inline-flex items-center px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Download size={14} className="mr-1.5" />
                        {loading ? '...' : 'Download'}
                      </button>
                      
                      {/* Action Menu */}
                      <div className="relative">
                        <button 
                          onClick={(e) => handleActionMenu(exportItem.id, e)}
                          className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <MoreVertical size={16} />
                        </button>
                        
                        {showActionMenu === exportItem.id && (
                          <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg z-10 w-36 py-1">
                            <button
                              onClick={(e) => handleAction('edit', exportItem, e)}
                              className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Edit size={14} />
                              <span>Edit</span>
                            </button>
                            <button
                              onClick={(e) => handleAction('view', exportItem, e)}
                              className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Eye size={14} />
                              <span>View</span>
                            </button>
                            <button
                              onClick={(e) => handleAction('share', exportItem, e)}
                              className="flex items-center space-x-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Share2 size={14} />
                              <span>Share</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {filteredExports.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50 gap-3">
          <div className="text-sm text-gray-700">
            <span className="font-medium">
              {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredExports.length)}
            </span> of <span className="font-medium">{filteredExports.length}</span> Results
          </div>
          
          <div className="flex items-center space-x-1">
            <button 
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} />
            </button>
            
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }
              
              return (
                <button
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  className={`px-3 py-1 text-sm rounded-lg font-medium min-w-8 text-center ${
                    currentPage === pageNum
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
            
            <button 
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight size={16} />
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-700 hidden xs:inline">Jump to page</span>
            <input
              type="number"
              min="1"
              max={totalPages}
              value={currentPage}
              onChange={(e) => {
                const page = Math.max(1, Math.min(totalPages, Number(e.target.value)));
                setCurrentPage(page);
              }}
              className="w-12 px-2 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center"
            />
            <span className="text-sm text-gray-500">of {totalPages}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExportTable;