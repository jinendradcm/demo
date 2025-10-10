// Column Selector Component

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

const ColumnSelector = ({ visibleColumns, onToggleColumn, availableColumns }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium text-gray-700"
      >
        <Plus size={16} />
        Columns
        <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
          <div className="p-3 border-b border-gray-200">
            <h4 className="font-semibold text-gray-900">Select Columns</h4>
          </div>
          <div className="p-2 space-y-1">
            {availableColumns.map((column) => (
              <label key={column.key} className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded cursor-pointer">
                <input
                  type="checkbox"
                  checked={visibleColumns.includes(column.key)}
                  onChange={() => onToggleColumn(column.key)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="text-sm text-gray-700 flex-1">{column.label}</span>
              </label>
            ))}
          </div>
          <div className="p-3 border-t border-gray-200 bg-gray-50">
            <button
              onClick={() => setIsOpen(false)}
              className="w-full px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ColumnSelector