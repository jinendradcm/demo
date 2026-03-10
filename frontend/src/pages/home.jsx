import React, { useState } from 'react';
import {
    Database, Users, Download, Settings, ChevronDown, User, LogOut, Shield,
    Building2, Contact, FileDown, UserCog, MessageCircle
} from 'lucide-react';
import { authService } from '../services/auth';
import { useAuth } from "../contexts/AuthContext";

// User Profile Dropdown Component with Logout
const UserProfile = ({ onLogout, user }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const isAdminUser = user?.role === 'admin' || user?.role === 'superadmin';

    const handleLogout = async () => {
        try {
            setIsLoggingOut(true);
            await authService.logout();
            onLogout();
        } catch (error) {
            console.error('Logout failed:', error);
            localStorage.removeItem('ACCESS_TOKEN');
            onLogout();
        } finally {
            setIsLoggingOut(false);
            setIsOpen(false);
        }
    };

    const handleSwitchPortal = () => {
        window.location.href = '/portal-select';
        setIsOpen(false);
    };

    const handleSettings = () => {
        window.location.href = '/user/settings';
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 hover:border-gray-300 transition-all duration-200 shadow-sm hover:shadow-md"
            >
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                        <User size={16} className="text-white" />
                    </div>
                    <div className="text-left hidden sm:block">
                        <p className="font-semibold text-gray-900 text-sm leading-tight max-w-[120px] truncate">
                            {user?.name || 'User'}
                        </p>
                        <p className="text-xs text-gray-500">
                            {user?.role === 'superadmin' ? 'Super Admin' : user?.role === 'admin' ? 'Admin' : 'User'}
                        </p>
                    </div>
                </div>
                <ChevronDown size={16} className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
                    {/* Switch Portal - Only for Admin Users */}
                    {isAdminUser && (
                        <button
                            onClick={handleSwitchPortal}
                            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 transition-colors"
                        >
                            <Shield size={16} className="text-blue-600" />
                            <div className="text-left">
                                <div className="font-medium text-gray-900">Switch Portal</div>
                                <div className="text-xs text-gray-500 mt-0.5">Change to different portal</div>
                            </div>
                        </button>
                    )}

                    {/* Settings */}
                    <button
                        onClick={handleSettings}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 transition-colors border-t border-gray-100"
                    >
                        <Settings size={16} className="text-blue-600" />
                        <div className="text-left">
                            <div className="font-medium text-gray-900">Settings</div>
                            <div className="text-xs text-gray-500 mt-0.5">Manage your preferences</div>
                        </div>
                    </button>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 transition-colors border-t border-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <LogOut size={16} className="text-blue-600" />
                        <div className="text-left">
                            <div className="font-medium text-gray-900">{isLoggingOut ? 'Logging out...' : 'Logout'}</div>
                            <div className="text-xs text-gray-500 mt-0.5">Sign out from system</div>
                        </div>
                    </button>
                </div>
            )}
        </div>
    );
};

// Main Dashboard Component
const DashboardView = () => {
    const { user, logout } = useAuth();

    const handleNavigation = (path) => {
        window.location.href = path;
    };

    const cards = [
        {
            title: "Company Search",
            description: "Discover detailed company profiles with firmographic data, technology stacks, and business intelligence to identify your ideal prospects",
            path: "/user/company-search",
            icon: Building2,
            gradient: "from-blue-400 to-cyan-400",
            bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
            borderColor: "border-blue-200",
            hoverColor: "hover:from-blue-100 hover:to-cyan-100"
        },
        {
            title: "People Search",
            description: "Find key decision makers and contacts with verified email addresses, direct phone numbers, and professional background information",
            path: "/user/people-search",
            icon: Contact,
            gradient: "from-green-400 to-emerald-400",
            bgColor: "bg-gradient-to-br from-green-50 to-emerald-50",
            borderColor: "border-green-200",
            hoverColor: "hover:from-green-100 hover:to-emerald-100"
        },
        {
            title: "Data Exports",
            description: "Download comprehensive reports, export contact lists, and access your data in multiple formats for seamless integration",
            path: "/user/exports",
            icon: FileDown,
            gradient: "from-orange-400 to-amber-400",
            bgColor: "bg-gradient-to-br from-orange-50 to-amber-50",
            borderColor: "border-orange-200",
            hoverColor: "hover:from-orange-100 hover:to-amber-100"
        },
        {
            title: "Settings",
            description: "Manage your account preferences, configure search filters, and customize your experience to match your workflow needs",
            path: "/user/settings",
            icon: UserCog,
            gradient: "from-purple-400 to-violet-400",
            bgColor: "bg-gradient-to-br from-purple-50 to-violet-50",
            borderColor: "border-purple-200",
            hoverColor: "hover:from-purple-100 hover:to-violet-100"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50">
            {/* Header */}


            {/* Main Content Area */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
                {/* Welcome Section */}
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-8 mb-8">
                    <div className="flex flex-col">
                        <div>
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
                                Welcome to DemandCurveMarketing
                            </h2>

                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-6 mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {cards.slice(0, 2).map((card) => (
                            <button
                                key={card.title}
                                onClick={() => handleNavigation(card.path)}
                                className={`${card.bgColor} ${card.borderColor} ${card.hoverColor} border-2 text-left p-6 sm:p-8 rounded-3xl transition-all duration-300 hover:shadow-xl hover:scale-105 group`}
                            >
                                <div className="flex items-start gap-4 sm:gap-6">
                                    <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${card.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                        <card.icon size={24} className="text-white sm:w-7 sm:h-7" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 group-hover:text-gray-900 transition-colors">
                                            {card.title}
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed text-left text-sm sm:text-base">
                                            {card.description}
                                        </p>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {cards.slice(2, 4).map((card) => (
                            <button
                                key={card.title}
                                onClick={() => handleNavigation(card.path)}
                                className={`${card.bgColor} ${card.borderColor} ${card.hoverColor} border-2 text-left p-6 sm:p-8 rounded-3xl transition-all duration-300 hover:shadow-xl hover:scale-105 group`}
                            >
                                <div className="flex items-start gap-4 sm:gap-6">
                                    <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${card.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                        <card.icon size={24} className="text-white sm:w-7 sm:h-7" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 group-hover:text-gray-900 transition-colors">
                                            {card.title}
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed text-left text-sm sm:text-base">
                                            {card.description}
                                        </p>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DashboardView;