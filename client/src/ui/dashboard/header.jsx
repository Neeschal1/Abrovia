import React from "react";
import { useLocation } from "react-router-dom";
import {
  Search,
  Bell,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
} from "lucide-react";

import { ProfileButton } from "../../components/componentsLayout";

const pageTitles = {
  "/dashboard": "Home",
  "/dashboard/universities": "Universities",
  "/dashboard/research": "Research",
  "/dashboard/applications": "Applications",
  "/dashboard/documents": "Documents",
  "/dashboard/services": "Services",
  "/dashboard/profile": "Profile",
  "/dashboard/notifications": "Notifications",
  "/dashboard/settings": "Settings",
};

const DashboardHeader = ({ onCollapse, onMenuClick, hasUnread = true }) => {
  const { pathname } = useLocation();
  const title = pageTitles[pathname.replace(/\/$/, "")] ?? "Dashboard";
  const userData = JSON.parse(localStorage.getItem("userData") || "{}");

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-4 border-b border-border bg-white/90 px-5 backdrop-blur sm:px-8 lg:px-10">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onCollapse}
          aria-label="Toggle sidebar"
          className="hidden h-10 w-10 items-center justify-center cursor-pointer rounded-xl transition-all duration-200  hover:text-primary lg:flex"
        >
          <PanelLeftClose size={18} />
        </button>
        <div className="flex h-5 bg-border w-0.5" />
        {onMenuClick && (
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open menu"
            className="flex cursor-pointer h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-mutedtext transition-colors hover:text-text lg:hidden"
          >
            <Menu size={18} />
          </button>
        )}
        <h1 className="text-[15px] font-medium text-text">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        <label className="hidden h-11 w-72 items-center gap-2 rounded-xl border border-border bg-white px-3 text-mutedtext transition-colors focus-within:border-primary md:flex lg:w-80">
          <Search size={18} className="shrink-0" />

          <input
            type="search"
            placeholder="Search here..."
            className="w-full bg-transparent text-[14px] text-text outline-none placeholder:text-mutedtext"
          />
        </label>

        <button
          type="button"
          aria-label="Notifications"
          className="relative flex cursor-pointer h-11 w-11 items-center justify-center rounded-xl border border-border bg-white text-mutedtext transition-colors hover:text-text"
        >
          <Bell size={18} />

          {hasUnread && (
            <span className="absolute right-3 top-3 h-2 w-2 rounded-full border-2 border-white bg-error" />
          )}
        </button>
        <ProfileButton data={userData} />
      </div>
    </header>
  );
};

export default DashboardHeader;
