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


// Scrollable Table Component
const ScrollableTable = ({ 
  children, 
  onScrollLeft, 
  onScrollRight, 
  canScrollLeft, 
  canScrollRight,
  selectedCount,
  totalCount,
  onSelectAll,
  allSelected,
  onClearSelection,
  onSaveSelected,
  onExportSelected,
  onToggleColumn,
  visibleColumns,
  availableColumns
}) => {
  return (
    <div className="relative">
      {selectedCount > 0 && (
        <div className="absolute top-0 left-0 right-0 bg-blue-50 border border-blue-200 rounded-t-lg p-3 z-30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <span className="text-blue-700 font-medium">
              {selectedCount} of {totalCount} selected
            </span>
            <button
              onClick={onClearSelection}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Clear selection
            </button>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button 
              onClick={onSaveSelected}
              className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
            >
              <BookmarkIcon size={14} />
              Save Selected
            </button>
            <button 
              onClick={onExportSelected}
              className="px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition flex items-center gap-2"
            >
              <Download size={14} />
              Export Selected
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Results</h3>
        <ColumnSelector 
          visibleColumns={visibleColumns}
          onToggleColumn={onToggleColumn}
          availableColumns={availableColumns}
        />
      </div>

      {canScrollLeft && (
        <button
          onClick={onScrollLeft}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white border border-gray-300 rounded-full p-2 shadow-lg hover:bg-gray-50 transition-all hidden lg:block"
          style={{ top: selectedCount > 0 ? 'calc(50% + 40px)' : '50%' }}
        >
          <ChevronLeft size={16} className="text-gray-600" />
        </button>
      )}
      
      {canScrollRight && (
        <button
          onClick={onScrollRight}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white border border-gray-300 rounded-full p-2 shadow-lg hover:bg-gray-50 transition-all hidden lg:block"
          style={{ top: selectedCount > 0 ? 'calc(50% + 40px)' : '50%' }}
        >
          <ChevronRight size={16} className="text-gray-600" />
        </button>
      )}
      
      <div 
        className={`overflow-x-auto scrollbar-hide ${selectedCount > 0 ? 'pt-16' : ''}`}
        style={{ marginTop: selectedCount > 0 ? '0' : '0' }}
      >
        {children}
      </div>
    </div>
  );
};


export default ScrollableTable