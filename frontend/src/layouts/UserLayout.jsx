import { Outlet } from "react-router-dom";
import SidebarUser from "../pages/SidebarUser";
import Navbar from "../components/Navbar";
import { useState } from "react";

export default function UserLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-surface-1 text-slate-900 overflow-hidden">
      {/* Sidebar */}
      <SidebarUser
        setIsCollapsed={setIsCollapsed}
        isCollapsed={isCollapsed}
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={setSidebarOpen}
      />

      {/* Main section */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Navbar — sticky, lives inside the main section */}
        <Navbar />

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
