import React from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar"; // import back karo

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-neutral-950">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Right main content area */}
      <div className="flex-1 flex flex-col overflow-auto">
        {/* Topbar only for dashboard pages */}
        <Topbar />

        {/* Nested page content */}
        <main className="p-6 flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
