import React from 'react';
import {
  Building2, Users, Download, Search, Bookmark,
  ArrowRight, Target, Zap, TrendingUp, Shield,
  Database, BarChart3, Activity, Sparkles, ArrowUpRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const StatCard = ({ metric, label, description, color, borderColor, trend }) => (
  <div className="card p-5 flex flex-col gap-1.5 card-hover relative overflow-hidden group cursor-default">
    <div className={`absolute top-0 left-0 w-0.5 h-full ${borderColor} rounded-r`} />
    <div className={`text-2xl font-bold tracking-tight ${color}`}>{metric}</div>
    <div className="text-sm font-semibold text-slate-800">{label}</div>
    <div className="text-xs text-slate-500 leading-relaxed">{description}</div>
    {trend && (
      <div className="flex items-center gap-1 mt-0.5">
        <ArrowUpRight size={11} className="text-emerald-500" />
        <span className="text-[10px] text-emerald-600 font-semibold">{trend}</span>
      </div>
    )}
  </div>
);

const QuickActionCard = ({ action, onClick }) => {
  const Icon = action.icon;
  return (
    <button
      onClick={onClick}
      className="card card-hover p-5 flex flex-col items-start gap-3.5 w-full text-left group border border-slate-200/80"
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${action.iconBg} transition-transform duration-200 group-hover:scale-110`}>
        <Icon size={20} className={action.iconColor} />
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-slate-900 text-sm group-hover:text-brand-600 transition-colors duration-150">
          {action.label}
        </h3>
        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{action.description}</p>
      </div>
      <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-600 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-0 group-hover:translate-x-1">
        Get started <ArrowRight size={12} />
      </div>
    </button>
  );
};

const FeatureRow = ({ icon: Icon, color, bg, title, description }) => (
  <div className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-slate-50/80 transition-colors duration-150 group">
    <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-105`}>
      <Icon size={16} className={color} />
    </div>
    <div>
      <h4 className="text-sm font-semibold text-slate-800">{title}</h4>
      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{description}</p>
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
      iconBg: 'bg-brand-50',
      iconColor: 'text-brand-600',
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
    { metric: '2.4M+', label: 'Companies', description: 'Global database', color: 'text-brand-600', borderColor: 'bg-brand-500', trend: 'Updated daily' },
    { metric: '184K+', label: 'Contacts', description: 'Verified decision makers', color: 'text-emerald-600', borderColor: 'bg-emerald-500', trend: 'New this month' },
    { metric: '98%', label: 'Accuracy', description: 'Data verification rate', color: 'text-violet-600', borderColor: 'bg-violet-500' },
    { metric: '50+', label: 'Industries', description: 'Wide sector coverage', color: 'text-amber-600', borderColor: 'bg-amber-500' },
  ];

  const features = [
    { icon: Target, color: 'text-brand-600', bg: 'bg-brand-50', title: 'Precision Targeting', description: 'Advanced filtering and segmentation tools' },
    { icon: Zap, color: 'text-emerald-600', bg: 'bg-emerald-50', title: 'Real-time Data', description: 'Up-to-date company and contact information' },
    { icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-50', title: 'Growth Insights', description: 'Identify trends in your target market' },
    { icon: Shield, color: 'text-amber-600', bg: 'bg-amber-50', title: 'Enterprise Security', description: 'All data secured and compliant' },
  ];

  return (
    <div className="p-5 lg:p-6 space-y-6 animate-fade-in">
      {/* Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-violet-800 p-6 lg:p-8">
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        />
        {/* Glow circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={13} className="text-brand-300" />
              <p className="text-brand-200 text-xs font-semibold uppercase tracking-wider">Welcome back</p>
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">
              Hello, {firstName} 👋
            </h1>
            <p className="text-brand-200/80 mt-2 text-sm max-w-lg leading-relaxed">
              Your B2B intelligence platform is ready. Search millions of companies and contacts to power your growth.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <button
              onClick={() => navigate('/user/company-search')}
              className="inline-flex items-center justify-center gap-2 bg-white text-brand-700 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-50 transition-all duration-150 shadow-sm hover:shadow-md w-full sm:w-auto"
            >
              <Search size={15} />
              Search Companies
            </button>
            <button
              onClick={() => navigate('/user/people-search')}
              className="inline-flex items-center justify-center gap-2 bg-white/10 text-white border border-white/20 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/20 transition-all duration-150 backdrop-blur-sm w-full sm:w-auto"
            >
              <Users size={15} />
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
        <div className="section-header">
          <h2 className="section-title">Quick Actions</h2>
          <span className="text-xs text-slate-400 font-medium">Start searching</span>
        </div>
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
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center">
              <Activity size={16} className="text-brand-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Platform Features</h3>
              <p className="text-xs text-slate-400">What DCM can do for you</p>
            </div>
          </div>
          <div className="space-y-1">
            {features.map((f, i) => <FeatureRow key={i} {...f} />)}
          </div>
        </div>

        {/* Getting Started */}
        <div className="card p-5 bg-gradient-to-br from-white to-brand-50/30">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center">
              <Database size={16} className="text-brand-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Getting Started</h3>
              <p className="text-xs text-slate-400">Your first steps</p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              {
                n: '1', color: 'bg-brand-100 text-brand-700', title: 'Search Companies',
                desc: 'Find companies that match your ideal customer profile.',
                action: () => navigate('/user/company-search'),
                btnClass: 'btn btn-sm btn-primary', btnLabel: 'Start Search', Icon: Building2,
              },
              {
                n: '2', color: 'bg-emerald-100 text-emerald-700', title: 'Find Key Contacts',
                desc: 'Discover decision makers for targeted outreach.',
                action: () => navigate('/user/people-search'),
                btnClass: 'btn btn-sm bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm',
                btnLabel: 'Find People', Icon: Users,
              },
              {
                n: '3', color: 'bg-violet-100 text-violet-700', title: 'Save & Export',
                desc: 'Save your searches and export leads to CSV.',
                action: () => navigate('/user/exports'),
                btnClass: 'btn btn-sm bg-violet-600 text-white hover:bg-violet-700 shadow-sm',
                btnLabel: 'View Exports', Icon: Download,
              },
            ].map(({ n, color, title, desc, action, btnClass, btnLabel, Icon }) => (
              <div key={n} className="bg-white border border-slate-200/80 rounded-xl p-4 hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className={`w-6 h-6 ${color} rounded-lg flex items-center justify-center text-xs font-bold`}>{n}</div>
                  <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
                </div>
                <p className="text-xs text-slate-500 mb-3 leading-relaxed">{desc}</p>
                <button onClick={action} className={btnClass}>
                  <Icon size={13} /> {btnLabel}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;