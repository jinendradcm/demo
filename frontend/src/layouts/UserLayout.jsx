import { Outlet } from "react-router-dom";
import SidebarUser from "../pages/SidebarUser";
import Navbar from "../components/Navbar";
import { useState } from "react";

export default function UserLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-surface-1 text-slate-900 overflow-hidden">
      {/* Sidebar */}
      <SidebarUser
        setIsCollapsed={setIsCollapsed}
        isCollapsed={isCollapsed}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      {/* Main section */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Navbar */}
        <Navbar
          isCollapsed={isCollapsed}
          setIsCollapsed={setIsCollapsed}
          setIsSidebarOpen={setIsSidebarOpen}
          sidebarOpen={isSidebarOpen}
        />

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto bg-surface-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
