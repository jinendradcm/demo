import React from 'react';
import {
  Building2, Users, Download, Search, List,
  ArrowRight, Target, Zap, TrendingUp, Shield,
  Database, Bookmark, BarChart3, Activity
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const StatCard = ({ metric, label, description, color }) => (
  <div className="card p-5 flex flex-col gap-1 card-hover">
    <div className={`text-2xl font-bold ${color}`}>{metric}</div>
    <div className="text-sm font-semibold text-slate-700">{label}</div>
    <div className="text-xs text-slate-500">{description}</div>
  </div>
);

const QuickActionCard = ({ action, onClick }) => {
  const Icon = action.icon;
  return (
    <button
      onClick={onClick}
      className="card card-hover p-5 flex flex-col items-start gap-3 w-full text-left group"
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${action.iconBg}`}>
        <Icon size={20} className={action.iconColor} />
      </div>
      <div>
        <h3 className="font-semibold text-slate-900 text-sm group-hover:text-indigo-600 transition-colors">
          {action.label}
        </h3>
        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{action.description}</p>
      </div>
      <div className="flex items-center gap-1 text-xs font-medium text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
        Get started <ArrowRight size={12} />
      </div>
    </button>
  );
};

const FeatureRow = ({ icon: Icon, color, bg, title, description }) => (
  <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
    <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center flex-shrink-0`}>
      <Icon size={16} className={color} />
    </div>
    <div>
      <h4 className="text-sm font-semibold text-slate-800">{title}</h4>
      <p className="text-xs text-slate-500 mt-0.5">{description}</p>
    </div>
  </div>
);

const UserDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const firstName = user?.name?.split(' ')[0] || 'there';

  const quickActions = [
    {
      label: 'Company Search',
      icon: Building2,
      to: '/user/company-search',
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      description: 'Search companies by industry, size, and location',
    },
    {
      label: 'People Search',
      icon: Users,
      to: '/user/people-search',
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      description: 'Find decision makers and key contacts',
    },
    {
      label: 'Saved Lists',
      icon: Bookmark,
      to: '/user/saved-search',
      iconBg: 'bg-violet-50',
      iconColor: 'text-violet-600',
      description: 'Manage your saved search lists',
    },
    {
      label: 'Exports',
      icon: Download,
      to: '/user/exports',
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
      description: 'Download your data in CSV format',
    },
  ];

  const dataStats = [
    { metric: '2.4M+', label: 'Companies', description: 'Global database', color: 'text-indigo-600' },
    { metric: '184K+', label: 'Contacts', description: 'Verified decision makers', color: 'text-emerald-600' },
    { metric: '98%', label: 'Accuracy', description: 'Data verification rate', color: 'text-violet-600' },
    { metric: '50+', label: 'Industries', description: 'Wide coverage', color: 'text-amber-600' },
  ];

  const features = [
    { icon: Target, color: 'text-indigo-600', bg: 'bg-indigo-50', title: 'Precision Targeting', description: 'Advanced filtering and segmentation' },
    { icon: Zap, color: 'text-emerald-600', bg: 'bg-emerald-50', title: 'Real-time Data', description: 'Up-to-date company and contact info' },
    { icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-50', title: 'Growth Insights', description: 'Identify trends in your target market' },
    { icon: Shield, color: 'text-amber-600', bg: 'bg-amber-50', title: 'Enterprise Security', description: 'All data secured and compliant' },
  ];

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto">
      {/* Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 p-6 lg:p-8">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDEwIDAgTCAwIDAgMCAxMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIgLz48L3N2Zz4=')] opacity-30" />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-indigo-200 text-sm font-medium mb-1">Welcome back</p>
            <h1 className="text-2xl lg:text-3xl font-bold text-white">
              Hello, {firstName} 👋
            </h1>
            <p className="text-indigo-200 mt-2 text-sm max-w-lg">
              Your B2B intelligence platform is ready. Search millions of companies and contacts to power your growth.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/user/company-search')}
              className="inline-flex items-center gap-2 bg-white text-indigo-700 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-indigo-50 transition-colors shadow-sm"
            >
              <Search size={15} />
              Search Companies
            </button>
            <button
              onClick={() => navigate('/user/people-search')}
              className="inline-flex items-center gap-2 bg-indigo-500/30 text-white border border-indigo-400/50 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-indigo-500/50 transition-colors"
            >
              Find People
            </button>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {dataStats.map((s, i) => <StatCard key={i} {...s} />)}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-base font-semibold text-slate-900 mb-3">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, i) => (
            <QuickActionCard
              key={i}
              action={action}
              onClick={() => navigate(action.to)}
            />
          ))}
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Platform Features */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Activity size={16} className="text-indigo-600" />
            <h3 className="text-sm font-semibold text-slate-900">Platform Features</h3>
          </div>
          <div className="space-y-1">
            {features.map((f, i) => <FeatureRow key={i} {...f} />)}
          </div>
        </div>

        {/* Getting Started */}
        <div className="card p-5 bg-gradient-to-br from-slate-50 to-indigo-50/50">
          <div className="flex items-center gap-2 mb-4">
            <Database size={16} className="text-indigo-600" />
            <h3 className="text-sm font-semibold text-slate-900">Getting Started</h3>
          </div>
          <div className="space-y-3">
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-5 h-5 bg-indigo-100 rounded-full flex items-center justify-center text-xs font-bold text-indigo-700">1</div>
                <h4 className="text-sm font-semibold text-slate-900">Search Companies</h4>
              </div>
              <p className="text-xs text-slate-500 mb-3">Find companies that match your ideal customer profile.</p>
              <button
                onClick={() => navigate('/user/company-search')}
                className="btn btn-sm btn-primary"
              >
                <Building2 size={13} /> Start Search
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center text-xs font-bold text-emerald-700">2</div>
                <h4 className="text-sm font-semibold text-slate-900">Find Key Contacts</h4>
              </div>
              <p className="text-xs text-slate-500 mb-3">Discover decision makers for targeted outreach.</p>
              <button
                onClick={() => navigate('/user/people-search')}
                className="btn btn-sm bg-emerald-600 text-white hover:bg-emerald-700"
              >
                <Users size={13} /> Find People
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;