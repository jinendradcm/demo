import  { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  ChevronDown, 
  Building2, 
  Users, 
  Tag, 
  Database, 
  Map, 
  Globe2, 
  Shield,
  Link2,
  FileText,
  Filter,
  X,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Bookmark,
  Share2,
  Download,
  Menu,
  CheckCircle,
  Bookmark as BookmarkIcon,
  MapPin,
  BarChart2,
  Building,
  Calendar,
  Mail,
  Phone,
  Linkedin,
  Plus,
  Minus
} from 'lucide-react';


const EnhancedFilterDropdown = ({ 
  title, 
  options, 
  value, 
  onChange, 
  icon: Icon,
  color = "blue",
  isMulti = false,
  searchable = false,
  isOpen,
  onToggle,
  dropdownId
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);
  
  const colorSchemes = {
    blue: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      text: "text-blue-700",
      hover: "hover:bg-blue-100",
      active: "bg-blue-100",
      checkbox: "border-blue-500 text-blue-600"
    },
    green: {
      bg: "bg-green-50",
      border: "border-green-200",
      text: "text-green-700",
      hover: "hover:bg-green-100",
      active: "bg-green-100",
      checkbox: "border-green-500 text-green-600"
    },
    purple: {
      bg: "bg-purple-50",
      border: "border-purple-200",
      text: "text-purple-700",
      hover: "hover:bg-purple-100",
      active: "bg-purple-100",
      checkbox: "border-purple-500 text-purple-600"
    },
    orange: {
      bg: "bg-orange-50",
      border: "border-orange-200",
      text: "text-orange-700",
      hover: "hover:bg-orange-100",
      active: "bg-orange-100",
      checkbox: "border-orange-500 text-orange-600"
    },
    cyan: {
      bg: "bg-cyan-50",
      border: "border-cyan-200",
      text: "text-cyan-700",
      hover: "hover:bg-cyan-100",
      active: "bg-cyan-100",
      checkbox: "border-cyan-500 text-cyan-600"
    }
  };

  const scheme = colorSchemes[color];
  
  const filteredOptions = options.filter(option =>
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOptionClick = (optionValue) => {
    if (isMulti) {
      const currentValues = value || [];
      const newValues = currentValues.includes(optionValue)
        ? currentValues.filter(v => v !== optionValue)
        : [...currentValues, optionValue];
      onChange(newValues);
    } else {
      onChange(optionValue);
      onToggle(dropdownId, false);
      setSearchTerm('');
    }
  };

  const handleToggle = (e) => {
    e.stopPropagation();
    e.preventDefault();
    onToggle(dropdownId, !isOpen);
    if (!isOpen) {
      setSearchTerm('');
    }
  };

  const selectedLabel = isMulti 
    ? value?.length > 0 ? `${value.length} selected` : `All ${title}`
    : value || `All ${title}`;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) && isOpen) {
        onToggle(dropdownId, false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, dropdownId, onToggle]);

  return (
    <div className="space-y-2 relative" ref={dropdownRef}>
      <label className="text-xs font-semibold text-gray-700 flex items-center gap-2">
        <Icon size={14} className={scheme.text} />
        {title}
      </label>

      <div className="relative">
        <button
          onClick={handleToggle}
          className={`w-full flex items-center justify-between px-3 py-2.5 ${scheme.bg} border ${scheme.border} rounded-xl text-sm text-gray-700 hover:shadow-sm transition-all duration-200 ${
            isOpen ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
          }`}
        >
          <span className="truncate">{selectedLabel}</span>
          <ChevronDown 
            size={16} 
            className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {isOpen && (
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-80 overflow-hidden top-full">
            {searchable && (
              <div className="p-2 border-b border-gray-100 sticky top-0 bg-white z-10">
                <div className="relative">
                  <Search size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={`Search ${title}...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>
            )}
            
            <div className="max-h-64 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
              {filteredOptions.map((option, index) => {
                const isSelected = isMulti 
                  ? value?.includes(option)
                  : value === option;
                
                return (
                  <div
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOptionClick(option);
                    }}
                    className={`flex items-center gap-3 px-3 py-2 text-sm cursor-pointer transition-all duration-150 ${
                      isSelected 
                        ? `${scheme.active} ${scheme.text} font-medium`
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {isMulti && (
                      <div 
                        className={`flex items-center justify-center w-4 h-4 border rounded ${
                          isSelected 
                            ? `${scheme.checkbox} bg-current`
                            : 'border-gray-300'
                        }`}
                      >
                        {isSelected && <Check size={12} className="text-white" />}
                      </div>
                    )}
                    
                    <span className="flex-1">{option}</span>
                    
                    {!isMulti && isSelected && (
                      <CheckCircle size={14} className={scheme.text} />
                    )}
                  </div>
                );
              })}
            </div>

            {isMulti && (
              <div className="p-2 border-t border-gray-100 bg-gray-50 flex justify-between sticky bottom-0">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    onChange([]);
                    setSearchTerm('');
                  }}
                  className="text-xs text-gray-600 hover:text-gray-800 py-1 transition"
                >
                  Clear all
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    onToggle(dropdownId, false);
                  }}
                  className="text-xs text-blue-600 hover:text-blue-800 py-1 transition font-medium"
                >
                  Apply
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};


export default EnhancedFilterDropdown