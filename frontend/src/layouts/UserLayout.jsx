import { Outlet } from "react-router-dom";
import SidebarUser from "../pages/SidebarUser";
import Navbar from "../components/Navbar";
import { useState } from "react";

export default function UserLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 text-gray-900">
      {/* Sidebar */}
      <SidebarUser
        setIsCollapsed={setIsCollapsed}
        isCollapsed={isCollapsed}
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={setSidebarOpen}
      />

      {/* Main section */}
      <div className="flex flex-col flex-1 min-h-0">
        {/* Fixed Navbar */}
        <div className="fixed top-0 left-0 right-0 z-50">
          <Navbar
            onMenuToggle={() => setSidebarOpen(!isSidebarOpen)}
            isSidebarOpen={isSidebarOpen}
            showMenuToggle={true}
          />
        </div>

        {/* Main page content (scrolls under fixed navbar) */}
        <main className="flex-1 overflow-y-auto bg-gray-50 pt-[3.5rem]"> 
          {/* pt matches navbar height */}
          <Outlet />
        </main>
      </div>

      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
