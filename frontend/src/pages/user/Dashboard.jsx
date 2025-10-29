import React from 'react';
import { 
  Building2, Users, Bookmark, Download, Search, List,
  BarChart2, Calendar, ArrowRight, Plus,
  Target, Zap, TrendingUp, Shield, Database
} from 'lucide-react';

// Unified light color scheme
const colorScheme = {
  primary: "bg-gradient-to-br from-blue-50 to-blue-100",
  secondary: "bg-gradient-to-br from-purple-50 to-purple-100",
  success: "bg-gradient-to-br from-green-50 to-green-100",
  info: "bg-gradient-to-br from-cyan-50 to-cyan-100",
  warning: "bg-gradient-to-br from-yellow-100 to-yellow-200",
  light: "bg-gradient-to-br from-gray-100 to-gray-200"
};

// Dashboard View Component
const UserDashboard = ({ setActiveView, isSidebarCollapsed }) => {
  const quickActions = [
    { 
      label: 'New Company Search', 
      icon: Building2, 
      view: 'company', 
      color: colorScheme.primary, 
      buttonColor: 'bg-blue-600 hover:bg-blue-700',
      description: 'Search and filter companies by industry, size, and technology'
    },
    { 
      label: 'Find People', 
      icon: Users, 
      view: 'people', 
      color: colorScheme.success, 
      buttonColor: 'bg-green-600 hover:bg-green-700',
      description: 'Discover key decision makers and contacts'
    },
    { 
      label: 'Create List', 
      icon: List, 
      view: 'saved-search', 
      color: colorScheme.secondary, 
      buttonColor: 'bg-purple-600 hover:bg-purple-700',
      description: 'Save and organize your search results'
    },
    { 
      label: 'Generate Export', 
      icon: Download, 
      view: 'exports', 
      color: colorScheme.warning, 
      buttonColor: 'bg-orange-600 hover:bg-orange-700',
      description: 'Export data in multiple formats'
    }
  ];

  const features = [
    {
      icon: Target,
      title: "Precision Targeting",
      description: "Reach your ideal customers with advanced filtering and segmentation",
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      icon: Zap,
      title: "Real-time Data",
      description: "Access the most up-to-date company and contact information",
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      icon: TrendingUp,
      title: "Growth Insights",
      description: "Identify trends and opportunities in your target market",
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      icon: Shield,
      title: "Data Security",
      description: "Enterprise-grade security for all your business data",
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    }
  ];

  const dataHighlights = [
    {
      metric: "2.4M+",
      label: "Companies",
      description: "Comprehensive global database"
    },
    {
      metric: "184K+",
      label: "Active Contacts",
      description: "Verified decision makers"
    },
    {
      metric: "98%",
      label: "Accuracy Rate",
      description: "Data verification success"
    },
    {
      metric: "50+",
      label: "Industries",
      description: "Wide market coverage"
    }
  ];

  return (
    <div className="flex-1 p-4 lg:p-6 space-y-6 lg:space-y-8 overflow-auto">
      {/* Welcome Banner */}
      <div className={`${colorScheme.primary} rounded-2xl p-6 lg:p-8 text-gray-800 border border-blue-200 shadow-sm`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between">
          <div className="flex-1">
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
              Welcome back, John! 👋
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl">
              Ready to discover your next business opportunity? You have <span className="font-semibold text-blue-600">156 new company matches</span> waiting for you.
            </p>
          </div>
          <button className="mt-6 lg:mt-0 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:shadow-md transition-all transform hover:scale-105 border border-blue-200 flex items-center gap-2">
            View New Matches
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl lg:text-2xl font-bold text-gray-900">Quick Actions</h2>
          <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1">
            View All Features
            <ArrowRight size={16} />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                onClick={() => setActiveView(action.view)}
                className={`${action.color} text-gray-800 p-4 lg:p-6 rounded-xl transition-all transform hover:scale-105 flex flex-col items-start gap-4 border border-gray-200 hover:shadow-md group`}
              >
                <div className="flex items-center gap-3 w-full">
                  <div className="p-2 rounded-lg bg-white bg-opacity-50 group-hover:bg-opacity-70 transition-all">
                    <Icon size={20} className="text-gray-700" />
                  </div>
                  <span className="font-semibold text-gray-900 text-left flex-1">{action.label}</span>
                </div>
                <p className="text-sm text-gray-600 text-left leading-relaxed">
                  {action.description}
                </p>
                <div className="w-full flex justify-end">
                  <div className={`${action.buttonColor} text-white px-3 py-1 rounded-lg text-sm font-medium transition-all group-hover:scale-105`}>
                    Get Started
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Data Highlights */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 lg:p-8">
        <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-6">Platform Overview</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {dataHighlights.map((highlight, index) => (
            <div key={index} className="text-center p-4 rounded-xl bg-gray-50 border border-gray-100">
              <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">
                {highlight.metric}
              </div>
              <div className="text-sm font-semibold text-gray-700 mb-1">
                {highlight.label}
              </div>
              <div className="text-xs text-gray-500">
                {highlight.description}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Platform Features */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 lg:p-8">
          <h3 className="text-lg lg:text-xl font-semibold text-gray-900 mb-6">Platform Features</h3>
          <div className="space-y-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={`p-2 rounded-lg ${feature.bgColor} flex-shrink-0`}>
                    <Icon size={18} className={feature.color} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 text-sm lg:text-base">{feature.title}</h4>
                    <p className="text-gray-600 text-xs lg:text-sm mt-1">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Getting Started */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border border-blue-200 p-6 lg:p-8">
          <h3 className="text-lg lg:text-xl font-semibold text-gray-900 mb-6">Getting Started</h3>
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-4 border border-blue-100">
              <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Database size={18} className="text-blue-600" />
                Start with Company Search
              </h4>
              <p className="text-gray-600 text-sm mb-3">
                Find companies that match your ideal customer profile using our advanced filters.
              </p>
              <button 
                onClick={() => setActiveView('company')}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Begin Search
              </button>
            </div>
            
            <div className="bg-white rounded-xl p-4 border border-green-100">
              <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Users size={18} className="text-green-600" />
                Find Key Contacts
              </h4>
              <p className="text-gray-600 text-sm mb-3">
                Discover decision makers and build targeted contact lists for your outreach.
              </p>
              <button 
                onClick={() => setActiveView('people')}
                className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
              >
                Find People
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Support Section */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-200 p-6 lg:p-8 text-center">
        <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3">
          Need Help Getting Started?
        </h3>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Our support team is here to help you make the most of our platform. Get personalized guidance and tips.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button className="bg-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-purple-700 transition-colors">
            Contact Support
          </button>
          <button className="bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold border border-purple-200 hover:bg-purple-50 transition-colors">
            View Documentation
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;