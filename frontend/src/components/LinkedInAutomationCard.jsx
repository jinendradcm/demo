import React, { useState, useEffect, useCallback } from "react";
import { 
  Play, 
  Square, 
  Pause, 
  Settings, 
  Activity, 
  Cpu, 
  Database, 
  RefreshCw, 
  AlertCircle,
  CheckCircle2,
  Clock,
  Terminal,
  Zap,
  Layout,
  Sparkles,
  ChevronDown
} from "lucide-react";
import { superAdminService } from "../services/superAdmin";

const LinkedInAutomationCard = () => {
  const [job, setJob] = useState(null);
  const [logs, setLogs] = useState([]);
  const [resources, setResources] = useState({ cpu: 0, memory: 0, suggestion: 12 });
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [concurrency, setConcurrency] = useState(12);
  const [showLogs, setShowLogs] = useState(false);

  const fetchStatus = useCallback(async () => {
    try {
      const [jobData, resourceData] = await Promise.all([
        superAdminService.getAutomationJob(),
        superAdminService.getResourceUsage()
      ]);
      setJob(jobData.data);
      setResources(resourceData.data);
      if (jobData.data) setConcurrency(jobData.data.concurrency);
    } catch (err) {
      console.error("Failed to fetch status:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchLogs = useCallback(async () => {
    try {
      const response = await superAdminService.getAutomationLogs();
      setLogs(response.data);
    } catch (err) {
      console.error("Failed to fetch logs:", err);
    }
  }, []);

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(() => {
      fetchStatus();
      if (showLogs) fetchLogs();
    }, 5000);
    return () => clearInterval(interval);
  }, [fetchStatus, fetchLogs, showLogs]);

  const handleAction = async (action) => {
    setActionLoading(true);
    try {
      if (action === "start") await superAdminService.startAutomationJob();
      if (action === "stop") await superAdminService.stopAutomationJob();
      if (action === "pause") await superAdminService.pauseAutomationJob();
      await fetchStatus();
    } catch (err) {
      alert("Failed to perform action: " + err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleConcurrencyChange = async (val) => {
    setConcurrency(val);
    try {
      await superAdminService.updateConcurrency(val);
    } catch (err) {
      console.error("Failed to update concurrency:", err);
    }
  };

  if (loading) return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-pulse">
      <div className="h-40 bg-gray-50 rounded-xl"></div>
    </div>
  );

  const statusColors = {
    running: "from-brand-500 to-indigo-600 shadow-[0_20px_40px_-15px_rgba(99,102,241,0.5)]",
    idle: "from-slate-700 to-slate-800 shadow-slate-900/20",
    paused: "from-amber-400 to-orange-500 shadow-orange-900/20",
    stopped: "from-rose-500 to-red-600 shadow-rose-900/20",
    failed: "from-rose-600 to-rose-800 shadow-rose-900/40",
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-700">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 relative overflow-hidden group">
        {/* Decorative background pulse */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/5 rounded-full blur-[100px] -mr-48 -mt-48 animate-pulse"></div>
        
        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-8">
            <div className="flex items-center gap-5">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${statusColors[job?.status || 'idle']} flex items-center justify-center text-white shadow-lg transform group-hover:rotate-3 transition-transform duration-500`}>
                <Database size={28} strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tighter mb-1">LinkedIn Processor</h3>
                <div className="flex items-center gap-3">
                  <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border transition-colors ${
                    job?.status === 'running' ? 'bg-brand-50 text-brand-600 border-brand-200' : 'bg-slate-100 text-slate-500 border-slate-200'
                  }`}>
                    <div className="flex items-center gap-1.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${job?.status === 'running' ? 'bg-brand-500 animate-pulse' : 'bg-slate-400'}`}></div>
                      {job?.status || 'idle'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                    <Clock size={12} className="text-slate-300" />
                    Last Trace: {job?.last_run_at ? new Date(job.last_run_at).toLocaleTimeString() : 'N/A'}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {job?.status !== "running" ? (
                <button
                  onClick={() => handleAction("start")}
                  disabled={actionLoading}
                  className="group/btn relative px-8 py-3.5 bg-brand-500 text-white rounded-xl hover:bg-brand-600 shadow-lg shadow-brand-500/20 transition-all duration-300 font-black text-[10px] uppercase tracking-widest active:scale-95 disabled:opacity-50 overflow-hidden"
                >
                  <div className="relative z-10 flex items-center gap-2">
                    <Play size={16} fill="currentColor" strokeWidth={0} />
                    {job?.status === "paused" ? "Resume Engine" : "Ignite Engine"}
                  </div>
                </button>
              ) : (
                <div className="flex gap-3">
                  <button
                    onClick={() => handleAction("pause")}
                    disabled={actionLoading}
                    className="flex items-center gap-2 px-6 py-3.5 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 border border-slate-200 transition-all duration-300 font-black text-[10px] uppercase tracking-widest active:scale-95 disabled:opacity-50"
                  >
                    <Pause size={14} fill="currentColor" strokeWidth={0} />
                    Standby
                  </button>
                  <button
                    onClick={() => handleAction("stop")}
                    disabled={actionLoading}
                    className="flex items-center gap-2 px-6 py-3.5 bg-rose-50 text-rose-600 border border-rose-100 rounded-xl hover:bg-rose-100 transition-all duration-300 font-black text-[10px] uppercase tracking-widest active:scale-95 disabled:opacity-50"
                  >
                    <Square size={14} fill="currentColor" strokeWidth={0} />
                    Kill Job
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Progress Telemetry */}
          <div className="bg-slate-50 rounded-2xl p-6 mb-8 border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-5 text-brand-500">
              <Zap size={100} strokeWidth={1} />
            </div>
            
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600">
                  <Activity size={16} />
                </div>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Processing Velocity</span>
              </div>
              <span className="text-xl font-black text-slate-900 tracking-tighter">{job?.progress || 0}%</span>
            </div>
            
            <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden relative z-10">
              <div 
                className="h-full bg-gradient-to-r from-brand-500 to-indigo-500 transition-all duration-1000 ease-out"
                style={{ width: `${job?.progress || 0}%` }}
              >
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 relative z-10">
              {[
                { label: "Successful", val: job?.processed_records || 0, color: "text-emerald-600", bg: "bg-emerald-50" },
                { label: "Anomalies", val: job?.error_records || 0, color: "text-rose-600", bg: "bg-rose-50" },
                { label: "Dataset Pool", val: job?.total_records || 0, color: "text-slate-600", bg: "bg-white border border-slate-100" }
              ].map((stat, i) => (
                <div key={i} className={`${stat.bg} p-5 rounded-xl flex flex-col items-center shadow-sm`}>
                  <div className="text-[9px] text-slate-400 uppercase font-black tracking-widest mb-1.5">{stat.label}</div>
                  <div className={`text-xl font-black ${stat.color} tracking-tighter`}>{stat.val.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Cluster Configuration */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 relative group shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-brand-50 text-brand-600 rounded-xl border border-brand-100 group-hover:scale-110 transition-transform">
                  <Cpu size={18} />
                </div>
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">Cluster Scaling</h4>
              </div>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-3">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Max Concurrent Clusters</label>
                    <span className="text-base font-black text-brand-600">{concurrency}</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="50" 
                    value={concurrency}
                    onChange={(e) => setConcurrency(parseInt(e.target.value))}
                    onMouseUp={() => handleConcurrencyChange(concurrency)}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-500 hover:accent-brand-400 transition-all"
                  />
                </div>

                <div className="p-5 bg-brand-50 rounded-xl border border-brand-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 text-brand-500">
                    <Sparkles size={32} />
                  </div>
                  <div className="flex items-start gap-3 relative z-10">
                    <Zap className="text-brand-500 mt-0.5 shrink-0" size={16} />
                    <div>
                      <p className="text-[9px] font-black text-brand-600 uppercase tracking-widest mb-1.5">Optimal Recommendation</p>
                      <p className="text-xs font-medium text-slate-500 leading-relaxed mb-4">
                        System state suggests <span className="text-slate-900 font-bold underline decoration-brand-400 underline-offset-4">{resources.suggestion} clusters</span> for peak efficiency.
                      </p>
                      <button 
                        onClick={() => handleConcurrencyChange(resources.suggestion)}
                        className="text-[9px] font-black text-white bg-brand-500 px-5 py-2.5 rounded-xl hover:bg-brand-600 uppercase tracking-widest transition-all active:scale-95 shadow-md shadow-brand-500/10"
                      >
                        Auto-Scale Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Health Console */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5 text-indigo-500">
                <Activity size={80} strokeWidth={1} />
              </div>
              
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 bg-indigo-50 rounded-xl border border-indigo-100 flex items-center justify-center">
                  <Activity size={18} className="text-indigo-600" />
                </div>
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">Telemetry Monitor</h4>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="relative">
                  <div className="flex items-center gap-2 mb-3 text-slate-400 uppercase text-[9px] font-black tracking-widest">
                    <Cpu size={12} className="text-brand-500" />
                    Compute
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="text-3xl font-black text-slate-900 tracking-tighter">{resources.cpu}%</div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-500" style={{ width: `${resources.cpu}%` }}></div>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <div className="flex items-center gap-2 mb-3 text-slate-400 uppercase text-[9px] font-black tracking-widest">
                    <Settings size={12} className="text-purple-500" />
                    Memory
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="text-3xl font-black text-slate-900 tracking-tighter">{resources.memory}%</div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500" style={{ width: `${resources.memory}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex items-center gap-2.5 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="w-2 h-2 bg-brand-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(99,102,241,0.3)]"></div>
                <span className="text-[10px] font-black text-brand-600 uppercase tracking-widest">Live Engine Feed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Terminal Interface */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <button 
          onClick={() => {
            setShowLogs(!showLogs);
            if (!showLogs) fetchLogs();
          }}
          className="w-full flex items-center justify-between px-8 py-6 hover:bg-slate-50 transition-all duration-300 group"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:text-slate-900 transition-colors">
              <Terminal size={20} />
            </div>
            <div className="text-left">
              <h4 className="text-base font-bold text-slate-900 tracking-tight">System Event Stream</h4>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Live production telemetry</p>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-lg">{logs.length} Frames</span>
            <div className={`w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:text-slate-900 transition-all duration-500 ${showLogs ? 'rotate-180 bg-brand-500 text-white' : ''}`}>
              <ChevronDown size={16} strokeWidth={2.5} />
            </div>
          </div>
        </button>

        {showLogs && (
          <div className="border-t border-slate-100 p-6 bg-slate-50/50 animate-in slide-in-from-top-2 duration-500">
            <div className="bg-white rounded-xl p-6 font-mono text-[10px] overflow-y-auto max-h-[400px] custom-scrollbar text-slate-600 border border-slate-200 shadow-inner">
              {logs.length > 0 ? logs.map((log) => (
                <div key={log.id} className="mb-3 flex gap-4 hover:bg-slate-50 p-2 rounded-lg transition-all group/log">
                  <span className="text-slate-400 font-bold tracking-tighter shrink-0 pt-0.5 mt-0.5">[{new Date(log.createdAt || log.created_at).toLocaleTimeString()}]</span>
                  <div className="flex-1">
                    <span className={`inline-block px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-widest mb-1.5 mr-2 border ${
                      log.level === 'error' ? 'bg-rose-50 text-rose-600 border-rose-100' : 
                      log.level === 'success' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                      log.level === 'warning' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-slate-100 text-slate-500 border-slate-200'
                    }`}>
                      {log.level}
                    </span>
                    <span className="text-xs font-medium leading-relaxed break-words group-hover/log:text-slate-900 transition-colors uppercase">{log.message}</span>
                  </div>
                </div>
              )) : (
                <div className="text-center py-16 text-slate-400">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-100">
                    <Activity size={32} className="opacity-20 text-slate-900" />
                  </div>
                  <p className="font-bold uppercase tracking-widest text-[10px]">Awaiting system signals...</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LinkedInAutomationCard;
