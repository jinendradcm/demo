// import { useState, useRef, useEffect } from 'react';
// import { 
//   Filter,
//   Building2, 
//   BarChart2,
//   Users,
//   Building,
//   MapPin,
//   Link2,
//   FileText,
//   ChevronDown,
//   ChevronUp
// } from 'lucide-react';

// // Simple Collapsible Section Component
// const CollapsibleSection = ({ title, icon: Icon, isOpen, onToggle, children, color = "blue" }) => {
//   const colorClasses = {
//     blue: 'border-blue-200 bg-blue-50',
//     green: 'border-green-200 bg-green-50',
//     purple: 'border-purple-200 bg-purple-50',
//     orange: 'border-orange-200 bg-orange-50',
//     cyan: 'border-cyan-200 bg-cyan-50',
//     indigo: 'border-indigo-200 bg-indigo-50'
//   };

//   return (
//     <div className={`border rounded-lg ${colorClasses[color]}`}>
//       <button
//         onClick={onToggle}
//         className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-opacity-80 transition"
//       >
//         <div className="flex items-center gap-2">
//           <Icon className="h-4 w-4" />
//           <span className="font-medium text-sm">{title}</span>
//         </div>
//         {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
//       </button>
//       {isOpen && (
//         <div className="px-4 pb-4">
//           {children}
//         </div>
//       )}
//     </div>
//   );
// };

// // Simple Filter Dropdown Component
// const SimpleFilterDropdown = ({ 
//   title, 
//   options, 
//   value, 
//   onChange, 
//   isMulti = false,
//   placeholder = "Select...",
//   searchable = false
// }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');

//   const filteredOptions = searchable 
//     ? options.filter(option => 
//         option.toLowerCase().includes(searchTerm.toLowerCase())
//       )
//     : options;

//   const handleSelect = (option) => {
//     if (isMulti) {
//       const newValue = value.includes(option) 
//         ? value.filter(item => item !== option)
//         : [...value, option];
//       onChange(newValue);
//     } else {
//       onChange(option);
//       setIsOpen(false);
//     }
//   };

//   const getDisplayText = () => {
//     if (isMulti && value.length > 0) {
//       return `${value.length} selected`;
//     }
//     if (!isMulti && value) {
//       return value;
//     }
//     return placeholder;
//   };

//   return (
//     <div className="relative">
//       <label className="text-xs font-semibold text-gray-700 mb-2 block">{title}</label>
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 bg-white text-left flex justify-between items-center"
//       >
//         <span className="truncate">{getDisplayText()}</span>
//         <ChevronDown size={16} className="text-gray-400" />
//       </button>
      
//       {isOpen && (
//         <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
//           {searchable && (
//             <div className="p-2 border-b">
//               <input
//                 type="text"
//                 placeholder="Search..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
//                 onClick={(e) => e.stopPropagation()}
//               />
//             </div>
//           )}
//           {filteredOptions.map((option, index) => (
//             <div
//               key={index}
//               onClick={() => handleSelect(option)}
//               className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 ${
//                 (isMulti && value.includes(option)) || (!isMulti && value === option)
//                   ? 'bg-blue-50 text-blue-700'
//                   : ''
//               }`}
//             >
//               {option}
//             </div>
//           ))}
//           {filteredOptions.length === 0 && (
//             <div className="px-3 py-2 text-sm text-gray-500">No options found</div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// // Enhanced CompanySearchFilters Component with ALL requested filters
// const CompanySearchFilters = ({ filters, setFilters, onApplyFilters, onClearAll }) => {
//   const [localFilters, setLocalFilters] = useState(filters);
//   const [openSections, setOpenSections] = useState({
//     basicInfo: true,
//     industry: false,
//     sizeScale: false,
//     companyType: false,
//     geography: false,
//     socialMedia: false,
//     associatedInfo: false
//   });

//   // Update localFilters when parent filters change
//   useEffect(() => {
//     setLocalFilters(filters);
//   }, [filters]);

//   const toggleSection = (section) => {
//     setOpenSections(prev => ({
//       ...prev,
//       [section]: !prev[section]
//     }));
//   };

//   const updateFilter = (key, value) => {
//     setLocalFilters(prev => ({ ...prev, [key]: value }));
//   };

//   const handleApply = () => {
//     setFilters(localFilters);
//     onApplyFilters(localFilters);
//   };

//   const handleReset = () => {
//     const resetFilters = {
//       company_name: "",
//       website: "",
//       hq: "",
//       industry: [],
//       sub_industry: [],
//       industry_served: [],
//       specialization: [],
//       sic_codes: [],
//       naics: [],
//       linkedin_employees_min: "",
//       linkedin_employees_max: "",
//       employee_size_min: "",
//       employee_size_max: "",
//       ownership_type: [],
//       product_based: "",
//       founded_year_min: "",
//       founded_year_max: "",
//       company_country: [],
//       company_state: [],
//       company_city: "",
//       company_postal_code: "",
//       locations_details: "",
//       company_linkedin_url: "",
//       associated_names: "",
//       associated_websites: ""
//     };
//     setLocalFilters(resetFilters);
//     setFilters(resetFilters);
//     onApplyFilters(resetFilters);
//   };

//   // Filter options data
//   const industries = [
//     "Technology", "Healthcare", "Finance", "Manufacturing", "Retail", 
//     "Education", "Real Estate", "Energy", "Transportation", "Hospitality"
//   ];

//   const subIndustries = [
//     "Software Development", "Hardware Manufacturing", "IT Services", 
//     "Cloud Computing", "Digital Marketing", "Medical Devices", 
//     "Pharmaceuticals", "Insurance", "Investment Banking", "Commercial Banking"
//   ];

//   const industryServed = [
//     "B2B Enterprise", "B2C Consumer", "Healthcare", "Education", 
//     "Government", "Financial Services", "Retail", "Manufacturing"
//   ];

//   const specializations = [
//     "Artificial Intelligence", "Machine Learning", "Cloud Computing", 
//     "Cybersecurity", "Fintech", "Healthtech", "Edtech", "Clean Energy"
//   ];

//   const ownershipTypes = [
//     "Public", "Private", "Non-profit", "Partnership", 
//     "Sole Proprietorship", "LLC", "Corporation", "Startup"
//   ];

//   const productBasedOptions = ["Yes", "No"];

//   const countries = [
//     "United States", "Canada", "United Kingdom", "Germany", "France", 
//     "Australia", "Japan", "China", "India", "Brazil", "Mexico"
//   ];

//   const states = [
//     "California", "New York", "Texas", "Florida", "Illinois", 
//     "Washington", "Massachusetts", "Georgia", "Colorado", "Arizona"
//   ];

//   const employeeRanges = ["1-10", "11-50", "51-200", "201-500", "501-1000", "1001-5000", "5000+"];

//   return (
//     <div className="space-y-4">
//       <div className="flex items-center justify-between">
//         <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
//           <Filter className="h-5 w-5 text-blue-600" />
//           Company Filters
//         </h3>
//         <button
//           onClick={handleReset}
//           className="text-sm text-gray-600 hover:text-gray-800 transition"
//         >
//           Reset All
//         </button>
//       </div>

//       <div className="space-y-3 max-h-[calc(100vh-200px)] overflow-y-auto">
//         {/* === BASIC INFO === */}
//         <CollapsibleSection
//           title="Basic Info"
//           icon={Building2}
//           isOpen={openSections.basicInfo}
//           onToggle={() => toggleSection("basicInfo")}
//           color="blue"
//         >
//           <div className="space-y-3">
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Company Name</label>
//               <input
//                 type="text"
//                 placeholder="Enter company name"
//                 value={localFilters.company_name || ""}
//                 onChange={(e) => updateFilter("company_name", e.target.value)}
//                 className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
//               />
//             </div>
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Website</label>
//               <input
//                 type="text"
//                 placeholder="e.g., company.com"
//                 value={localFilters.website || ""}
//                 onChange={(e) => updateFilter("website", e.target.value)}
//                 className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
//               />
//             </div>
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">HQ Location</label>
//               <input
//                 type="text"
//                 placeholder="Headquarters location"
//                 value={localFilters.hq || ""}
//                 onChange={(e) => updateFilter("hq", e.target.value)}
//                 className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
//               />
//             </div>
//           </div>
//         </CollapsibleSection>

//         {/* === INDUSTRY === */}
//         <CollapsibleSection
//           title="Industry"
//           icon={BarChart2}
//           isOpen={openSections.industry}
//           onToggle={() => toggleSection("industry")}
//           color="green"
//         >
//           <div className="space-y-3">
//             <SimpleFilterDropdown
//               title="Industry"
//               options={industries}
//               value={localFilters.industry || []}
//               onChange={(value) => updateFilter("industry", value)}
//               isMulti={true}
//               searchable={true}
//             />
//             <SimpleFilterDropdown
//               title="Sub Industry"
//               options={subIndustries}
//               value={localFilters.sub_industry || []}
//               onChange={(value) => updateFilter("sub_industry", value)}
//               isMulti={true}
//               searchable={true}
//             />
//             <SimpleFilterDropdown
//               title="Industry Served"
//               options={industryServed}
//               value={localFilters.industry_served || []}
//               onChange={(value) => updateFilter("industry_served", value)}
//               isMulti={true}
//               searchable={true}
//             />
//             <SimpleFilterDropdown
//               title="Specialization"
//               options={specializations}
//               value={localFilters.specialization || []}
//               onChange={(value) => updateFilter("specialization", value)}
//               isMulti={true}
//               searchable={true}
//             />
//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">SIC Codes</label>
//                 <input
//                   type="text"
//                   placeholder="e.g., 7372"
//                   value={localFilters.sic_codes || ""}
//                   onChange={(e) => updateFilter("sic_codes", e.target.value)}
//                   className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">NAICS</label>
//                 <input
//                   type="text"
//                   placeholder="e.g., 541511"
//                   value={localFilters.naics || ""}
//                   onChange={(e) => updateFilter("naics", e.target.value)}
//                   className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
//                 />
//               </div>
//             </div>
//           </div>
//         </CollapsibleSection>

//         {/* === SIZE & SCALE === */}
//         <CollapsibleSection
//           title="Size & Scale"
//           icon={Users}
//           isOpen={openSections.sizeScale}
//           onToggle={() => toggleSection("sizeScale")}
//           color="purple"
//         >
//           <div className="space-y-3">
//             <SimpleFilterDropdown
//               title="LinkedIn Employee Range"
//               options={employeeRanges}
//               value={localFilters.linkedin_employees_min || ""}
//               onChange={(value) => updateFilter("linkedin_employees_min", value)}
//               placeholder="Select range"
//             />
//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">Employees Min</label>
//                 <input
//                   type="number"
//                   placeholder="Min"
//                   value={localFilters.employee_size_min || ""}
//                   onChange={(e) => updateFilter("employee_size_min", e.target.value)}
//                   className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">Employees Max</label>
//                 <input
//                   type="number"
//                   placeholder="Max"
//                   value={localFilters.employee_size_max || ""}
//                   onChange={(e) => updateFilter("employee_size_max", e.target.value)}
//                   className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
//                 />
//               </div>
//             </div>
//           </div>
//         </CollapsibleSection>

//         {/* === COMPANY TYPE & OWNERSHIP === */}
//         <CollapsibleSection
//           title="Company Type & Ownership"
//           icon={Building}
//           isOpen={openSections.companyType}
//           onToggle={() => toggleSection("companyType")}
//           color="orange"
//         >
//           <div className="space-y-3">
//             <SimpleFilterDropdown
//               title="Ownership Type"
//               options={ownershipTypes}
//               value={localFilters.ownership_type || []}
//               onChange={(value) => updateFilter("ownership_type", value)}
//               isMulti={true}
//             />
//             <SimpleFilterDropdown
//               title="Product Based"
//               options={productBasedOptions}
//               value={localFilters.product_based || ""}
//               onChange={(value) => updateFilter("product_based", value)}
//             />
//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">Founded Year Min</label>
//                 <input
//                   type="number"
//                   placeholder="e.g., 2000"
//                   value={localFilters.founded_year_min || ""}
//                   onChange={(e) => updateFilter("founded_year_min", e.target.value)}
//                   className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-semibold text-gray-700 mb-2 block">Founded Year Max</label>
//                 <input
//                   type="number"
//                   placeholder="e.g., 2023"
//                   value={localFilters.founded_year_max || ""}
//                   onChange={(e) => updateFilter("founded_year_max", e.target.value)}
//                   className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
//                 />
//               </div>
//             </div>
//           </div>
//         </CollapsibleSection>

//         {/* === GEOGRAPHY === */}
//         <CollapsibleSection
//           title="Geography"
//           icon={MapPin}
//           isOpen={openSections.geography}
//           onToggle={() => toggleSection("geography")}
//           color="cyan"
//         >
//           <div className="space-y-3">
//             <SimpleFilterDropdown
//               title="Country"
//               options={countries}
//               value={localFilters.company_country || []}
//               onChange={(value) => updateFilter("company_country", value)}
//               isMulti={true}
//               searchable={true}
//             />
//             <SimpleFilterDropdown
//               title="State"
//               options={states}
//               value={localFilters.company_state || []}
//               onChange={(value) => updateFilter("company_state", value)}
//               isMulti={true}
//               searchable={true}
//             />
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">City</label>
//               <input
//                 type="text"
//                 placeholder="Enter city"
//                 value={localFilters.company_city || ""}
//                 onChange={(e) => updateFilter("company_city", e.target.value)}
//                 className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
//               />
//             </div>
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Postal Code</label>
//               <input
//                 type="text"
//                 placeholder="e.g., 94105"
//                 value={localFilters.company_postal_code || ""}
//                 onChange={(e) => updateFilter("company_postal_code", e.target.value)}
//                 className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
//               />
//             </div>
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Locations Details</label>
//               <input
//                 type="text"
//                 placeholder="Additional location details"
//                 value={localFilters.locations_details || ""}
//                 onChange={(e) => updateFilter("locations_details", e.target.value)}
//                 className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
//               />
//             </div>
//           </div>
//         </CollapsibleSection>

//         {/* === SOCIAL MEDIA PRESENCE === */}
//         <CollapsibleSection
//           title="Social Media Presence"
//           icon={Link2}
//           isOpen={openSections.socialMedia}
//           onToggle={() => toggleSection("socialMedia")}
//           color="indigo"
//         >
//           <div>
//             <label className="text-xs font-semibold text-gray-700 mb-2 block">LinkedIn URL</label>
//             <input
//               type="text"
//               placeholder="LinkedIn company page URL"
//               value={localFilters.company_linkedin_url || ""}
//               onChange={(e) => updateFilter("company_linkedin_url", e.target.value)}
//               className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
//             />
//           </div>
//         </CollapsibleSection>

//         {/* === ASSOCIATED INFO === */}
//         <CollapsibleSection
//           title="Associated Info"
//           icon={FileText}
//           isOpen={openSections.associatedInfo}
//           onToggle={() => toggleSection("associatedInfo")}
//           color="purple"
//         >
//           <div className="space-y-3">
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Associated Names</label>
//               <input
//                 type="text"
//                 placeholder="Other company names"
//                 value={localFilters.associated_names || ""}
//                 onChange={(e) => updateFilter("associated_names", e.target.value)}
//                 className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
//               />
//             </div>
//             <div>
//               <label className="text-xs font-semibold text-gray-700 mb-2 block">Associated Websites</label>
//               <input
//                 type="text"
//                 placeholder="Other company websites"
//                 value={localFilters.associated_websites || ""}
//                 onChange={(e) => updateFilter("associated_websites", e.target.value)}
//                 className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
//               />
//             </div>
//           </div>
//         </CollapsibleSection>
//       </div>

//       <button
//         onClick={handleApply}
//         className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 mt-4"
//       >
//         <Filter size={16} />
//         Apply Filters
//       </button>
//     </div>
//   );
// };

// export default CompanySearchFilters;  