import React, { useState, useEffect } from "react";
import {
  Search,
  Download,
  ChevronDown,
  Building2,
  Users,
  ChevronLeft,
  ChevronRight,
  FileText,
  RefreshCw,
  Filter,
  ChevronUp,
  ChevronsUpDown,
  MoreVertical,
  AlertCircle,
} from "lucide-react";
import ExportService from "../../services/exportService";

// ─── Skeleton Row ───
const SkeletonRow = () => (
  <tr>
    {[...Array(5)].map((_, i) => (
      <td key={i} className="px-4 py-3">
        <div
          className="skeleton h-4 rounded"
          style={{ width: `${60 + i * 10}%` }}
        />
      </td>
    ))}
  </tr>
);

// ─── Status Badge ───
const StatusBadge = ({ status }) => {
  const styles = {
    pending: "bg-slate-100 text-slate-600 border-slate-200",
    processing: "bg-amber-50 text-amber-700 border-amber-200 animate-pulse",
    completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
    failed: "bg-rose-50 text-rose-700 border-rose-200",
  };
  const label = status?.charAt(0).toUpperCase() + status?.slice(1) || "Unknown";
  return (
    <span
      className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${styles[status] || styles.pending}`}
    >
      {label}
    </span>
  );
};

// ─── Type Badge ───
const TypeBadge = ({ type }) => {
  const isCompany = type === "Company";
  return (
    <span className={`badge ${isCompany ? "badge-indigo" : "badge-emerald"}`}>
      {isCompany ? <Building2 size={11} /> : <Users size={11} />}
      {type}
    </span>
  );
};

// ─── Sort Icon ───
const SortIcon = ({ sortKey, sortConfig }) => {
  if (sortConfig.key !== sortKey)
    return <ChevronsUpDown size={13} className="text-slate-400" />;
  return sortConfig.direction === "asc" ? (
    <ChevronUp size={13} className="text-indigo-600" />
  ) : (
    <ChevronDown size={13} className="text-indigo-600" />
  );
};

// ─── Pagination ───
const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  indexOfFirst,
  indexOfLast,
  total,
}) => {
  const pages = [];
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, start + 4);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-3 border-t border-slate-200 gap-3">
      <p className="text-sm text-slate-500">
        Showing{" "}
        <span className="font-medium text-slate-700">
          {indexOfFirst + 1}–{Math.min(indexOfLast, total)}
        </span>{" "}
        of <span className="font-medium text-slate-700">{total}</span> results
      </p>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="btn btn-sm btn-secondary disabled:opacity-40 disabled:cursor-not-allowed px-2"
        >
          <ChevronLeft size={15} />
        </button>

        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`btn btn-sm min-w-[32px] ${
              p === currentPage
                ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-brand-sm"
                : "btn-secondary"
            }`}
          >
            {p}
          </button>
        ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="btn btn-sm btn-secondary disabled:opacity-40 disabled:cursor-not-allowed px-2"
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
};

// ─── Mobile Card ───
const MobileCard = ({ item, onDownload, loading }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="card p-4 mb-3">
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <FileText size={15} className="text-indigo-500 flex-shrink-0" />
            <span className="font-medium text-slate-900 text-sm truncate">
              {item.name}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <TypeBadge type={item.type} />
            <span className="text-xs text-slate-500">
              {item.records?.toLocaleString() || 0} records
            </span>
          </div>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="p-1 text-slate-400 hover:text-slate-600"
        >
          <MoreVertical size={16} />
        </button>
      </div>

      {open && (
        <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col gap-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Date:</span>
            <span className="text-slate-700">{item.lastModified}</span>
          </div>
          <button
            onClick={(e) => onDownload(item.id, e)}
            disabled={loading}
            className="btn btn-md btn-primary w-full disabled:opacity-50"
          >
            <Download size={14} /> Download CSV
          </button>
        </div>
      )}
    </div>
  );
};

// ─── Main Exports Component ───
const ExportTable = () => {
  const [exports, setExports] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [hasData, setHasData] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const itemsPerPage = 25;
  const [isMobile, setIsMobile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [sortConfig, setSortConfig] = useState({
    key: "lastModified",
    direction: "desc",
  });
  const [typeFilter, setTypeFilter] = useState("all");
  const [timeFilter, setTimeFilter] = useState("all");

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const fetchExports = async (page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const filters = {
        search: searchTerm,
        type: typeFilter,
        time: timeFilter,
      };
      const res = await ExportService.listExports(page, itemsPerPage, filters);

      // Handle both old and new response formats
      const data = res.data?.data || res.data || [];
      const pagination = res.data?.pagination || {};

      if (Array.isArray(data) && data.length > 0) {
        const transformed = data.map((exp) => ({
          id: exp.id || exp._id,
          name: exp.export_name || exp.name || "Untitled Export",
          type: exp.record_type === "companies" ? "Company" : "People",
          status: exp.status || "pending",
          total_records: exp.total_records || 0,
          processed_records: exp.processed_records || 0,
          lastModified: exp.created_at || "Unknown date",
          file: exp.file_path || exp.fileName || `export_${exp.id}.csv`,
          timestamp: exp.created_at
            ? new Date(exp.created_at).getTime()
            : Date.now(),
        }));
        setExports(transformed);
        setTotalPages(res.data?.totalPages || pagination.totalPages || 1);
        setTotalRecords(
          res.data?.total || pagination.total || transformed.length,
        );
        setHasData(true);
      } else {
        setExports([]);
        setHasData(false);
        setTotalPages(1);
        setTotalRecords(0);
      }
    } catch (err) {
      console.error("Error loading exports:", err);
      setError(err.message || "Failed to load exports.");
      setHasData(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExports(currentPage);
  }, [currentPage, retryCount, typeFilter, timeFilter]);

  // Handle search with debounce or just on enter if needed, but for now simple:
  useEffect(() => {
    const handler = setTimeout(() => {
      if (currentPage !== 1) setCurrentPage(1);
      else fetchExports(1);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const handleDownload = async (exportId, e) => {
    if (e) e.stopPropagation();
    try {
      setLoading(true);
      const blobResponse = await ExportService.downloadExport(exportId);
      const item = exports.find((ex) => ex.id === exportId);
      ExportService.handleFileDownload(
        blobResponse,
        item?.file || `export_${exportId}.csv`,
      );
    } catch (err) {
      console.error("Download failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const formatDate = (ds) => {
    if (!ds || ds === "Unknown date") return "—";
    try {
      const d = new Date(ds);
      return isNaN(d.getTime())
        ? ds
        : d.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          });
    } catch {
      return ds;
    }
  };

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const current = exports; // With server-side pagination, 'exports' is the current page

  const TH = ({ col, label }) => (
    <th
      onClick={() => handleSort(col)}
      className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap select-none"
    >
      <div className="flex items-center gap-1.5">
        {label}
        <SortIcon sortKey={col} sortConfig={sortConfig} />
      </div>
    </th>
  );

  // ─── States ───
  if (loading && exports.length === 0)
    return (
      <div className="p-6">
        <div className="card overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50">
            <div className="skeleton h-5 w-40 rounded" />
          </div>
          <table className="w-full">
            <tbody>
              {[...Array(8)].map((_, i) => (
                <SkeletonRow key={i} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="p-6 flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <AlertCircle size={24} className="text-rose-500" />
          </div>
          <h3 className="font-semibold text-slate-900 mb-1">
            Failed to load exports
          </h3>
          <p className="text-sm text-slate-500 mb-4 max-w-sm">{error}</p>
          <button
            onClick={() => setRetryCount((p) => p + 1)}
            className="btn btn-md btn-primary"
          >
            <RefreshCw size={15} /> Try Again
          </button>
        </div>
      </div>
    );

  if (!hasData && !loading)
    return (
      <div className="p-6 flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileText size={28} className="text-slate-400" />
          </div>
          <h3 className="font-semibold text-slate-900 mb-1">No exports yet</h3>
          <p className="text-sm text-slate-500 max-w-xs mx-auto">
            Generate your first export from Company Search or People Search.
          </p>
        </div>
      </div>
    );

  return (
    <div className="p-6 space-y-4">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Exports</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Download your exported lead data files
          </p>
        </div>
        <button
          onClick={() => setRetryCount((p) => p + 1)}
          className="btn btn-sm btn-secondary"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Filters + Search */}
      <div className="card">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4">
          {/* Search */}
          <div className="relative flex-1 max-w-xs">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search exports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-base pl-9"
            />
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Type Filter */}
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-slate-400" />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="input-base w-auto pr-8 cursor-pointer"
            >
              <option value="all">All Types</option>
              <option value="company">Company</option>
              <option value="people">People</option>
            </select>

            {/* Time Filter */}
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="input-base w-auto pr-8 cursor-pointer"
            >
              <option value="all">All Time</option>
              <option value="7days">Last 7 days</option>
              <option value="30days">Last 30 days</option>
              <option value="90days">Last 90 days</option>
            </select>

            {(typeFilter !== "all" || timeFilter !== "all" || searchTerm) && (
              <button
                onClick={() => {
                  setTypeFilter("all");
                  setTimeFilter("all");
                  setSearchTerm("");
                }}
                className="btn btn-sm btn-ghost text-rose-500 hover:bg-rose-50"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="px-4 py-2 border-t border-slate-100 bg-slate-50/60">
          <p className="text-xs text-slate-500">
            <span className="font-medium text-slate-700">{totalRecords}</span>{" "}
            export{totalRecords !== 1 && "s"} found
          </p>
        </div>

        {/* Mobile */}
        {isMobile ? (
          <div className="p-3">
            {current.map((item) => (
              <MobileCard
                key={item.id}
                item={item}
                onDownload={handleDownload}
                loading={loading}
              />
            ))}
            {current.length === 0 && (
              <div className="text-center py-12 text-slate-500 text-sm">
                No exports match your filters.
              </div>
            )}
          </div>
        ) : (
          /* Desktop Table */
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <TH col="name" label="Export Name" />
                  <TH col="type" label="Type" />
                  <TH col="records" label="Records" />
                  <TH col="lastModified" label="Date Created" />
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider w-32">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {current.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-16 text-center text-slate-400 text-sm"
                    >
                      No exports match your filters.
                    </td>
                  </tr>
                ) : (
                  current.map((item, idx) => (
                    <tr
                      key={item.id}
                      className={idx % 2 === 1 ? "bg-slate-50/40" : ""}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <FileText
                            size={15}
                            className="text-indigo-400 flex-shrink-0"
                          />
                          <span className="text-sm font-medium text-slate-900">
                            {item.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600 whitespace-nowrap">
                        <TypeBadge type={item.type} />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col">
                          <span className="font-mono text-sm text-slate-700 leading-none">
                            {item.status === "completed"
                              ? item.processed_records?.toLocaleString()
                              : `${item.processed_records?.toLocaleString() || 0} / ${item.total_records?.toLocaleString() || 0}`}
                          </span>
                          <div className="mt-1">
                            <StatusBadge status={item.status} />
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600">
                        {formatDate(item.lastModified)}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={(e) => handleDownload(item.id, e)}
                          disabled={loading}
                          className="btn btn-sm btn-primary disabled:opacity-50"
                        >
                          <Download size={13} /> Download
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalRecords > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            indexOfFirst={indexOfFirst}
            indexOfLast={indexOfLast}
            total={totalRecords}
          />
        )}
      </div>
    </div>
  );
};

export default ExportTable;
