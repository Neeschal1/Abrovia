import React from "react";
import { useLocation } from "react-router-dom";
import { Search, Bell, Sparkles, Menu } from "lucide-react";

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

/**
 * Props (all optional):
 * - onMenuClick: () => void -> shows a menu button below the lg breakpoint
 * - onInsightClick: () => void -> primary action button
 * - hasUnread: boolean -> shows the dot on the bell
 */
const DashboardHeader = ({
  onMenuClick,
  onInsightClick = () => {},
  hasUnread = true,
}) => {
  const { pathname } = useLocation();
  const title = pageTitles[pathname.replace(/\/$/, "")] ?? "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-4 border-b border-border bg-white/90 px-5 backdrop-blur sm:px-8 lg:px-10">
      {/* Left: menu (mobile) + page title */}
      <div className="flex items-center gap-3">
        {onMenuClick && (
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-mutedtext transition-colors hover:text-text lg:hidden"
          >
            <Menu size={18} />
          </button>
        )}
        <h1 className="text-[15px] font-medium text-text">{title}</h1>
      </div>

      {/* Right: search, notifications, action */}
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
          className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-white text-mutedtext transition-colors hover:text-text"
        >
          <Bell size={18} />
          {hasUnread && (
            <span className="absolute right-3 top-3 h-2 w-2 rounded-full border-2 border-white bg-error" />
          )}
        </button>

        <button
          type="button"
          onClick={onInsightClick}
          className="flex h-11 items-center gap-2 rounded-xl bg-primary px-4 text-[14px] font-medium text-white shadow-[0_6px_16px_rgba(49,87,232,0.28)] transition-colors hover:bg-primarydark"
        >
          <span className="hidden sm:inline">Get AI Insight</span>
        </button>
      </div>
    </header>
  );
};

export default DashboardHeader;