import { useState, useRef, useEffect } from "react";
import {
  Filter,
  X,
  Users,
  Briefcase,
  MapPin,
  User as UserIcon,
  Calendar,
  Mail,
  Phone,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Plus,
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
  Table,
  UserPlus,
} from "lucide-react";

// Import your actual services
import SearchService from "../../services/searchService";
import ExportService from "../../services/exportService";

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
        _: Date.now(), // Cache buster
      });

      const response = await SearchService.searchPeople({
        ...filters,
        _: Date.now(),
      });

      return {
        success: true,
        data: response.data || [],
        total: response.total || 0,
        totalPages: response.totalPages || 0,
        page: response.page || 1,
        limit: response.limit || 25,
        hasMore: response.hasMore || false,
        nextCursor: response.nextCursor || null,
      };
    } catch (error) {
      console.error("Search service error:", error);
      return {
        success: false,
        data: [],
        total: 0,
        totalPages: 0,
        page: filters.page || 1,
        limit: filters.limit || 25,
        error: error.message,
      };
    }
  },

  // Expand columns API
  expandColumns: async (type, ids, columns) => {
    try {
      const response = await SearchService.expandColumns(type, ids, columns);

      return {
        success: true,
        data: response.data || {},
      };
    } catch (error) {
      console.error("Expand columns error:", error);
      return {
        success: false,
        data: {},
        error: error.message,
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
        ...response,
      };
    } catch (error) {
      console.error("Upload search error:", error);
      return {
        success: false,
        data: [],
        total: 0,
        totalPages: 0,
        page: page,
        perPage: 25,
        detectedColumns: [],
        error: error.message,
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
        ...response,
      };
    } catch (error) {
      console.error("Export requests error:", error);
      return {
        success: false,
        data: [],
        total: 0,
        error: error.message,
      };
    }
  },
};

// Toast Notification Component
const ToastNotification = ({
  message,
  type = "success",
  onClose,
  isVisible,
}) => {
  const configs = {
    success: {
      bg: "bg-indigo-50 border-indigo-200",
      text: "text-indigo-800",
      icon: <CheckCircle className="h-5 w-5 text-indigo-600" />,
    },
    error: {
      bg: "bg-rose-50 border-rose-200",
      text: "text-rose-800",
      icon: <X className="h-5 w-5 text-rose-600" />,
    },
    info: {
      bg: "bg-sky-50 border-sky-200",
      text: "text-sky-800",
      icon: <Info className="h-5 w-5 text-sky-600" />,
    },
    warning: {
      bg: "bg-amber-50 border-amber-200",
      text: "text-amber-800",
      icon: <AlertCircle className="h-5 w-5 text-amber-600" />,
    },
  };

  const config = configs[type] || configs.success;

  if (!isVisible) return null;

  return (
    <div
      className={`fixed top-4 right-4 z-[200] max-w-sm w-full ${config.bg} border rounded-lg shadow-lg p-4 animate-in slide-in-from-right-full duration-300`}
    >
      <div className="flex items-start gap-3">
        {config.icon}
        <div className="flex-1">
          <p className={`text-sm font-medium ${config.text}`}>{message}</p>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-full hover:bg-opacity-20 transition hover:bg-slate-200"
        >
          <X size={16} className={config.text} />
        </button>
      </div>
    </div>
  );
};

// LinkedIn Button Component
const LinkedInButton = ({ linkedinUrl, size = 14, className = "" }) => {
  const handleClick = () => {
    if (!linkedinUrl || typeof window === "undefined") return;
    window.open(linkedinUrl, "_blank", "noopener,noreferrer");
  };

  const isDisabled = !linkedinUrl;

  return (
    <button
      onClick={handleClick}
      className={`${className} ${isDisabled ? "opacity-30 cursor-not-allowed filter grayscale" : "hover:scale-110 active:scale-95 shadow-sm hover:shadow-md"}`}
      title={isDisabled ? "No LinkedIn available" : `Open LinkedIn profile`}
      disabled={isDisabled}
    >
      <LinkedInIcon size={size} />
    </button>
  );
};

// Email Copy Button Component
const EmailCopyButton = ({ email, onCopy, size = 14, className = "" }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (onCopy) onCopy("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email: ", err);
      if (onCopy) onCopy("Failed to copy email", "error");
    }
  };

  const isDisabled = !email;

  return (
    <button
      onClick={handleCopy}
      className={`${className} ${isDisabled ? "opacity-30 cursor-not-allowed" : copied ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "hover:scale-110 active:scale-95 shadow-sm hover:shadow-md"}`}
      title={
        isDisabled
          ? "No email available"
          : copied
            ? "Email copied!"
            : `Copy email`
      }
      disabled={isDisabled}
    >
      {copied ? (
        <Check size={size} strokeWidth={3} />
      ) : (
        <Mail size={size} strokeWidth={2.5} />
      )}
    </button>
  );
};

// Phone Copy Button Component
const PhoneCopyButton = ({ phone, onCopy, size = 14, className = "" }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!phone) return;

    try {
      await navigator.clipboard.writeText(phone);
      setCopied(true);
      if (onCopy) onCopy("Phone number copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy phone number: ", err);
      if (onCopy) onCopy("Failed to copy phone number", "error");
    }
  };

  const isDisabled = !phone;

  return (
    <button
      onClick={handleCopy}
      className={`${className} ${isDisabled ? "opacity-30 cursor-not-allowed" : copied ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "hover:scale-110 active:scale-95 shadow-sm hover:shadow-md"}`}
      title={
        isDisabled
          ? "No phone available"
          : copied
            ? "Phone number copied!"
            : `Copy phone number`
      }
      disabled={isDisabled}
    >
      {copied ? (
        <Check size={size} strokeWidth={3} />
      ) : (
        <Phone size={size} strokeWidth={2.5} />
      )}
    </button>
  );
};

// Website Button Component
const WebsiteButton = ({ url, size = 14, className = "" }) => {
  const handleClick = () => {
    if (!url) return;
    let websiteUrl = url;
    if (
      !websiteUrl.startsWith("http://") &&
      !websiteUrl.startsWith("https://")
    ) {
      websiteUrl = "https://" + websiteUrl;
    }
    window.open(websiteUrl, "_blank", "noopener,noreferrer");
  };

  const isDisabled = !url;

  return (
    <button
      onClick={handleClick}
      className={`${className} ${isDisabled ? "opacity-30 cursor-not-allowed" : "hover:scale-110 active:scale-95 shadow-sm hover:shadow-md"}`}
      title={isDisabled ? "No website available" : `Open website`}
      disabled={isDisabled}
    >
      <Globe size={size} strokeWidth={2.5} />
    </button>
  );
};

// Professional Filter Toggle Component
const FilterToggle = ({
  includeMode,
  onToggle,
  disabled = false,
  size = "md",
  showOnlyInclude = false,
  hideCapsule = false,
}) => {
  const sizeClasses = {
    sm: "px-3 py-1 text-xs",
    md: "px-4 py-1.5 text-sm",
    lg: "px-5 py-2 text-base",
  };

  if (hideCapsule) {
    return null;
  }

  if (showOnlyInclude) {
    return (
      <div
        className={`inline-flex items-center ${sizeClasses[size]} bg-indigo-100 text-indigo-800 font-medium rounded-full shadow-sm border border-indigo-300`}
      >
        <Check size={14} className="mr-1.5" />
        Only Include
      </div>
    );
  }

  return (
    <div
      className={`flex bg-slate-100 rounded-full p-0.5 ${disabled ? "opacity-50" : ""}`}
    >
      <button
        onClick={() => !disabled && onToggle(true)}
        className={`${sizeClasses[size]} font-medium rounded-full transition-all duration-200 ${
          includeMode
            ? "bg-indigo-100 text-indigo-800 shadow-sm border border-indigo-300"
            : "text-slate-600 hover:text-slate-800 bg-white border border-transparent"
        } ${disabled ? "cursor-not-allowed" : ""}`}
        disabled={disabled}
      >
        Include
      </button>
      <button
        onClick={() => !disabled && onToggle(false)}
        className={`${sizeClasses[size]} font-medium rounded-full transition-all duration-200 ${
          !includeMode
            ? "bg-rose-100 text-rose-800 shadow-sm border border-rose-300"
            : "text-slate-600 hover:text-slate-800 bg-white border border-transparent"
        } ${disabled ? "cursor-not-allowed" : ""}`}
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
  suggestionsField = null,
}) => {
  const [inputValue, setInputValue] = useState("");
  const [includeValues, setIncludeValues] = useState("");
  const [excludeValues, setExcludeValues] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);

  // Handle both array and object formats for value
  const values = Array.isArray(value)
    ? value
    : value && value.include
      ? value.include
      : [];
  const excludeValuesFromProps = Array.isArray(value)
    ? []
    : value && value.exclude
      ? value.exclude
      : [];

  // Debounce timer ref
  const debounceTimerRef = useRef(null);

  // Fetch suggestions with debounce
  const fetchSuggestions = async (searchTerm) => {
    if (
      !suggestionsField ||
      !searchTerm.trim() ||
      searchTerm.trim().length < 2
    ) {
      setSuggestions([]);
      return;
    }

    setIsLoadingSuggestions(true);
    try {
      const response = await SearchService.getPeopleSearchSuggestions(
        suggestionsField,
        searchTerm,
        10,
      );
      setSuggestions(response?.suggestions ?? []);

      if (response && response.suggestions) {
        setSuggestions(response.suggestions);
      } else {
        setSuggestions([]);
      }
    } catch (error) {
      console.error("Error fetching suggestions:", error);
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
      const currentValue = Array.isArray(value)
        ? { include: value, exclude: [] }
        : value || { include: [], exclude: [] };
      const next = { ...currentValue };
      if (includeMode) {
        next.include = [...(next.include || []), inputValue.trim()];
      } else {
        next.exclude = [...(next.exclude || []), inputValue.trim()];
      }
      const newValues = next;

      onValueChange(newValues);
      setInputValue("");
      setSuggestions([]);
      setShowSuggestions(false);

      if (onEnterPress) {
        onEnterPress(newValues);
      }
    }
  };

  const handleRemoveValue = (indexToRemove, isInclude = true) => {
    if (disabled) return;

    const currentValue = Array.isArray(value)
      ? { include: value, exclude: [] }
      : value || { include: [], exclude: [] };
    const next = { ...currentValue };
    if (isInclude) {
      next.include = (next.include || []).filter(
        (_, index) => index !== indexToRemove,
      );
    } else {
      next.exclude = (next.exclude || []).filter(
        (_, index) => index !== indexToRemove,
      );
    }
    const newValues = next;

    onValueChange(newValues);

    if (onEnterPress) {
      onEnterPress(newValues);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAddValue();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    const currentValue = Array.isArray(value)
      ? { include: value, exclude: [] }
      : value || { include: [], exclude: [] };
    const next = { ...currentValue };
    if (includeMode) next.include = [...(next.include || []), suggestion];
    else next.exclude = [...(next.exclude || []), suggestion];
    const newValues = next;

    onValueChange(newValues);
    setInputValue("");
    setSuggestions([]);
    setShowSuggestions(false);

    if (onEnterPress) {
      onEnterPress(newValues);
    }
  };

  const handleBulkApply = () => {
    if (disabled) return;
    const includeArray = includeValues.split("\n").filter((val) => val.trim());
    const excludeArray = excludeValues.split("\n").filter((val) => val.trim());

    const bulkData = {
      include: includeArray,
      exclude: excludeArray,
    };

    onValueChange(bulkData);

    if (onEnterPress) {
      onEnterPress(bulkData);
    }
  };

  const handleBulkCancel = () => {
    setIncludeValues("");
    setExcludeValues("");
    onBulkModeToggle(false);
  };

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (bulkMode) {
      const currentValue = Array.isArray(value)
        ? { include: value, exclude: [] }
        : value;
      setIncludeValues((currentValue?.include || []).join("\n"));
      setExcludeValues((currentValue?.exclude || []).join("\n"));
    }
  }, [bulkMode, value]);

  if (bulkMode) {
    return (
      <div className="space-y-4 bg-slate-50/50 p-4 rounded-xl border border-slate-200">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
            {title}
          </label>
          <button
            onClick={handleBulkCancel}
            className="text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-tight"
            disabled={disabled}
          >
            Cancel
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mb-2 block">
              Include (one per line)
            </label>
            <textarea
              placeholder="Paste values to include..."
              value={includeValues}
              onChange={(e) => setIncludeValues(e.target.value)}
              rows={4}
              disabled={disabled}
              className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 resize-none disabled:bg-slate-100 transition-all font-medium"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mb-2 block">
              Exclude (one per line)
            </label>
            <textarea
              placeholder="Paste values to exclude..."
              value={excludeValues}
              onChange={(e) => setExcludeValues(e.target.value)}
              rows={4}
              disabled={disabled}
              className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 resize-none disabled:bg-slate-100 transition-all font-medium"
            />
          </div>

          <button
            onClick={handleBulkApply}
            disabled={disabled}
            className="w-full px-4 py-2.5 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all text-xs font-bold uppercase tracking-widest disabled:bg-slate-300"
          >
            Apply Bulk
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
          {title}
        </label>
        {showBulkButton && showToggle && (
          <button
            onClick={() => onBulkModeToggle(true)}
            disabled={disabled}
            className="flex items-center gap-1.5 text-[10px] font-bold text-brand-600 hover:text-brand-700 uppercase tracking-tight disabled:text-slate-300 transition-colors"
          >
            <List size={12} strokeWidth={2.5} />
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

      {(Array.isArray(value)
        ? value.length > 0
        : (value?.include?.length || 0) + (value?.exclude?.length || 0) >
          0) && (
        <div className="flex flex-wrap gap-1.5">
          {/* Include values */}
          {(Array.isArray(value) ? value : value?.include || []).map(
            (item, index) => (
              <div
                key={`inc-${index}-${item}`}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-brand-50 text-brand-700 border border-brand-100"
              >
                <span className="max-w-[120px] truncate">{item}</span>
                <button
                  onClick={() => handleRemoveValue(index, true)}
                  disabled={disabled}
                  className="hover:text-brand-900 transition-colors"
                >
                  <X size={10} strokeWidth={3} />
                </button>
              </div>
            ),
          )}

          {/* Exclude values */}
          {(value && !Array.isArray(value) ? value.exclude || [] : []).map(
            (item, index) => (
              <div
                key={`exc-${index}-${item}`}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-100"
              >
                <span className="max-w-[120px] truncate">{item}</span>
                <button
                  onClick={() => handleRemoveValue(index, false)}
                  disabled={disabled}
                  className="hover:text-rose-900 transition-colors"
                >
                  <X size={10} strokeWidth={3} />
                </button>
              </div>
            ),
          )}
        </div>
      )}

      <div className="relative group">
        <input
          type={type}
          placeholder={placeholder}
          value={inputValue}
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          disabled={disabled}
          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium placeholder:text-slate-400 placeholder:font-normal"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none transition-colors group-focus-within:text-brand-500">
          <Search size={14} />
        </div>

        {showSuggestions && suggestionsField && (
          <div className="absolute z-[100] w-full mt-2 bg-white border border-slate-200 rounded-xl shadow-xl max-h-56 overflow-hidden ring-1 ring-black/5">
            <div className="overflow-y-auto max-h-56 scroll-smooth">
              {isLoadingSuggestions ? (
                <div className="px-4 py-4 text-[11px] font-bold text-slate-400 text-center uppercase tracking-widest flex items-center justify-center gap-3">
                  <div className="animate-spin rounded-full h-3 w-3 border-2 border-brand-600 border-t-transparent"></div>
                  Searching...
                </div>
              ) : suggestions.length > 0 ? (
                suggestions.map((suggestion, index) => (
                  <div
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="px-4 py-2.5 cursor-pointer hover:bg-slate-50 border-b border-slate-100 last:border-b-0 transition-colors flex items-center justify-between group/item"
                  >
                    <span className="text-xs text-slate-700 group-hover/item:text-brand-700 font-semibold truncate transition-colors">
                      {suggestion}
                    </span>
                    <Plus
                      size={10}
                      className="text-slate-300 group-hover/item:text-brand-500 opacity-0 group-hover/item:opacity-100 transition-all"
                      strokeWidth={3}
                    />
                  </div>
                ))
              ) : inputValue.length >= 2 ? (
                <div className="px-4 py-4 text-[11px] font-bold text-slate-400 text-center uppercase tracking-widest">
                  No matches
                </div>
              ) : (
                <div className="px-4 py-4 text-[11px] font-bold text-slate-400 text-center uppercase tracking-widest">
                  Keep typing...
                </div>
              )}
            </div>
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
  disabled = false,
}) => {
  const [inputValue, setInputValue] = useState("");
  const [exportRequests, setExportRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  const safeLower = (v) => (v ?? "").toString().toLowerCase();

  // Normalize to object shape { include, exclude }
  const current = Array.isArray(value)
    ? { include: value, exclude: [] }
    : (value ?? { include: [], exclude: [] });

  const activeList = includeMode
    ? (current.include ?? [])
    : (current.exclude ?? []);

  const loadExportRequests = async () => {
    if (hasLoaded) return;
    setIsLoading(true);
    try {
      const response = await EnhancedSearchService.getExportRequests({
        type: "contacts",
      });
      const rows = Array.isArray(response?.data) ? response.data : [];
      setExportRequests(rows);
      setHasLoaded(true);
    } catch (error) {
      console.error("Error loading export requests:", error);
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
    setInputValue("");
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
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAddValue();
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "No date";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "Invalid date";
    }
  };

  const handleSuggestionClick = (request) => {
    const name = (request?.export_name ?? "").toString().trim();
    if (!name) return;
    const next = { ...current };
    if (includeMode) next.include = [...(next.include ?? []), name];
    else next.exclude = [...(next.exclude ?? []), name];
    commit(next);
    setInputValue("");
    setShowSuggestions(false);
  };

  const filteredSuggestions = exportRequests.filter((r) => {
    const name = (r?.export_name ?? "").toString();
    const alreadyPicked = activeList.includes(name);
    return safeLower(name).includes(safeLower(inputValue)) && !alreadyPicked;
  });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-900">
          Export Requests
        </label>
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
              key={`${includeMode ? "include" : "exclude"}-${index}-${item}`}
              className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${
                includeMode
                  ? "bg-indigo-100 text-indigo-800 border-indigo-300"
                  : "bg-rose-100 text-rose-800 border-rose-300"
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
              <div className="absolute z-[100] w-full mt-1 bg-white border border-slate-300 rounded-lg shadow-lg">
                <div className="px-3 py-2 text-xs text-slate-500 text-center">
                  Loading export requests...
                </div>
              </div>
            )}

            {!isLoading && filteredSuggestions.length > 0 && (
              <div className="absolute z-[100] w-full mt-1 bg-white border border-slate-300 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                {filteredSuggestions.map((request, index) => (
                  <div
                    key={request?.id ?? `export-opt-${index}`}
                    onClick={() => handleSuggestionClick(request)}
                    className="px-3 py-2 cursor-pointer hover:bg-slate-50 border-b border-slate-100 last:border-b-0 transition-colors group"
                  >
                    <div className="font-semibold text-slate-900 text-sm mb-1 group-hover:text-indigo-700 transition-colors">
                      {(request?.export_name ?? "").toString() ||
                        "Untitled export"}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-600">
                        {request?.created_at
                          ? formatDate(request.created_at)
                          : "No date"}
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
              <div className="absolute z-[100] w-full mt-1 bg-white border border-slate-300 rounded-lg shadow-lg">
                <div className="px-3 py-2 text-xs text-slate-500 text-center">
                  No matching export requests found
                </div>
              </div>
            )}

            {!isLoading &&
              !inputValue &&
              filteredSuggestions.length === 0 &&
              exportRequests.length === 0 && (
                <div className="absolute z-[100] w-full mt-1 bg-white border border-slate-300 rounded-lg shadow-lg">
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
          : "Click the input field to load export requests"}
      </div>
    </div>
  );
};

// Upload Lists Component
const UploadListsSection = ({
  onFileUpload,
  isUploading,
  setIsUploading,
  showToast,
}) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      const fileExtension = file.name.split(".").pop().toLowerCase();
      if (["csv", "xlsx", "xls"].includes(fileExtension)) {
        setSelectedFile(file);
      } else {
        showToast("Please select a CSV or Excel file", "error");
      }
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      showToast("Please select a file first", "error");
      return;
    }

    setIsUploading(true);
    try {
      const result = await EnhancedSearchService.searchByUploadPeople(
        selectedFile,
        1,
      );

      if (result.success) {
        if (onFileUpload) {
          onFileUpload(result);
        }
        showToast(
          `Found ${result.total} people from uploaded file!`,
          "success",
        );
      } else {
        throw new Error(result.error || "Upload search failed");
      }

      // Reset file input
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      console.error("Upload error:", error);
      showToast("Upload failed: " + error.message, "error");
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
      const fileExtension = file.name.split(".").pop().toLowerCase();
      if (["csv", "xlsx", "xls"].includes(fileExtension)) {
        setSelectedFile(file);
      } else {
        showToast("Please drop a CSV or Excel file", "error");
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3 border border-blue-200">
          <Upload className="h-5 w-5 text-blue-600" />
        </div>
        <h4 className="text-sm font-semibold text-slate-900 mb-1">
          Upload Lists
        </h4>
        <p className="text-xs text-slate-500 mb-3">
          Upload only people contacts
        </p>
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
              {selectedFile
                ? selectedFile.name
                : "Drop your file here or click to browse"}
            </p>
            <p className="text-xs text-slate-500">Supports CSV, Excel files</p>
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

// Simple Collapsible Section Component with Colors — matches CompanySearch style
const CollapsibleSection = ({
  title,
  icon: Icon,
  isOpen,
  onToggle,
  children,
  count = 0,
  color = "indigo",
}) => {
  const colorConfigs = {
    blue: { iconBg: "bg-brand-500", countBg: "bg-brand-500" },
    emerald: { iconBg: "bg-emerald-500", countBg: "bg-emerald-500" },
    amber: { iconBg: "bg-amber-500", countBg: "bg-amber-500" },
    rose: { iconBg: "bg-rose-500", countBg: "bg-rose-500" },
    purple: { iconBg: "bg-indigo-500", countBg: "bg-indigo-500" },
    indigo: { iconBg: "bg-brand-500", countBg: "bg-brand-500" },
  };
  const colors = colorConfigs[color] || colorConfigs.indigo;

  return (
    <div
      className={`card ${isOpen ? "overflow-visible" : "overflow-hidden"} transition-all duration-300 ${isOpen ? "shadow-lg border-brand-200/50 ring-1 ring-brand-500/5" : "hover:border-slate-300"}`}
    >
      <button
        onClick={onToggle}
        className={`w-full px-5 py-4 flex items-center justify-between text-left transition-colors ${isOpen ? "bg-slate-50/50" : "hover:bg-slate-50"}`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-xl ${colors.iconBg} flex items-center justify-center shadow-lg shadow-current/10 transition-transform duration-300 ${isOpen ? "scale-110" : ""}`}
          >
            <Icon className="h-4 w-4 text-white" />
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`font-bold text-sm tracking-tight ${isOpen ? "text-slate-900" : "text-slate-700"}`}
            >
              {title}
            </span>
            {count > 0 && (
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold shadow-sm text-white ${colors.countBg}`}
              >
                {count}
              </span>
            )}
          </div>
        </div>
        <div
          className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        >
          <ChevronDown size={18} className="text-slate-400" />
        </div>
      </button>
      {isOpen && (
        <div className="px-5 pb-5 pt-1 animate-in slide-in-from-top-2 duration-300">
          <div className="h-px bg-slate-100 mb-4 -mx-5"></div>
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
  showToast,
}) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [openSections, setOpenSections] = useState({
    peopleInfo: true,
    professionalInfo: false,
    employmentHistory: false,
    location: false,
    companyInfo: false,
    exportsRequest: false,
    uploadLists: false,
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
    exports_request: false,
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
    exports_request: true,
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
        uploadLists: false,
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
        uploadLists: false,
      };

      const newState = {
        ...allClosed,
        [section]: !prev[section],
      };

      if (!prev[section] && isExpanded) onSectionToggle(true);
      else if (prev[section] && Object.values(newState).every((val) => !val))
        onSectionToggle(false);

      return newState;
    });
  };

  const toggleBulkMode = (field, isBulk) => {
    setBulkModes((prev) => ({
      ...prev,
      [field]: isBulk,
    }));
  };

  const toggleFilterMode = (field, isInclude) => {
    setFilterModes((prev) => ({
      ...prev,
      [field]: isInclude,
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
      operator: "AND",
      q: "",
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
      exports_request: [],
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
      exports_request: false,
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
      exports_request: true,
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
    return Object.values(sectionFilters).filter((value) => {
      if (Array.isArray(value)) {
        return value.length > 0;
      } else if (value && typeof value === "object") {
        // Handle object format { include: [], exclude: [] }
        const includeCount = value.include ? value.include.length : 0;
        const excludeCount = value.exclude ? value.exclude.length : 0;
        return includeCount > 0 || excludeCount > 0;
      }
      return value !== "" && value !== null && value !== undefined;
    }).length;
  };

  const peopleInfoCount = getSectionCount({
    full_name: localFilters.full_name,
    linkedin_url: localFilters.linkedin_url,
  });

  const professionalInfoCount = getSectionCount({
    job_title: localFilters.job_title,
    years_in_current_role_min: localFilters.years_in_current_role_min,
    years_in_current_role_max: localFilters.years_in_current_role_max,
    linkedin_connections_min: localFilters.linkedin_connections_min,
    linkedin_connections_max: localFilters.linkedin_connections_max,
  });

  const employmentHistoryCount = getSectionCount({
    previous_company: localFilters.previous_company,
    previous_role: localFilters.previous_role,
  });

  const locationCount = getSectionCount({
    country: localFilters.country,
    state: localFilters.state,
    city: localFilters.city,
    zip_code: localFilters.zip_code,
  });

  const companyInfoCount = getSectionCount({
    company_name: localFilters.company_name,
    company_website: localFilters.company_website,
  });

  const exportsRequestCount = getSectionCount({
    exports_request: localFilters.exports_request,
  });
  if (!isExpanded) {
    return (
      <div className="w-16 bg-white h-full flex flex-col items-center py-6 gap-6 z-20 shadow-[4px_0_20px_rgba(0,0,0,0.02)] border-r border-slate-200">
        <button
          onClick={onToggle}
          className="w-10 h-10 flex items-center justify-center bg-brand-500 rounded-xl text-white shadow-lg shadow-brand-500/20 hover:scale-110 active:scale-95 transition-all duration-300"
          title="Expand Filters"
        >
          <SlidersHorizontal size={18} strokeWidth={2.5} />
        </button>
        <div className="flex-1 flex flex-col items-center gap-4">
          <div className="w-10 h-px bg-slate-200"></div>
          <button
            onClick={handleClearAll}
            className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all"
            title="Clear All"
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-slate-50 border-r border-slate-200 h-full flex flex-col z-20 shadow-sm overflow-hidden">
      {/* Sidebar Header */}
      <div className="p-5 bg-white border-b border-slate-200 shadow-sm shrink-0">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-500/20">
              <Filter className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 tracking-tight">
                Advanced Search
              </h2>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                People Filters
              </p>
            </div>
          </div>
          <button
            onClick={onToggle}
            className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all"
          >
            <ChevronLeft size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 hide-scrollbar bg-slate-50/50">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold text-slate-600">Match:</span>

          <button
            onClick={() => updateFilter("operator", "AND", { immediate: true })}
            className={`px-3 py-1 rounded text-xs font-semibold border ${
              localFilters.operator === "AND"
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-white text-slate-600 border-slate-300"
            }`}
          >
            AND
          </button>

          <button
            onClick={() => updateFilter("operator", "OR", { immediate: true })}
            className={`px-3 py-1 rounded text-xs font-semibold border ${
              localFilters.operator === "OR"
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-white text-slate-600 border-slate-300"
            }`}
          >
            OR
          </button>
        </div>
        <div className="flex gap-2 mb-2">
          <button
            onClick={() => onSearch(localFilters)}
            className="btn btn-sm btn-primary flex-1 shadow-brand-sm group/search"
          >
            <Search
              size={14}
              className="mr-1 group-hover/search:scale-110 transition-transform"
            />
            Search
          </button>
          <button
            onClick={handleClearAll}
            className="btn btn-sm btn-secondary group/clear"
            title="Clear all filters"
          >
            <X
              size={14}
              className="mr-1 group-hover/clear:text-rose-500 transition-colors"
            />
            Clear
          </button>
        </div>

        <CollapsibleSection
          title="People Information"
          icon={UserIcon}
          isOpen={openSections.peopleInfo}
          onToggle={() => toggleSection("peopleInfo")}
          count={peopleInfoCount}
          color="indigo"
        >
          <div className="space-y-4">
            <ProfessionalFilterInput
              title="Full Name"
              value={localFilters.full_name || []}
              includeMode={filterModes.full_name}
              onValueChange={(v) => updateFilter("full_name", v)}
              onModeChange={(isInclude) =>
                toggleFilterMode("full_name", isInclude)
              }
              onEnterPress={(nextVal) =>
                updateFilter("full_name", nextVal, { immediate: true })
              }
              placeholder="Enter names..."
              bulkMode={false}
              onBulkModeToggle={() => {}}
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
              onModeChange={(isInclude) =>
                toggleFilterMode("linkedin_url", isInclude)
              }
              onEnterPress={(nextVal) =>
                updateFilter("linkedin_url", nextVal, { immediate: true })
              }
              placeholder="Paste URLs..."
              bulkMode={bulkModes.linkedin_url}
              onBulkModeToggle={(isBulk) =>
                toggleBulkMode("linkedin_url", isBulk)
              }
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
          <div className="space-y-4">
            <ProfessionalFilterInput
              title="Job Title"
              value={localFilters.job_title || []}
              includeMode={filterModes.job_title}
              onValueChange={(v) => updateFilter("job_title", v)}
              onModeChange={(isInclude) =>
                toggleFilterMode("job_title", isInclude)
              }
              onEnterPress={(nextVal) =>
                updateFilter("job_title", nextVal, { immediate: true })
              }
              placeholder="Enter titles..."
              bulkMode={bulkModes.job_title}
              onBulkModeToggle={(isBulk) => toggleBulkMode("job_title", isBulk)}
              showToggle={true}
              suggestionsField="job_title"
            />

            <div className="space-y-3 pt-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                Years in Current Role
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    placeholder="Min"
                    value={localFilters.years_in_current_role_min || ""}
                    onChange={(e) => {
                      const value =
                        e.target.value === ""
                          ? ""
                          : Math.max(0, parseInt(e.target.value) || 0);
                      updateFilter("years_in_current_role_min", value);
                    }}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium"
                  />
                </div>
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    placeholder="Max"
                    value={localFilters.years_in_current_role_max || ""}
                    onChange={(e) => {
                      const value =
                        e.target.value === ""
                          ? ""
                          : Math.max(0, parseInt(e.target.value) || 0);
                      updateFilter("years_in_current_role_max", value);
                    }}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                LinkedIn Connections
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    placeholder="Min"
                    value={localFilters.linkedin_connections_min || ""}
                    onChange={(e) => {
                      const value =
                        e.target.value === ""
                          ? ""
                          : Math.max(0, parseInt(e.target.value) || 0);
                      updateFilter("linkedin_connections_min", value);
                    }}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium"
                  />
                </div>
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    placeholder="Max"
                    value={localFilters.linkedin_connections_max || ""}
                    onChange={(e) => {
                      const value =
                        e.target.value === ""
                          ? ""
                          : Math.max(0, parseInt(e.target.value) || 0);
                      updateFilter("linkedin_connections_max", value);
                    }}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium"
                  />
                </div>
              </div>
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          title="Work History"
          icon={Briefcase}
          isOpen={openSections.employmentHistory}
          onToggle={() => toggleSection("employmentHistory")}
          count={employmentHistoryCount}
          color="purple"
        >
          <div className="space-y-4">
            <ProfessionalFilterInput
              title="Previous Company"
              value={localFilters.previous_company || []}
              includeMode={filterModes.previous_company}
              onValueChange={(v) => updateFilter("previous_company", v)}
              onModeChange={(isInclude) =>
                toggleFilterMode("previous_company", isInclude)
              }
              onEnterPress={(nextVal) =>
                updateFilter("previous_company", nextVal, { immediate: true })
              }
              placeholder="Enter company names..."
              bulkMode={bulkModes.previous_company}
              onBulkModeToggle={(isBulk) =>
                toggleBulkMode("previous_company", isBulk)
              }
              showToggle={true}
              suggestionsField="previous_company"
            />
            <ProfessionalFilterInput
              title="Previous Role"
              value={localFilters.previous_role || []}
              includeMode={filterModes.previous_role}
              onValueChange={(v) => updateFilter("previous_role", v)}
              onModeChange={(isInclude) =>
                toggleFilterMode("previous_role", isInclude)
              }
              onEnterPress={(nextVal) =>
                updateFilter("previous_role", nextVal, { immediate: true })
              }
              placeholder="Enter role names..."
              bulkMode={bulkModes.previous_role}
              onBulkModeToggle={(isBulk) =>
                toggleBulkMode("previous_role", isBulk)
              }
              showToggle={true}
              suggestionsField="previous_role"
            />
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          title="Location Details"
          icon={MapPin}
          isOpen={openSections.location}
          onToggle={() => toggleSection("location")}
          count={locationCount}
          color="indigo"
        >
          <div className="space-y-4">
            <ProfessionalFilterInput
              title="Country"
              value={localFilters.country || []}
              includeMode={filterModes.country}
              onValueChange={(v) => updateFilter("country", v)}
              onModeChange={(isInclude) =>
                toggleFilterMode("country", isInclude)
              }
              onEnterPress={(nextVal) =>
                updateFilter("country", nextVal, { immediate: true })
              }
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
              onEnterPress={(nextVal) =>
                updateFilter("state", nextVal, { immediate: true })
              }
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
              onEnterPress={(nextVal) =>
                updateFilter("city", nextVal, { immediate: true })
              }
              placeholder="Enter cities..."
              bulkMode={bulkModes.city}
              onBulkModeToggle={(isBulk) => toggleBulkMode("city", isBulk)}
              showToggle={true}
              suggestionsField="city"
            />
            <ProfessionalFilterInput
              title="Zip Code"
              value={localFilters.zip_code || []}
              includeMode={filterModes.zip_code}
              onValueChange={(v) => updateFilter("zip_code", v)}
              onModeChange={(isInclude) =>
                toggleFilterMode("zip_code", isInclude)
              }
              onEnterPress={(nextVal) =>
                updateFilter("zip_code", nextVal, { immediate: true })
              }
              placeholder="Enter zip codes..."
              bulkMode={bulkModes.zip_code}
              onBulkModeToggle={(isBulk) => toggleBulkMode("zip_code", isBulk)}
              showToggle={true}
            />
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          title="Company Info"
          icon={Building2}
          isOpen={openSections.companyInfo}
          onToggle={() => toggleSection("companyInfo")}
          count={companyInfoCount}
          color="blue"
        >
          <div className="space-y-4">
            <ProfessionalFilterInput
              title="Company Name"
              value={localFilters.company_name || []}
              includeMode={filterModes.company_name}
              onValueChange={(v) => updateFilter("company_name", v)}
              onModeChange={(isInclude) =>
                toggleFilterMode("company_name", isInclude)
              }
              onEnterPress={(nextVal) =>
                updateFilter("company_name", nextVal, { immediate: true })
              }
              placeholder="Enter companies..."
              bulkMode={bulkModes.company_name}
              onBulkModeToggle={(isBulk) =>
                toggleBulkMode("company_name", isBulk)
              }
              showToggle={true}
              suggestionsField="company_name"
            />
            <ProfessionalFilterInput
              title="Company Website"
              value={localFilters.company_website || []}
              includeMode={filterModes.company_website}
              onValueChange={(v) => updateFilter("company_website", v)}
              onModeChange={(isInclude) =>
                toggleFilterMode("company_website", isInclude)
              }
              onEnterPress={(nextVal) =>
                updateFilter("company_website", nextVal, { immediate: true })
              }
              placeholder="Enter websites..."
              bulkMode={bulkModes.company_website}
              onBulkModeToggle={(isBulk) =>
                toggleBulkMode("company_website", isBulk)
              }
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
          color="indigo"
        >
          <div className="space-y-4">
            <ExportRequestsFilter
              value={localFilters.exports_request || []}
              includeMode={filterModes.exports_request}
              onValueChange={(v) => updateFilter("exports_request", v)}
              onModeChange={(isInclude) =>
                toggleFilterMode("exports_request", isInclude)
              }
              onEnterPress={(nextVal) =>
                updateFilter("exports_request", nextVal, { immediate: true })
              }
              bulkMode={bulkModes.exports_request}
              onBulkModeToggle={(isBulk) =>
                toggleBulkMode("exports_request", isBulk)
              }
            />
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          title="Upload Lists"
          icon={Upload}
          isOpen={openSections.uploadLists}
          onToggle={() => toggleSection("uploadLists")}
          color="blue"
        >
          <UploadListsSection
            onFileUpload={handleFileUpload}
            isUploading={isUploading}
            setIsUploading={setIsUploading}
            showToast={showToast}
          />
        </CollapsibleSection>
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
  onApply,
}) => {
  const [tempSelectedColumns, setTempSelectedColumns] =
    useState(selectedColumns);

  useEffect(() => {
    if (isOpen) {
      setTempSelectedColumns(selectedColumns);
    }
  }, [isOpen, selectedColumns]);

  const handleSelectAll = () => {
    const allColumnKeys = columns.map((col) => col.key);
    setTempSelectedColumns(allColumnKeys);
  };

  const handleDeselectAll = () => {
    setTempSelectedColumns([]);
  };

  const handleToggleColumn = (columnKey) => {
    const newSelected = tempSelectedColumns.includes(columnKey)
      ? tempSelectedColumns.filter((col) => col !== columnKey)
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
              <h3 className="text-xl font-bold text-slate-900">
                Customize Columns
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Choose which columns to display in the table
              </p>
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
                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                  tempSelectedColumns.includes(column.key)
                    ? "border-indigo-400 bg-indigo-50 shadow-sm"
                    : "border-slate-200 bg-white hover:border-indigo-200 hover:shadow-sm"
                }`}
                onClick={() => handleToggleColumn(column.key)}
              >
                <div
                  className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                    tempSelectedColumns.includes(column.key)
                      ? "bg-indigo-600 border-indigo-600"
                      : "bg-white border-slate-400"
                  }`}
                >
                  {tempSelectedColumns.includes(column.key) && (
                    <Check size={12} className="text-white font-bold" />
                  )}
                </div>
                <span
                  className={`font-medium transition-colors ${
                    tempSelectedColumns.includes(column.key)
                      ? "text-indigo-700"
                      : "text-slate-700"
                  }`}
                >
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
{
  /* REPLACE your existing <style> block with this */
}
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
`}</style>;

// Scrollable Table Component
const ScrollableTable = ({
  children,
  selectedCount,
  totalCount,
  allSelected,
  onSelectAll,
  onClearSelection,
  onSaveSelected,
  onExportSelected,
  onShowColumnModal,
  onClearAllFilters,
  tableRef,
  selectAllAcross = false,
  selectAllLimit = 0,
  paginationObj = {},
}) => {
  const displaySelected = selectAllAcross
    ? selectAllLimit || paginationObj.total || totalCount || selectedCount
    : selectedCount;
  const displayTotal = paginationObj.total || totalCount || 0;
  const isAllChecked = Boolean(allSelected || selectAllAcross);

  return (
    <div className="relative flex-1 flex flex-col min-h-0 bg-white">
      {/* Top Bar - Action Area */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white border-b border-slate-200 gap-3 shrink-0 z-40">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl shadow-sm">
            <input
              type="checkbox"
              checked={isAllChecked}
              onChange={() => onSelectAll("all")}
              className="checkbox-base"
            />
            <span className="text-xs font-bold text-slate-700 whitespace-nowrap">
              <span className="text-brand-600 font-extrabold">
                {displaySelected.toLocaleString?.() ?? displaySelected}
              </span>
              <span className="mx-1 text-slate-400">/</span>
              {displayTotal.toLocaleString?.() ?? displayTotal}
              <span className="ml-1 text-slate-400 font-medium lowercase">
                selected
              </span>
            </span>
          </div>

          {displaySelected > 0 && (
            <div className="flex items-center gap-2 animate-in slide-in-from-left-2 duration-300">
              <div className="w-px h-6 bg-slate-200 mx-1"></div>
              <button
                onClick={onClearSelection}
                className="btn btn-xs btn-secondary"
              >
                Clear
              </button>

              <button
                onClick={onSaveSelected}
                className="btn btn-xs btn-primary shadow-brand-sm"
              >
                Save
              </button>
              <button
                onClick={onExportSelected}
                className="btn btn-xs bg-sky-500 text-white hover:bg-sky-600 shadow-sm shadow-sky-500/10"
              >
                Export
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onClearAllFilters}
            className="btn btn-xs btn-secondary group/clear"
          >
            <X
              size={14}
              className="group-hover:text-rose-500 transition-colors"
            />
            Reset Filters
          </button>
          <button
            onClick={onShowColumnModal}
            className="btn btn-xs btn-primary bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/10"
          >
            <Columns size={14} />
            Columns
          </button>
        </div>
      </div>

      <div
        ref={tableRef}
        className="flex-1 relative overflow-auto scroll-smooth bg-slate-50/30"
      >
        <table className="w-full border-separate border-spacing-0 min-w-max">
          {children}
        </table>
      </div>
    </div>
  );
};

// Export Modal Component
const ExportModal = ({ isOpen, onClose, selectedCount, type, onExport }) => {
  const [fileName, setFileName] = useState("");
  const [includeHeaders, setIncludeHeaders] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setFileName(`${type}_export_${new Date().toISOString().split("T")[0]}`);
    }
  }, [isOpen, type]);

  const handleExport = () => {
    onExport(fileName, includeHeaders);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100] p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">
            Export {selectedCount} {type}
          </h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-slate-100 rounded transition"
          >
            <X size={20} className="text-slate-600" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 mb-2 block">
              File Name
            </label>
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
    if (Array.isArray(v))
      return v
        .map(String)
        .map((s) => s.trim())
        .filter(Boolean);
    const s = String(v).trim();
    if (!s) return null;
    if (s.includes(","))
      return s
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
    return [s];
  };

  if (uiFilters.q && String(uiFilters.q).trim())
    api.q = String(uiFilters.q).trim();

  const INCLUDE_EXCLUDE_MAP = {
    country: "country",
    state: "state",
    city: "city",
    job_title: "job_title",
    company_name: "company_name",
    company_website: "company_website",
    linkedin_url: "linkedin_url",
  };

  Object.entries(INCLUDE_EXCLUDE_MAP).forEach(([uiKey, base]) => {
    const val = uiFilters[uiKey];
    if (val === undefined || val === null) return;

    if (Array.isArray(val) && val.length) {
      api[`include_${base}`] = val.map(String);
    } else if (typeof val === "object") {
      if (Array.isArray(val.include) && val.include.length)
        api[`include_${base}`] = val.include.map(String);
      if (Array.isArray(val.exclude) && val.exclude.length)
        api[`exclude_${base}`] = val.exclude.map(String);
    } else {
      const parsed = parseMaybeCsv(val);
      if (parsed && parsed.length) api[`include_${base}`] = parsed;
    }
  });

  const simpleArrays = [
    "full_name",
    "linkedin_url",
    "previous_company",
    "previous_role",
    "zip_code",
  ];
  simpleArrays.forEach((key) => {
    const val = uiFilters[key];
    if (val === undefined || val === null) return;
    if (Array.isArray(val) && val.length) {
      api[key] = val.map(String);
    } else if (typeof val === "object") {
      if (Array.isArray(val.include) && val.include.length)
        api[key] = val.include.map(String);
    } else {
      const parsed = parseMaybeCsv(val);
      if (parsed && parsed.length) api[key] = parsed;
    }
  });

  const exp = uiFilters.exports_request;
  if (exp !== undefined && exp !== null) {
    if (Array.isArray(exp) && exp.length) {
      api.include_export_name = exp.map(String);
    } else if (typeof exp === "object") {
      if (Array.isArray(exp.include) && exp.include.length)
        api.include_export_name = exp.include.map(String);
      if (Array.isArray(exp.exclude) && exp.exclude.length)
        api.exclude_export_name = exp.exclude.map(String);
    } else {
      const parsed = parseMaybeCsv(exp);
      if (parsed && parsed.length) api.include_export_name = parsed;
    }
  }

  const rangeFilters = [
    "years_in_current_role_min",
    "years_in_current_role_max",
    "linkedin_connections_min",
    "linkedin_connections_max",
  ];
  rangeFilters.forEach((k) => {
    const v = uiFilters[k];
    if (v !== undefined && v !== null && v !== "") api[k] = v;
  });

  api.operator = uiFilters.operator || "AND";

  return api;
};

// Main People Search Component
const PeopleSearch = () => {
  const [filters, setFilters] = useState({
    operator: "AND",
    q: "",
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
    exports_request: { include: [], exclude: [] },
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
    totalPages: 0,
  });
  const [pageInput, setPageInput] = useState("1");

  const [showColumnModal, setShowColumnModal] = useState(false);

  const [toast, setToast] = useState({
    message: "",
    type: "success",
    isVisible: false,
  });

  const [expandedData, setExpandedData] = useState({});
  const primaryColumns = [
    { key: "contact_info", label: "Contact Info" },
    { key: "company_name", label: "Company Name" },
    { key: "job_title", label: "Job Title" },
    { key: "location", label: "Location" },
  ];

  const additionalColumns = [
    { key: "experience", label: "Experience" },
    { key: "years_in_current_role", label: "Years in Current Role" },
    { key: "linkedin_connections", label: "LinkedIn Connections" },
    { key: "previous_company_1", label: "Previous Company 1" },
    { key: "previous_role_1", label: "Previous Role 1" },
    { key: "previous_company_2", label: "Previous Company 2" },
    { key: "previous_role_2", label: "Previous Role 2" },
    { key: "previous_company_3", label: "Previous Company 3" },
    { key: "previous_role_3", label: "Previous Role 3" },
    { key: "previous_company_4", label: "Previous Company 4" },
    { key: "previous_role_4", label: "Previous Role 4" },
    { key: "previous_company_5", label: "Previous Company 5" },
    { key: "previous_role_5", label: "Previous Role 5" },
    { key: "gender", label: "Gender" },
    { key: "email_status", label: "Email Status" },
  ];

  const allColumns = [...primaryColumns, ...additionalColumns];

  const [visibleColumns, setVisibleColumns] = useState([
    "contact_info",
    "company_name",
    "location",
  ]);

  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isFilterSectionOpen, setIsFilterSectionOpen] = useState(false);

  const searchTimeoutRef = useRef(null);

  const showToast = (message, type = "success") => {
    setToast({
      message,
      type,
      isVisible: true,
    });

    setTimeout(() => {
      setToast((prev) => ({ ...prev, isVisible: false }));
    }, 3000);
  };

  const hideToast = () => {
    setToast((prev) => ({ ...prev, isVisible: false }));
  };
  const isCurrentPageFullySelected =
    searchResults.length > 0 &&
    searchResults.every((p) => selectedPeople.has(p.id));

  // Toggle selection for only the current page (adds/removes current page row ids)
  const handleSelectPage = () => {
    const currentPageIds = searchResults.map((p) => p.id);
    if (currentPageIds.length === 0) return;

    const newSelected = new Set(selectedPeople);
    const allSelected = currentPageIds.every((id) => newSelected.has(id));

    if (allSelected) {
      // Deselect all on current page
      currentPageIds.forEach((id) => newSelected.delete(id));
      setSelectedPeople(newSelected);
      setSelectAll(false);
      // don't change selectAllAcross here (global state)
      showToast(
        `Deselected ${currentPageIds.length} records on this page`,
        "info",
      );
    } else {
      // Select all on current page
      currentPageIds.forEach((id) => newSelected.add(id));
      setSelectedPeople(newSelected);
      setSelectAll(true);
      // selecting page doesn't automatically set selectAllAcross
      showToast(
        `Selected ${currentPageIds.length} records on this page`,
        "success",
      );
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
      const baseApiFilters = buildApiFiltersForServer(filters, {
        limit: pageSize,
      });

      while (page <= totalPagesLocal) {
        const res = await EnhancedSearchService.searchPeople({
          ...baseApiFilters,
          page,
          limit: pageSize,
        });
        if (!res || !res.success) {
          console.error("Failed fetching page", page, res);
          break;
        }
        const pageData = Array.isArray(res.data) ? res.data : [];
        pageData.forEach((p) => {
          if (p && p.id != null) allIds.push(p.id);
        });

        totalPagesLocal =
          res.totalPages ||
          Math.ceil((res.total || 0) / pageSize) ||
          totalPagesLocal;
        if (res.total && allIds.length >= res.total) break;
        page += 1;
      }

      return { success: true, ids: allIds, count: allIds.length };
    } catch (err) {
      console.error("Error fetching all IDs:", err);
      return { success: false, error: err.message || String(err) };
    }
  };

  const handleCopySuccess = (message) => {
    showToast(message, "success");
  };

  const handleExport = async (fileName, includeHeaders) => {
    try {
      // If nothing selected at all (selectedPeople empty AND not selectAllAcross), don't proceed
      if (!selectAllAcross && (!selectedPeople || selectedPeople.size === 0)) {
        showToast("Please select at least one person to export", "warning");
        return;
      }

      showToast("Creating export job...", "info");

      const payload = {
        record_type: "contacts",
        exportName: fileName || `contacts_export_${Date.now()}`,
        include_headers: !!includeHeaders,
      };

      if (selectAllAcross) {
        const apiFilters = buildApiFiltersForServer(filters, {
          limit: pagination.limit || 25,
        });
        payload.select_all = true;
        payload.max_records = selectAllLimit || pagination.total || 0;
        payload.filters = apiFilters;
      } else {
        payload.selectedIds = Array.from(selectedPeople);
      }

      const exportResult = await ExportService.createExport(payload);

      if (exportResult && exportResult.success) {
        showToast(
          "Export job created successfully! You will be notified when it's ready.",
          "success",
        );
        setShowExportModal(false);
      } else {
        throw new Error(
          (exportResult && exportResult.message) || "Export creation failed",
        );
      }
    } catch (exportError) {
      console.error("Export creation error:", exportError);
      showToast(
        "Export creation failed: " + (exportError.message || exportError),
        "error",
      );
    }
  };

  // Load expanded data for additional columns
  const loadExpandedData = async (personIds, columns) => {
    try {
      const response = await EnhancedSearchService.expandColumns(
        "people",
        personIds,
        columns,
      );
      if (response.success) {
        setExpandedData((prev) => ({ ...prev, ...response.data }));
      } else {
        console.error("Failed to load expanded data:", response.error);
        showToast("Failed to load additional data", "warning");
      }
    } catch (error) {
      console.error("Error loading expanded data:", error);
      showToast("Error loading additional data", "error");
    }
  };

  useEffect(() => {
    const active = Object.entries(filters)
      .filter(([key, value]) => {
        if (key === "q" && value) return true;

        if (value && typeof value === "object" && !Array.isArray(value)) {
          // Handle bulk format {include: [], exclude: []}
          const includeCount = value.include ? value.include.length : 0;
          const excludeCount = value.exclude ? value.exclude.length : 0;
          return includeCount > 0 || excludeCount > 0;
        } else if (Array.isArray(value)) {
          return value.length > 0;
        }
        return value !== "" && value !== null && value !== undefined;
      })
      .map(([key, value]) => {
        let displayValue = "";

        if (value && typeof value === "object" && !Array.isArray(value)) {
          // Handle bulk format
          const includeItems = value.include || [];
          const excludeItems = value.exclude || [];

          if (includeItems.length > 0) {
            displayValue += `Include: ${includeItems.join(", ")}`;
          }
          if (excludeItems.length > 0) {
            if (includeItems.length > 0) displayValue += " | ";
            displayValue += `Exclude: ${excludeItems.join(", ")}`;
          }
        } else {
          displayValue = Array.isArray(value)
            ? value.join(", ")
            : String(value);
        }

        return {
          key,
          value: displayValue,
          label: getFilterLabel(key),
        };
      });
    setActiveFilters(active);
  }, [filters]);

  const getFilterLabel = (key) => {
    const labels = {
      q: "Search",
      full_name: "Full Name",
      linkedin_url: "LinkedIn URL",
      job_title: "Job Title",
      experience: "Experience",
      years_in_current_role_min: "Years in Role Min",
      years_in_current_role_max: "Years in Role Max",
      linkedin_connections_min: "Connections Min",
      linkedin_connections_max: "Connections Max",
      previous_company: "Previous Company",
      previous_role: "Previous Role",
      company_id: "Company ID",
      country: "Country",
      state: "State",
      city: "City",
      zip_code: "ZIP Code",
      company_name: "Company Name",
      company_website: "Company Website",
      exports_request: "Exports Request",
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
  const isIncExcObject = (v) =>
    v &&
    typeof v === "object" &&
    (Array.isArray(v.include) || Array.isArray(v.exclude));

  // Detect if filters are effectively empty
  const isFiltersEmpty = (searchFilters = {}) => {
    if (!searchFilters) return true;

    // Query string
    if (searchFilters.q && String(searchFilters.q).trim()) return false;

    // numeric/range fields that count as filters if non-empty
    const rangeFilters = [
      "years_in_current_role_min",
      "years_in_current_role_max",
      "linkedin_connections_min",
      "linkedin_connections_max",
    ];
    for (const k of rangeFilters) {
      const v = searchFilters[k];
      if (v !== undefined && v !== null && v !== "") return false;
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
      setPagination((prev) => ({ ...prev, page: 1, total: 0, totalPages: 0 }));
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
      // Use the buildApiFiltersForServer helper to build a clean API payload
      const apiFilters = buildApiFiltersForServer(searchFilters, {
        page: page,
        limit: pagination.limit,
      });

      // console.log('API Filters being sent:', apiFilters);

      const response = await EnhancedSearchService.searchPeople(apiFilters);

      if (reqId !== latestReqId.current) return; // ignore stale response
      if (response.success) {
        setSearchResults(response.data || []);
        setPagination((prev) => ({
          ...prev,
          page: response.page || page,
          total: response.total || 0,
          totalPages: response.totalPages || 0,
          limit: response.limit || pagination.limit,
        }));
        setPageInput(String(response.page || page));

        if (response.total > 0) {
          showToast(`Found ${response.total || 0} people`, "info");
        } else {
          showToast("No people found matching your criteria", "info");
        }
      } else {
        throw new Error(response.error || "Search failed");
      }
    } catch (error) {
      console.error("Error searching people:", error);
      setSearchResults([]);
      setPagination((prev) => ({ ...prev, total: 0, totalPages: 0 }));
      showToast("Search failed: " + error.message, "error");
    } finally {
      setIsSearching(false);
      setSelectAll(false);
    }
  };
  // Handle upload search results
  const handleUploadSearch = (uploadResult) => {
    if (uploadResult.success) {
      setSearchResults(uploadResult.data || []);
      setPagination((prev) => ({
        ...prev,
        page: uploadResult.page || 1,
        total: uploadResult.total || 0,
        totalPages: uploadResult.totalPages || 0,
        limit: uploadResult.perPage || 25,
      }));
      setPageInput(String(uploadResult.page || 1));
      setHasSearched(true);

      if (uploadResult.total > 0) {
        showToast(
          `Found ${uploadResult.total} people from uploaded file!`,
          "success",
        );
      } else {
        showToast("No people found in uploaded file", "info");
      }

      // Load expanded data if needed
      const additionalColumnKeys = visibleColumns.filter(
        (col) =>
          !["contact_info", "company_name", "job_title", "location"].includes(
            col,
          ),
      );

      if (additionalColumnKeys.length > 0 && uploadResult.data.length > 0) {
        const personIds = uploadResult.data.map((person) => person.id);
        loadExpandedData(personIds, additionalColumnKeys);
      }
    } else {
      showToast("Upload search failed: " + uploadResult.error, "error");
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

    const allCurrentPageSelected =
      searchResults.length > 0 &&
      searchResults.every((person) => newSelected.has(person.id));
    setSelectAll(allCurrentPageSelected);
  };

  const handleSelectAll = async () => {
    if (selectAll) {
      setSelectedPeople(new Set());
      setSelectAll(false);
      setSelectAllAcross(false);
      setSelectAllLimit(0);
      showToast("Cleared selection", "info");

      return;
    }

    // If total equals current page count, just select current page
    const currentPageCount = searchResults.length;
    if (pagination.total <= currentPageCount) {
      const newSelected = new Set(selectedPeople);
      searchResults.forEach((person) => newSelected.add(person.id));
      setSelectedPeople(newSelected);
      setSelectAll(true);
      setSelectAllAcross(false);
      setSelectAllLimit(0);
      showToast(`Selected ${newSelected.size} records`, "success");
      return;
    }

    // Need to select ALL results across pages
    showToast("Selecting all records. This may take a moment...", "info");

    const result = await fetchAllPersonIdsForCurrentFilters();
    if (!result.success) {
      showToast(
        "Failed to select all records: " + (result.error || "unknown error"),
        "error",
      );
      return;
    }

    const allIds = result.ids || [];
    const newSelectedSet = new Set(selectedPeople);
    allIds.forEach((id) => newSelectedSet.add(id));

    setSelectedPeople(newSelectedSet);
    setSelectAll(true);
    setSelectAllAcross(true);
    setSelectAllLimit(pagination.total || allIds.length);

    showToast(
      `Selected ${Math.min(pagination.total || allIds.length, newSelectedSet.size).toLocaleString()} records (all results)`,
      "success",
    );
  };

  const handleClearSelection = () => {
    setSelectedPeople(new Set());
    setSelectAll(false);
    setSelectAllAcross(false);
  };

  const handleSaveSelected = async () => {
    const selectedPeopleData = searchResults.filter((person) =>
      selectedPeople.has(person.id),
    );

    try {
      showToast(
        `Successfully saved ${selectedPeopleData.length} people to your contacts!`,
        "success",
      );
    } catch (error) {
      console.error("Error saving people:", error);
      showToast("Failed to save people", "error");
    }
  };

  const handleExportSelected = () => {
    const selectedPeopleData = searchResults.filter((person) =>
      selectedPeople.has(person.id),
    );

    if (selectedPeopleData.length === 0) {
      showToast("Please select at least one person to export", "warning");
      return;
    }

    setShowExportModal(true);
  };

  const handleApplyColumnSelection = async (newVisibleColumns) => {
    setVisibleColumns(newVisibleColumns);
    const newColumns = newVisibleColumns.filter(
      (col) =>
        !visibleColumns.includes(col) &&
        !["contact_info", "company_name", "job_title", "location"].includes(
          col,
        ),
    );

    if (newColumns.length > 0 && searchResults.length > 0) {
      const personIds = searchResults.map((person) => person.id);
      await loadExpandedData(personIds, newColumns);
    }

    setShowColumnModal(false);
    showToast("Columns updated successfully", "success");
  };

  const handleCloseColumnModal = () => {
    setShowColumnModal(false);
  };

  const handleClearAll = () => {
    const resetFilters = {
      operator: "AND",
      q: "",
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
      exports_request: [],
    };

    setFilters(resetFilters);
    setActiveFilters([]);
    setHasSearched(false);
    setSearchResults([]);
    setPagination({ page: 1, limit: 25, total: 0, totalPages: 0 });
    setPageInput("1");
    setSelectedPeople(new Set());
    setSelectAll(false);
    setIsFilterSectionOpen(false);
  };

  const removeFilter = (filterKey) => {
    const newFilters = {
      ...filters,
      [filterKey]: Array.isArray(filters[filterKey]) ? [] : "",
    };
    setFilters(newFilters);
    setSelectedPeople(new Set());
    setPagination((prev) => ({ ...prev, page: 1 }));
    setPageInput("1");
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
    setPagination((prev) => ({ ...prev, page: safePage }));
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
    const baseClass =
      "px-4 py-3.5 text-left text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-r border-slate-200/60 bg-slate-50/50 backdrop-blur-md sticky top-0 z-30 transition-colors";

    const widthClasses = {
      contact_info: "min-w-[200px] max-w-[320px]",
      company_name: "min-w-[180px] max-w-[260px]",
      job_title: "min-w-[180px] max-w-[240px]",
      location: "min-w-[140px] max-w-[200px]",
      experience: "min-w-[140px] text-center",
      years_in_current_role: "min-w-[140px] text-center",
      linkedin_connections: "min-w-[140px] text-center",
    };

    return `${baseClass} ${widthClasses[columnKey] || "min-w-[120px]"}`;
  };

  const getRowCellClass = (columnKey) => {
    const baseClass =
      "px-4 py-4 border-r border-slate-100 text-[13px] bg-inherit transition-all duration-200 group-hover:bg-slate-50/30";

    const widthClasses = {
      contact_info: "min-w-[240px] max-w-[320px]",
      company_name: "min-w-[180px] max-w-[260px] font-medium text-slate-900",
      job_title: "min-w-[180px] max-w-[240px] text-slate-600",
      location: "min-w-[140px] max-w-[200px] text-slate-500",
      experience: "min-w-[140px] text-center font-bold text-brand-600",
      years_in_current_role: "min-w-[140px] text-center text-slate-600",
      linkedin_connections:
        "min-w-[140px] text-center text-slate-600 font-bold",
    };

    return `${baseClass} ${widthClasses[columnKey] || "min-w-[120px]"} truncate`;
  };

  const getPersonData = (person, columnKey) => {
    const expandedPersonData = expandedData[person.id];

    switch (columnKey) {
      case "contact_info":
        return (
          <div className="flex items-center gap-3 min-w-0 py-1">
            {/* Professional Profile Icon Box - Rounded and styled for premium feel */}
            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100 shrink-0 group-hover:bg-white transition-all duration-300 shadow-sm">
              <UserIcon className="h-5 w-5 text-slate-400 group-hover:text-brand-500 transition-colors" />
            </div>

            <div className="flex-1 min-w-0 text-left">
              <div className="font-bold text-slate-900 text-[13px] leading-tight truncate group-hover:text-brand-600 transition-colors">
                {person.full_name || "Anonymous"}
              </div>
              <div className="flex items-center gap-1.5 mt-1.5">
                <LinkedInButton
                  linkedinUrl={person.linkedin_url}
                  size={12}
                  className="p-1.5 bg-slate-50 hover:bg-brand-50 text-slate-400 hover:text-brand-600 rounded-lg transition-all"
                />
                <EmailCopyButton
                  email={person.email_address}
                  onCopy={handleCopySuccess}
                  size={12}
                  className="p-1.5 bg-slate-50 hover:bg-brand-50 text-slate-400 hover:text-brand-600 rounded-lg transition-all"
                />
                <PhoneCopyButton
                  phone={person.direct_dial}
                  onCopy={handleCopySuccess}
                  size={12}
                  className="p-1.5 bg-slate-50 hover:bg-brand-50 text-slate-400 hover:text-brand-600 rounded-lg transition-all"
                />
                <WebsiteButton
                  url={person.website}
                  size={12}
                  className="p-1.5 bg-slate-50 hover:bg-brand-50 text-slate-400 hover:text-brand-600 rounded-lg transition-all"
                />
              </div>
            </div>
          </div>
        );

      case "company_name":
        return (
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-bold text-slate-900 truncate">
              {person.company_name || "—"}
            </span>
            {person.company_website && (
              <span className="text-[10px] text-slate-400 font-medium truncate lowercase">
                {person.company_website.replace(/^https?:\/\/(www\.)?/, "")}
              </span>
            )}
          </div>
        );

      case "job_title":
        return (
          <span className="text-sm font-medium text-slate-600 truncate block">
            {person.job_title || "—"}
          </span>
        );

      case "location":
        return (
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium text-slate-700 truncate block">
              {[person.city, person.state].filter(Boolean).join(", ") || "—"}
            </span>
            {person.country && (
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                {person.country}
              </span>
            )}
          </div>
        );

      case "experience":
        return (
          <span className="text-sm font-bold text-brand-600 bg-brand-50 px-2 py-1 rounded-lg">
            {expandedPersonData?.experience || "—"}
          </span>
        );

      case "years_in_current_role":
        return (
          <span className="text-sm font-medium text-slate-600">
            {expandedPersonData?.years_in_current_role || "—"}
          </span>
        );

      case "linkedin_connections":
        return (
          <span className="text-sm font-bold text-slate-900">
            {expandedPersonData?.linkedin_connections?.toLocaleString() || "—"}
          </span>
        );

      case "email_status":
        const status = expandedPersonData?.email_status || "unknown";
        return (
          <div className="flex items-center justify-center">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                status === "verified"
                  ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                  : status === "invalid"
                    ? "bg-rose-50 text-rose-600 border border-rose-100"
                    : "bg-slate-50 text-slate-500 border border-slate-100"
              }`}
            >
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  status === "verified"
                    ? "bg-emerald-500"
                    : status === "invalid"
                      ? "bg-rose-500"
                      : "bg-slate-400"
                }`}
              />
              {status}
            </span>
          </div>
        );

      default:
        // Generic fallback for previous company/role columns
        const val = expandedPersonData?.[columnKey];
        return (
          <span className="text-sm text-slate-600 truncate block">
            {val || "—"}
          </span>
        );
    }
  };

  return (
    <div className="flex flex-col h-full min-h-0 bg-gradient-to-br from-slate-50 to-indigo-50/20 overflow-hidden">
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
        onToggleColumn={() => {}}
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
      <div className="flex flex-1 min-h-0 overflow-hidden">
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
          <div className="flex-1 bg-surface-1 p-1.5">
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-card h-full flex flex-col min-h-0 overflow-hidden relative">
              {searchResults.length > 0 && (
                <div className="flex-1 flex flex-col min-h-0">
                  <ScrollableTable
                    selectedCount={selectedPeople.size}
                    totalCount={pagination.total}
                    onSelectAll={handleSelectAll}
                    allSelected={
                      selectAllAcross ||
                      (pagination.total > 0 &&
                        selectedPeople.size === pagination.total)
                    }
                    onClearSelection={handleClearSelection}
                    onSaveSelected={handleSaveSelected}
                    onClearAllFilters={handleClearAll}
                    onExportSelected={handleExportSelected}
                    onShowColumnModal={handleShowColumnModal}
                    selectAllAcross={selectAllAcross}
                    selectAllLimit={selectAllLimit}
                    paginationObj={pagination}
                  >
                    <div className="relative">
                      <div
                        className="overflow-x-auto"
                        style={{
                          maxHeight: "calc(100vh - 200px)",
                          overflowY: "auto",
                        }}
                      >
                        <table className="w-full min-w-max border-collapse">
                          <thead>
                            <tr className="bg-slate-50/80 sticky top-0 z-30 backdrop-blur-sm border-b border-slate-200">
                              {/* Checkbox column - FIXED */}
                              <th className="px-4 py-3.5 text-center text-[10px] font-bold text-slate-500 uppercase tracking-widest border-r border-slate-100 min-w-[50px] whitespace-nowrap bg-slate-50/80 sticky left-0 z-40">
                                <div className="flex justify-center">
                                  <input
                                    type="checkbox"
                                    checked={isCurrentPageFullySelected}
                                    onChange={handleSelectPage}
                                    className="checkbox-base"
                                  />
                                </div>
                              </th>

                              {/* Contact info column - FIXED like CompanyOverview */}
                              <th className="px-5 py-3.5 text-left text-[10px] font-bold text-slate-500 uppercase tracking-widest border-r border-slate-100 min-w-[200px] whitespace-nowrap bg-slate-50/80 sticky left-[50px] z-40">
                                Professional Overview
                              </th>

                              {allColumns
                                .filter(
                                  (column) =>
                                    visibleColumns.includes(column.key) &&
                                    column.key !== "contact_info",
                                )
                                .map((column) => (
                                  <th
                                    key={column.key}
                                    className={`${getColumnClass(column.key)} border-b border-slate-200 py-3.5 text-[10px] font-bold tracking-widest text-slate-500 uppercase`}
                                  >
                                    {column.label}
                                  </th>
                                ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 bg-white">
                            {searchResults.map((person) => (
                              <tr
                                key={person.id}
                                className={`group hover:bg-slate-50/80 transition-all duration-200 ${
                                  selectedPeople.has(person.id)
                                    ? "bg-brand-50/30"
                                    : "bg-white"
                                } border-b border-slate-100 last:border-b-0`}
                              >
                                {/* Checkbox cell - FIXED */}
                                <td className="px-4 py-4 border-r border-slate-100 whitespace-nowrap text-center bg-inherit sticky left-0 z-10 transition-colors group-hover:bg-slate-50/80">
                                  <input
                                    type="checkbox"
                                    checked={selectedPeople.has(person.id)}
                                    onChange={() =>
                                      handleSelectPerson(person.id)
                                    }
                                    className="checkbox-base"
                                  />
                                </td>

                                {/* Contact info cell - FIXED like CompanyOverview */}
                                <td className="px-5 py-4 border-r border-slate-100 min-w-[200px] bg-inherit sticky left-[50px] z-10 transition-colors group-hover:bg-slate-50/80 shadow-[2px_0_4px_rgba(0,0,0,0.02)]">
                                  {getPersonData(person, "contact_info")}
                                </td>
                                {allColumns
                                  .filter(
                                    (column) =>
                                      visibleColumns.includes(column.key) &&
                                      column.key !== "contact_info",
                                  )
                                  .map((column) => (
                                    <td
                                      key={column.key}
                                      className={`${getRowCellClass(column.key)} border-b border-slate-200`}
                                    >
                                      {getPersonData(person, column.key)}
                                    </td>
                                  ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </ScrollableTable>
                </div>
              )}

              {pagination.total > 0 && (
                <div className="flex flex-col sm:flex-row items-center justify-between bg-white px-5 py-4 border-t border-slate-200 shadow-[0_-4px_12px_rgba(0,0,0,0.02)] shrink-0 z-40">
                  <div className="text-[11px] text-slate-500 font-bold uppercase tracking-widest">
                    Showing{" "}
                    <span className="text-slate-900 font-extrabold">
                      {(pagination.page - 1) * pagination.limit + 1}–
                      {Math.min(
                        pagination.page * pagination.limit,
                        pagination.total,
                      )}
                    </span>
                    <span className="mx-1 text-slate-300">/</span>
                    <span className="text-slate-900 font-extrabold">
                      {pagination.total.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handlePageChange(pagination.page - 1)}
                        disabled={pagination.page <= 1}
                        className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                      >
                        <ChevronLeft size={18} />
                      </button>

                      <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50/50 border border-slate-200 rounded-xl">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                          Page
                        </span>
                        <input
                          type="number"
                          min={1}
                          max={pagination.totalPages || 1}
                          value={pageInput}
                          onChange={handlePageInputChange}
                          onKeyDown={(e) =>
                            e.key === "Enter" && handleGoToPage()
                          }
                          className="w-12 bg-transparent text-center text-xs font-black text-slate-900 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                          of {pagination.totalPages || 1}
                        </span>
                      </div>

                      <button
                        onClick={() => handlePageChange(pagination.page + 1)}
                        disabled={pagination.page >= pagination.totalPages}
                        className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>

                    <div className="w-px h-6 bg-slate-200 mx-1 hidden sm:block"></div>

                    <div className="hidden sm:flex items-center gap-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">
                        Per page
                      </span>
                      <select
                        className="text-xs font-bold text-slate-900 bg-transparent border-none focus:ring-0 cursor-pointer"
                        value={pagination.limit}
                        onChange={(e) => {
                          const newLimit = parseInt(e.target.value);
                          setPagination((prev) => ({
                            ...prev,
                            limit: newLimit,
                            page: 1,
                          }));
                          setPageInput("1");
                          handleSearch(filters, 1, newLimit);
                        }}
                      >
                        {[25, 50, 100].map((val) => (
                          <option key={val} value={val}>
                            {val}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Empty States - Now properly centered */}
              {searchResults.length === 0 && !isSearching && hasSearched && (
                <div className="flex-1 flex items-center justify-center p-12 animate-in fade-in zoom-in duration-500">
                  <div className="text-center max-w-sm">
                    <div className="w-24 h-24 bg-white border border-slate-100 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-elevated relative overflow-hidden group">
                      <div className="absolute inset-0 bg-brand-50/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <Search
                        size={32}
                        strokeWidth={2.5}
                        className="text-brand-500 relative z-10 group-hover:scale-110 transition-transform"
                      />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 mb-2">
                      No matches found
                    </h3>
                    <p className="text-slate-500 text-sm font-medium mb-8 leading-relaxed">
                      We couldn't find any professionals matching your current
                      filters. Try broadening your criteria or resetting
                      filters.
                    </p>
                    <button
                      onClick={handleClearAll}
                      className="px-8 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-900/10 flex items-center gap-2 mx-auto"
                    >
                      <RotateCcw size={14} />
                      Reset Intelligence
                    </button>
                  </div>
                </div>
              )}

              {isSearching && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/60 backdrop-blur-[2px] p-12">
                  <div className="text-center">
                    <div className="relative w-32 h-32 mx-auto mb-8">
                      <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                      <div className="absolute inset-0 border-4 border-brand-500 rounded-full border-t-transparent animate-spin"></div>
                      <div className="absolute inset-4 bg-slate-900 rounded-full flex items-center justify-center shadow-elevated animate-pulse2">
                        <Users size={32} className="text-white" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 mb-2">
                      Scanning Network...
                    </h3>
                    <p className="text-slate-400 text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                      Processing Global Database
                      <span className="flex gap-1">
                        <span className="w-1 h-1 bg-brand-500 rounded-full animate-bounce"></span>
                        <span className="w-1 h-1 bg-brand-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                        <span className="w-1 h-1 bg-brand-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                      </span>
                    </p>
                  </div>
                </div>
              )}

              {searchResults.length === 0 && !isSearching && !hasSearched && (
                <div className="flex-1 flex items-center justify-center p-8 bg-slate-50/30 overflow-y-auto">
                  <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center animate-in fade-in slide-up duration-700">
                    {/* Left: Main Call to Action */}
                    <div className="text-left space-y-8">
                      <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 text-brand-600 rounded-full text-[10px] font-bold uppercase tracking-widest border border-brand-100 animate-pulse2">
                          <Users size={12} />
                          Targeted Pro Prospecting
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-black text-slate-900 leading-tight tracking-tight">
                          Find your next <br />
                          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-600">
                            Perfect Prospect
                          </span>
                        </h2>
                        <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-md">
                          Access our elite database of 50M+ professionals with
                          precision filtering and verified contact intelligence.
                        </p>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="flex flex-col gap-3">
                          <div className="w-14 h-14 bg-white border border-slate-200 rounded-2xl flex items-center justify-center shadow-elevated group hover:scale-110 transition-all duration-300">
                            <Filter
                              size={24}
                              className="text-brand-500 group-hover:rotate-12 transition-transform"
                            />
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-xs font-bold text-slate-800 block">
                              Precision Control
                            </span>
                            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-tight">
                              Select Filters
                            </span>
                          </div>
                        </div>

                        <div className="w-12 h-[1px] bg-slate-200 mt-[-24px]"></div>

                        <div className="flex flex-col gap-3">
                          <div className="w-14 h-14 bg-white border border-slate-200 rounded-2xl flex items-center justify-center shadow-elevated group hover:scale-110 transition-all duration-300">
                            <CheckCircle
                              size={24}
                              className="text-brand-500 group-hover:scale-110 transition-transform"
                            />
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-xs font-bold text-slate-800 block">
                              Instant Results
                            </span>
                            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-tight">
                              Extract Leads
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4">
                        <div className="p-4 bg-white/60 backdrop-blur-md rounded-2xl border border-white/80 shadow-sm inline-flex items-center gap-3">
                          <div className="flex -space-x-2">
                            {[1, 2, 3].map((i) => (
                              <div
                                key={i}
                                className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden"
                              >
                                <img
                                  src={`https://i.pravatar.cc/100?u=${i + 10}`}
                                  alt="User"
                                />
                              </div>
                            ))}
                          </div>
                          <span className="text-xs font-bold text-slate-600 tracking-tight">
                            Trusted by 10,000+ sales teams
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Quick Start Guide Card */}
                    <div className="relative">
                      <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-indigo-600 rounded-[2.5rem] blur opacity-10 animate-glow-pulse"></div>
                      <div className="relative bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-2xl space-y-8">
                        <div>
                          <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                            <Info size={18} className="text-brand-500" />
                            Pro Search Tips
                          </h3>
                        </div>

                        <div className="space-y-6">
                          <div className="flex gap-4 group cursor-default">
                            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0 group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">
                              <Search size={18} />
                            </div>
                            <div className="space-y-1">
                              <h4 className="text-[13px] font-bold text-slate-800">
                                Use Bulk Filters
                              </h4>
                              <p className="text-xs text-slate-500 leading-relaxed">
                                Paste lists of job titles or company names to
                                target hundreds of prospects at once.
                              </p>
                            </div>
                          </div>

                          <div className="flex gap-4 group cursor-default">
                            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0 group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">
                              <Filter size={18} />
                            </div>
                            <div className="space-y-1">
                              <h4 className="text-[13px] font-bold text-slate-800">
                                Exclude Competitors
                              </h4>
                              <p className="text-xs text-slate-500 leading-relaxed">
                                Switch to "Exclude" mode to remove specific
                                cities or companies from your results.
                              </p>
                            </div>
                          </div>

                          <div className="flex gap-4 group cursor-default">
                            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0 group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">
                              <SlidersHorizontal size={18} />
                            </div>
                            <div className="space-y-1">
                              <h4 className="text-[13px] font-bold text-slate-800">
                                Smart Connection Range
                              </h4>
                              <p className="text-xs text-slate-500 leading-relaxed">
                                Filter by LinkedIn connection counts to find
                                profiles with massive professional networks.
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-slate-100 mt-auto">
                          <div className="flex items-center justify-between">
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
                              Database Status
                            </div>
                            <div className="flex items-center gap-1.5">
                              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-tight">
                                Live & Syncing
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Floating Decorative Elements */}
                      <div className="absolute -top-6 -right-6 w-16 h-16 bg-brand-500/10 rounded-full blur-2xl animate-pulse"></div>
                      <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
                    </div>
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
