import { useState, useRef, useEffect } from 'react';
import {
  Building2,
  Filter,
  X,
  BarChart2,
  Users,
  Building,
  MapPin,
  Link2,
  FileText,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Info,
  Check,
  Mail,
  Copy,
  Columns,
  Globe,
  Download,
  Upload,
  List,
  Search,
  SlidersHorizontal,
  Table,
  Briefcase,
  Calendar,
  User,
  Menu
} from 'lucide-react';

// LinkedIn Icon Component - Fixed with correct SVG
const LinkedInIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.925-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

// Twitter (X) Icon Component
const TwitterIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
const CopyToClipboardButton = ({ text, type = "text", onCopy, size = 14, icon: Icon = null, disabled = false }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text || disabled) return;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (onCopy) onCopy(`${type} copied to clipboard`);

      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      if (onCopy) onCopy(`Failed to copy ${type}`, 'error');
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`p-1.5 rounded transition border ${disabled
        ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
        : copied
          ? 'bg-indigo-50 text-indigo-600 border-indigo-200'
          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
        }`}
      title={disabled ? `No ${type} available` : copied ? `Copied!` : `Copy ${type}`}
      disabled={disabled}
    >
      {copied ? <Check size={size} /> : Icon ? <Icon size={size} /> : <Copy size={size} />}
    </button>
  );
};

// Facebook Icon Component
const FacebookIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

// Import your actual services
import SearchService from '../../services/searchService';
import ExportService from '../../services/exportService';

const isIncExcObject = (v) => {
  return (
    v &&
    typeof v === 'object' &&
    !Array.isArray(v) &&
    (Object.prototype.hasOwnProperty.call(v, 'include') || Object.prototype.hasOwnProperty.call(v, 'exclude'))
  );
};

const cleanEmpty = (obj = {}) => {
  const out = {};
  Object.entries(obj).forEach(([k, v]) => {
    if (v === undefined || v === null) return;
    if (Array.isArray(v) && v.length === 0) return;
    if (typeof v === 'string' && v.trim() === '') return;
    out[k] = v;
  });
  return out;
};

// Convert { include: [], exclude: [] } / array / object item to a readable label string
const toLabel = (v) => {
  if (v === null || v === undefined) return '';
  if (typeof v === 'string' || typeof v === 'number') return String(v);
  if (Array.isArray(v)) return v.join(', ');
  // If it's an include/exclude object, show included values primarily
  if (typeof v === 'object') {
    if (Array.isArray(v.include) && v.include.length) return v.include.join(', ');
    if (Array.isArray(v.exclude) && v.exclude.length) return `Exclude: ${v.exclude.join(', ')}`;
    if (v.label) return String(v.label);
    // fallback
    try { return JSON.stringify(v); } catch { return String(v); }
  }
  return String(v);
};

const flattenIncExcFilters = (filters = {}) => {
  const out = {};

  Object.entries(filters || {}).forEach(([key, val]) => {
    if (val === undefined || val === null) return;

    // include/exclude shaped object
    if (isIncExcObject(val)) {
      if (Array.isArray(val.include) && val.include.length) out[`include_${key}`] = val.include;
      if (Array.isArray(val.exclude) && val.exclude.length) out[`exclude_${key}`] = val.exclude;
      return;
    }

    // If value is an array -> keep as-is (only if non-empty)
    if (Array.isArray(val)) {
      if (val.length) out[key] = val;
      return;
    }

    // Primitive (string/number/boolean) -> pass through when non-empty string
    if (typeof val === 'string') {
      if (val.trim() !== '') out[key] = val;
      return;
    }

    // numbers/booleans -> keep
    out[key] = val;
  });

  return cleanEmpty(out);
};
const hasAnyArr = (arr) => Array.isArray(arr) && arr.length > 0;

// Enhanced Search Service using your actual SearchService
const EnhancedSearchService = {
  useMockData: false,

  // Main company search API - INTEGRATED
  searchCompanies: async (filters) => {
    try {
      const flattened = flattenIncExcFilters(filters || {});
      const apiFilters = toQueryShape(flattened);
      const response = await SearchService.searchCompanies(apiFilters);

      return {
        success: true,
        data: response.data || [],
        total: response.total || 0,
        totalPages: response.totalPages || 0,
        page: response.page || 1,
        limit: response.limit || 25,
        hasMore: response.hasMore || false,
        nextCursor: response.nextCursor || null
      };
    } catch (error) {
      console.error('Search service error:', error);
      return {
        success: false,
        data: [],
        total: 0,
        totalPages: 0,
        page: filters.page || 1,
        limit: filters.limit || 25,
        error: error.message
      };
    }
  },

  // Expand columns API - INTEGRATED
  expandColumns: async (type, ids, columns) => {
    try {
      const response = await SearchService.expandColumns(type, ids, columns);
      return {
        success: true,
        data: response.data || {}
      };
    } catch (error) {
      console.error('Expand columns error:', error);
      return {
        success: false,
        data: {},
        error: error.message
      };
    }
  },

  getFilterOptions: async (type = "companies") => {
    try {
      // If your real SearchService exposes getFilterOptions, call it; otherwise return empty options
      if (SearchService && typeof SearchService.getFilterOptions === 'function') {
        const resp = await SearchService.getFilterOptions(type);
        return resp || {};
      }
      return {};
    } catch (error) {
      console.error('getFilterOptions error:', error);
      return {};
    }
  },


  // Company suggestions API - INTEGRATED
  getCompanySuggestions: async (field, query = "", limit = 10) => {
    try {
      const response = await SearchService.getCompanySuggestions(field, query, limit);
      return {
        success: true,
        suggestions: response.suggestions || []
      };
    } catch (error) {
      console.error('Company suggestions error:', error);
      return {
        success: false,
        suggestions: [],
        error: error.message
      };
    }
  },

  // Field-specific suggestions API - INTEGRATED
  getFieldSuggestions: async (field, query = "", limit = 10) => {
    try {
      const response = await SearchService.getCompanySuggestions(field, query, limit);
      return {
        success: true,
        suggestions: response.suggestions || []
      };
    } catch (error) {
      console.error('Field suggestions error:', error);
      return {
        success: false,
        suggestions: [],
        error: error.message
      };
    }
  },

  // Export search results - INTEGRATED
  exportSearchResults: async (filters, fileName) => {
    try {
      const flattened = flattenIncExcFilters(filters || {});
      const apiFilters = toQueryShape(flattened);
      const response = await SearchService.exportSearchResults('companies', apiFilters, fileName);
      return {
        success: true,
        data: response.data,
        downloadUrl: response.downloadUrl
      };
    } catch (error) {
      console.error('Export error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  },

  // Save selected companies
  saveCompanies: async (companyIds) => {
    try {
      // This would need to be implemented in your SearchService
      // For now, we'll simulate success
      console.log('Saving companies:', companyIds);
      return {
        success: true,
        data: { saved: companyIds },
        savedCount: companyIds.length
      };
    } catch (error) {
      console.error('Save companies error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  },

  // Upload search for companies - INTEGRATED
  searchByUploadCompanies: async (file, page = 1) => {
    try {
      const response = await SearchService.searchByUploadCompanies(file, page);
      return {
        success: true,
        data: response.data || [],
        total: response.total || 0,
        totalPages: response.totalPages || 0,
        page: response.page || page,
        perPage: response.perPage || 25,
        detectedColumns: response.detectedColumns || [],
        ...response
      };
    } catch (error) {
      console.error('Upload search error:', error);
      return {
        success: false,
        data: [],
        total: 0,
        totalPages: 0,
        page: page,
        perPage: 25,
        detectedColumns: [],
        error: error.message
      };
    }
  },

  // Export Requests API - INTEGRATED
  getExportRequests: async (filters = {}) => {
    try {
      const response = await SearchService.getExportRequests(filters);

      return {
        success: true,
        data: response.data || [],
        total: response.total || 0,
        ...response
      };
    } catch (error) {
      console.error('Export requests error:', error);
      return {
        success: false,
        data: [],
        total: 0,
        error: error.message
      };
    }
  },
};

function toQueryShape(flattenedFilters = {}) {
  const out = {};
  Object.entries(flattenedFilters || {}).forEach(([k, v]) => {
    if (v === undefined || v === null) return;

    // If it's an include/exclude shaped object (rare here), keep as-is
    if (typeof v === 'object' && !Array.isArray(v) && (v.include || v.exclude)) {
      out[k] = v;
      return;
    }

    // Arrays and primitives passthrough
    out[k] = v;
  });
  return out;
}


// Toast Notification Component
const ToastNotification = ({ message, type = 'success', onClose, isVisible }) => {
  const bgColors = {
    success: 'bg-indigo-50 border-indigo-200',
    error: 'bg-rose-50 border-rose-200',
    info: 'bg-sky-50 border-sky-200',
    warning: 'bg-amber-50 border-amber-200'
  };

  const textColors = {
    success: 'text-indigo-800',
    error: 'text-rose-800',
    info: 'text-sky-800',
    warning: 'text-amber-800'
  };

  const icons = {
    success: <CheckCircle className="h-5 w-5 text-indigo-600" />,
    error: <X className="h-5 w-5 text-rose-600" />,
    info: <Info className="h-5 w-5 text-sky-600" />,
    warning: <AlertCircle className="h-5 w-5 text-amber-600" />
  };

  if (!isVisible) return null;

  return (
    <div className={`fixed top-4 right-4 z-50 max-w-sm w-full ${bgColors[type]} border rounded-lg shadow-lg p-4 animate-in slide-in-from-right-full duration-300`}>
      <div className="flex items-start gap-3">
        {icons[type]}
        <div className="flex-1">
          <p className={`text-sm font-medium ${textColors[type]}`}>
            {message}
          </p>
        </div>
        <button
          onClick={onClose}
          className={`p-1 rounded-full hover:bg-opacity-20 transition ${type === 'success' ? 'hover:bg-indigo-200' :
            type === 'error' ? 'hover:bg-rose-200' :
              type === 'info' ? 'hover:bg-sky-200' :
                'hover:bg-amber-200'
            }`}
        >
          <X size={16} className={textColors[type]} />
        </button>
      </div>
    </div>
  );
};

// LinkedIn Button Component - Now redirects instead of copying
const LinkedInButton = ({ linkedinUrl, size = 14 }) => {
  const handleClick = () => {
    if (!linkedinUrl || typeof window === 'undefined') return;

    // Open LinkedIn URL in new tab
    window.open(linkedinUrl, '_blank', 'noopener,noreferrer');
  };

  const isDisabled = !linkedinUrl;

  return (
    <button
      onClick={handleClick}
      className={`p-1.5 rounded transition border ${isDisabled
        ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
        }`}
      title={isDisabled ? 'No LinkedIn available' : `Open LinkedIn profile`}
      disabled={isDisabled}
    >
      <LinkedInIcon size={size} />
    </button>
  );
};

// Website Button Component - Now redirects instead of copying
const WebsiteButton = ({ url, size = 14 }) => {
  const handleClick = () => {
    if (!url) return;

    // Open website URL in new tab
    let websiteUrl = url;
    if (!websiteUrl.startsWith('http://') && !websiteUrl.startsWith('https://')) {
      websiteUrl = 'https://' + websiteUrl;
    }
    window.open(websiteUrl, '_blank', 'noopener,noreferrer');
  };

  const isDisabled = !url;

  return (
    <button
      onClick={handleClick}
      className={`p-1.5 rounded transition border ${isDisabled
        ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
        }`}
      title={isDisabled ? 'No website available' : `Open website`}
      disabled={isDisabled}
    >
      <Globe size={size} />
    </button>
  );
};

// Associated Websites Button Component - Now redirects instead of copying
const AssociatedWebsitesButton = ({ url, size = 14 }) => {
  const handleClick = () => {
    if (!url) return;

    // Open associated website URL in new tab
    let websiteUrl = url;
    if (!websiteUrl.startsWith('http://') && !websiteUrl.startsWith('https://')) {
      websiteUrl = 'https://' + websiteUrl;
    }
    window.open(websiteUrl, '_blank', 'noopener,noreferrer');
  };

  const isDisabled = !url;

  return (
    <button
      onClick={handleClick}
      className={`p-1.5 rounded transition border ${isDisabled
        ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
        }`}
      title={isDisabled ? 'No associated website available' : `Open associated website`}
      disabled={isDisabled}
    >
      <Link2 size={size} />
    </button>
  );
};

// Professional Filter Toggle Component - Capsule Style
const FilterToggle = ({ includeMode, onToggle, disabled = false, size = "md", showOnlyInclude = false, hideCapsule = false }) => {
  const sizeClasses = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-1.5 text-sm',
    lg: 'px-5 py-2 text-base'
  };

  if (hideCapsule) {
    return null;
  }

  if (showOnlyInclude) {
    return (
      <div className={`inline-flex items-center ${sizeClasses[size]} bg-indigo-100 text-indigo-800 font-medium rounded-full shadow-sm border border-indigo-300`}>
        <Check size={14} className="mr-1.5" />
        Only Include
      </div>
    );
  }

  return (
    <div className={`flex bg-slate-100 rounded-full p-0.5 ${disabled ? 'opacity-50' : ''}`}>
      <button
        onClick={() => !disabled && onToggle(true)}
        className={`${sizeClasses[size]} font-medium rounded-full transition-all duration-200 ${includeMode
          ? 'bg-indigo-100 text-indigo-800 shadow-sm border border-indigo-300'
          : 'text-slate-600 hover:text-slate-800 bg-white border border-transparent'
          } ${disabled ? 'cursor-not-allowed' : ''}`}
        disabled={disabled}
      >
        Include
      </button>
      <button
        onClick={() => !disabled && onToggle(false)}
        className={`${sizeClasses[size]} font-medium rounded-full transition-all duration-200 ${!includeMode
          ? 'bg-rose-100 text-rose-800 shadow-sm border border-rose-300'
          : 'text-slate-600 hover:text-slate-800 bg-white border border-transparent'
          } ${disabled ? 'cursor-not-allowed' : ''}`}
        disabled={disabled}
      >
        Exclude
      </button>
    </div>
  );
};

// Enhanced Professional Filter Input Component with Suggestions
const ProfessionalFilterInput = ({
  title,
  value,
  includeMode = true,
  onValueChange,
  onModeChange,
  placeholder = "Enter values...",
  type = "text",
  onEnterPress,
  bulkMode,
  onBulkModeToggle,
  showBulkButton = true,
  showToggle = true,
  disabled = false,
  showOnlyInclude = false,
  suggestionsField = null
}) => {
  const [inputValue, setInputValue] = useState('');
  const [includeValues, setIncludeValues] = useState('');
  const [excludeValues, setExcludeValues] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);

  // Handle both array and object formats for value
  const values = Array.isArray(value) ? value : (value && value.include ? value.include : []);
  const excludeValuesFromProps = Array.isArray(value) ? [] : (value && value.exclude ? value.exclude : []);

  // Debounce timer ref
  const debounceTimerRef = useRef(null);

  // Fetch suggestions with debounce
  const fetchSuggestions = async (searchTerm) => {
    if (!suggestionsField || !searchTerm.trim() || searchTerm.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    setIsLoadingSuggestions(true);
    try {
      const response = await SearchService.getCompanySuggestions(
        suggestionsField,
        searchTerm,
        10
      );
      setSuggestions(response?.suggestions ?? []);

      if (response && response.suggestions) {
        setSuggestions(response.suggestions);
      } else {
        setSuggestions([]);
      }
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      setSuggestions([]);
    } finally {
      setIsLoadingSuggestions(false);
    }
  };

  // Debounced input handler
  const handleInputChange = (newValue) => {
    setInputValue(newValue);

    // Clear existing timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // Set new timer for debounce (300ms)
    debounceTimerRef.current = setTimeout(() => {
      fetchSuggestions(newValue);
    }, 300);
  };

  const handleAddValue = () => {
    if (disabled) return;
    const v = (inputValue || '').toString().trim();
    if (!v) return;

    const currentValue = Array.isArray(value) ? { include: value, exclude: [] } : (value || { include: [], exclude: [] });
    const next = { ...currentValue };
    if (includeMode) next.include = [...(next.include || []), v];
    else next.exclude = [...(next.exclude || []), v];

    onValueChange(next);
    // immediately trigger parent immediate-search handler (if provided)
    if (onEnterPress) onEnterPress({ field: suggestionsField || title?.toLowerCase?.() || 'field', value: next });

    setInputValue('');
    setSuggestions([]);
    setShowSuggestions(false);
  };

  // Remove by index (from include list)
  const handleRemoveValue = (indexToRemove) => {
    if (disabled) return;

    const currentValue = Array.isArray(value) ? { include: value, exclude: [] } : (value || { include: [], exclude: [] });
    const next = { ...currentValue };
    next.include = (next.include || []).filter((_, idx) => idx !== indexToRemove);

    onValueChange(next);
    if (onEnterPress) onEnterPress({ field: suggestionsField || title?.toLowerCase?.() || 'field', value: next });
  };

  // Key handling — Enter adds the typed text, Escape closes suggestions
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddValue();
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  // When a suggestion is clicked, add it and search immediately
  const handleSuggestionClick = (suggestion) => {
    if (!suggestion) return;
    const val = typeof suggestion === 'string' ? suggestion : (suggestion?.toString?.() || '');

    const currentValue = Array.isArray(value) ? { include: value, exclude: [] } : (value || { include: [], exclude: [] });
    const next = { ...currentValue };
    if (includeMode) next.include = [...(next.include || []), val];
    else next.exclude = [...(next.exclude || []), val];

    onValueChange(next);
    if (onEnterPress) onEnterPress({ field: suggestionsField || title?.toLowerCase?.() || 'field', value: next });

    setInputValue('');
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handleBulkApply = () => {
    if (disabled) return;

    // trim each line and remove blanks
    const includeArray = includeValues
      .split('\n')
      .map(v => v.trim())
      .filter(Boolean);

    const excludeArray = excludeValues
      .split('\n')
      .map(v => v.trim())
      .filter(Boolean);

    const bulkData = {
      include: includeArray,
      exclude: excludeArray
    };
    onValueChange(bulkData);

    // 2) Trigger immediate search — pass the field key so parent merges & searches immediately.
    // Use suggestionsField (Sidebar passes 'company_name', etc.) or fallback to title -> lowercase
    const fieldKey = suggestionsField || (title && title.toLowerCase && title.toLowerCase()) || 'field';

    if (onEnterPress) {
      // Parent.handleImmediateSearch expects { field, value }
      onEnterPress({ field: fieldKey, value: bulkData });
    }

    // 3) Optional: exit bulk mode automatically after apply
    // onBulkModeToggle(false);

    // 4) Cleanup UI
    setInputValue('');
    setIncludeValues('');
    setExcludeValues('');
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handleBulkCancel = () => {
    setIncludeValues('');
    setExcludeValues('');
    onBulkModeToggle(false);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  // Initialize bulk values when entering bulk mode
  useEffect(() => {
    if (bulkMode) {
      const currentValue = Array.isArray(value) ? { include: value, exclude: [] } : value;
      setIncludeValues((currentValue?.include || []).join('\n'));
      setExcludeValues((currentValue?.exclude || []).join('\n'));
    }
  }, [bulkMode, value]);

  if (bulkMode) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-slate-900">{title}</label>
          <button
            onClick={handleBulkCancel}
            className="text-sm text-slate-500 hover:text-slate-700 font-medium"
            disabled={disabled}
          >
            Cancel
          </button>
        </div>

        {showToggle && (
          <div>
            <FilterToggle
              includeMode={includeMode}
              onToggle={onModeChange}
              disabled={disabled}
              size="sm"
              hideCapsule={true}
            />
          </div>
        )}

        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-slate-700 mb-1 block">Include (one per line)</label>
            <textarea
              placeholder="Enter values to include..."
              value={includeValues}
              onChange={(e) => setIncludeValues(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleBulkApply();
                }
              }}
              rows={3}
              disabled={disabled}
              className="w-full px-2.5 py-2 text-xs border border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none disabled:bg-slate-100 disabled:text-slate-400 transition-colors bg-indigo-50/50"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-700 mb-1 block">Exclude (one per line)</label>
            <textarea
              placeholder="Enter values to exclude..."
              value={excludeValues}
              onChange={(e) => setExcludeValues(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleBulkApply();
                }
              }}
              rows={3}
              disabled={disabled}
              className="w-full px-2.5 py-2 text-xs border border-rose-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 resize-none disabled:bg-slate-100 disabled:text-slate-400 transition-colors bg-rose-50/50"
            />
          </div>

          <button
            onClick={handleBulkApply}
            disabled={disabled}
            className="w-full px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all duration-200 text-xs font-semibold disabled:bg-slate-400 disabled:cursor-not-allowed shadow-sm border border-indigo-700"
          >
            Apply Bulk Filter
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-900">{title}</label>
        {showBulkButton && showToggle && (
          <button
            onClick={() => onBulkModeToggle(true)}
            disabled={disabled}
            className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-700 font-semibold disabled:text-slate-400 transition-colors"
          >
            <List size={12} />
            Bulk
          </button>
        )}
      </div>

      {showToggle && (
        <FilterToggle
          includeMode={includeMode}
          onToggle={onModeChange}
          disabled={disabled}
          size="sm"
          showOnlyInclude={showOnlyInclude}
        />
      )}

      {/* Display values - handle both array and object formats */}
      {(
        Array.isArray(value)
          ? value.length > 0
          : ((value?.include?.length || 0) + (value?.exclude?.length || 0) > 0)
      ) && (
          <div className="flex flex-wrap gap-1">
            {/* Include values */}
            {(Array.isArray(value) ? value : (value?.include || [])).map((item, index) => (
              <div
                key={`include-${index}-${item}`}
                className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border bg-indigo-100 text-indigo-800 border-indigo-300"
              >
                <span className="max-w-[100px] truncate">{item}</span>
                <button
                  onClick={() => handleRemoveValue(index)}
                  disabled={disabled}
                  className="hover:opacity-70 transition ml-0.5 disabled:opacity-50"
                >
                  <X size={12} />
                </button>
              </div>
            ))}

            {/* Exclude values */}
            {(value && !Array.isArray(value) ? (value.exclude || []) : []).map((item, index) => (
              <div
                key={`exclude-${index}-${item}`}
                className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border bg-rose-100 text-rose-800 border-rose-300"
              >
                <span className="max-w-[100px] truncate">{item}</span>
                <button
                  onClick={() => {
                    // Remove exclude value
                    const currentValue = Array.isArray(value) ? { include: value, exclude: [] } : (value || { include: [], exclude: [] });
                    const newValues = {
                      ...currentValue,
                      exclude: (currentValue.exclude || []).filter((_, i) => i !== index)
                    };
                    onValueChange(newValues);
                    if (onEnterPress) onEnterPress(newValues);
                  }}
                  disabled={disabled}
                  className="hover:opacity-70 transition ml-0.5 disabled:opacity-50"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}

      <div className="relative">
        <input
          type={type}
          placeholder={placeholder}
          value={inputValue}
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          disabled={disabled}
          className="flex-1 w-full px-2.5 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-slate-100 disabled:text-slate-400 transition-colors"
        />

        {/* Suggestions Dropdown */}
        {showSuggestions && suggestionsField && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-slate-300 rounded-lg shadow-lg max-h-48 overflow-y-auto">
            {isLoadingSuggestions ? (
              <div className="px-3 py-2 text-xs text-slate-500 text-center">
                <div className="flex items-center justify-center gap-2">
                  <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-indigo-600"></div>
                  Loading suggestions...
                </div>
              </div>
            ) : suggestions.length > 0 ? (
              suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="px-3 py-2 cursor-pointer hover:bg-slate-50 border-b border-slate-100 last:border-b-0 transition-colors group"
                >
                  <div className="text-xs text-slate-700 group-hover:text-indigo-700 font-medium truncate">
                    {suggestion}
                  </div>
                </div>
              ))
            ) : inputValue.length >= 2 ? (
              <div className="px-3 py-2 text-xs text-slate-500 text-center">
                No suggestions found
              </div>
            ) : inputValue.length > 0 ? (
              <div className="px-3 py-2 text-xs text-slate-500 text-center">
                Type at least 2 characters...
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};

// Export Requests Filter Component - INTEGRATED
const ExportRequestsFilter = ({
  value,
  includeMode = true,
  onValueChange,
  onModeChange,
  onEnterPress,
  bulkMode,
  onBulkModeToggle,
  disabled = false
}) => {
  const [inputValue, setInputValue] = useState('');
  const [exportRequests, setExportRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  const safeLower = (v) => (v ?? '').toString().toLowerCase();

  // Normalize to object shape { include, exclude }
  const current = Array.isArray(value)
    ? { include: value, exclude: [] }
    : (value ?? { include: [], exclude: [] });

  const activeList = includeMode ? (current.include ?? []) : (current.exclude ?? []);

  const loadExportRequests = async () => {
    if (hasLoaded) return;

    setIsLoading(true);
    try {
      const response = await EnhancedSearchService.getExportRequests({ type: 'companies' });
      if (response.success) {
        setExportRequests(response.data || []);
        setHasLoaded(true);
      }
    } catch (error) {
      console.error('Error loading export requests:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputFocus = () => {
    setShowSuggestions(true);
    if (!hasLoaded && !isLoading) {
      loadExportRequests();
    }
  };
  const commit = (next) => {
    onValueChange(next);
    if (onEnterPress) {
      onEnterPress({ field: 'exports_request', value: next });
    }
  };
  const handleAddValue = () => {
    const val = (inputValue || '').toString().trim();
    if (!val || disabled) return;

    const next = { ...current };
    if (includeMode) next.include = [...(next.include ?? []), val];
    else next.exclude = [...(next.exclude ?? []), val];

    commit(next);
    setInputValue('');
    setShowSuggestions(false);
  };

  const handleRemoveValue = (indexToRemove) => {
    if (disabled) return;

    const next = { ...current };
    if (includeMode) {
      next.include = (next.include ?? []).filter((_, i) => i !== indexToRemove);
    } else {
      next.exclude = (next.exclude ?? []).filter((_, i) => i !== indexToRemove);
    }

    onValueChange(next);
    if (onEnterPress) {
      onEnterPress({ field: 'exports_request', value: next });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddValue();
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No date';

    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return 'Invalid date';
    }
  };

  const handleSuggestionClick = (request) => {
    const name = (request?.export_name ?? '').toString().trim();
    if (!name) return;
    const next = { ...current };
    if (includeMode) next.include = [...(next.include ?? []), name];
    else next.exclude = [...(next.exclude ?? []), name];

    commit(next);
    setInputValue('');
    setShowSuggestions(false);
  };

  const filteredSuggestions = exportRequests.filter((r) => {
    const name = (r?.export_name ?? '').toString();
    const alreadyPicked = activeList.includes(name);
    return safeLower(name).includes(safeLower(inputValue)) && !alreadyPicked;
  });
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-900">Export Requests</label>
        <div className="flex items-center gap-2">
          {isLoading && (
            <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-indigo-500"></div>
          )}
          <button
            onClick={loadExportRequests}
            disabled={isLoading || disabled}
            className="text-xs text-indigo-600 hover:text-indigo-700 font-semibold disabled:text-slate-400 transition-colors"
          >
            Refresh
          </button>
        </div>
      </div>

      <FilterToggle
        includeMode={includeMode}
        onToggle={onModeChange}
        disabled={disabled}
        size="sm"
      />

      {activeList.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {activeList.map((item, index) => (
            <div
              key={`${includeMode ? 'include' : 'exclude'}-${index}-${item}`}
              className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${includeMode
                ? 'bg-indigo-100 text-indigo-800 border-indigo-300'
                : 'bg-rose-100 text-rose-800 border-rose-300'
                }`}
            >
              <span className="max-w-[120px] truncate">{item}</span>
              <button
                onClick={() => handleRemoveValue(index)}
                disabled={disabled}
                className="hover:opacity-70 transition ml-0.5 disabled:opacity-50"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="relative">
        <input
          type="text"
          placeholder="Search export requests..."
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            setShowSuggestions(true);
          }}
          onKeyDown={handleKeyDown}
          onFocus={handleInputFocus}
          disabled={disabled}
          className="w-full px-2.5 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-slate-100 disabled:text-slate-400 transition-colors"
        />

        {showSuggestions && (
          <>
            {isLoading && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-slate-300 rounded-lg shadow-lg">
                <div className="px-3 py-2 text-xs text-slate-500 text-center">
                  Loading export requests...
                </div>
              </div>
            )}

            {!isLoading && filteredSuggestions.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-slate-300 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                {filteredSuggestions.map((request, index) => (
                  <div
                    key={request.id}
                    onClick={() => handleSuggestionClick(request)}
                    className="px-3 py-2 cursor-pointer hover:bg-slate-50 border-b border-slate-100 last:border-b-0 transition-colors group"
                  >
                    {/* Export Name - Bold and prominent */}
                    <div className="font-semibold text-slate-900 text-sm mb-1 group-hover:text-indigo-700 transition-colors">
                      {(request?.export_name ?? '').toString() || 'Untitled export'}
                    </div>

                    {/* Date and Records in single line */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-600">
                        {request.created_at ? formatDate(request.created_at) : 'No date'}
                      </span>
                      <span className="text-xs font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                        {request.total_records}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!isLoading && inputValue && filteredSuggestions.length === 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-slate-300 rounded-lg shadow-lg">
                <div className="px-3 py-2 text-xs text-slate-500 text-center">
                  No matching export requests found
                </div>
              </div>
            )}

            {!isLoading && !inputValue && filteredSuggestions.length === 0 && exportRequests.length === 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-slate-300 rounded-lg shadow-lg">
                <div className="px-3 py-2 text-xs text-slate-500 text-center">
                  No companies export requests found
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <div className="text-xs text-slate-500">
        {exportRequests.length > 0
          ? `${exportRequests.length} companies export requests available`
          : 'Click the input field to load export requests'
        }
      </div>
    </div>
  );
};

// Upload Lists Component with enhanced animation - INTEGRATED
const UploadListsSection = ({ onFileUpload, isUploading, setIsUploading, showToast }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      const fileExtension = file.name.split('.').pop().toLowerCase();
      if (['csv', 'xlsx', 'xls'].includes(fileExtension)) {
        setSelectedFile(file);
      } else {
        showToast('Please select a CSV or Excel file', 'error');
      }
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      showToast('Please select a file first', 'error');
      return;
    }

    setIsUploading(true);
    try {
      const result = await EnhancedSearchService.searchByUploadCompanies(selectedFile, 1);

      if (result.success) {
        if (onFileUpload) {
          onFileUpload(result);
        }
        showToast(`Found ${result.total} companies from uploaded file!`, 'success');
      } else {
        throw new Error(result.error || 'Upload search failed');
      }

      // Reset file input
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Upload error:', error);
      showToast('Upload failed: ' + error.message, 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      const fileExtension = file.name.split('.').pop().toLowerCase();
      if (['csv', 'xlsx', 'xls'].includes(fileExtension)) {
        setSelectedFile(file);
      } else {
        showToast('Please drop a CSV or Excel file', 'error');
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3 border border-blue-200">
          <Upload className="h-5 w-5 text-blue-600" />
        </div>
        <h4 className="text-sm font-semibold text-slate-900 mb-1">Upload Lists</h4>
        <p className="text-xs text-slate-500 mb-3">Upload only company contacts</p>
      </div>

      <div
        className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors duration-200 bg-slate-50"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        role="button"
        tabIndex={0}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileSelect}
          accept=".csv,.xlsx,.xls"
          className="hidden"
        />

        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <FileText className="h-5 w-5 text-blue-600" />
          </div>

          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-700">
              {selectedFile ? selectedFile.name : 'Drop your file here or click to browse'}
            </p>
            <p className="text-xs text-slate-500">
              Supports CSV, Excel files
            </p>
          </div>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-all duration-200 text-xs font-medium"
          >
            Choose File
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
        <FileText size={12} />
        <span>CSV</span>
        <span>•</span>
        <Table size={12} />
        <span>Excel</span>
      </div>

      <button
        onClick={handleUpload}
        disabled={!selectedFile || isUploading}
        className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed shadow-sm border border-blue-700 flex items-center justify-center gap-2"
      >
        {isUploading ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            Searching...
          </>
        ) : (
          <>
            <Upload size={16} />
            Upload and Search
          </>
        )}
      </button>
    </div>
  );
};

// Simple Collapsible Section Component with Colors
const CollapsibleSection = ({ title, icon: Icon, isOpen, onToggle, children, count = 0, color = "indigo" }) => {
  const colorConfigs = {
    indigo: {
      bg: 'bg-indigo-50',
      border: 'border-indigo-200',
      iconBg: 'bg-indigo-100',
      iconColor: 'text-indigo-600',
      countBg: 'bg-indigo-100',
      countText: 'text-indigo-700'
    },
    blue: {
      bg: 'bg-sky-50',
      border: 'border-sky-200',
      iconBg: 'bg-sky-100',
      iconColor: 'text-sky-600',
      countBg: 'bg-sky-100',
      countText: 'text-sky-700'
    },
    purple: {
      bg: 'bg-violet-50',
      border: 'border-violet-200',
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600',
      countBg: 'bg-violet-100',
      countText: 'text-violet-700'
    },
    amber: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      countBg: 'bg-amber-100',
      countText: 'text-amber-700'
    },
    rose: {
      bg: 'bg-rose-50',
      border: 'border-rose-200',
      iconBg: 'bg-rose-100',
      iconColor: 'text-rose-600',
      countBg: 'bg-rose-100',
      countText: 'text-rose-700'
    },
    indigo: {
      bg: 'bg-indigo-50',
      border: 'border-indigo-200',
      iconBg: 'bg-indigo-100',
      iconColor: 'text-indigo-600',
      countBg: 'bg-indigo-100',
      countText: 'text-indigo-700'
    }
  };

  const colors = colorConfigs[color] || colorConfigs.indigo;

  return (
    <div className={`border rounded-lg ${colors.bg} ${colors.border} shadow-sm hover:shadow transition-all duration-200`}>
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-white/50 transition-colors rounded-lg"
      >
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-lg ${colors.iconBg}`}>
            <Icon className={`h-3.5 w-3.5 ${colors.iconColor}`} />
          </div>
          <div>
            <span className="font-semibold text-slate-900 text-sm">{title}</span>
            {count > 0 && (
              <span className={`ml-1.5 px-1.5 py-0.5 rounded-full text-xs font-medium ${colors.countBg} ${colors.countText}`}>
                {count}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1">
          {isOpen ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
        </div>
      </button>
      {isOpen && (
        <div className={`px-4 pb-4 border-t ${colors.border} pt-3`}>
          {children}
        </div>
      )}
    </div>
  );
};

// Enhanced Sidebar with Professional Filters
const SidebarWithFilters = ({
  filters,
  setFilters,
  onSearch,
  onClearAll,
  isExpanded,
  onToggle,
  onSectionToggle,
  onUploadSearch,
  showToast
}) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [openSections, setOpenSections] = useState({
    basicInfo: true,
    industry: false,
    sizeScale: false,
    companyType: false,
    geography: false,
    socialMedia: false,
    associatedInfo: false,
    exportsRequest: false,
    uploadLists: false
  });

  const [bulkModes, setBulkModes] = useState({
    company_name: false,
    website: false,
    hq: false,
    industry: false,
    sub_industry: false,
    industry_served: false,
    specialization: false,
    sic_codes: false,
    naics: false,
    ownership_type: false,
    product_based: false,
    company_country: false,
    company_state: false,
    company_city: false,
    company_postal_code: false,
    company_linkedin_url: false,
    associated_names: false,
    associated_websites: false,
    exports_request: false
  });

  // Set all filter modes to true (Include) by default
  const [filterModes, setFilterModes] = useState({
    company_name: true,
    website: true,
    hq: true,
    industry: true,
    sub_industry: true,
    industry_served: true,
    specialization: true,
    sic_codes: true,
    naics: true,
    ownership_type: true,
    company_country: true,
    company_state: true,
    company_city: true,
    company_postal_code: true,
    company_linkedin_url: true,
    associated_names: true,
    associated_websites: true,
    exports_request: true
  });

  const [isUploading, setIsUploading] = useState(false);
  const [filterOptions, setFilterOptions] = useState({});
  const searchTimeoutRef = useRef(null);

  const getArrayForField = (field) => {
    const item = localFilters[field];
    if (!item || Array.isArray(item)) {
      return { include: Array.isArray(item) ? item : [], exclude: [] };
    }
    return {
      include: Array.isArray(item.include) ? item.include : [],
      exclude: Array.isArray(item.exclude) ? item.exclude : []
    };
  };
  const setArrayForField = (field, payload) => {
    const prev = localFilters[field] || { include: [], exclude: [] };

    // If payload is include/exclude object -> normalize directly
    if (isIncExcObject(payload)) {
      updateFilter(field, {
        include: Array.isArray(payload.include) ? payload.include : [],
        exclude: Array.isArray(payload.exclude) ? payload.exclude : []
      });
      return;
    }

    // If child passed a single string -> make array
    if (typeof payload === 'string') {
      payload = payload ? [payload] : [];
    }

    // If payload is array -> set into currently active mode
    if (Array.isArray(payload)) {
      const next = filterModes[field]
        ? { ...prev, include: payload }
        : { ...prev, exclude: payload };
      updateFilter(field, next);
      return;
    }

    // Fallback: unknown shape -> reset
    updateFilter(field, { include: [], exclude: [] });
  };


  // Load filter options from API - INTEGRATED
  useEffect(() => {
    const loadFilterOptions = async () => {
      try {
        if (!EnhancedSearchService || typeof EnhancedSearchService.getFilterOptions !== 'function') {
          // filter options not provided by runtime — skip quietly
          return;
        }
        const options = await EnhancedSearchService.getFilterOptions("companies");
        setFilterOptions(options);
      } catch (err) {
        console.error("Error loading filter options:", err);
      }
    };
    loadFilterOptions();
  }, []);



  useEffect(() => {
    if (!isExpanded) {
      setOpenSections({
        basicInfo: false,
        industry: false,
        sizeScale: false,
        companyType: false,
        geography: false,
        socialMedia: false,
        associatedInfo: false,
        exportsRequest: false,
        uploadLists: false
      });
    }
  }, [isExpanded]);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const toggleSection = (section) => {
    setOpenSections((prev) => {
      const allClosed = {
        basicInfo: false,
        industry: false,
        sizeScale: false,
        companyType: false,
        geography: false,
        socialMedia: false,
        associatedInfo: false,
        exportsRequest: false,
        uploadLists: false
      };

      const newState = {
        ...allClosed,
        [section]: !prev[section]
      };

      if (!prev[section] && isExpanded) onSectionToggle(true);
      else if (prev[section] && Object.values(newState).every((val) => !val)) onSectionToggle(false);

      return newState;
    });
  };

  const toggleBulkMode = (field, isBulk) => {
    setBulkModes(prev => ({
      ...prev,
      [field]: isBulk
    }));
  };

  const toggleFilterMode = (field, isInclude) => {
    setFilterModes(prev => ({
      ...prev,
      [field]: isInclude
    }));
  };

  // Enhanced updateFilter function with immediate search on Enter
  const updateFilter = (key, value, { immediate = false } = {}) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    setFilters(newFilters);

    // Clear existing debounce timer
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
      searchTimeoutRef.current = null;
    }

    if (immediate) {
      // clear results immediately to avoid showing stale rows while waiting
      try {
        onSearch(newFilters, 1);
      } catch (err) {
        // swallow — onSearch handles errors
      }
    } else {
      // debounce
      searchTimeoutRef.current = setTimeout(() => {
        onSearch(newFilters, 1);
        searchTimeoutRef.current = null;
      }, 200);
    }
  };

  // Immediate search function for Enter key
  const handleImmediateSearch = (payload) => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // If child provided a specific field update, merge it into localFilters and search that
    if (payload && payload.field) {
      const merged = { ...localFilters, [payload.field]: payload.value };
      setLocalFilters(merged);
      setFilters(merged);
      onSearch(merged, 1);
      return;
    }
    // Fallback: search with current localFilters
    onSearch(localFilters, 1);
  };
  const handleClearAll = () => {
    const resetFilters = {
      q: '',
      company_name: [],
      website: [],
      hq: [],
      industry: [],
      sub_industry: [],
      industry_served: [],
      specialization: [],
      sic_codes: [],
      naics: [],
      linkedin_employees_min: "",
      linkedin_employees_max: "",
      employee_size_min: "",
      employee_size_max: "",
      ownership_type: [],
      product_based: [],
      founded_year_min: "",
      founded_year_max: "",
      company_country: [],
      company_state: [],
      company_city: [],
      company_postal_code: [],
      company_linkedin_url: [],
      associated_names: [],
      associated_websites: [],
      exports_request: []
    };

    setLocalFilters(resetFilters);
    setFilters(resetFilters);
    setBulkModes({
      company_name: false,
      website: false,
      hq: false,
      industry: false,
      sub_industry: false,
      industry_served: false,
      specialization: false,
      sic_codes: false,
      naics: false,
      ownership_type: false,
      company_country: false,
      company_state: false,
      company_city: false,
      company_postal_code: false,
      company_linkedin_url: false,
      associated_names: false,
      associated_websites: false,
      exports_request: false
    });
    // Reset all filter modes to Include (true)
    setFilterModes({
      company_name: true,
      website: true,
      hq: true,
      industry: true,
      sub_industry: true,
      industry_served: true,
      specialization: true,
      sic_codes: true,
      naics: true,
      ownership_type: true,
      company_country: true,
      company_state: true,
      company_city: true,
      company_postal_code: true,
      company_linkedin_url: true,
      associated_names: true,
      associated_websites: true,
      exports_request: true
    });
    onClearAll();
  };

  // Handle file upload search - INTEGRATED
  const handleFileUpload = (uploadResult) => {
    if (onUploadSearch) {
      onUploadSearch(uploadResult);
    }
  };

  // Count active filters in each section
  const getSectionCount = (sectionFilters) => {
    return Object.values(sectionFilters).filter(value => {
      if (Array.isArray(value)) {
        return value.length > 0;
      } else if (value && typeof value === 'object') {
        // Handle object format { include: [], exclude: [] }
        const includeCount = value.include ? value.include.length : 0;
        const excludeCount = value.exclude ? value.exclude.length : 0;
        return includeCount > 0 || excludeCount > 0;
      }
      return value !== '' && value !== null && value !== undefined;
    }).length;
  };

  const basicInfoCount = getSectionCount({
    company_name: localFilters.company_name,
    website: localFilters.website,
    hq: localFilters.hq
  });

  const industryCount = getSectionCount({
    industry: localFilters.industry,
    sub_industry: localFilters.sub_industry,
    industry_served: localFilters.industry_served,
    specialization: localFilters.specialization,
    sic_codes: localFilters.sic_codes,
    naics: localFilters.naics
  });

  const sizeScaleCount = getSectionCount({
    linkedin_employees_min: localFilters.linkedin_employees_min,
    linkedin_employees_max: localFilters.linkedin_employees_max,
    employee_size_min: localFilters.employee_size_min,
    employee_size_max: localFilters.employee_size_max
  });

  const companyTypeCount = getSectionCount({
    ownership_type: localFilters.ownership_type,
    product_based: localFilters.product_based,
    founded_year_min: localFilters.founded_year_min,
    founded_year_max: localFilters.founded_year_max
  });

  const geographyCount = getSectionCount({
    company_country: localFilters.company_country,
    company_state: localFilters.company_state,
    company_city: localFilters.company_city,
    company_postal_code: localFilters.company_postal_code
  });

  const socialMediaCount = getSectionCount({
    company_linkedin_url: localFilters.company_linkedin_url
  });

  const associatedInfoCount = getSectionCount({
    associated_names: localFilters.associated_names,
    associated_websites: localFilters.associated_websites
  });

  const exportsRequestCount = getSectionCount({
    exports_request: localFilters.exports_request
  });

  if (!isExpanded) {
    return (
      <div className="w-14 bg-white border-r border-slate-200 h-full flex flex-col items-center py-3">
        <button onClick={onToggle} className="p-1.5 hover:bg-slate-100 rounded-lg transition mb-3" title="Expand Filters">
          <SlidersHorizontal size={18} className="text-slate-600" />
        </button>
        <div className="flex-1 flex flex-col items-center gap-2">
          <button onClick={handleClearAll} className="p-1.5 hover:bg-slate-100 rounded-lg transition" title="Clear All">
            <X size={16} className="text-slate-600" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-72 bg-white border-r border-slate-200 h-full overflow-y-auto hide-scrollbar">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-indigo-50 rounded-lg border border-indigo-200">
              <Filter className="h-4 w-4 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Filters</h3>
              <p className="text-xs text-slate-500">Refine your search results</p>
            </div>
          </div>
          <button onClick={onToggle} className="p-1 hover:bg-slate-100 rounded-lg transition" title="Collapse Filters">
            <ChevronLeft size={16} className="text-slate-500" />
          </button>
        </div>

        <div className="space-y-3">
          <CollapsibleSection
            title="Basic Info"
            icon={Building2}
            isOpen={openSections.basicInfo}
            onToggle={() => toggleSection("basicInfo")}
            count={basicInfoCount}
            color="indigo"
          >
            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
              <div className="relative">
                <ProfessionalFilterInput
                  title="Company Name"
                  value={getArrayForField("company_name")}
                  includeMode={filterModes.company_name}
                  onValueChange={(v) => setArrayForField("company_name", v)}
                  onModeChange={(isInclude) => toggleFilterMode("company_name", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter company names..."
                  bulkMode={bulkModes.company_name}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("company_name", isBulk)}
                  showToggle={true}
                  suggestionsField="company_name" // Add field for suggestions
                />
              </div>
              <div className="relative">
                <ProfessionalFilterInput
                  title="Website"
                  value={getArrayForField("website")}
                  includeMode={filterModes.website}
                  onValueChange={(v) => setArrayForField("website", v)}
                  onModeChange={(isInclude) => toggleFilterMode("website", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter websites..."
                  bulkMode={bulkModes.website}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("website", isBulk)}
                  showToggle={true}
                  suggestionsField="website" // Add field for suggestions
                />
              </div>
              <div className="relative">
                <ProfessionalFilterInput
                  title="HQ Location"
                  value={getArrayForField("hq")}
                  includeMode={filterModes.hq}
                  onValueChange={(v) => setArrayForField("hq", v)}
                  onModeChange={(isInclude) => toggleFilterMode("hq", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter HQ locations..."
                  bulkMode={bulkModes.hq}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("hq", isBulk)}
                  showToggle={true}
                  suggestionsField="hq" // Add field for suggestions
                />
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection
            title="Industry"
            icon={BarChart2}
            isOpen={openSections.industry}
            onToggle={() => toggleSection("industry")}
            count={industryCount}
            color="blue"
          >
            <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
              <div className="relative">
                <ProfessionalFilterInput
                  title="Industry"
                  value={getArrayForField("industry")}
                  includeMode={filterModes.industry}
                  onValueChange={(v) => setArrayForField("industry", v)}
                  onModeChange={(isInclude) => toggleFilterMode("industry", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter industries..."
                  bulkMode={bulkModes.industry}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("industry", isBulk)}
                  showToggle={true}
                  suggestionsField="industry" // Add field for suggestions
                />
              </div>
              <div className="relative">
                <ProfessionalFilterInput
                  title="Sub Industry"
                  value={getArrayForField("sub_industry")}
                  includeMode={filterModes.sub_industry}
                  onValueChange={(v) => setArrayForField("sub_industry", v)}
                  onModeChange={(isInclude) => toggleFilterMode("sub_industry", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter sub industries..."
                  bulkMode={bulkModes.sub_industry}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("sub_industry", isBulk)}
                  showToggle={true}
                  suggestionsField="sub_industry" // Add field for suggestions
                />
              </div>
              <div className="relative">
                <ProfessionalFilterInput
                  title="Industry Served"
                  value={getArrayForField("industry_served")}
                  includeMode={filterModes.industry_served}
                  onValueChange={(v) => setArrayForField("industry_served", v)}
                  onModeChange={(isInclude) => toggleFilterMode("industry_served", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter industries served..."
                  bulkMode={bulkModes.industry_served}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("industry_served", isBulk)}
                  showToggle={true}
                  suggestionsField="industry_served" // Add field for suggestions
                />
              </div>
              <div className="relative">
                <ProfessionalFilterInput
                  title="Specialization"
                  value={getArrayForField("specialization")}
                  includeMode={filterModes.specialization}
                  onValueChange={(v) => setArrayForField("specialization", v)}
                  onModeChange={(isInclude) => toggleFilterMode("specialization", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter specializations..."
                  bulkMode={bulkModes.specialization}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("specialization", isBulk)}
                  showToggle={true}
                  suggestionsField="specialization" // Add field for suggestions
                />
              </div>
              <div className="relative">
                <ProfessionalFilterInput
                  title="SIC Codes"
                  value={getArrayForField("sic_codes")}
                  includeMode={filterModes.sic_codes}
                  onValueChange={(v) => setArrayForField("sic_codes", v)}
                  onModeChange={(isInclude) => toggleFilterMode("sic_codes", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter SIC codes..."
                  bulkMode={bulkModes.sic_codes}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("sic_codes", isBulk)}
                  showToggle={true}
                  suggestionsField="sic_codes" // Add field for suggestions
                />
              </div>
              <div className="relative">
                <ProfessionalFilterInput
                  title="NAICS"
                  value={getArrayForField("naics")}
                  includeMode={filterModes.naics}
                  onValueChange={(v) => setArrayForField("naics", v)}
                  onModeChange={(isInclude) => toggleFilterMode("naics", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter NAICS codes..."
                  bulkMode={bulkModes.naics}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("naics", isBulk)}
                  showToggle={true}
                  suggestionsField="naics" // Add field for suggestions
                />
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection
            title="Size & Scale"
            icon={Users}
            isOpen={openSections.sizeScale}
            onToggle={() => toggleSection("sizeScale")}
            count={sizeScaleCount}
            color="purple"
          >
            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-900">LinkedIn Employees Min</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Min"
                    value={localFilters.linkedin_employees_min || ""}
                    onChange={(e) => {
                      const value = e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value) || 0);
                      updateFilter("linkedin_employees_min", value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleImmediateSearch();
                      }
                    }}
                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-900">LinkedIn Employees Max</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Max"
                    value={localFilters.linkedin_employees_max || ""}
                    onChange={(e) => {
                      const value = e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value) || 0);
                      updateFilter("linkedin_employees_max", value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleImmediateSearch();
                      }
                    }}
                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-900">Employee Size Min</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Min"
                    value={localFilters.employee_size_min || ""}
                    onChange={(e) => {
                      const value = e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value) || 0);
                      updateFilter("employee_size_min", value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleImmediateSearch();
                      }
                    }}
                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-900">Employee Size Max</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Max"
                    value={localFilters.employee_size_max || ""}
                    onChange={(e) => {
                      const value = e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value) || 0);
                      updateFilter("employee_size_max", value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleImmediateSearch();
                      }
                    }}
                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection
            title="Company Type & Ownership"
            icon={Building}
            isOpen={openSections.companyType}
            onToggle={() => toggleSection("companyType")}
            count={companyTypeCount}
            color="amber"
          >
            <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
              <div className="relative">
                <ProfessionalFilterInput
                  title="Ownership Type"
                  value={getArrayForField("ownership_type")}
                  includeMode={filterModes.ownership_type}
                  onValueChange={(v) => setArrayForField("ownership_type", v)}
                  onModeChange={(isInclude) => toggleFilterMode("ownership_type", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter ownership types..."
                  bulkMode={bulkModes.ownership_type}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("ownership_type", isBulk)}
                  showToggle={true}
                  suggestionsField="ownership_type" // Add field for suggestions
                />
              </div>

              <div className="relative">
                <ProfessionalFilterInput
                  title="Product Based"
                  value={getArrayForField("product_based")}
                  includeMode={filterModes.product_based}
                  onValueChange={(v) => setArrayForField("product_based", v)}
                  onModeChange={(isInclude) => toggleFilterMode("product_based", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  bulkMode={bulkModes.product_based}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("product_based", isBulk)}
                  showToggle={true}
                  suggestionsField="product_based" // For autocomplete/suggestions
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-900">Founded Year Min</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Min"
                    value={localFilters.founded_year_min || ""}
                    onChange={(e) => {
                      const value = e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value) || 0);
                      updateFilter("founded_year_min", value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleImmediateSearch();
                      }
                    }}
                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-900">Founded Year Max</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Max"
                    value={localFilters.founded_year_max || ""}
                    onChange={(e) => {
                      const value = e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value) || 0);
                      updateFilter("founded_year_max", value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleImmediateSearch();
                      }
                    }}
                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection
            title="Geography"
            icon={MapPin}
            isOpen={openSections.geography}
            onToggle={() => toggleSection("geography")}
            count={geographyCount}
            color="rose"
          >
            <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
              <div className="relative">
                <ProfessionalFilterInput
                  title="Country"
                  value={getArrayForField("company_country")}
                  includeMode={filterModes.company_country}
                  onValueChange={(v) => setArrayForField("company_country", v)}
                  onModeChange={(isInclude) => toggleFilterMode("company_country", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter countries..."
                  bulkMode={bulkModes.company_country}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("company_country", isBulk)}
                  showToggle={true}
                  suggestionsField="company_country" // Add field for suggestions
                />
              </div>

              <div className="relative">
                <ProfessionalFilterInput
                  title="State"
                  value={getArrayForField("company_state")}
                  includeMode={filterModes.company_state}
                  onValueChange={(v) => setArrayForField("company_state", v)}
                  onModeChange={(isInclude) => toggleFilterMode("company_state", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter states..."
                  bulkMode={bulkModes.company_state}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("company_state", isBulk)}
                  showToggle={true}
                  suggestionsField="company_state" // Add field for suggestions
                />
              </div>

              <div className="relative">
                <ProfessionalFilterInput
                  title="City"
                  value={getArrayForField("company_city")}
                  includeMode={filterModes.company_city}
                  onValueChange={(v) => setArrayForField("company_city", v)}
                  onModeChange={(isInclude) => toggleFilterMode("company_city", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter cities..."
                  bulkMode={bulkModes.company_city}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("company_city", isBulk)}
                  showToggle={true}
                  suggestionsField="company_city" // Add field for suggestions
                />
              </div>

              <div className="relative">
                <ProfessionalFilterInput
                  title="Postal Code"
                  value={getArrayForField("company_postal_code")}
                  includeMode={filterModes.company_postal_code}
                  onValueChange={(v) => setArrayForField("company_postal_code", v)}
                  onModeChange={(isInclude) => toggleFilterMode("company_postal_code", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter postal codes..."
                  bulkMode={bulkModes.company_postal_code}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("company_postal_code", isBulk)}
                  showToggle={true}
                  suggestionsField="company_postal_code" // Add field for suggestions
                />
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection
            title="Social Media Presence"
            icon={Link2}
            isOpen={openSections.socialMedia}
            onToggle={() => toggleSection("socialMedia")}
            count={socialMediaCount}
            color="indigo"
          >
            <div className="max-h-40 overflow-y-auto pr-2">
              <div className="relative">
                <ProfessionalFilterInput
                  title="LinkedIn URL"
                  value={getArrayForField("company_linkedin_url")}
                  includeMode={filterModes.company_linkedin_url}
                  onValueChange={(v) => setArrayForField("company_linkedin_url", v)}
                  onModeChange={(isInclude) => toggleFilterMode("company_linkedin_url", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter LinkedIn URLs..."
                  bulkMode={bulkModes.company_linkedin_url}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("company_linkedin_url", isBulk)}
                  showToggle={true}
                  suggestionsField="company_linkedin_url" // Add field for suggestions
                />
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection
            title="Associated Info"
            icon={FileText}
            isOpen={openSections.associatedInfo}
            onToggle={() => toggleSection("associatedInfo")}
            count={associatedInfoCount}
            color="blue"
          >
            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
              <div className="relative">
                <ProfessionalFilterInput
                  title="Associated Names"
                  value={getArrayForField("associated_names")}
                  includeMode={filterModes.associated_names}
                  onValueChange={(v) => setArrayForField("associated_names", v)}
                  onModeChange={(isInclude) => toggleFilterMode("associated_names", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter associated names..."
                  bulkMode={bulkModes.associated_names}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("associated_names", isBulk)}
                  showToggle={true}
                  suggestionsField="associated_names" // Add field for suggestions
                />
              </div>
              <div className="relative">
                <ProfessionalFilterInput
                  title="Associated Websites"
                  value={getArrayForField("associated_websites")}
                  includeMode={filterModes.associated_websites}
                  onValueChange={(v) => setArrayForField("associated_websites", v)}
                  onModeChange={(isInclude) => toggleFilterMode("associated_websites", isInclude)}
                  onEnterPress={handleImmediateSearch}
                  placeholder="Enter associated websites..."
                  bulkMode={bulkModes.associated_websites}
                  onBulkModeToggle={(isBulk) => toggleBulkMode("associated_websites", isBulk)}
                  showToggle={true}
                  suggestionsField="associated_websites" // Add field for suggestions
                />
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection
            title="Export Requests"
            icon={Download}
            isOpen={openSections.exportsRequest}
            onToggle={() => toggleSection("exportsRequest")}
            count={exportsRequestCount}
            color="indigo"
          >
            <div className="space-y-3">
              <ExportRequestsFilter
                value={getArrayForField("exports_request")}
                includeMode={filterModes.exports_request}
                onValueChange={(v) => setArrayForField("exports_request", v)}
                onModeChange={(isInclude) => toggleFilterMode("exports_request", isInclude)}
                onEnterPress={handleImmediateSearch}
                bulkMode={bulkModes.exports_request}
                onBulkModeToggle={(isBulk) => toggleBulkMode("exports_request", isBulk)}
                disabled={false}
              />
            </div>
          </CollapsibleSection>

          <CollapsibleSection
            title="Upload Lists"
            icon={Upload}
            isOpen={openSections.uploadLists}
            onToggle={() => toggleSection("uploadLists")}
            color="indigo"
          >
            <UploadListsSection
              onFileUpload={handleFileUpload}
              isUploading={isUploading}
              setIsUploading={setIsUploading}
              showToast={showToast}
            />
          </CollapsibleSection>
        </div>

        <div className="flex gap-2 mt-6 pt-4 border-t border-slate-200">
          <button
            onClick={handleClearAll}
            className="flex-1 px-4 py-2.5 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 hover:border-slate-400 transition-all duration-200 font-semibold text-sm"
          >
            Clear All Filters
          </button>
        </div>
      </div>
    </div>
  );
};

// Column Group Modal Component with Select All
const ColumnGroupModal = ({
  isOpen,
  onClose,
  columns,
  selectedColumns,
  onToggleColumn,
  onApply
}) => {
  const [tempSelectedColumns, setTempSelectedColumns] = useState(selectedColumns);

  useEffect(() => {
    if (isOpen) {
      setTempSelectedColumns(selectedColumns);
    }
  }, [isOpen, selectedColumns]);

  const handleSelectAll = () => {
    const allColumnKeys = columns.map(col => col.key);
    setTempSelectedColumns(allColumnKeys);
  };

  const handleDeselectAll = () => {
    setTempSelectedColumns([]);
  };

  const handleToggleColumn = (columnKey) => {
    const newSelected = tempSelectedColumns.includes(columnKey)
      ? tempSelectedColumns.filter(col => col !== columnKey)
      : [...tempSelectedColumns, columnKey];
    setTempSelectedColumns(newSelected);
  };

  const handleApply = () => {
    onApply(tempSelectedColumns);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-slate-200 bg-gradient-to-r from-indigo-50 to-sky-50">
          <div className="flex items-center gap-3">
            <Columns className="h-6 w-6 text-indigo-600" />
            <div>
              <h3 className="text-xl font-bold text-slate-900">Customize Columns</h3>
              <p className="text-sm text-slate-600 mt-1">Choose which columns to display in the table</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white rounded-lg transition duration-200"
          >
            <X size={20} className="text-slate-600" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          {/* Select All / Deselect All buttons */}
          <div className="flex gap-3 mb-4">
            <button
              onClick={handleSelectAll}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-semibold border border-indigo-700"
            >
              Select All
            </button>
            <button
              onClick={handleDeselectAll}
              className="px-4 py-2 bg-slate-500 text-white rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold border border-slate-600"
            >
              Deselect All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {columns.map((column) => (
              <div
                key={column.key}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${tempSelectedColumns.includes(column.key)
                  ? 'border-indigo-400 bg-indigo-50 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-indigo-200 hover:shadow-sm'
                  }`}
                onClick={() => handleToggleColumn(column.key)}
              >
                <div className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${tempSelectedColumns.includes(column.key)
                  ? 'bg-indigo-600 border-indigo-600'
                  : 'bg-white border-slate-400'
                  }`}>
                  {tempSelectedColumns.includes(column.key) && (
                    <Check size={12} className="text-white font-bold" />
                  )}
                </div>
                <span className={`font-medium transition-colors ${tempSelectedColumns.includes(column.key) ? 'text-indigo-700' : 'text-slate-700'
                  }`}>
                  {column.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 bg-white p-6">
          <div className="flex gap-3 justify-end">
            <button
              onClick={onClose}
              className="px-8 py-3 border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 transition-all duration-200 font-semibold hover:border-slate-400 min-w-[120px]"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition-all duration-200 font-semibold shadow-sm hover:shadow-md min-w-[180px] border border-indigo-700"
            >
              Apply Column Selection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Export Modal Component
const ExportModal = ({ isOpen, onClose, selectedCount, type, onExport }) => {
  const [fileName, setFileName] = useState('');
  const [includeHeaders, setIncludeHeaders] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setFileName(`${type}_export_${new Date().toISOString().split('T')[0]}`);
    }
  }, [isOpen, type]);

  const handleExport = () => {
    onExport(fileName, includeHeaders);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Export {selectedCount} {type}</h3>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded transition">
            <X size={20} className="text-slate-600" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 mb-2 block">File Name</label>
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="includeHeaders"
              checked={includeHeaders}
              onChange={(e) => setIncludeHeaders(e.target.checked)}
              className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded transition-colors"
            />
            <label htmlFor="includeHeaders" className="text-sm text-slate-700">
              Include column headers
            </label>
          </div>
        </div>

        <div className="border-t border-slate-200 p-6">
          <div className="flex gap-3 justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2.5 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-all duration-200 font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleExport}
              className="px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all duration-200 font-semibold border border-indigo-700"
            >
              Export
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Scrollable Table Component with bordered design
const ScrollableTable = ({
  children,
  selectedCount,
  totalCount,
  onSelectAll,
  allSelected,
  onClearSelection,
  onSaveSelected,
  onExportSelected,
  onShowColumnModal,
  onClearAllFilters,
  tableRef,
  selectAllAcross = false,
  selectAllLimit = 0,
  paginationObj = {}

}) => {
  const displaySelected = selectAllAcross ? (selectAllLimit || paginationObj.total || totalCount || selectedCount) : selectedCount;
  const displayTotal = paginationObj.total || totalCount || 0;
  const isAllChecked = Boolean(allSelected || selectAllAcross);

  return (
    <div className="relative">
      {/* ✅ Inline CSS for Sticky Columns */}
      <style>{`
        .table-sticky th:nth-child(1),
        .table-sticky td:nth-child(1),
        .table-sticky th:nth-child(2),
        .table-sticky td:nth-child(2) {
          position: sticky;
          left: 0;
          z-index: 20;
          background: white;
          box-shadow: 2px 0 4px rgba(0,0,0,0.05);
        }

        .table-sticky th:nth-child(2),
        .table-sticky td:nth-child(2) {
          left: 40px; /* checkbox column width */
          z-index: 19;
        }
      `}</style>
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-white border-b border-slate-200 gap-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <input
              type="checkbox"
              checked={isAllChecked}
              onChange={() => onSelectAll('all')}
              className="h-3 w-3 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded transition-colors"
            />

            <span className="text-xs font-semibold text-slate-900 whitespace-nowrap">
              {displaySelected.toLocaleString?.() ?? displaySelected} of {displayTotal.toLocaleString?.() ?? displayTotal} selected
            </span>
          </div>

          {displaySelected > 0 && (
            <div className="flex items-center gap-1">
              <button
                onClick={onClearSelection}
                className="text-xs text-slate-700 hover:text-slate-900 px-2 py-1 border border-slate-300 rounded hover:bg-slate-50 transition-all duration-200 font-medium"
              >
                Clear
              </button>

              <button
                onClick={onSaveSelected}
                className="text-xs bg-indigo-600 text-white px-2 py-1 rounded hover:bg-indigo-700 transition-all duration-200 font-semibold flex items-center gap-1 border border-indigo-700"
              >
                Save ({displaySelected})
              </button>
              <button
                onClick={onExportSelected}
                className="text-xs bg-sky-600 text-white px-2 py-1 rounded hover:bg-sky-700 transition-all duration-200 font-semibold flex items-center gap-1 border border-sky-700"
              >
                Export ({displaySelected})
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onClearAllFilters}
            className="text-xs text-slate-700 hover:text-slate-900 px-3 py-1.5 border border-slate-300 rounded hover:bg-slate-50 transition-all duration-200 font-medium flex items-center gap-1"
          >
            <X size={12} />
            Clear All Filters
          </button>
          <button
            onClick={onShowColumnModal}
            className="text-xs bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-3 py-1.5 rounded hover:from-violet-700 hover:to-indigo-700 transition-all duration-200 font-semibold flex items-center gap-1 border border-violet-700"
          >
            <Columns size={12} />
            Columns
          </button>
        </div>
      </div>

      <div
        ref={tableRef}
        className="relative overflow-x-auto bg-white border border-slate-200 rounded shadow-sm scroll-smooth p-2 min-h-0"
        style={{ minHeight: 0 }}
      >
        <table className="min-w-full border-collapse table-sticky">{children}</table>
      </div>

    </div>
  );
};

// Useful list formatters
const hasAny = (arr) => Array.isArray(arr) && arr.length > 0;
const formatList = (arr) => arr.map(toLabel).join(', ');
const formatIncExc = (obj) => {
  const inc = hasAny(obj.include) ? `Include: ${formatList(obj.include)}` : '';
  const exc = hasAny(obj.exclude) ? `Exclude: ${formatList(obj.exclude)}` : '';
  return [inc, exc].filter(Boolean).join(' ｜ ');
};

// Main Company Search Component
const CompanySearch = () => {
  const [filters, setFilters] = useState({
    q: '',
    company_name: { include: [], exclude: [] },
    website: { include: [], exclude: [] },
    hq: { include: [], exclude: [] },
    industry: { include: [], exclude: [] },
    sub_industry: { include: [], exclude: [] },
    industry_served: { include: [], exclude: [] },
    specialization: { include: [], exclude: [] },
    sic_codes: { include: [], exclude: [] },
    naics: { include: [], exclude: [] },
    linkedin_employees_min: "",
    linkedin_employees_max: "",
    employee_size_min: "",
    employee_size_max: "",
    ownership_type: { include: [], exclude: [] },
    product_based: { include: [], exclude: [] },
    founded_year_min: "",
    founded_year_max: "",
    company_country: { include: [], exclude: [] },
    company_state: { include: [], exclude: [] },
    company_city: { include: [], exclude: [] },
    company_postal_code: { include: [], exclude: [] },
    company_linkedin_url: { include: [], exclude: [] },
    associated_names: { include: [], exclude: [] },
    associated_websites: { include: [], exclude: [] },
    exports_request: { include: [], exclude: [] }
  });

  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [activeFilters, setActiveFilters] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedCompanies, setSelectedCompanies] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [user, setUser] = useState(null);
  const [isSelectingAll, setIsSelectingAll] = useState(false);
  const [pageSelected, setPageSelected] = useState(false);
  const [selectAllAcross, setSelectAllAcross] = useState(false);
  const [selectAllLimit, setSelectAllLimit] = useState(0);

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 25,
    total: 0,
    totalPages: 0
  });
  const idToStr = (id) => (id === undefined || id === null ? '' : String(id));
  const [pageInput, setPageInput] = useState('1');
  const [showColumnModal, setShowColumnModal] = useState(false);

  const [toast, setToast] = useState({
    message: '',
    type: 'success',
    isVisible: false
  });

  const [expandedData, setExpandedData] = useState({});

  // Define columns based on backend data structure
  const primaryColumns = [
    { key: 'company_info', label: 'Company Info' },
    { key: 'industry', label: 'Industry' },
    { key: 'sub_industry', label: 'Sub Industry' },
    { key: 'company_country', label: 'Company Country' },
    { key: 'location', label: 'Location' }
  ];

  const additionalColumns = [
    { key: 'founded_year', label: 'Founded' },
    { key: 'company_city', label: 'Company City' },
    { key: 'company_state', label: 'Company State' },
    { key: 'company_postal_code', label: 'Company Postal Code' },
    { key: 'sic_codes', label: 'SIC Codes' },
    { key: 'naics', label: 'NAICS' },
    { key: 'hq', label: 'HQ' },
    { key: 'associated_websites', label: 'Associated Websites' },
    { key: 'associated_names', label: 'Associated Names' },
    { key: 'technology_spent', label: 'Technology Spent' },
    { key: 'web_technology_spent', label: 'Web Technology Spent' },
    { key: 'tech_stack', label: 'Tech Stack' },
    { key: 'ownership_type', label: 'Public/Private/Gov' },
    { key: 'last_updated', label: 'Last Updated' },
    { key: 'product_based', label: 'Product Based' },
    { key: 'industry_served', label: 'Industry Served' },
    { key: 'specialization', label: 'Specialization' },
    { key: 'linkedin_employees', label: 'LinkedIn Employees' },
    { key: 'actual_employee_size', label: 'Actual Employee Size' }
  ];

  const allColumns = [...primaryColumns, ...additionalColumns];

  const [specializationModal, setSpecializationModal] = useState({
    open: false,
    items: [],
    companyName: ''
  });

  const SpecializationModal = ({ isOpen, onClose, companyName, items = [] }) => {
    if (!isOpen) return null;
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-auto">
          <div className="flex items-center justify-between p-6 border-b border-slate-200">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Specializations</h3>
              <p className="text-sm text-slate-600 mt-1">{companyName}</p>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded transition">
              <X size={20} className="text-slate-600" />
            </button>
          </div>

          <div className="p-6">
            {items.length === 0 ? (
              <p className="text-sm text-slate-600">No specializations available.</p>
            ) : (
              <ul className="space-y-2">
                {items.map((it, idx) => (
                  <li key={idx} className="text-sm text-slate-700 bg-slate-50 p-2 rounded">
                    {it}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border-t border-slate-200 p-4 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };
  // Default visible columns - location is included by default
  const [visibleColumns, setVisibleColumns] = useState([
    'company_info', 'industry', 'sub_industry', 'company_country', 'location'
  ]);

  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isFilterSectionOpen, setIsFilterSectionOpen] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  // Add ref for table container for horizontal scrolling
  const tableContainerRef = useRef(null);

  const searchTimeoutRef = useRef(null);
  // Check for mobile view
  useEffect(() => {
    const checkMobileView = () => {
      setIsMobileView(window.innerWidth < 768);
    };

    checkMobileView();
    window.addEventListener('resize', checkMobileView);

    return () => {
      window.removeEventListener('resize', checkMobileView);
    };
  }, []);

  // Load user data
  useEffect(() => {
    setUser({ name: 'Demo User', role: 'user' });
  }, []);

  // Effect to handle location column visibility based on sidebar state
  useEffect(() => {
    // Only react to sidebar open/close — use functional updater to avoid depending on visibleColumns
    const locationColumnKey = 'location';
    setVisibleColumns(prev => {
      const includes = prev.includes(locationColumnKey);
      if (isSidebarExpanded && includes) {
        // sidebar expanded: remove location column (it becomes redundant)
        return prev.filter(col => col !== locationColumnKey);
      } else if (!isSidebarExpanded && !includes) {
        // sidebar collapsed: show location column
        return [...prev, locationColumnKey];
      }
      return prev;
    });
  }, [isSidebarExpanded]);
  const showToast = (message, type = 'success') => {
    setToast({
      message,
      type,
      isVisible: true
    });

    setTimeout(() => {
      setToast(prev => ({ ...prev, isVisible: false }));
    }, 3000);
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  const handleCopySuccess = (message) => {
    showToast(message, 'success');
  };

  const handleExport = async (fileName, includeHeaders) => {
    try {
      // If select_all across pages requested
      if (selectAllAcross) {
        // Build API-shaped filters (reuse your helper flattenIncExcFilters)
        const apiFiltersRaw = flattenIncExcFilters(filters || {});

        // Normalize export-name key: frontend uses "exports_request", backend expects "export_name"
        // flattenIncExcFilters will produce include_exports_request / exclude_exports_request for that field.
        const apiFilters = { ...apiFiltersRaw };

        if (apiFilters.include_exports_request !== undefined) {
          // keep as array (backend accepts arrays) — do not stringify here
          apiFilters.include_export_name = Array.isArray(apiFilters.include_exports_request)
            ? apiFilters.include_exports_request
            : [apiFilters.include_exports_request];
          delete apiFilters.include_exports_request;
        }

        if (apiFilters.exclude_exports_request !== undefined) {
          apiFilters.exclude_export_name = Array.isArray(apiFilters.exclude_exports_request)
            ? apiFilters.exclude_exports_request
            : [apiFilters.exclude_exports_request];
          delete apiFilters.exclude_exports_request;
        }

        // sanitize and cap max_records (frontend uses selectAllLimit/pagination)
        const maxRecords = Math.min(selectAllLimit || pagination.total || 0, 25000);

        const payload = {
          record_type: 'companies',
          select_all: true,
          max_records: maxRecords,
          filters: apiFilters,
          exportName: fileName || `companies_export_${Date.now()}`,
          includeHeaders: !!includeHeaders
        };

        showToast(`Creating export for up to ${payload.max_records.toLocaleString()} matching records...`, 'info');

        // call service (backend is responsible for iterating pages and producing the full export)
        const result = await ExportService.createExport(payload);
        if (result && result.success) {
          showToast('Export queued successfully — you will be notified when it is ready.', 'success');
          setShowExportModal(false);
          return;
        } else {
          throw new Error((result && result.message) || 'Export creation failed');
        }
      }

      // SelectedIds (default path when not selectAllAcross)
      const selectedIds = Array.from(selectedCompanies).map(id => idToStr(id));
      if (!selectedIds.length) {
        showToast('Please select at least one company to export', 'warning');
        return;
      }

      const payload = {
        record_type: 'companies',
        selectedIds,
        exportName: fileName || `companies_export_${Date.now()}`,
        includeHeaders: !!includeHeaders
      };

      showToast(`Creating export for ${selectedIds.length} selected records...`, 'info');
      const result = await ExportService.createExport(payload);
      if (result && result.success) {
        showToast('Export queued successfully — you will be notified when it is ready.', 'success');
        setShowExportModal(false);
      } else {
        throw new Error((result && result.message) || 'Export creation failed');
      }
    } catch (err) {
      console.error('Export creation error:', err);
      showToast('Export creation failed: ' + (err.message || err), 'error');
    }
  };

  // Load expanded data for additional columns - INTEGRATED
  const loadExpandedData = async (companyIds, columns) => {
    try {
      const response = await EnhancedSearchService.expandColumns('companies', companyIds, columns);
      if (response.success) {
        setExpandedData(prev => ({ ...prev, ...response.data }));
      } else {
        console.error('Failed to load expanded data:', response.error);
        showToast('Failed to load additional data', 'warning');
      }
    } catch (error) {
      console.error('Error loading expanded data:', error);
      showToast('Error loading additional data', 'error');
    }
  };

  useEffect(() => {
    const active = [];
    for (const [key, value] of Object.entries(filters)) {
      // Skip empty primitives
      if (value === '' || value === null || value === undefined) continue;

      // Arrays
      if (Array.isArray(value)) {
        if (!hasAny(value)) continue;
        active.push({
          key,
          value: formatList(value),
          label: getFilterLabel(key),
        });
        continue;
      }

      // Include/Exclude objects
      if (isIncExcObject(value)) {
        const incEmpty = !hasAny(value.include);
        const excEmpty = !hasAny(value.exclude);
        if (incEmpty && excEmpty) continue;
        active.push({
          key,
          value: formatIncExc(value),
          label: getFilterLabel(key),
        });
        continue;
      }

      // Everything else → stringify safely
      active.push({
        key,
        value: String(value),
        label: getFilterLabel(key),
      });
    }
    setActiveFilters(active);
  }, [filters]);

  // - Returns cleaned object (no empty arrays)
  const flattenIncExcFilters = (filters = {}) => {
    const out = {};

    Object.entries(filters || {}).forEach(([k, v]) => {
      if (v === undefined || v === null) return;

      // include/exclude object -> produce include_ / exclude_ keys
      if (isIncExcObject(v)) {
        if (Array.isArray(v.include) && v.include.length) out[`include_${k}`] = v.include;
        if (Array.isArray(v.exclude) && v.exclude.length) out[`exclude_${k}`] = v.exclude;
        return;
      }

      // array -> keep (converted as-is)
      if (Array.isArray(v)) {
        if (v.length) out[k] = v;
        return;
      }

      // primitives (string/number/boolean) -> pass through
      out[k] = v;
    });

    return cleanEmpty(out);
  };

  // Small util used by some UIs (you already have hasAny etc., but keep for completeness)
  const hasAny = (arr) => Array.isArray(arr) && arr.length > 0;
  const formatList = (arr) => Array.isArray(arr) ? arr.join(', ') : String(arr);

  const getFilterLabel = (key) => {
    const labels = {
      q: 'Search',
      company_name: 'Company Name',
      website: 'Website',
      hq: 'Headquarters',
      industry: 'Industry',
      sub_industry: 'Sub Industry',
      industry_served: 'Industry Served',
      specialization: 'Specialization',
      sic_codes: 'SIC Codes',
      naics: 'NAICS',
      linkedin_employees_min: 'LinkedIn Employees Min',
      linkedin_employees_max: 'LinkedIn Employees Max',
      employee_size_min: 'Employee Size Min',
      employee_size_max: 'Employee Size Max',
      ownership_type: 'Ownership Type',
      product_based: 'Product Based',
      founded_year_min: 'Founded Year Min',
      founded_year_max: 'Founded Year Max',
      company_country: 'Country',
      company_state: 'State',
      company_city: 'City',
      company_postal_code: 'Postal Code',
      company_linkedin_url: 'LinkedIn URL',
      associated_names: 'Associated Names',
      associated_websites: 'Associated Websites',
      exports_request: 'Exports Request'
    };
    return labels[key] || key;
  };

  const handleShowColumnModal = () => {
    if (isSidebarExpanded) {
      setIsSidebarExpanded(false);
    }
    if (isFilterSectionOpen) {
      setIsFilterSectionOpen(false);
    }

    setShowColumnModal(true);
  };
  const latestCompanyReqId = useRef(0);

  const isFiltersEmpty = (searchFilters = {}) => {
    if (!searchFilters) return true;

    // If there is a query string -> not empty
    if (searchFilters.q && String(searchFilters.q).trim()) return false;

    // numeric/range fields that count as filters if non-empty
    const rangeFilters = [
      'linkedin_employees_min', 'linkedin_employees_max',
      'employee_size_min', 'employee_size_max',
      'founded_year_min', 'founded_year_max'
    ];
    for (const k of rangeFilters) {
      const v = searchFilters[k];
      if (v !== undefined && v !== null && v !== '') return false;
    }

    // Check include/exclude and arrays for any non-empty entries
    for (const [k, v] of Object.entries(searchFilters)) {
      if (v === undefined || v === null) continue;

      // include/exclude objects
      if (isIncExcObject(v)) {
        if (Array.isArray(v.include) && v.include.length) return false;
        if (Array.isArray(v.exclude) && v.exclude.length) return false;
        continue;
      }

      // arrays (legacy shapes)
      if (Array.isArray(v) && v.length) return false;

      // other primitives already handled above, skip them
    }

    return true;
  };

  // Search function with proper API integration - INTEGRATED
  const handleSearch = async (searchFilters = filters, page = (pagination?.page || 1)) => {
    const reqId = ++latestCompanyReqId.current;
    if (isFiltersEmpty(searchFilters)) {
      // Keep behavior consistent with "Clear All" — clear results and don't mark as searched
      setSearchResults([]);
      setPagination(prev => ({ ...prev, page: 1, total: 0, totalPages: 0 }));
      setIsSearching(false);
      setHasSearched(false);
      setSelectAll(false);
      // optional: notify the user (comment out if you don't want a toast)
      // showToast('No filters selected — search cancelled', 'info');
      return;
    }
    setIsSearching(true);
    setHasSearched(true);

    try {
      // Build API payload (page/limit first)
      const apiFilters = {
        page: page,
        limit: pagination.limit
      };

      // Query text
      if (searchFilters.q && String(searchFilters.q).trim()) {
        apiFilters.q = String(searchFilters.q).trim();
      }

      const flattened = flattenIncExcFilters(searchFilters || {});
      Object.assign(apiFilters, flattened);

      const toCsvEncoded = (v) => {
        if (v === undefined || v === null) return undefined;
        if (Array.isArray(v)) {
          const cleaned = v
            .map(item => (item ?? '').toString().trim())
            .filter(s => s.length > 0);
          if (!cleaned.length) return undefined;
          // encode each item; join with comma for CSV
          return cleaned.map(encodeURIComponent).join(',');
        }
        const s = String(v).trim();
        return s.length ? encodeURIComponent(s) : undefined;
      };

      // --- safer export-name serialization (lets axios encode commas, avoids double encoding) ---
      const toCsv = (v) => {
        if (!v) return undefined;
        if (Array.isArray(v)) {
          const cleaned = v.map(x => String(x).trim()).filter(Boolean);
          return cleaned.length ? cleaned.join(',') : undefined;
        }
        const s = String(v).trim();
        return s || undefined;
      };

      if (apiFilters.include_exports_request !== undefined) {
        const v = toCsv(apiFilters.include_exports_request);
        if (v) {
          apiFilters.include_export_name = v;
          apiFilters._ = Date.now();
        }
        delete apiFilters.include_exports_request;
      }

      if (apiFilters.exclude_exports_request !== undefined) {
        const v = toCsv(apiFilters.exclude_exports_request);
        if (v) {
          apiFilters.exclude_export_name = v;
          apiFilters._ = Date.now();
        }
        delete apiFilters.exclude_exports_request;
      }
      // Numeric / range filters
      const rangeFilters = [
        'linkedin_employees_min', 'linkedin_employees_max',
        'employee_size_min', 'employee_size_max',
        'founded_year_min', 'founded_year_max'
      ];
      rangeFilters.forEach(k => {
        const v = searchFilters[k];
        if (v !== undefined && v !== null && v !== '') apiFilters[k] = v;
      });

      // Debug log (optional)
      console.log('Company API Filters:', apiFilters);

      // Call API
      const response = await EnhancedSearchService.searchCompanies(apiFilters);
      if (reqId !== latestCompanyReqId.current) {
        return;
      }

      if (response && response.success) {
        setSearchResults(response.data || []);
        setPagination(prev => ({
          ...prev,
          page: response.page || page,
          total: response.total || 0,
          totalPages: response.totalPages || 0,
          limit: response.limit || pagination.limit
        }));
        setPageInput(String(response.page || page))

        // Load expanded data for any additional visible columns
        const additionalColumnKeys = visibleColumns.filter(col =>
          !['company_info', 'industry', 'sub_industry', 'company_country', 'location'].includes(col)
        );
        if (additionalColumnKeys.length > 0 && (response.data || []).length > 0) {
          const companyIds = (response.data || []).map(c => c.id);
          await loadExpandedData(companyIds, additionalColumnKeys);
        }

        if ((response.total || 0) > 0) {
          showToast(`Found ${response.total || 0} companies`, 'info');
        } else {
          showToast('No companies found matching your criteria', 'info');
        }
      } else {
        throw new Error((response && response.error) || 'Search failed');
      }
    } catch (error) {
      if (reqId !== latestCompanyReqId.current) return;
      console.error('Error searching companies:', error);
      setSearchResults([]);
      setPagination(prev => ({ ...prev, total: 0, totalPages: 0 }));
      showToast('Search failed: ' + (error.message || error), 'error');
    } finally {
      setIsSearching(false);
      setSelectAll(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Handle upload search results - INTEGRATED
  const handleUploadSearch = (uploadResult) => {
    if (uploadResult.success) {
      setSearchResults(uploadResult.data || []);
      setPagination(prev => ({
        ...prev,
        page: uploadResult.page || 1,
        total: uploadResult.total || 0,
        totalPages: uploadResult.totalPages || 0,
        limit: uploadResult.perPage || 25
      }));
      setPageInput(String(uploadResult.page || 1));
      setHasSearched(true);

      if (uploadResult.total > 0) {
        showToast(`Found ${uploadResult.total} companies from uploaded file!`, 'success');
      } else {
        showToast('No companies found in uploaded file', 'info');
      }

      // Load expanded data if needed
      const additionalColumnKeys = visibleColumns.filter(col =>
        !['company_info', 'industry', 'sub_industry', 'company_country', 'location'].includes(col)
      );

      if (additionalColumnKeys.length > 0 && uploadResult.data.length > 0) {
        const companyIds = uploadResult.data.map(company => company.id);
        loadExpandedData(companyIds, additionalColumnKeys);
      }
    } else {
      showToast('Upload search failed: ' + uploadResult.error, 'error');
    }
  };

  const handleSelectCompany = (companyId) => {
    const id = idToStr(companyId);
    const newSelected = new Set(selectedCompanies);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedCompanies(newSelected);

    // If user toggles a row while selectAllAcross is true, clear global flag
    if (selectAllAcross) {
      setSelectAllAcross(false);
      setSelectAllLimit(0);
    }

    // recompute whether the whole page is selected (use normalized ids)
    const allCurrentPageSelected =
      searchResults.length > 0 && searchResults.every(company => newSelected.has(idToStr(company.id)));
    setSelectAll(allCurrentPageSelected);
  };

  const handleSelectPage = () => {
    const currentPageIds = searchResults.map(c => idToStr(c.id));
    if (currentPageIds.length === 0) return;

    const newSelected = new Set(selectedCompanies);
    const allSelected = currentPageIds.every(id => newSelected.has(id));

    if (allSelected) {
      // deselect current page
      currentPageIds.forEach(id => newSelected.delete(id));
      setSelectedCompanies(newSelected);
      setSelectAll(false);
      showToast(`Deselected ${currentPageIds.length} records on this page`, 'info');
    } else {
      // select current page
      currentPageIds.forEach(id => newSelected.add(id));
      setSelectedCompanies(newSelected);
      setSelectAll(true);
      showToast(`Selected ${currentPageIds.length} records on this page`, 'success');
    }
  };


  const handleSelectMaxRecords = async (maxPeoplePerCompany = 25) => {
    try {
      const response = await EnhancedSearchService.bulkSelectCompanies(
        flattenIncExcFilters(filters),
        25000,
        maxPeoplePerCompany
      );

      if (response.success) {
        // Add the bulk selected company IDs to the current selection
        // Normalize backend ids to strings before merging
        const normalizedFromBackend = Array.isArray(response.companyIds)
          ? response.companyIds.map(idToStr)
          : [];
        const newSelected = new Set([...Array.from(selectedCompanies).map(idToStr), ...normalizedFromBackend]);
        setSelectedCompanies(newSelected);

        showToast(`Selected ${response.selectedCount} records (max: ${maxPeoplePerCompany} people per company)`, 'success');
      } else {
        throw new Error(response.error || 'Bulk selection failed');
      }
    } catch (error) {
      console.error('Bulk selection error:', error);
      showToast('Bulk selection failed: ' + error.message, 'error');
    }
  };

  const handleSelectAll = (mode = 'page') => {
    // normalized current page ids
    const currentPageIds = searchResults.map(c => idToStr(c.id));
    if (currentPageIds.length === 0) return;

    const totalAvailable = pagination.total || 0;

    // 'all' mode toggles global select (selectAllAcross) ON/OFF
    if (mode === 'all') {
      if (selectAllAcross) {
        // currently all-across is active -> clear everything
        setSelectAllAcross(false);
        setSelectAllLimit(0);
        setSelectedCompanies(new Set());
        setSelectAll(false);
        showToast('Selection cleared', 'info');
      } else {
        // activate global select: mark current page ids so visible checkboxes show checked
        const newSelected = new Set(selectedCompanies);
        currentPageIds.forEach(id => newSelected.add(id));
        setSelectedCompanies(newSelected);

        // do NOT attempt to fetch every ID client-side — set a flag and let backend handle exports
        setSelectAllAcross(true);
        setSelectAllLimit(totalAvailable);
        setSelectAll(true);
        showToast(`Selected all ${totalAvailable.toLocaleString()} matching records — export will run on the server`, 'success');
      }
      return;
    }

    // mode === 'page' -> toggle only current page selection (no confirm)
    {
      const newSelected = new Set(selectedCompanies);
      const allCurrentPageSelected = currentPageIds.every(id => newSelected.has(id));

      if (allCurrentPageSelected) {
        // deselect current page
        currentPageIds.forEach(id => newSelected.delete(id));
        setSelectedCompanies(newSelected);
        setSelectAll(false);
        // if previously had selectAllAcross active, clear it to avoid mismatch
        if (selectAllAcross) {
          setSelectAllAcross(false);
          setSelectAllLimit(0);
        }
        showToast(`Deselected ${currentPageIds.length} records on this page`, 'info');
      } else {
        // select current page
        currentPageIds.forEach(id => newSelected.add(id));
        setSelectedCompanies(newSelected);
        setSelectAll(true);
        showToast(`Selected ${currentPageIds.length} records on this page`, 'success');
      }
    }
  };


  const handleClearSelection = () => {
    setSelectedCompanies(new Set());
    setSelectAll(false);
    setSelectAllAcross(false);
    showToast('Selection cleared', 'info');
  };

  const handleSaveSelected = async () => {
    const selectedCompaniesData = searchResults.filter(company =>
      selectedCompanies.has(idToStr(company.id))
    );

    // Prepare ids (strings) for the API
    const idsToSave = Array.from(selectedCompanies).map(id => idToStr(id));

    try {
      const saveResult = await EnhancedSearchService.saveCompanies(idsToSave);

      if (saveResult.success) {
        showToast(`Successfully saved ${selectedCompaniesData.length} companies to your contacts!`, 'success');
      } else {
        throw new Error(saveResult.error || 'Save failed');
      }
    } catch (error) {
      console.error('Error saving companies:', error);
      showToast('Failed to save companies: ' + error.message, 'error');
    }
  };
  const handleExportSelected = () => {
    const selectedCompaniesData = searchResults.filter(company =>
      selectedCompanies.has(idToStr(company.id))
    );

    if (selectedCompaniesData.length === 0 && !selectAllAcross) {
      // If no local selections AND not in selectAllAcross mode -> block
      showToast('Please select at least one company to export', 'warning');
      return;
    }

    // ok to show modal (either there are selected ids on the page or selectAllAcross is active)
    setShowExportModal(true);
  };

  const handleApplyColumnSelection = async (newVisibleColumns) => {
    setVisibleColumns(newVisibleColumns);

    // Load data for any new columns that require expanded data
    const newColumns = newVisibleColumns.filter(col =>
      !visibleColumns.includes(col) &&
      !['company_info', 'industry', 'sub_industry', 'company_country', 'location'].includes(col)
    );

    if (newColumns.length > 0 && searchResults.length > 0) {
      const companyIds = searchResults.map(company => company.id);
      await loadExpandedData(companyIds, newColumns);
    }

    setShowColumnModal(false);
    showToast('Columns updated successfully', 'success');
  };

  const handleCloseColumnModal = () => {
    setShowColumnModal(false);
  };

  const handleClearAll = () => {
    const resetFilters = {
      q: '',
      company_name: { include: [], exclude: [] },
      website: { include: [], exclude: [] },
      hq: { include: [], exclude: [] },
      industry: { include: [], exclude: [] },
      sub_industry: { include: [], exclude: [] },
      industry_served: { include: [], exclude: [] },
      specialization: { include: [], exclude: [] },
      sic_codes: { include: [], exclude: [] },
      naics: { include: [], exclude: [] },
      linkedin_employees_min: "",
      linkedin_employees_max: "",
      employee_size_min: "",
      employee_size_max: "",
      ownership_type: { include: [], exclude: [] },
      product_based: { include: [], exclude: [] },
      founded_year_min: "",
      founded_year_max: "",
      company_country: { include: [], exclude: [] },
      company_state: { include: [], exclude: [] },
      company_city: { include: [], exclude: [] },
      company_postal_code: { include: [], exclude: [] },
      company_linkedin_url: { include: [], exclude: [] },
      associated_names: { include: [], exclude: [] },
      associated_websites: { include: [], exclude: [] },
      exports_request: { include: [], exclude: [] }
    };

    setFilters(resetFilters);
    setActiveFilters([]);
    setHasSearched(false);
    setSearchResults([]);
    setPagination({ page: 1, limit: 25, total: 0, totalPages: 0 });
    setPageInput('1');
    setSelectedCompanies(new Set());
    setSelectAll(false);
    setIsFilterSectionOpen(false);
    showToast('All filters cleared and records reset', 'info');
  };


  const INC_EXC_KEYS = new Set([
    'company_name', 'website', 'hq', 'industry', 'sub_industry', 'industry_served', 'specialization',
    'sic_codes', 'naics', 'ownership_type', 'product_based', 'company_country', 'company_state',
    'company_city', 'company_postal_code', 'company_linkedin_url', 'associated_names',
    'associated_websites', 'exports_request'
  ]);

  const removeFilter = (filterKey) => {
    const newFilters = { ...filters };
    if (INC_EXC_KEYS.has(filterKey)) {
      newFilters[filterKey] = { include: [], exclude: [] };
    } else if (Array.isArray(filters[filterKey])) {
      newFilters[filterKey] = [];
    } else {
      newFilters[filterKey] = '';
    }
    setFilters(newFilters);
    setSelectedCompanies(new Set());
    setPagination(prev => ({ ...prev, page: 1 }));
    setPageInput('1');
    handleSearch(newFilters, 1);
  };

  // const handlePageChange = (newPage) => {
  //   setPagination(prev => ({ ...prev, page: newPage }));
  //   handleSearch(filters, newPage);
  // };
  const handlePageChange = (newPage) => {
    const safePage = Math.max(1, Math.min(newPage, pagination.totalPages || 1));
    setPagination(prev => ({ ...prev, page: safePage }));
    setPageInput(String(safePage));        // keep input in sync
    handleSearch(filters, safePage);
  };

  const handlePageInputChange = (e) => {
    setPageInput(e.target.value);
  };

  const handleGoToPage = () => {
    const raw = parseInt(pageInput, 10);
    if (Number.isNaN(raw)) return;

    const safePage = Math.max(1, Math.min(raw, pagination.totalPages || 1));
    if (safePage === pagination.page) {
      // just normalize the input if needed
      setPageInput(String(safePage));
      return;
    }
    handlePageChange(safePage);
  };


  const handleSidebarToggle = () => {
    if (isFilterSectionOpen) {
      setIsFilterSectionOpen(false);
    }
    setIsSidebarExpanded(!isSidebarExpanded);
  };

  const handleFilterSectionToggle = (isOpen) => {
    setIsFilterSectionOpen(isOpen);
    if (isOpen && !isSidebarExpanded) {
      setIsSidebarExpanded(true);
    }
  };

  const getColumnClass = (columnKey) => {
    const baseClass = "px-2 py-2 text-center text-xs font-semibold text-slate-900 uppercase tracking-wider border-r border-slate-200 whitespace-nowrap bg-slate-50";

    const widthClasses = {
      'company_info': 'min-w-[160px]', // Reduced width
      'industry': 'min-w-[100px]', // Reduced width
      'sub_industry': 'min-w-[100px]', // Reduced width
      'company_country': 'min-w-[100px]', // Reduced width
      'location': 'min-w-[100px]', // Reduced width
      'founded_year': 'min-w-[70px]',
      'company_city': 'min-w-[70px]',
      'company_state': 'min-w-[70px]',
      'company_postal_code': 'min-w-[70px]',
      'linkedin_employees': 'min-w-[80px]'
    };

    return `${baseClass} ${widthClasses[columnKey] || 'min-w-[70px]'}`;
  };

  const getRowCellClass = (columnKey) => {
    const baseClass = "px-2 py-2 border-r border-slate-200 text-xs text-center";

    const widthClasses = {
      'company_info': 'min-w-[160px]', // Reduced width
      'industry': 'min-w-[100px]', // Reduced width
      'sub_industry': 'min-w-[100px]', // Reduced width
      'company_country': 'min-w-[100px]', // Reduced width
      'location': 'min-w-[100px]', // Reduced width
      'founded_year': 'min-w-[70px]',
      'company_city': 'min-w-[70px]',
      'company_state': 'min-w-[70px]',
      'company_postal_code': 'min-w-[70px]',
      'linkedin_employees': 'min-w-[80px]'
    };

    return `${baseClass} ${widthClasses[columnKey] || 'min-w-[70px]'} break-words leading-tight`;
  };

  // Get company data with expanded data support
  const getCompanyData = (company, columnKey) => {
    // Check if we have expanded data for this company and column
    const expandedCompanyData = expandedData[company.id];

    switch (columnKey) {
      case 'company_info':
        return (
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-slate-900 break-words text-center text-xs leading-tight">
                {company.company_name}
              </div>
              <div className="flex items-center justify-center gap-0.5 mt-1">
                <WebsiteButton
                  url={company.website}
                  size={10}
                />
                <LinkedInButton
                  linkedinUrl={company.company_linkedin_url}
                  size={10}
                />
                <CopyToClipboardButton
                  text={company.twitter_url}
                  type="Twitter URL"
                  onCopy={handleCopySuccess}
                  size={10}
                  icon={TwitterIcon}
                  disabled={!company.twitter_url}
                />
                <CopyToClipboardButton
                  text={company.facebook_url}
                  type="Facebook URL"
                  onCopy={handleCopySuccess}
                  size={10}
                  icon={FacebookIcon}
                  disabled={!company.facebook_url}
                />
              </div>
            </div>
          </div>
        );

      case 'industry':
        return (
          <div className="text-xs text-slate-700 font-medium break-words leading-tight px-1">
            {company.industry || 'Not specified'}
          </div>
        );

      case 'sub_industry':
        return (
          <div className="text-xs text-slate-700 font-medium break-words leading-tight px-1">
            {company.sub_industry || 'Not specified'}
          </div>
        );

      case 'company_country':
        return (
          <div className="text-xs text-slate-700 font-medium break-words leading-tight px-1">
            {company.company_country || 'Not specified'}
          </div>
        );

      case 'location':
        return (
          <div className="text-xs text-slate-700 font-medium break-words leading-tight px-1">
            {company.company_city}, {company.company_state}
          </div>
        );

      // Expanded data columns
      case 'founded_year':
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {expandedCompanyData?.founded_year || company.founded_year || 'Not specified'}
          </div>
        );

      case 'company_city':
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {company.company_city}
          </div>
        );

      case 'company_state':
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {company.company_state}
          </div>
        );

      case 'company_postal_code':
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {expandedCompanyData?.company_postal_code || company.company_postal_code || 'Not specified'}
          </div>
        );

      case 'sic_codes':
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {expandedCompanyData?.sic_codes || company.sic_codes || 'Not specified'}
          </div>
        );

      case 'naics':
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {expandedCompanyData?.naics || company.naics || 'Not specified'}
          </div>
        );

      case 'hq':
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {expandedCompanyData?.hq || company.hq || 'Not specified'}
          </div>
        );

      case 'associated_websites':
        const associatedWebsite = expandedCompanyData?.associated_websites || company.associated_websites;
        return (
          <div className="flex justify-center">
            <AssociatedWebsitesButton
              url={associatedWebsite}
              size={10}
            />
          </div>
        );

      case 'associated_names':
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {expandedCompanyData?.associated_names || company.associated_names || 'Not specified'}
          </div>
        );

      case 'technology_spent':
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {expandedCompanyData?.technology_spent || 'Not specified'}
          </div>
        );

      case 'web_technology_spent':
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {expandedCompanyData?.web_technology_spent || 'Not specified'}
          </div>
        );

      case 'tech_stack':
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {expandedCompanyData?.tech_stack || 'Not specified'}
          </div>
        );

      case 'ownership_type':
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {expandedCompanyData?.ownership_type || company.ownership_type || 'Not specified'}
          </div>
        );

      case 'last_updated':
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {expandedCompanyData?.last_updated || 'Not specified'}
          </div>
        );

      case 'product_based':
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {expandedCompanyData?.product_based || company.product_based || 'Not specified'}
          </div>
        );

      case 'industry_served':
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {expandedCompanyData?.industry_served || company.industry_served || 'Not specified'}
          </div>
        );

      case 'specialization': {
        // normalize to array
        const raw = expandedCompanyData?.specialization ?? company.specialization ?? [];
        const items = Array.isArray(raw) ? raw : (typeof raw === 'string' ? raw.split(',').map(s => s.trim()).filter(Boolean) : []);
        const VISIBLE = 3;
        const visible = items.slice(0, VISIBLE);
        const remaining = Math.max(0, items.length - visible.length);

        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {items.length === 0 ? (
              <span className="text-slate-400">Not specified</span>
            ) : (
              <div className="flex items-center gap-2">
                <div className="text-xs text-slate-700 truncate">
                  {visible.join(', ')}
                  {remaining > 0 && '…'}
                </div>

                {remaining > 0 && (
                  <button
                    onClick={() => setSpecializationModal({
                      open: true,
                      items,
                      companyName: company.company_name || ''
                    })}
                    className="text-xs text-indigo-600 underline ml-1 hover:text-indigo-700"
                    aria-label={`Show ${remaining} more specializations`}
                  >
                    +{remaining} more
                  </button>
                )}
              </div>
            )}
          </div>
        );
      }

      case 'linkedin_employees':
        return (
          <div className="text-xs font-semibold text-slate-900 break-words leading-tight px-1">
            {expandedCompanyData?.linkedin_employees || company.linkedin_employees || 'Not specified'}
          </div>
        );

      case 'actual_employee_size':
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            {expandedCompanyData?.actual_employee_size || company.actual_employee_size || 'Not specified'}
          </div>
        );

      default:
        return (
          <div className="text-xs text-slate-600 break-words leading-tight px-1">
            -
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50/20">
      <ToastNotification
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />

      <ColumnGroupModal
        isOpen={showColumnModal}
        onClose={handleCloseColumnModal}
        columns={allColumns}
        selectedColumns={visibleColumns}
        onToggleColumn={() => { }}
        onApply={handleApplyColumnSelection}
      />

      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        selectedCount={selectedCompanies.size}
        type="companies"
        onExport={handleExport}
      />
      <SpecializationModal
        isOpen={specializationModal.open}
        onClose={() => setSpecializationModal({ open: false, items: [], companyName: '' })}
        companyName={specializationModal.companyName}
        items={specializationModal.items}
      />
      {/* Mobile Header */}
      {isMobileView && (
        <div className="bg-white border-b border-slate-200 p-3 flex items-center justify-between md:hidden">
          <div className="flex items-center gap-2">
            <button
              onClick={handleSidebarToggle}
              className="p-1.5 hover:bg-slate-100 rounded-lg transition"
            >
              <Menu size={18} className="text-slate-600" />
            </button>
            <h1 className="text-lg font-bold text-slate-900">Company Search</h1>
          </div>
          <button
            onClick={handleShowColumnModal}
            className="p-1.5 hover:bg-slate-100 rounded-lg transition"
          >
            <Columns size={18} className="text-slate-600" />
          </button>
        </div>
      )}

      {/* Main content area */}
      <div className="flex h-screen">
        <SidebarWithFilters
          filters={filters}
          setFilters={setFilters}
          onSearch={handleSearch}
          onClearAll={handleClearAll}
          isExpanded={isSidebarExpanded}
          onToggle={handleSidebarToggle}
          onSectionToggle={handleFilterSectionToggle}
          onUploadSearch={handleUploadSearch}
          showToast={showToast}
        />

        <div className="flex-1 min-w-0 flex flex-col">


          <div className="flex-1 bg-slate-50 p-1">
            {/* Results Container with Fixed Height Scrollable Box */}
            <div className="bg-white rounded border border-slate-200 shadow-sm h-full flex flex-col min-h-0">
              {searchResults.length > 0 && (
                <div className="flex-1 flex flex-col min-h-0">
                  <ScrollableTable
                    selectedCount={selectedCompanies.size}
                    totalCount={pagination.total}
                    currentPageCount={searchResults.length}
                    onSelectAll={handleSelectAll}
                    allSelected={selectAll}
                    onClearSelection={handleClearSelection}
                    onSaveSelected={handleSaveSelected}
                    onExportSelected={handleExportSelected}
                    onShowColumnModal={handleShowColumnModal}
                    onClearAllFilters={handleClearAll}
                    onSelectPage={handleSelectPage}
                    onSelectMaxRecords={handleSelectMaxRecords}
                    maxSelectionLimit={25000}
                    tableRef={tableContainerRef}
                    selectAllAcross={selectAllAcross}
                    selectAllLimit={selectAllLimit}
                    paginationObj={pagination}
                  >
                    {/* Table container with horizontal and vertical scrolling */}
                    <div className="relative">
                      <div
                        ref={tableContainerRef}
                        className="relative"
                      >
                        <div
                          className="overflow-x-auto"
                          style={{
                            maxHeight: 'calc(100vh - 200px)',
                            overflowY: 'auto'
                          }}
                        >
                          <table className="w-full min-w-max border-collapse" style={{ minWidth: 'max-content' }}>
                            <thead>
                              <tr className="bg-slate-50 sticky top-0 z-30">
                                {/* Checkbox column - FIXED */}
                                <th className="px-2 py-2 text-center text-xs font-semibold text-slate-900 uppercase tracking-wider border-r border-slate-200 min-w-[30px] whitespace-nowrap bg-slate-50 border-b border-slate-200 sticky left-0 z-20">
                                  <div className="flex justify-center">
                                    <input
                                      type="checkbox"
                                      checked={selectAll}
                                      onChange={() => handleSelectAll('page')}
                                      className="h-3 w-3 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded transition-colors"
                                    />
                                  </div>
                                </th>

                                {/* Company info column - FIXED */}
                                <th className="px-2 py-2 text-center text-xs font-semibold text-slate-900 uppercase tracking-wider border-r border-slate-200 min-w-[160px] whitespace-nowrap bg-slate-50 border-b border-slate-200 sticky left-[30px] z-20">
                                  Company Info
                                </th>

                                {/* Scrollable columns - Hide on mobile, show only company info */}
                                {!isMobileView && allColumns
                                  .filter(column =>
                                    visibleColumns.includes(column.key) &&
                                    column.key !== 'company_info'
                                  )
                                  .map(column => (
                                    <th key={column.key} className={`${getColumnClass(column.key)} border-b border-slate-200`}>
                                      {column.label}
                                    </th>
                                  ))
                                }
                              </tr>
                            </thead>
                            <tbody>
                              {searchResults.map((company, index) => (
                                <tr
                                  key={company.id}
                                  className={`hover:bg-slate-50 transition-colors duration-200 ${selectedCompanies.has(idToStr(company.id)) ? 'bg-indigo-50' : 'bg-white'
                                    } ${index < searchResults.length - 1 ? 'border-b border-slate-200' : ''}`}
                                >
                                  {/* Checkbox cell - FIXED */}
                                  <td className="px-2 py-2 border-r border-slate-200 whitespace-nowrap text-center bg-inherit sticky left-0 z-10">
                                    <input
                                      type="checkbox"
                                      checked={selectedCompanies.has(idToStr(company.id))}
                                      // stop propagation so a sticky header or overlay doesn't intercept the click
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (e.nativeEvent && e.nativeEvent.stopImmediatePropagation) {
                                          e.nativeEvent.stopImmediatePropagation();
                                        }
                                        handleSelectCompany(company.id);
                                      }}
                                      readOnly
                                      className="h-3 w-3 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded transition-colors"
                                    />
                                  </td>

                                  {/* Company info cell - FIXED */}
                                  <td className="px-2 py-2 border-r border-slate-200 min-w-[160px] bg-inherit sticky left-[30px] z-10">
                                    {getCompanyData(company, 'company_info')}
                                  </td>

                                  {/* Scrollable data cells - Hide on mobile, show only company info */}
                                  {!isMobileView && allColumns
                                    .filter(column =>
                                      visibleColumns.includes(column.key) &&
                                      column.key !== 'company_info'
                                    )
                                    .map(column => (
                                      <td key={column.key} className={`${getRowCellClass(column.key)} ${index < searchResults.length - 1 ? 'border-b border-slate-200' : ''}`}>
                                        {getCompanyData(company, column.key)}
                                      </td>
                                    ))
                                  }
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </ScrollableTable>

                  {/* Pagination Section - FIXED POSITION */}
                  {pagination.totalPages > 1 && (
                    <div className="flex flex-col sm:flex-row items-center justify-between bg-white px-3 py-2 border-t border-slate-200 gap-2">
                      <div className="text-xs text-slate-700 font-medium">
                        Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} • Page {pagination.page} of {pagination.totalPages}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handlePageChange(pagination.page - 1)}
                          disabled={pagination.page <= 1}
                          className="px-2 py-1 border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium text-xs"
                        >
                          Previous
                        </button>

                        {/* 👇 Manual page input */}
                        <div className="flex items-center gap-1 text-xs">
                          <span>Page</span>
                          <input
                            type="number"
                            min={1}
                            max={pagination.totalPages || 1}
                            value={pageInput}
                            onChange={handlePageInputChange}
                            onKeyDown={(e) => e.key === 'Enter' && handleGoToPage()}
                            className="w-14 px-1 py-0.5 border border-slate-300 rounded text-center focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          />
                          <span>of {pagination.totalPages || 1}</span>

                        </div>

                        <button
                          onClick={() => handlePageChange(pagination.page + 1)}
                          disabled={pagination.page >= pagination.totalPages}
                          className="px-2 py-1 border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium text-xs"
                        >
                          Next
                        </button>
                      </div>
                    </div>

                  )}
                </div>
              )}

              {searchResults.length === 0 && !isSearching && hasSearched && (
                <div className="h-[calc(100vh-120px)] flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-50 to-sky-100 rounded-full flex items-center justify-center mx-auto mb-2 border border-indigo-200">
                      <Users className="h-5 w-5 text-indigo-500" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mb-1">No Companies found</h3>
                    <p className="text-slate-500 text-xs mb-2 max-w-md mx-auto">
                      Try adjusting your search criteria or filters to find matching people
                    </p>
                    <button
                      onClick={handleClearAll}
                      className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-3 py-1.5 rounded hover:from-indigo-700 hover:to-indigo-800 transition-all duration-200 text-xs font-semibold border border-indigo-700"
                    >
                      Clear All Filters
                    </button>
                  </div>
                </div>
              )}
              {searchResults.length === 0 && !isSearching && !hasSearched && (
                <div className="h-[calc(100vh-120px)] flex items-center justify-center">
                  <div className="text-center max-w-md">

                    <div className="w-14 h-14 bg-gradient-to-br from-indigo-50 to-sky-100 
                      rounded-full flex items-center justify-center mx-auto mb-4 
                      border border-indigo-200">
                      <Users className="h-7 w-7 text-indigo-600" />
                    </div>

                    <h2 className="text-lg font-bold text-slate-900 mb-2">
                      Start your People Search
                    </h2>

                    <p className="text-slate-500 text-sm mb-5">
                      Add a filter such as Company Name, or Location to begin searching our database.
                    </p>
                  </div>
                </div>
              )}

              {isSearching && (
                <div className="h-[calc(100vh-120px)] flex items-center justify-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600 mb-1"></div>
                    <h3 className="text-xs font-semibold text-slate-900">Searching companies...</h3>
                    <p className="text-slate-500 text-xs mt-0.5">Please wait while we fetch your results</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanySearch;