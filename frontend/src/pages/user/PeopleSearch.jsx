import { useState, useRef, useEffect } from 'react';
import {
  Filter,
  X,
  Users,
  Briefcase,
  MapPin,
  User,
  Calendar,
  Mail,
  Phone,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  CheckCircle,
  AlertCircle,
  Info,
  Check,
  Copy,
  Building2,
  Columns,
  Download,
  Globe,
  Link2,
  List,
  Search,
  SlidersHorizontal,
  Upload,
  FileText,
  Table
} from 'lucide-react';

// Import your actual services
import SearchService from '../../services/searchService';
import ExportService from '../../services/exportService';

// LinkedIn Icon Component
const LinkedInIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.925-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

// Enhanced Search Service using your actual SearchService
const EnhancedSearchService = {
  useMockData: false,

  // Main people search API
  searchPeople: async (filters) => {
    try {
      // Add timestamp to prevent caching
      const cacheBuster = `t=${Date.now()}`;
      const queryParams = new URLSearchParams({
        ...filters,
        _: Date.now() // Cache buster
      });

      const response = await SearchService.searchPeople({ ...filters, _: Date.now() });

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

  // Expand columns API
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

  // Upload search for people
  searchByUploadPeople: async (file, page = 1) => {
    try {
      const response = await SearchService.searchByUploadPeople(file, page);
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

  // Export Requests API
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

// LinkedIn Button Component
const LinkedInButton = ({ linkedinUrl, size = 14 }) => {
  const handleClick = () => {
    if (!linkedinUrl || typeof window === 'undefined') return;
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

// Email Copy Button Component
const EmailCopyButton = ({ email, onCopy, size = 14 }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (onCopy) onCopy('Email copied to clipboard');

      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email: ', err);
      if (onCopy) onCopy('Failed to copy email', 'error');
    }
  };

  const isDisabled = !email;

  return (
    <button
      onClick={handleCopy}
      className={`p-1.5 rounded transition border ${isDisabled
        ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
        : copied
          ? 'bg-indigo-50 text-indigo-600 border-indigo-200'
          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
        }`}
      title={isDisabled ? 'No email available' : copied ? 'Email copied!' : `Copy email`}
      disabled={isDisabled}
    >
      {copied ? <Check size={size} /> : <Mail size={size} />}
    </button>
  );
};

// Phone Copy Button Component
const PhoneCopyButton = ({ phone, onCopy, size = 14 }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!phone) return;

    try {
      await navigator.clipboard.writeText(phone);
      setCopied(true);
      if (onCopy) onCopy('Phone number copied to clipboard');

      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy phone number: ', err);
      if (onCopy) onCopy('Failed to copy phone number', 'error');
    }
  };

  const isDisabled = !phone;

  return (
    <button
      onClick={handleCopy}
      className={`p-1.5 rounded transition border ${isDisabled
        ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
        : copied
          ? 'bg-indigo-50 text-indigo-600 border-indigo-200'
          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
        }`}
      title={isDisabled ? 'No phone available' : copied ? 'Phone number copied!' : `Copy phone number`}
      disabled={isDisabled}
    >
      {copied ? <Check size={size} /> : <Phone size={size} />}
    </button>
  );
};

// Website Button Component
const WebsiteButton = ({ url, size = 14 }) => {
  const handleClick = () => {
    if (!url) return;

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

// Professional Filter Toggle Component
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

// Enhanced Professional Filter Input Component with Debounced Suggestions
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
      const response = await SearchService.getPeopleSearchSuggestions(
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
    if (inputValue.trim() && !disabled) {
      const currentValue = Array.isArray(value) ? { include: value, exclude: [] } : (value || { include: [], exclude: [] });
      const next = { ...currentValue };
      if (includeMode) {
        next.include = [...(next.include || []), inputValue.trim()];
      } else {
        next.exclude = [...(next.exclude || []), inputValue.trim()];
      }
      const newValues = next;

      onValueChange(newValues);
      setInputValue('');
      setSuggestions([]);
      setShowSuggestions(false);

      // Call onEnterPress immediately after adding value
      if (onEnterPress) {
        onEnterPress(newValues);
      }
    }
  };

  const handleRemoveValue = (indexToRemove) => {
    if (disabled) return;

    const currentValue = Array.isArray(value) ? { include: value, exclude: [] } : (value || { include: [], exclude: [] });
    const next = { ...currentValue };
    // remove from the visible list (includeValues is what you render first)
    next.include = (next.include || []).filter((_, index) => index !== indexToRemove);
    const newValues = next;

    onValueChange(newValues);

    // Call onEnterPress immediately after removing value
    if (onEnterPress) {
      onEnterPress(newValues);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddValue();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    const currentValue = Array.isArray(value) ? { include: value, exclude: [] } : (value || { include: [], exclude: [] });
    const next = { ...currentValue };
    if (includeMode) next.include = [...(next.include || []), suggestion];
    else next.exclude = [...(next.exclude || []), suggestion];
    const newValues = next;

    onValueChange(newValues);
    setInputValue('');
    setSuggestions([]);
    setShowSuggestions(false);

    // Call onEnterPress immediately after selecting suggestion
    if (onEnterPress) {
      onEnterPress(newValues);
    }
  };

  const handleBulkApply = () => {
    if (disabled) return;
    const includeArray = includeValues.split('\n').filter(val => val.trim());
    const excludeArray = excludeValues.split('\n').filter(val => val.trim());

    const bulkData = {
      include: includeArray,
      exclude: excludeArray
    };

    onValueChange(bulkData);

    // Call onEnterPress immediately after bulk apply
    if (onEnterPress) {
      onEnterPress(bulkData);
    }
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

// Export Requests Filter Component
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
      const response = await EnhancedSearchService.getExportRequests({ type: 'contacts' });
      const rows = Array.isArray(response?.data) ? response.data : [];
      setExportRequests(rows);
      setHasLoaded(true);
    } catch (error) {
      console.error('Error loading export requests:', error);
      setExportRequests([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputFocus = () => {
    setShowSuggestions(true);
    if (!hasLoaded && !isLoading) loadExportRequests();
  };

  const commit = (next) => {
    onValueChange(next);
    if (onEnterPress) onEnterPress(next);
  };

  const handleAddValue = () => {
    const val = inputValue.trim();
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
    commit(next);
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
    } catch {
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
                    key={request?.id ?? `export-opt-${index}`}
                    onClick={() => handleSuggestionClick(request)}
                    className="px-3 py-2 cursor-pointer hover:bg-slate-50 border-b border-slate-100 last:border-b-0 transition-colors group"
                  >
                    <div className="font-semibold text-slate-900 text-sm mb-1 group-hover:text-indigo-700 transition-colors">
                      {(request?.export_name ?? '').toString() || 'Untitled export'}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-600">
                        {request?.created_at ? formatDate(request.created_at) : 'No date'}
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
                  No contacts export requests found
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <div className="text-xs text-slate-500">
        {exportRequests.length > 0
          ? `${exportRequests.length} contacts export requests available`
          : 'Click the input field to load export requests'
        }
      </div>
    </div>
  );
};


// Upload Lists Component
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
      const result = await EnhancedSearchService.searchByUploadPeople(selectedFile, 1);

      if (result.success) {
        if (onFileUpload) {
          onFileUpload(result);
        }
        showToast(`Found ${result.total} people from uploaded file!`, 'success');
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
        <p className="text-xs text-slate-500 mb-3">Upload only people contacts</p>
      </div>

      <div
        className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors duration-200 bg-slate-50"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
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
    peopleInfo: true,
    professionalInfo: false,
    employmentHistory: false,
    location: false,
    companyInfo: false,
    exportsRequest: false,
    uploadLists: false
  });

  const [bulkModes, setBulkModes] = useState({
    linkedin_url: false,
    job_title: false,
    previous_company: false,
    previous_role: false,
    country: false,
    state: false,
    city: false,
    zip_code: false,
    company_name: false,
    company_website: false,
    exports_request: false
  });

  // Set all filter modes to true (Include) by default
  const [filterModes, setFilterModes] = useState({
    full_name: true,
    linkedin_url: true,
    job_title: true,
    previous_company: true,
    previous_role: true,
    country: true,
    state: true,
    city: true,
    zip_code: true,
    company_name: true,
    company_website: true,
    exports_request: true
  });

  const [isUploading, setIsUploading] = useState(false);

  const searchTimeoutRef = useRef(null);

  useEffect(() => {
    if (!isExpanded) {
      setOpenSections({
        peopleInfo: false,
        professionalInfo: false,
        employmentHistory: false,
        location: false,
        companyInfo: false,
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
        peopleInfo: false,
        professionalInfo: false,
        employmentHistory: false,
        location: false,
        companyInfo: false,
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

  const updateFilter = (key, value, { immediate = false } = {}) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    setFilters(newFilters);

    // Clear any existing timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // Trigger search immediately with a small delay to avoid too many calls
    if (immediate) {
      onSearch(newFilters);
    } else {
      searchTimeoutRef.current = setTimeout(() => onSearch(newFilters), 200);
    }
  };

  // Immediate search function for Enter key
  // const handleImmediateSearch = (nextFilters) => {
  //  if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
  //  onSearch(nextFilters ?? localFilters);
  // };

  const handleClearAll = () => {
    const resetFilters = {
      q: '',
      full_name: [],
      linkedin_url: [],
      job_title: [],
      experience: [],
      years_in_current_role_min: "",
      years_in_current_role_max: "",
      linkedin_connections_min: "",
      linkedin_connections_max: "",
      previous_company: [],
      previous_role: [],
      company_id: [],
      country: [],
      state: [],
      city: [],
      zip_code: [],
      company_name: [],
      company_website: [],
      exports_request: []
    };
    setLocalFilters(resetFilters);
    setFilters(resetFilters);
    setBulkModes({
      linkedin_url: false,
      job_title: false,
      previous_company: false,
      previous_role: false,
      country: false,
      state: false,
      city: false,
      zip_code: false,
      company_name: false,
      company_website: false,
      exports_request: false
    });
    // Reset all filter modes to Include (true)
    setFilterModes({
      full_name: true,
      linkedin_url: true,
      job_title: true,
      previous_company: true,
      previous_role: true,
      country: true,
      state: true,
      city: true,
      zip_code: true,
      company_name: true,
      company_website: true,
      exports_request: true
    });
    onClearAll();
  };

  // Handle file upload search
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

  const peopleInfoCount = getSectionCount({
    full_name: localFilters.full_name,
    linkedin_url: localFilters.linkedin_url
  });

  const professionalInfoCount = getSectionCount({
    job_title: localFilters.job_title,
    years_in_current_role_min: localFilters.years_in_current_role_min,
    years_in_current_role_max: localFilters.years_in_current_role_max,
    linkedin_connections_min: localFilters.linkedin_connections_min,
    linkedin_connections_max: localFilters.linkedin_connections_max
  });

  const employmentHistoryCount = getSectionCount({
    previous_company: localFilters.previous_company,
    previous_role: localFilters.previous_role
  });

  const locationCount = getSectionCount({
    country: localFilters.country,
    state: localFilters.state,
    city: localFilters.city,
    zip_code: localFilters.zip_code
  });

  const companyInfoCount = getSectionCount({
    company_name: localFilters.company_name,
    company_website: localFilters.company_website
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
            title="People Information"
            icon={User}
            isOpen={openSections.peopleInfo}
            onToggle={() => toggleSection("peopleInfo")}
            count={peopleInfoCount}
            color="indigo"
          >
            <div className="space-y-3">
              <ProfessionalFilterInput
                title="Full Name"
                value={localFilters.full_name || []}
                includeMode={filterModes.full_name}
                onValueChange={(v) => updateFilter("full_name", v)}
                onModeChange={(isInclude) => toggleFilterMode("full_name", isInclude)}
                onEnterPress={(nextVal) => updateFilter("full_name", nextVal, { immediate: true })}
                placeholder="Enter full names..."
                bulkMode={false}
                onBulkModeToggle={() => { }}
                showBulkButton={false}
                showToggle={false}
                showOnlyInclude={true}
                suggestionsField="full_name"
              />
              <ProfessionalFilterInput
                title="LinkedIn URL"
                value={localFilters.linkedin_url || []}
                includeMode={filterModes.linkedin_url}
                onValueChange={(v) => updateFilter("linkedin_url", v)}
                onModeChange={(isInclude) => toggleFilterMode("linkedin_url", isInclude)}
                onEnterPress={(nextVal) => updateFilter("linkedin_url", nextVal, { immediate: true })}
                placeholder="Enter LinkedIn URLs..."
                bulkMode={bulkModes.linkedin_url}
                onBulkModeToggle={(isBulk) => toggleBulkMode("linkedin_url", isBulk)}
                showToggle={true}
              />
            </div>
          </CollapsibleSection>
          <CollapsibleSection
            title="Professional Details"
            icon={Briefcase}
            isOpen={openSections.professionalInfo}
            onToggle={() => toggleSection("professionalInfo")}
            count={professionalInfoCount}
            color="blue"
          >
            <div className="space-y-3">
              <ProfessionalFilterInput
                title="Job Title"
                value={localFilters.job_title || []}
                includeMode={filterModes.job_title}
                onValueChange={(v) => updateFilter("job_title", v)}
                onModeChange={(isInclude) => toggleFilterMode("job_title", isInclude)}
                onEnterPress={(nextVal) => updateFilter("job_title", nextVal, { immediate: true })}
                placeholder="Enter job titles..."
                bulkMode={bulkModes.job_title}
                onBulkModeToggle={(isBulk) => toggleBulkMode("job_title", isBulk)}
                showToggle={true}
                suggestionsField="job_title"
              />

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-900">Years in Role Min</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Min"
                    value={localFilters.years_in_current_role_min || ""}
                    onChange={(e) => {
                      const value = e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value) || 0);
                      updateFilter("years_in_current_role_min", value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        const value = e.currentTarget.value === '' ? '' : Math.max(0, parseInt(e.currentTarget.value) || 0);
                        updateFilter("years_in_current_role_min", value, { immediate: true });
                      }
                    }}
                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-900">Years in Role Max</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Max"
                    value={localFilters.years_in_current_role_max || ""}
                    onChange={(e) => {
                      const value = e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value) || 0);
                      updateFilter("years_in_current_role_max", value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        const value = e.currentTarget.value === '' ? '' : Math.max(0, parseInt(e.currentTarget.value) || 0);
                        updateFilter("years_in_current_role_max", value, { immediate: true });
                      }
                    }}
                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-900">Connections Min</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Min"
                    value={localFilters.linkedin_connections_min || ""}
                    onChange={(e) => {
                      const value = e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value) || 0);
                      updateFilter("linkedin_connections_min", value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        const value = e.currentTarget.value === '' ? '' : Math.max(0, parseInt(e.currentTarget.value) || 0);
                        updateFilter("linkedin_connections_min", value, { immediate: true });
                      }
                    }}
                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-900">Connections Max</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Max"
                    value={localFilters.linkedin_connections_max || ""}
                    onChange={(e) => {
                      const value = e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value) || 0);
                      updateFilter("linkedin_connections_max", value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        const value = e.currentTarget.value === '' ? '' : Math.max(0, parseInt(e.currentTarget.value) || 0);
                        updateFilter("linkedin_connections_max", value, { immediate: true });
                      }
                    }}
                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection
            title="Employment History"
            icon={Calendar}
            isOpen={openSections.employmentHistory}
            onToggle={() => toggleSection("employmentHistory")}
            count={employmentHistoryCount}
            color="purple"
          >
            <div className="space-y-3">
              <ProfessionalFilterInput
                title="Previous Company"
                value={localFilters.previous_company || []}
                includeMode={filterModes.previous_company}
                onValueChange={(v) => updateFilter("previous_company", v)}
                onModeChange={(isInclude) => toggleFilterMode("previous_company", isInclude)}
                onEnterPress={(nextVal) => updateFilter("previous_company", nextVal, { immediate: true })}
                placeholder="Enter previous companies..."
                bulkMode={bulkModes.previous_company}
                onBulkModeToggle={(isBulk) => toggleBulkMode("previous_company", isBulk)}
                showToggle={true}
              />
              <ProfessionalFilterInput
                title="Previous Role"
                value={localFilters.previous_role || []}
                includeMode={filterModes.previous_role}
                onValueChange={(v) => updateFilter("previous_role", v)}
                onModeChange={(isInclude) => toggleFilterMode("previous_role", isInclude)}
                onEnterPress={(nextVal) => updateFilter("previous_role", nextVal, { immediate: true })}
                placeholder="Enter previous roles..."
                bulkMode={bulkModes.previous_role}
                onBulkModeToggle={(isBulk) => toggleBulkMode("previous_role", isBulk)}
                showToggle={true}
              />
            </div>
          </CollapsibleSection>

          <CollapsibleSection
            title="Location"
            icon={MapPin}
            isOpen={openSections.location}
            onToggle={() => toggleSection("location")}
            count={locationCount}
            color="amber"
          >
            <div className="space-y-3">
              <ProfessionalFilterInput
                title="Country"
                value={localFilters.country || []}
                includeMode={filterModes.country}
                onValueChange={(v) => updateFilter("country", v)}
                onModeChange={(isInclude) => toggleFilterMode("country", isInclude)}
                onEnterPress={(nextVal) => updateFilter("country", nextVal, { immediate: true })}
                placeholder="Enter countries..."
                bulkMode={bulkModes.country}
                onBulkModeToggle={(isBulk) => toggleBulkMode("country", isBulk)}
                showToggle={true}
                suggestionsField="country"
              />

              <ProfessionalFilterInput
                title="State"
                value={localFilters.state || []}
                includeMode={filterModes.state}
                onValueChange={(v) => updateFilter("state", v)}
                onModeChange={(isInclude) => toggleFilterMode("state", isInclude)}
                onEnterPress={(nextVal) => updateFilter("state", nextVal, { immediate: true })}
                placeholder="Enter states..."
                bulkMode={bulkModes.state}
                onBulkModeToggle={(isBulk) => toggleBulkMode("state", isBulk)}
                showToggle={true}
                suggestionsField="state"
              />

              <ProfessionalFilterInput
                title="City"
                value={localFilters.city || []}
                includeMode={filterModes.city}
                onValueChange={(v) => updateFilter("city", v)}
                onModeChange={(isInclude) => toggleFilterMode("city", isInclude)}
                onEnterPress={(nextVal) => updateFilter("city", nextVal, { immediate: true })}
                placeholder="Enter cities..."
                bulkMode={bulkModes.city}
                onBulkModeToggle={(isBulk) => toggleBulkMode("city", isBulk)}
                showToggle={true}
                suggestionsField="city"
              />

              <ProfessionalFilterInput
                title="ZIP Code"
                value={localFilters.zip_code || []}
                includeMode={filterModes.zip_code}
                onValueChange={(v) => updateFilter("zip_code", v)}
                onModeChange={(isInclude) => toggleFilterMode("zip_code", isInclude)}
                onEnterPress={(nextVal) => updateFilter("zip_code", nextVal, { immediate: true })}
                placeholder="Enter ZIP codes..."
                bulkMode={bulkModes.zip_code}
                onBulkModeToggle={(isBulk) => toggleBulkMode("zip_code", isBulk)}
                showToggle={true}
              />
            </div>
          </CollapsibleSection>

          <CollapsibleSection
            title="Company Information"
            icon={Building2}
            isOpen={openSections.companyInfo}
            onToggle={() => toggleSection("companyInfo")}
            count={companyInfoCount}
            color="rose"
          >
            <div className="space-y-3">
              <ProfessionalFilterInput
                title="Company Name"
                value={localFilters.company_name || []}
                includeMode={filterModes.company_name}
                onValueChange={(v) => updateFilter("company_name", v)}
                onModeChange={(isInclude) => toggleFilterMode("company_name", isInclude)}
                onEnterPress={(nextVal) => updateFilter("company_name", nextVal, { immediate: true })}
                placeholder="Enter company names..."
                bulkMode={bulkModes.company_name}
                onBulkModeToggle={(isBulk) => toggleBulkMode("company_name", isBulk)}
                showToggle={true}
                suggestionsField="company_name"
              />
              <ProfessionalFilterInput
                title="Company Website"
                value={localFilters.company_website || []}
                includeMode={filterModes.company_website}
                onValueChange={(v) => updateFilter("company_website", v)}
                onModeChange={(isInclude) => toggleFilterMode("company_website", isInclude)}
                onEnterPress={(nextVal) => updateFilter("company_website", nextVal, { immediate: true })}
                placeholder="Enter company websites..."
                bulkMode={bulkModes.company_website}
                onBulkModeToggle={(isBulk) => toggleBulkMode("company_website", isBulk)}
                showToggle={true}
              />
            </div>
          </CollapsibleSection>

          <CollapsibleSection
            title="Export Requests"
            icon={Download}
            isOpen={openSections.exportsRequest}
            onToggle={() => toggleSection("exportsRequest")}
            count={exportsRequestCount}
            color="blue"
          >
            <div className="space-y-3">
              <ExportRequestsFilter
                value={localFilters.exports_request || []}
                includeMode={filterModes.exports_request}
                onValueChange={(v) => updateFilter("exports_request", v)}
                onModeChange={(isInclude) => toggleFilterMode("exports_request", isInclude)}
                onEnterPress={(nextVal) => updateFilter("exports_request", nextVal, { immediate: true })}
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
              className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition-all duration-200 font-semibold shadow-sm hover:shadow-md min-w=[180px] border border-indigo-700"
            >
              Apply Column Selection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
{/* REPLACE your existing <style> block with this */ }
<style>{`
  /* fixed checkbox column widths (header + row) */
  .table-sticky th.checkbox-col,
  .table-sticky td.checkbox-col {
    width: 48px;
    min-width: 48px;
    max-width: 48px;
    text-align: center;
    padding-left: 8px;
    padding-right: 8px;
    box-sizing: border-box;
    white-space: nowrap;
  }

  /* Sticky positioning for the first (checkbox) column only */
  .table-sticky th.checkbox-col,
  .table-sticky td.checkbox-col {
    position: sticky;
    left: 0;
    z-index: 40; /* header rows will override row z-index via markup if needed */
    background: #ffffff;
    border-right: 1px solid rgba(226,232,240,1);
  }

  /* subtle row hover — no shadow, no transform */
  .table-sticky tbody tr:hover td {
    background-color: #f8fafc;
    transition: background-color 120ms linear;
  }
  .table-sticky tbody tr:hover {
    box-shadow: none;
    transform: none;
  }

  /* keep cells truncated instead of growing the table */
  .table-sticky th,
  .table-sticky td {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    vertical-align: middle;
  }

  .table-sticky thead th {
    background: #f8fafc;
    font-weight: 600;
  }
`}</style>

// Scrollable Table Component
const ScrollableTable = ({
  children,
  selectedCount,
  totalCount,
  currentPageCount,
  onSelectAll,
  allSelected,
  onClearSelection,
  onSaveSelected,
  onExportSelected,
  onShowColumnModal,
  onClearAllFilters,
  onSelectPage,
  onSelectMaxRecords,
  maxSelectionLimit = 25000,
  tableRef,
}) => {
  const [showSelectionModal, setShowSelectionModal] = useState(false);


  const handleCloseSelectionModal = () => setShowSelectionModal(false);

  // inside PeopleSearch, near other selection handlers:

  // Is the entire current page selected?

  const handleSelectMaxRecords = (maxPeople = 25) => {
    onSelectMaxRecords(maxPeople);
    setShowSelectionModal(false);
  };

  const handleSaveRecords = () => {
    onSaveSelected();
    setShowSelectionModal(false);
  };

  return (
    <div className="relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-white border-b border-slate-200 gap-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={onSelectAll}
              className="h-3 w-3 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded transition-colors"
            />
            <span className="text-xs font-semibold text-slate-900 whitespace-nowrap">
              {selectedCount} of {totalCount} selected
            </span>
          </div>

          {selectedCount > 0 && (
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
                Save ({selectedCount})
              </button>
              <button
                onClick={onExportSelected}
                className="text-xs bg-sky-600 text-white px-2 py-1 rounded hover:bg-sky-700 transition-all duration-200 font-semibold flex items-center gap-1 border border-sky-700"
              >
                Export ({selectedCount})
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
// ---------- helper: build API-ready filters for server (include_*/exclude_* keys) ----------
const buildApiFiltersForServer = (uiFilters = {}, override = {}) => {
  const api = { ...override };

  const parseMaybeCsv = (v) => {
    if (v === undefined || v === null) return null;
    if (Array.isArray(v)) return v.map(String).map(s => s.trim()).filter(Boolean);
    const s = String(v).trim();
    if (!s) return null;
    if (s.includes(",")) return s.split(",").map(t => t.trim()).filter(Boolean);
    return [s];
  };

  if (uiFilters.q && String(uiFilters.q).trim()) api.q = String(uiFilters.q).trim();

  const INCLUDE_EXCLUDE_MAP = {
    country: 'country',
    state: 'state',
    city: 'city',
    job_title: 'job_title',
    company_name: 'company_name',
    company_website: 'company_website',
    linkedin_url: 'linkedin_url'
  };

  Object.entries(INCLUDE_EXCLUDE_MAP).forEach(([uiKey, base]) => {
    const val = uiFilters[uiKey];
    if (val === undefined || val === null) return;

    if (Array.isArray(val) && val.length) {
      api[`include_${base}`] = val.map(String);
    } else if (typeof val === 'object') {
      if (Array.isArray(val.include) && val.include.length) api[`include_${base}`] = val.include.map(String);
      if (Array.isArray(val.exclude) && val.exclude.length) api[`exclude_${base}`] = val.exclude.map(String);
    } else {
      const parsed = parseMaybeCsv(val);
      if (parsed && parsed.length) api[`include_${base}`] = parsed;
    }
  });

  const simpleArrays = ['full_name', 'linkedin_url', 'previous_company', 'previous_role', 'zip_code'];
  simpleArrays.forEach((key) => {
    const val = uiFilters[key];
    if (val === undefined || val === null) return;
    if (Array.isArray(val) && val.length) {
      api[key] = val.map(String);
    } else if (typeof val === 'object') {
      if (Array.isArray(val.include) && val.include.length) api[key] = val.include.map(String);
    } else {
      const parsed = parseMaybeCsv(val);
      if (parsed && parsed.length) api[key] = parsed;
    }
  });

  const exp = uiFilters.exports_request;
  if (exp !== undefined && exp !== null) {
    if (Array.isArray(exp) && exp.length) {
      api.include_export_name = exp.map(String);
    } else if (typeof exp === 'object') {
      if (Array.isArray(exp.include) && exp.include.length) api.include_export_name = exp.include.map(String);
      if (Array.isArray(exp.exclude) && exp.exclude.length) api.exclude_export_name = exp.exclude.map(String);
    } else {
      const parsed = parseMaybeCsv(exp);
      if (parsed && parsed.length) api.include_export_name = parsed;
    }
  }

  const rangeFilters = [
    'years_in_current_role_min', 'years_in_current_role_max',
    'linkedin_connections_min', 'linkedin_connections_max'
  ];
  rangeFilters.forEach(k => {
    const v = uiFilters[k];
    if (v !== undefined && v !== null && v !== '') api[k] = v;
  });

  return api;
};

// Main People Search Component
const PeopleSearch = () => {
  const [filters, setFilters] = useState({
    q: '',
    full_name: { include: [], exclude: [] },
    linkedin_url: { include: [], exclude: [] },
    job_title: { include: [], exclude: [] },
    experience: [],
    years_in_current_role_min: "",
    years_in_current_role_max: "",
    linkedin_connections_min: "",
    linkedin_connections_max: "",
    previous_company: { include: [], exclude: [] },
    previous_role: { include: [], exclude: [] },
    company_id: [],
    country: { include: [], exclude: [] },
    state: { include: [], exclude: [] },
    city: { include: [], exclude: [] },
    zip_code: { include: [], exclude: [] },
    company_name: { include: [], exclude: [] },
    company_website: { include: [], exclude: [] },
    exports_request: { include: [], exclude: [] }
  });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [activeFilters, setActiveFilters] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedPeople, setSelectedPeople] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [selectAllAcross, setSelectAllAcross] = useState(false);
  const [selectAllLimit, setSelectAllLimit] = useState(0);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 25,
    total: 0,
    totalPages: 0
  });
  const [pageInput, setPageInput] = useState('1');

  const [showColumnModal, setShowColumnModal] = useState(false);

  const [toast, setToast] = useState({
    message: '',
    type: 'success',
    isVisible: false
  });

  const [expandedData, setExpandedData] = useState({});
  const primaryColumns = [
    { key: 'contact_info', label: 'Contact Info' },
    { key: 'company_name', label: 'Company Name' },
    { key: 'job_title', label: 'Job Title' },
    { key: 'location', label: 'Location' }
  ];

  const additionalColumns = [
    { key: 'experience', label: 'Experience' },
    { key: 'years_in_current_role', label: 'Years in Current Role' },
    { key: 'linkedin_connections', label: 'LinkedIn Connections' },
    { key: 'previous_company_1', label: 'Previous Company 1' },
    { key: 'previous_role_1', label: 'Previous Role 1' },
    { key: 'previous_company_2', label: 'Previous Company 2' },
    { key: 'previous_role_2', label: 'Previous Role 2' },
    { key: 'previous_company_3', label: 'Previous Company 3' },
    { key: 'previous_role_3', label: 'Previous Role 3' },
    { key: 'previous_company_4', label: 'Previous Company 4' },
    { key: 'previous_role_4', label: 'Previous Role 4' },
    { key: 'previous_company_5', label: 'Previous Company 5' },
    { key: 'previous_role_5', label: 'Previous Role 5' },
    { key: 'gender', label: 'Gender' },
    { key: 'email_status', label: 'Email Status' }
  ];

  const allColumns = [...primaryColumns, ...additionalColumns];

  const [visibleColumns, setVisibleColumns] = useState([
    'contact_info', 'company_name', 'location'
  ]);

  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isFilterSectionOpen, setIsFilterSectionOpen] = useState(false);

  const searchTimeoutRef = useRef(null);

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
  const isCurrentPageFullySelected = searchResults.length > 0 && searchResults.every(p => selectedPeople.has(p.id));

  // Toggle selection for only the current page (adds/removes current page row ids)
  const handleSelectPage = () => {
    const currentPageIds = searchResults.map(p => p.id);
    if (currentPageIds.length === 0) return;

    const newSelected = new Set(selectedPeople);
    const allSelected = currentPageIds.every(id => newSelected.has(id));

    if (allSelected) {
      // Deselect all on current page
      currentPageIds.forEach(id => newSelected.delete(id));
      setSelectedPeople(newSelected);
      setSelectAll(false);
      // don't change selectAllAcross here (global state)
      showToast(`Deselected ${currentPageIds.length} records on this page`, 'info');
    } else {
      // Select all on current page
      currentPageIds.forEach(id => newSelected.add(id));
      setSelectedPeople(newSelected);
      setSelectAll(true);
      // selecting page doesn't automatically set selectAllAcross
      showToast(`Selected ${currentPageIds.length} records on this page`, 'success');
    }
  };

  // Fetch all matching person IDs for current filters (used when user chooses Select All across pages)
  const fetchAllPersonIdsForCurrentFilters = async () => {
    const allIds = [];
    try {
      const pageSize = Math.max(100, pagination.limit || 100);
      let page = 1;
      let totalPagesLocal = 1;

      // Build base API filters using helper
      const baseApiFilters = buildApiFiltersForServer(filters, { limit: pageSize });

      while (page <= totalPagesLocal) {
        const res = await EnhancedSearchService.searchPeople({ ...baseApiFilters, page, limit: pageSize });
        if (!res || !res.success) {
          console.error('Failed fetching page', page, res);
          break;
        }
        const pageData = Array.isArray(res.data) ? res.data : [];
        pageData.forEach(p => { if (p && p.id != null) allIds.push(p.id); });

        totalPagesLocal = res.totalPages || Math.ceil((res.total || 0) / pageSize) || totalPagesLocal;
        if (res.total && allIds.length >= res.total) break;
        page += 1;
      }

      return { success: true, ids: allIds, count: allIds.length };
    } catch (err) {
      console.error('Error fetching all IDs:', err);
      return { success: false, error: err.message || String(err) };
    }
  };

  const handleCopySuccess = (message) => {
    showToast(message, 'success');
  };

  const handleExport = async (fileName, includeHeaders) => {
    try {
      // If nothing selected at all (selectedPeople empty AND not selectAllAcross), don't proceed
      if (!selectAllAcross && (!selectedPeople || selectedPeople.size === 0)) {
        showToast('Please select at least one person to export', 'warning');
        return;
      }

      showToast('Creating export job...', 'info');

      const payload = {
        record_type: 'contacts',
        exportName: fileName || `contacts_export_${Date.now()}`,
        include_headers: !!includeHeaders
      };

      if (selectAllAcross) {
        const apiFilters = buildApiFiltersForServer(filters, { limit: pagination.limit || 25 });
        payload.select_all = true;
        payload.max_records = selectAllLimit || pagination.total || 0;
        payload.filters = apiFilters;
      } else {
        payload.selectedIds = Array.from(selectedPeople);
      }

      const exportResult = await ExportService.createExport(payload);

      if (exportResult && exportResult.success) {
        showToast('Export job created successfully! You will be notified when it\'s ready.', 'success');
        setShowExportModal(false);
      } else {
        throw new Error((exportResult && exportResult.message) || 'Export creation failed');
      }
    } catch (exportError) {
      console.error('Export creation error:', exportError);
      showToast('Export creation failed: ' + (exportError.message || exportError), 'error');
    }
  };


  // Load expanded data for additional columns
  const loadExpandedData = async (personIds, columns) => {
    try {
      const response = await EnhancedSearchService.expandColumns('people', personIds, columns);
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
    const active = Object.entries(filters)
      .filter(([key, value]) => {
        if (key === 'q' && value) return true;

        if (value && typeof value === 'object' && !Array.isArray(value)) {
          // Handle bulk format {include: [], exclude: []}
          const includeCount = value.include ? value.include.length : 0;
          const excludeCount = value.exclude ? value.exclude.length : 0;
          return includeCount > 0 || excludeCount > 0;
        } else if (Array.isArray(value)) {
          return value.length > 0;
        }
        return value !== '' && value !== null && value !== undefined;
      })
      .map(([key, value]) => {
        let displayValue = '';

        if (value && typeof value === 'object' && !Array.isArray(value)) {
          // Handle bulk format
          const includeItems = value.include || [];
          const excludeItems = value.exclude || [];

          if (includeItems.length > 0) {
            displayValue += `Include: ${includeItems.join(', ')}`;
          }
          if (excludeItems.length > 0) {
            if (includeItems.length > 0) displayValue += ' | ';
            displayValue += `Exclude: ${excludeItems.join(', ')}`;
          }
        } else {
          displayValue = Array.isArray(value) ? value.join(', ') : String(value);
        }

        return {
          key,
          value: displayValue,
          label: getFilterLabel(key)
        };
      });
    setActiveFilters(active);
  }, [filters]);

  const getFilterLabel = (key) => {
    const labels = {
      q: 'Search',
      full_name: 'Full Name',
      linkedin_url: 'LinkedIn URL',
      job_title: 'Job Title',
      experience: 'Experience',
      years_in_current_role_min: 'Years in Role Min',
      years_in_current_role_max: 'Years in Role Max',
      linkedin_connections_min: 'Connections Min',
      linkedin_connections_max: 'Connections Max',
      previous_company: 'Previous Company',
      previous_role: 'Previous Role',
      company_id: 'Company ID',
      country: 'Country',
      state: 'State',
      city: 'City',
      zip_code: 'ZIP Code',
      company_name: 'Company Name',
      company_website: 'Company Website',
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

  // Helper to detect include/exclude objects
  const isIncExcObject = (v) => v && typeof v === 'object' && (Array.isArray(v.include) || Array.isArray(v.exclude));

  // Detect if filters are effectively empty
  const isFiltersEmpty = (searchFilters = {}) => {
    if (!searchFilters) return true;

    // Query string
    if (searchFilters.q && String(searchFilters.q).trim()) return false;

    // numeric/range fields that count as filters if non-empty
    const rangeFilters = [
      'years_in_current_role_min', 'years_in_current_role_max',
      'linkedin_connections_min', 'linkedin_connections_max'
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

      // other primitives already handled above
    }

    return true;
  };

  // Search function
  const latestReqId = useRef(0);
  const handleSearch = async (searchFilters = filters, page = 1) => {
    const reqId = ++latestReqId.current;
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
      // Create a clean filters object for API
      const apiFilters = {
        page: page,
        limit: pagination.limit
      };

      // Add search query if exists
      if (searchFilters.q && searchFilters.q.trim()) {
        apiFilters.q = searchFilters.q.trim();
      }

      const INCLUDE_EXCLUDE_MAP = {
        country: 'country',
        state: 'state',
        city: 'city',
        job_title: 'job_title',
        company_name: 'company_name',
        company_website: 'company_website',
        linkedin_url: 'linkedin_url', // only if you add include/exclude server-side
      };

      // Add array filters properly
      Object.entries(INCLUDE_EXCLUDE_MAP).forEach(([uiKey, base]) => {
        const val = searchFilters[uiKey];
        if (!val) return;
        // accept both array (fallback = include) and {include,exclude}
        if (Array.isArray(val) && val.length) {
          apiFilters[`include_${base}`] = val; // default to include
        } else if (typeof val === 'object') {
          if (val.include?.length) apiFilters[`include_${base}`] = val.include;
          if (val.exclude?.length) apiFilters[`exclude_${base}`] = val.exclude;
        }
      });

      const simpleArrays = ['full_name', 'linkedin_url', 'previous_company', 'previous_role', 'zip_code'];
      simpleArrays.forEach((key) => {
        const val = searchFilters[key];
        if (Array.isArray(val) && val.length) apiFilters[key] = val;
        else if (val && typeof val === 'object') {
          // if user used include/exclude anyway, send include side for compatibility
          if (val.include?.length) apiFilters[key] = val.include;
        }
      });
      // Export request → include/exclude by export_name (strings)
      const exp = searchFilters.exports_request;
      if (exp) {
        if (Array.isArray(exp) && exp.length) {
          // old simple array → treat as include by name
          apiFilters.include_export_name = exp;
        } else if (typeof exp === 'object') {
          if (exp.include?.length) apiFilters.include_export_name = exp.include;
          if (exp.exclude?.length) apiFilters.exclude_export_name = exp.exclude;
        }
      }

      // Add range filters
      const rangeFilters = [
        'years_in_current_role_min', 'years_in_current_role_max',
        'linkedin_connections_min', 'linkedin_connections_max'
      ];

      rangeFilters.forEach(filterKey => {
        if (searchFilters[filterKey] && searchFilters[filterKey] !== '') {
          apiFilters[filterKey] = searchFilters[filterKey];
        }
      });

      console.log('API Filters being sent:', apiFilters);

      const response = await EnhancedSearchService.searchPeople(apiFilters);

      if (reqId !== latestReqId.current) return; // ignore stale response
      if (response.success) {
        setSearchResults(response.data || []);
        setPagination(prev => ({
          ...prev,
          page: response.page || page,
          total: response.total || 0,
          totalPages: response.totalPages || 0,
          limit: response.limit || pagination.limit
        }));
        setPageInput(String(response.page || page));

        if (response.total > 0) {
          showToast(`Found ${response.total || 0} people`, 'info');
        } else {
          showToast('No people found matching your criteria', 'info');
        }
      } else {
        throw new Error(response.error || 'Search failed');
      }
    } catch (error) {
      console.error('Error searching people:', error);
      setSearchResults([]);
      setPagination(prev => ({ ...prev, total: 0, totalPages: 0 }));
      showToast('Search failed: ' + error.message, 'error');
    } finally {
      setIsSearching(false);
      setSelectAll(false);
    }
  };
  // Handle upload search results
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
        showToast(`Found ${uploadResult.total} people from uploaded file!`, 'success');
      } else {
        showToast('No people found in uploaded file', 'info');
      }

      // Load expanded data if needed
      const additionalColumnKeys = visibleColumns.filter(col =>
        !['contact_info', 'company_name', 'job_title', 'location'].includes(col)
      );

      if (additionalColumnKeys.length > 0 && uploadResult.data.length > 0) {
        const personIds = uploadResult.data.map(person => person.id);
        loadExpandedData(personIds, additionalColumnKeys);
      }
    } else {
      showToast('Upload search failed: ' + uploadResult.error, 'error');
    }
  };

  const handleSelectPerson = (personId) => {
    const newSelected = new Set(selectedPeople);
    if (newSelected.has(personId)) {
      newSelected.delete(personId);
    } else {
      newSelected.add(personId);
    }
    setSelectedPeople(newSelected);
    if (selectAllAcross) setSelectAllAcross(false);

    const allCurrentPageSelected = searchResults.length > 0 && searchResults.every(person => newSelected.has(person.id));
    setSelectAll(allCurrentPageSelected);
  };

  const handleSelectAll = async () => {
    if (selectAll) {
      setSelectedPeople(new Set());
      setSelectAll(false);
      setSelectAllAcross(false);
      setSelectAllLimit(0);
      showToast('Cleared selection', 'info');

      return;
    }

    // If total equals current page count, just select current page
    const currentPageCount = searchResults.length;
    if (pagination.total <= currentPageCount) {
      const newSelected = new Set(selectedPeople);
      searchResults.forEach(person => newSelected.add(person.id));
      setSelectedPeople(newSelected);
      setSelectAll(true);
      setSelectAllAcross(false);
      setSelectAllLimit(0);
      showToast(`Selected ${newSelected.size} records`, 'success');
      return;
    }

    // Need to select ALL results across pages
    showToast('Selecting all records. This may take a moment...', 'info');

    const result = await fetchAllPersonIdsForCurrentFilters();
    if (!result.success) {
      showToast('Failed to select all records: ' + (result.error || 'unknown error'), 'error');
      return;
    }

    const allIds = result.ids || [];
    const newSelectedSet = new Set(selectedPeople);
    allIds.forEach(id => newSelectedSet.add(id));

    setSelectedPeople(newSelectedSet);
    setSelectAll(true);
    setSelectAllAcross(true);
    setSelectAllLimit(pagination.total || allIds.length);

    showToast(`Selected ${Math.min(pagination.total || allIds.length, newSelectedSet.size).toLocaleString()} records (all results)`, 'success');
  };


  const handleClearSelection = () => {
    setSelectedPeople(new Set());
    setSelectAll(false);
    setSelectAllAcross(false)
  };

  const handleSaveSelected = async () => {
    const selectedPeopleData = searchResults.filter(person =>
      selectedPeople.has(person.id)
    );

    try {
      showToast(`Successfully saved ${selectedPeopleData.length} people to your contacts!`, 'success');
    } catch (error) {
      console.error('Error saving people:', error);
      showToast('Failed to save people', 'error');
    }
  };

  const handleExportSelected = () => {
    const selectedPeopleData = searchResults.filter(person =>
      selectedPeople.has(person.id)
    );

    if (selectedPeopleData.length === 0) {
      showToast('Please select at least one person to export', 'warning');
      return;
    }

    setShowExportModal(true);
  };

  const handleApplyColumnSelection = async (newVisibleColumns) => {
    setVisibleColumns(newVisibleColumns);
    const newColumns = newVisibleColumns.filter(col =>
      !visibleColumns.includes(col) &&
      !['contact_info', 'company_name', 'job_title', 'location'].includes(col)
    );

    if (newColumns.length > 0 && searchResults.length > 0) {
      const personIds = searchResults.map(person => person.id);
      await loadExpandedData(personIds, newColumns);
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
      full_name: [],
      linkedin_url: [],
      job_title: [],
      experience: [],
      years_in_current_role_min: "",
      years_in_current_role_max: "",
      linkedin_connections_min: "",
      linkedin_connections_max: "",
      previous_company: [],
      previous_role: [],
      company_id: [],
      country: [],
      state: [],
      city: [],
      zip_code: [],
      company_name: [],
      company_website: [],
      exports_request: []
    };

    setFilters(resetFilters);
    setActiveFilters([]);
    setHasSearched(false);
    setSearchResults([]);
    setPagination({ page: 1, limit: 25, total: 0, totalPages: 0 });
    setPageInput('1');
    setSelectedPeople(new Set());
    setSelectAll(false);
    setIsFilterSectionOpen(false);
  };

  const removeFilter = (filterKey) => {
    const newFilters = { ...filters, [filterKey]: Array.isArray(filters[filterKey]) ? [] : '' };
    setFilters(newFilters);
    setSelectedPeople(new Set());
    setPagination(prev => ({ ...prev, page: 1 }));
    setPageInput('1');
    handleSearch(newFilters, 1);
  };

  // const handlePageChange = (newPage) => {
  //   setPagination(prev => ({ ...prev, page: newPage }));
  //   handleSearch(filters, newPage);
  // };
  const handlePageChange = (newPage) => {
    // clamp between 1 and totalPages
    const safePage = Math.max(1, Math.min(newPage, pagination.totalPages || 1));

    // if same page, do nothing
    if (safePage === pagination.page) {
      setPageInput(String(safePage)); // normalize input if needed
      return;
    }

    // update state
    setPagination(prev => ({ ...prev, page: safePage }));
    setPageInput(String(safePage));

    // trigger API with the new page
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
      // just normalize the input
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
    const baseClass = "px-3 py-3 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider border-r border-slate-200 bg-slate-50";

    const widthClasses = {
      'contact_info': 'min-w-[180px] max-w-[320px] text-left',
      'company_name': 'min-w-[160px] max-w-[260px] text-left',
      'job_title': 'min-w-[140px] max-w-[220px] text-left',
      'location': 'min-w-[140px] max-w-[220px] text-left',
      'experience': 'min-w-[120px] max-w-[180px] text-center',
      'years_in_current_role': 'min-w-[120px] max-w-[180px] text-center',
      'linkedin_connections': 'min-w-[120px] max-w-[180px] text-center'
    };


    return `${baseClass} ${widthClasses[columnKey] || 'min-w-[100px]'}`;
  };

  const getRowCellClass = (columnKey) => {
    const baseClass = "px-3 py-3 border-r border-slate-200 text-sm bg-white text-slate-700";

    const widthClasses = {
      'contact_info': 'min-w-[180px] max-w-[320px] text-left',
      'company_name': 'min-w-[160px] max-w-[260px] text-left',
      'job_title': 'min-w-[140px] max-w-[220px] text-left',
      'location': 'min-w-[140px] max-w-[220px] text-left',
      'experience': 'min-w-[120px] max-w-[180px] text-center',
      'years_in_current_role': 'min-w-[120px] max-w-[180px] text-center',
      'linkedin_connections': 'min-w-[120px] max-w-[180px] text-center'
    };


    return `${baseClass} ${widthClasses[columnKey] || 'min-w-[100px]'} truncate`;
  };

  const getPersonData = (person, columnKey) => {
    // Check if we have expanded data for this person and column
    const expandedPersonData = expandedData[person.id];

    switch (columnKey) {
      case 'contact_info':
        return (
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-slate-900 truncate text-center text-sm">
                {person.full_name}
              </div>
              <div className="flex items-center justify-center gap-1.5 mt-2">
                <LinkedInButton
                  linkedinUrl={person.linkedin_url}
                  size={14}
                />
                <EmailCopyButton
                  email={person.email_address}
                  onCopy={handleCopySuccess}
                  size={14}
                />
                <PhoneCopyButton
                  phone={person.direct_dial}
                  onCopy={handleCopySuccess}
                  size={14}
                />
                <WebsiteButton
                  url={person.website}
                  size={14}
                />
              </div>
            </div>
          </div>
        );

      case 'company_name':
        return (
          <div className="flex items-center justify-center gap-2 min-w-0">

            <span className="text-sm text-slate-700 font-medium truncate">{person.company_name || 'No company'}</span>
          </div>
        );

      case 'job_title':
        return <span className="text-sm text-slate-700 font-medium truncate block">{person.job_title}</span>;

      case 'location':
        return <span className="text-sm text-slate-700 font-medium truncate block">{person.city}, {person.state}</span>;

      // Expanded data columns
      case 'experience':
        return <span className="text-sm text-slate-600 truncate block">{expandedPersonData?.experience || '-'}</span>;

      case 'years_in_current_role':
        return <span className="text-sm text-slate-600 truncate block">{expandedPersonData?.years_in_current_role || '-'}</span>;

      case 'linkedin_connections':
        return <span className="text-sm font-semibold text-slate-900 truncate block">{expandedPersonData?.linkedin_connections || '-'}</span>;

      case 'previous_company_1':
        return <span className="text-sm text-slate-600 truncate block">{expandedPersonData?.previous_company_1 || '-'}</span>;

      case 'previous_role_1':
        return <span className="text-sm text-slate-600 truncate block">{expandedPersonData?.previous_role_1 || '-'}</span>;

      case 'previous_company_2':
        return <span className="text-sm text-slate-600 truncate block">{expandedPersonData?.previous_company_2 || '-'}</span>;

      case 'previous_role_2':
        return <span className="text-sm text-slate-600 truncate block">{expandedPersonData?.previous_role_2 || '-'}</span>;

      case 'previous_company_3':
        return <span className="text-sm text-slate-600 truncate block">{expandedPersonData?.previous_company_3 || '-'}</span>;

      case 'previous_role_3':
        return <span className="text-sm text-slate-600 truncate block">{expandedPersonData?.previous_role_3 || '-'}</span>;

      case 'previous_company_4':
        return <span className="text-sm text-slate-600 truncate block">{expandedPersonData?.previous_company_4 || '-'}</span>;

      case 'previous_role_4':
        return <span className="text-sm text-slate-600 truncate block">{expandedPersonData?.previous_role_4 || '-'}</span>;

      case 'previous_company_5':
        return <span className="text-sm text-slate-600 truncate block">{expandedPersonData?.previous_company_5 || '-'}</span>;

      case 'previous_role_5':
        return <span className="text-sm text-slate-600 truncate block">{expandedPersonData?.previous_role_5 || '-'}</span>;

      case 'gender':
        return <span className="text-sm text-slate-600 truncate block">{expandedPersonData?.gender || '-'}</span>;

      case 'email_status':
        return (
          <div className="flex items-center justify-center">
            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${expandedPersonData?.email_status === 'verified'
              ? 'bg-indigo-100 text-indigo-800 border border-indigo-300'
              : expandedPersonData?.email_status === 'invalid'
                ? 'bg-rose-100 text-rose-800 border border-rose-300'
                : 'bg-slate-100 text-slate-800 border border-slate-300'
              }`}>
              {expandedPersonData?.email_status || 'unknown'}
            </span>
          </div>
        );

      default:
        return <span className="text-sm text-slate-600 truncate block">-</span>;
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
        selectedCount={selectedPeople.size}
        type="people"
        onExport={handleExport}
      />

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
          <div className="flex-1 overflow-auto bg-slate-50">
            <div className="flex-1 flex flex-col min-h-0">
              {searchResults.length > 0 && (
                <div className="space-y-0">
                  <div className="bg-white border-b border-slate-200">
                    <ScrollableTable
                      selectedCount={selectedPeople.size}
                      totalCount={pagination.total}
                      onSelectAll={handleSelectAll}
                      allSelected={selectAllAcross || (pagination.total > 0 && selectedPeople.size === pagination.total)}
                      onClearSelection={handleClearSelection}
                      onSaveSelected={handleSaveSelected}
                      onClearAllFilters={handleClearAll}
                      onExportSelected={handleExportSelected}
                      onShowColumnModal={handleShowColumnModal}
                    >
                      <div className="overflow-x-auto" style={{ maxHeight: 'calc(100vh - 200px)', overflowY: 'auto' }}>
                        <table className="w-full table-sticky">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                              <th className="checkbox-col px-2 py-3 text-center text-xs font-semibold whitespace-nowrap bg-slate-50 sticky left-0 z-30">
                                <div className="flex justify-center">
                                  <input
                                    type="checkbox"
                                    title="Select all on current page"
                                    checked={isCurrentPageFullySelected}
                                    onChange={handleSelectPage}
                                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded transition-colors"
                                  />
                                </div>
                              </th>
                              {allColumns
                                .filter(column => visibleColumns.includes(column.key))
                                .map(column => (
                                  <th key={column.key} className={getColumnClass(column.key)}>
                                    {column.label}
                                  </th>
                                ))
                              }
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-150">
                            {searchResults.map((person) => (
                              <tr
                                key={person.id}
                                className={`hover:bg-slate-50 transition-colors duration-200 ${selectedPeople.has(person.id) ? 'bg-indigo-50' : ''
                                  }`}
                              >
                                <td className="checkbox-col px-2 py-3 border-r bg-inherit z-20">
                                  <input
                                    type="checkbox"
                                    checked={selectedPeople.has(person.id)}
                                    onChange={() => handleSelectPerson(person.id)}
                                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded transition-colors"
                                  />
                                </td>
                                {allColumns
                                  .filter(column => visibleColumns.includes(column.key))
                                  .map(column => (
                                    <td key={column.key} className={getRowCellClass(column.key)}>
                                      {getPersonData(person, column.key)}
                                    </td>
                                  ))
                                }
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </ScrollableTable>
                  </div>
                  {pagination.totalPages > 1 && (
                    <div className="flex flex-col sm:flex-row items-center justify-between bg-white px-4 py-3 border-t border-slate-200 gap-2">
                      <div className="text-xs text-slate-700 font-medium">
                        Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} people • Page {pagination.page} of {pagination.totalPages}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handlePageChange(pagination.page - 1)}
                          disabled={pagination.page <= 1}
                          className="px-3 py-1.5 border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium text-xs"
                        >
                          Previous
                        </button>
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
                          className="px-3 py-1.5 border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium text-xs"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              )}

              {/* Empty States - Now properly centered */}
              {searchResults.length === 0 && !isSearching && hasSearched && (
                <div className="h-[calc(100vh-120px)] flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-50 to-sky-100 rounded-full flex items-center justify-center mx-auto mb-2 border border-indigo-200">
                      <Users className="h-5 w-5 text-indigo-500" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mb-1">No people found</h3>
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

              {isSearching && (
                <div className="h-[calc(100vh-120px)] flex items-center justify-center">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600 mb-2 mx-auto"></div>
                    <h3 className="text-sm font-bold text-slate-900 mb-1">Searching people...</h3>
                    <p className="text-slate-500 text-xs">Please wait while we fetch your results</p>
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
                      Add a filter such as Job Title, Company Name, or Location to begin searching our database.
                    </p>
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

export default PeopleSearch;