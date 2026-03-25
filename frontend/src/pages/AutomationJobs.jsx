import React, { useState, useMemo } from "react";
import {
  Zap, Play, Pause, Square, Clock, Activity, CheckCircle2,
  AlertCircle, ChevronDown, ChevronUp, Plus, Settings, Info,
  Cpu, Database, RefreshCw, Terminal, Sparkles, Shield, Search as SearchIcon, Filter,
  ArrowUpRight, ListFilter
} from "lucide-react";
import LinkedInAutomationCard from "../components/LinkedInAutomationCard";

// ─── Automation Script Registry ───────────────────────────────────────────────
// To add a new automation script, add an entry to this array.
// Each entry has: id, name, description, category, component, status (static info)
const AUTOMATION_REGISTRY = [
  {
    id: "linkedin-company-update",
    name: "LinkedIn Company Data Update",
    description: "Scrapes live LinkedIn data for all companies using Playwright cluster. Updates employee counts, descriptions, and profile URLs.",
    category: "Data Enrichment",
    categoryColor: "bg-brand-50 text-brand-700 border-brand-100",
    icon: Database,
    iconBg: "bg-brand-50",
    iconColor: "text-brand-600",
    component: LinkedInAutomationCard,
    tags: ["LinkedIn", "Playwright", "Enrichment"],
  },
  // ── Future scripts go here ──
  // {
  //   id: "email-verifier",
  //   name: "Email Verification Job",
  //   description: "Verifies email addresses in bulk using SMTP and DNS lookups.",
  //   category: "Data Quality",
  //   categoryColor: "bg-emerald-50 text-emerald-700 border-emerald-100",
  //   icon: Mail,
  //   iconBg: "bg-emerald-50",
  //   iconColor: "text-emerald-600",
  //   component: EmailVerifierCard,
  //   tags: ["Email", "SMTP", "Validation"],
  // },
];

// ─── Script Card Shell (collapses/expands the detail component) ───────────────
const AutomationScriptShell = ({ script }) => {
  const [expanded, setExpanded] = useState(true);
  const Icon = script.icon;
  const DetailComponent = script.component;

  return (
    <div className={`overflow-hidden rounded-2xl transition-all duration-500 bg-white border ${
      expanded ? 'border-slate-200 shadow-xl scale-[1.01]' : 'border-slate-100 border-dashed hover:border-slate-300 hover:scale-[1.005]'
    }`}>
      {/* Script Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-5 px-8 py-6 text-left group"
      >
        <div className={`w-12 h-12 rounded-xl ${script.iconBg} flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
          <Icon size={20} className={script.iconColor} strokeWidth={2.5} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap mb-1">
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">{script.name}</h3>
            <span className={`inline-flex items-center px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${script.categoryColor}`}>
              <Zap size={10} className="mr-1.5" />
              {script.category}
            </span>
          </div>
          <p className="text-[13px] font-medium text-slate-400 leading-relaxed truncate max-w-4xl">{script.description}</p>
          <div className="flex items-center gap-3 mt-3 flex-wrap">
            {script.tags.map(tag => (
              <span key={tag} className="text-[10px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-lg uppercase tracking-widest">{tag}</span>
            ))}
          </div>
        </div>
        <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-slate-900 transition-all duration-300 ${expanded ? 'rotate-180 bg-slate-900 text-white' : ''}`}>
          <ChevronDown size={20} strokeWidth={2.5} />
        </div>
      </button>

      {/* Expandable Detail */}
      {expanded && (
        <div className="border-t border-slate-100 p-8 bg-slate-50/30 animate-in slide-in-from-top-4 duration-500">
          <DetailComponent />
        </div>
      )}
    </div>
  );
};

// ─── Coming Soon Placeholder Card ─────────────────────────────────────────────
const ComingSoonCard = () => (
  <div className="relative group overflow-hidden rounded-2xl border-2 border-dashed border-slate-200 p-10 flex flex-col items-center justify-center text-center gap-4 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all duration-300">
    <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
    <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center relative z-10 group-hover:scale-110 transition-transform duration-300">
      <Plus size={24} className="text-slate-300 group-hover:text-brand-500" strokeWidth={2.5} />
    </div>
    <div className="relative z-10">
      <p className="text-lg font-bold text-slate-900">Add Automation Script</p>
      <p className="text-xs font-medium text-slate-400 mt-1">Register new modules in the system registry pool</p>
    </div>
    <div className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
      Open Registry
    </div>
  </div>
);

// ─── Main Page ─────────────────────────────────────────────────────────────────
const AutomationJobs = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const cats = ["All", ...new Set(AUTOMATION_REGISTRY.map(s => s.category))];
    return cats;
  }, []);

  const filteredScripts = useMemo(() => {
    return AUTOMATION_REGISTRY.filter(script => {
      const matchesSearch = script.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           script.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || script.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-10 space-y-8 max-w-[1600px] mx-auto animate-in fade-in duration-700">

      {/* Page Header - Premium Light SaaS Aesthetic */}
      <div className="relative rounded-3xl overflow-hidden bg-white p-8 lg:p-10 shadow-sm border border-slate-200">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-sky-50/50 to-white opacity-100"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-500/5 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px]"></div>
        
        {/* Subtle Background Grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #6366f1 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
 
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="px-3 py-1 bg-brand-50 border border-brand-100 rounded-full">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-pulse"></div>
                  <p className="text-brand-600 text-[10px] font-black uppercase tracking-[0.2em]">Super Admin Console</p>
                </div>
              </div>
            </div>
            <h1 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mb-4">
              Automation <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-600">Jobs Center</span>
            </h1>
            <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-xl">
              Centralized orchestration for automated background tasks. Scale concurrency, 
              monitor system telemetry, and manage the complete lifecycle of scraping and enrichment modules.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="bg-white/80 backdrop-blur-md border border-slate-200 p-5 rounded-2xl flex flex-col gap-2 min-w-[150px] shadow-sm">
              <div className="flex items-center gap-2 text-slate-400">
                <Shield size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest">Status</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.3)]"></div>
                <span className="text-lg font-black text-slate-900 uppercase tracking-tighter">Secured</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metric Cards Removed as requested */}

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm">
        <div className="relative flex-1 w-full max-w-xl">
          <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search automation modules..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-16 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-[13px] font-bold text-slate-900 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex items-center bg-slate-50 p-1.5 rounded-2xl border border-slate-200">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat 
                    ? 'bg-slate-900 text-white shadow-lg' 
                    : 'text-slate-500 hover:text-slate-900 hover:bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Registry Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">System Registry</h2>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">
              Found {filteredScripts.length} matching automation scripts
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {filteredScripts.map((script) => (
            <AutomationScriptShell key={script.id} script={script} />
          ))}
          {filteredScripts.length === 0 && (
            <div className="p-20 bg-white rounded-[3rem] border-2 border-dashed border-slate-200 text-center animate-in fade-in zoom-in">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-400">
                <SearchIcon size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No scripts matching your selection</h3>
              <p className="text-slate-500 text-sm font-medium mb-8">Try adjusting your search terms or filters.</p>
              <button 
                onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
                className="px-8 py-3.5 bg-slate-900 text-white rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-900/10"
              >
                Reset Search
              </button>
            </div>
          )}
          <ComingSoonCard />
        </div>
      </div>

      {/* High-End System Sync Notice */}
      <div className="relative overflow-hidden rounded-2xl bg-indigo-50 border border-indigo-100 p-8">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl rounded-full"></div>
        <div className="flex items-start gap-6 relative z-10">
          <div className="p-4 bg-white border border-indigo-200 rounded-xl shadow-sm">
            <Terminal size={20} className="text-indigo-600" />
          </div>
          <div className="max-w-4xl">
            <h4 className="text-base font-bold text-slate-900 mb-2 pt-1 uppercase tracking-tight">System Intelligence Notice</h4>
            <p className="text-slate-500 text-xs font-medium leading-relaxed">
              Automation scripts share critical server compute resources. Modifying concurrency clusters for high-traffic jobs directly affects 
              memory allocation and CPU scheduling. Ensure you monitor the telemetry gauges before applying drastic shifts in processing load.
            </p>
            <div className="flex gap-3 mt-5">
              <div className="flex items-center gap-2 text-[9px] font-black uppercase text-indigo-600 tracking-widest bg-white px-3 py-1.5 rounded-lg border border-indigo-100">
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                Shared State Engine
              </div>
              <div className="flex items-center gap-2 text-[9px] font-black uppercase text-purple-600 tracking-widest bg-white px-3 py-1.5 rounded-lg border border-purple-100">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                Real-time Syncing
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutomationJobs;
