import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";
import DashboardHeader from "./header";

const Template = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleSidebar = () => {
    setCollapsed((prev) => !prev);
  };

  const toggleMobileSidebar = () => {
    setMobileOpen((prev) => !prev);
  };

  const closeMobileSidebar = () => {
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onClose={closeMobileSidebar}
      />
      <div
        className={`min-h-screen transition-[margin] duration-200 ${
          collapsed ? "lg:ml-20" : "lg:ml-64"
        }`}
      >
        <DashboardHeader
          collapsed={collapsed}
          onCollapse={toggleSidebar}
          onMenuClick={toggleMobileSidebar}
        />

        <main className="min-h-[calc(100vh-80px)] px-4 py-5 sm:px-6 sm:py-6 lg:px-8 xl:px-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Template;