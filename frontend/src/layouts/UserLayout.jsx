import { Outlet } from "react-router-dom";
import SidebarUser from "../pages/SidebarUser";
import Navbar from "../components/Navbar"; // Import the Navbar
import { useState } from "react";

export default function UserLayout() {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    // Calculate main content margin based on sidebar state
    const getMainContentMargin = () => {
        if (isSidebarOpen) {
            return "ml-0 lg:ml-64"; // On mobile when sidebar is open, no margin
        }
        return isCollapsed ? "ml-16" : "ml-64";
    };

    const sidebarWidth = isCollapsed ? "w-16" : "w-64";

    return (
        <div className="flex h-screen bg-gray-50 text-gray-900">
            {/* Sidebar */}
            <aside className={`
                ${sidebarWidth} 
                bg-white border-r border-gray-200 shadow-sm 
                fixed h-full z-20 
                transform transition-all duration-300 ease-in-out
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                <SidebarUser 
                    setIsCollapsed={setIsCollapsed} 
                    isCollapsed={isCollapsed}
                    isSidebarOpen={isSidebarOpen}
                    toggleSidebar={setSidebarOpen}
                />
            </aside>

            {/* Main content area */}
            <div className={`
                flex-1 flex flex-col 
                transition-all duration-300 ease-in-out
                ${getMainContentMargin()}
            `}>
                {/* Navbar */}
                <Navbar 
                    onMenuToggle={() => setSidebarOpen(!isSidebarOpen)}
                    isSidebarOpen={isSidebarOpen}
                    showMenuToggle={true}
                />

                {/* Main page content */}
                <main className="flex-1 overflow-y-auto p-4 lg:p-6 bg-gray-50">
                    <Outlet />
                </main>
            </div>

            {/* Mobile overlay */}
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 z-10 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    );
}