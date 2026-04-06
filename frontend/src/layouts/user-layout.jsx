import { Outlet } from "react-router-dom";
import SidebarUser from "../pages/SidebarUser";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

export default function UserLayout() {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // Track window size for responsive behavior
    useEffect(() => {
        const checkMobile = () => {
            const mobile = window.innerWidth < 1024;
            setIsMobile(mobile);
            if (!mobile) setSidebarOpen(false);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <div className="flex h-screen overflow-hidden bg-surface-1">
            {/* Sidebar */}
            <SidebarUser
                setIsCollapsed={setIsCollapsed}
                isCollapsed={isCollapsed}
                isSidebarOpen={isSidebarOpen}
                toggleSidebar={setSidebarOpen}
            />

            {/* Main content area — on mobile ml-0, on lg offset by sidebar width */}
            <div className={`
                flex-1 flex flex-col min-w-0 overflow-hidden
                transition-all duration-300 ease-in-out
            `}>
                {/* Navbar */}
                <Navbar />

                {/* Main page content */}
                <main className="flex-1 overflow-y-auto overflow-x-hidden bg-surface-1">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}