import React from "react";
import { NavLink } from "react-router-dom";

import {
  House,
  GraduationCap,
  Search,
  FileText,
  FolderOpen,
  BriefcaseBusiness,
  UserRound,
  Bell,
  Settings,
  ChevronDown,
  PanelLeftClose,
  PanelLeftOpen,
  SaveIcon,
} from "lucide-react";

import PNGlogo from "../../assets/images/logo/pngLogo.png";

const navItems = [
  { label: "Home", path: "/dashboard", icon: House },
  { label: "Universities", path: "/dashboard/universities", icon: GraduationCap },
  { label: "Research", path: "/dashboard/research", icon: Search },
  { label: "Saved", path: "/dashboard/research", icon: SaveIcon },
  { label: "Applications", path: "/dashboard/applications", icon: FileText },
  { label: "Documents", path: "/dashboard/documents", icon: FolderOpen },
  { label: "Services", path: "/dashboard/services", icon: BriefcaseBusiness },
  // { label: "Profile", path: "/dashboard/profile", icon: UserRound },
  // { label: "Notifications", path: "/dashboard/notifications", icon: Bell },
  { label: "Settings", path: "/dashboard/settings", icon: Settings },
];

const Sidebar = ({
  collapsed = false,
  onToggle = () => {},
  user = { name: "Nischal", plan: "Student" },
}) => {
  const initial = user.name?.charAt(0).toUpperCase() ?? "U";

  return (
    <aside
      className={`fixed left-0 top-0 z-40 hidden h-screen border-r border-border bg-surface transition-[width] duration-200 lg:block ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      <div className="flex h-full flex-col px-4 py-6">
        {/* Logo + collapse toggle */}
        <div
          className={`mb-8 flex shrink-0 ${
            collapsed ? "flex-col items-center gap-4" : "items-center justify-between px-2"
          }`}
        >
          <a href="/" className="flex items-center gap-3" aria-label="Abrovia Home">
            <img
              src={PNGlogo}
              alt="Abrovia Logo"
              className="h-10 w-10 shrink-0 object-contain"
            />

            {!collapsed && (
              <div className="leading-none">
                <div className="font-sans text-[22px] font-medium tracking-[-0.5px] text-text">
                  Abrovia
                </div>
                <div className="mt-1 text-[9px] font-medium tracking-wide text-mutedtext">
                  Your Study Abroad Partner
                </div>
              </div>
            )}
          </a>

          
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto">
          {navItems.map(({ label, path, icon: Icon }) => (
            <NavLink
  key={path}
  to={path}
  end={path === "/dashboard"}
  title={collapsed ? label : undefined}
  className={({ isActive }) =>
    `group flex h-12 items-center rounded-xl border text-[15px] transition-all duration-200 ${
      collapsed
        ? "justify-center px-0"
        : "gap-3 px-3.5"
    } ${
      isActive
        ? "border-primary bg-primary font-medium text-white shadow-sm"
        : "border-transparent font-normal text-mutedtext hover:bg-primarylight hover:text-primary"
    }`
  }
>
  {({ isActive }) => (
    <>
      <Icon
        size={20}
        strokeWidth={isActive ? 2.4 : 1.6}
        className={`shrink-0 transition-colors ${
          isActive
            ? "text-white"
            : "text-mutedtext group-hover:text-primary"
        }`}
      />

      {!collapsed && <span>{label}</span>}
    </>
  )}
</NavLink>
          ))}
        </nav>

        {/* User card */}
        <div className="mt-4 shrink-0 border-t border-border pt-4">
          <button
            type="button"
            className={`flex w-full items-center rounded-xl p-2 text-left transition-colors hover:bg-background ${
              collapsed ? "justify-center" : "gap-3"
            }`}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primarylight text-sm font-semibold text-primary">
              {initial}
            </div>

            {!collapsed && (
              <>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-text">{user.name}</p>
                  <p className="truncate text-xs text-mutedtext">{user.plan}</p>
                </div>
                <ChevronDown size={16} className="shrink-0 text-mutedtext" />
              </>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;