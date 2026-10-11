import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  House,
  GraduationCap,
  Search,
  FileText,
  FolderOpen,
  BriefcaseBusiness,
  Settings,
  SaveIcon,
  LogOut,
  X,
  Notebook,
  Handshake,
  LockKeyhole,
  GroupIcon,
  Group,
  Globe,
  Globe2,
  BookOpen,
  Video,
  Award,
  LocateIcon,
} from "lucide-react";

import PNGlogo from "../../assets/images/logo/pngLogo.png";
import Logout from "../../services/auth/logout";
import { ConfirmModal } from "../../components/componentsLayout";
import {
  SUBSCRIPTION_CHANGED_EVENT,
  getSubscription,
  isProUser,
} from "../../utils/subscription";

const navItems = [
  {
    label: "Home",
    path: "/dashboard",
    icon: House,
  },
  {
    label: "Countries",
    path: "/dashboard/countries",
    icon: LocateIcon,
  },
  {
    label: "Universities",
    path: "/dashboard/universities",
    icon: GraduationCap,
  },
  {
    label: "Subjects",
    path: "/dashboard/subjects",
    icon: BookOpen,
  },
  {
    label: "Matches (12)",
    path: "/dashboard/matches",
    icon: Handshake,
    premium: true,
  },
  {
    label: "Interview Practice",
    path: "/dashboard/interview-practice",
    icon: Video,
    // premium: true,
    soon: true,
  },
  {
    label: "Scholarship Updates",
    path: "/dashboard/scholarship-updates",
    icon: Award,
    // premium: true,
    soon: true,
  },
  {
    label: "Services",
    path: "/dashboard/consult-experts",
    icon: BriefcaseBusiness,
    // premium: true,
    soon: true,
  },
  // {
  //   label: "Research",
  //   path: "/dashboard/research",
  //   icon: Search,
  // },
  {
    label: "Saved",
    path: "/dashboard/saved",
    icon: SaveIcon,
  },
  {
    label: "Blogs",
    path: "/dashboard/blogs",
    icon: Notebook,
  },
  {
    label: "Applications",
    path: "/dashboard/applications",
    icon: FileText,
  },
  // {
  //   label: "Communities",
  //   path: "/dashboard/communities",
  //   icon: Globe2,
  // },
  // {
  //   label: "Documents",
  //   path: "/dashboard/documents",
  //   icon: FolderOpen,
  // },
  // {
  //   label: "Services",
  //   path: "/dashboard/services",
  //   icon: BriefcaseBusiness,
  // },
];

const bottomNavItems = [
  {
    label: "Settings",
    path: "/dashboard/settings",
    icon: Settings,
  },
  {
    label: "Logout",
    path: "/dashboard/logout",
    icon: LogOut,
  },
];

const Sidebar = ({
  collapsed = false,
  mobileOpen = false,
  onClose = () => {},
  onWidthChange = () => {},
}) => {
  const navigate = useNavigate();
  const [subscription, setSubscription] = useState(getSubscription);
  const isPro = isProUser(subscription);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const sync = () => setSubscription(getSubscription());
    window.addEventListener(SUBSCRIPTION_CHANGED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(SUBSCRIPTION_CHANGED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const goPremium = () => {
    onClose();
    navigate("/dashboard/matched-universities");
  };

  const confirmLogout = async () => {
    setLoggingOut(true);
    await Logout();
    setLoggingOut(false);
    setShowLogoutConfirm(false);
    onClose();
    navigate("/authentication");
  };

  // Manual resize via the right-edge handle (desktop only). Live-updates
  // while dragging; persists on release. Double-click resets to default.
  const startDrag = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const aside = e.currentTarget.parentElement;
    const startX = e.clientX;
    const startW = aside ? aside.getBoundingClientRect().width : 256;
    setDragging(true);
    document.body.style.userSelect = "none";
    document.body.style.cursor = "ew-resize";
    const onMove = (ev) => {
      onWidthChange(startW + ev.clientX - startX, false);
    };
    const onUp = (ev) => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
      setDragging(false);
      onWidthChange(startW + ev.clientX - startX, true);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  return (
    <>
      {/* =========================
          MOBILE OVERLAY
      ========================= */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px] lg:hidden"
        />
      )}

      {/* =========================
          SIDEBAR
      ========================= */}
      <aside
        className={`
          sb-resizable
          fixed left-0 top-0 z-50 h-screen
          border-r border-border
          bg-surface
          shadow-xl
          ${dragging ? "" : "transition-all duration-200"}

          w-72

          lg:z-40
          lg:block
          lg:shadow-none

          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Drag handle — desktop only */}
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize sidebar"
          title="Drag to resize (double-click to reset)"
          onMouseDown={startDrag}
          onDoubleClick={() => onWidthChange(256, true)}
          className="absolute right-0 top-0 z-10 hidden h-full w-3 translate-x-1/2 cursor-ew-resize items-center justify-center lg:flex"
        >
          <span className="h-10 w-1 rounded-full bg-border transition-colors hover:bg-primary" />
        </div>
        <div className="flex h-full flex-col px-4 py-5 sm:py-6">
          {/* =========================
              LOGO HEADER
          ========================= */}
          <div
            className={`
              mb-6 flex shrink-0 items-center
              ${collapsed ? "justify-center" : "justify-between px-2"}
            `}
          >
            <a
              href="/"
              className="flex min-w-0 items-center gap-3"
              aria-label="Abrovia Home"
            >
              <img
                src={PNGlogo}
                alt="Abrovia Logo"
                className="h-10 w-10 shrink-0 object-contain"
              />

              {!collapsed && (
                <div className="min-w-0 leading-none">
                  <div className="truncate font-sans text-[22px] font-medium tracking-[-0.5px] text-text">
                    Abrovia
                  </div>

                  <div className="mt-1 truncate text-[9px] font-medium tracking-wide text-mutedtext">
                    Your Study Abroad Partner
                  </div>
                </div>
              )}
            </a>

            {/* Mobile close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sidebar"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-mutedtext transition-colors hover:bg-primarylight hover:text-primary lg:hidden"
            >
              <X size={19} />
            </button>
          </div>

          {/* =========================
              MAIN NAVIGATION
          ========================= */}
          <nav className="scrollbar-none flex-1 space-y-1.5 overflow-y-auto">
            {navItems.map(({ label, path, icon: Icon, premium, soon }) =>
              (premium && !isPro) || soon ? (
                <button
                  key={path}
                  type="button"
                  title={
                    collapsed
                      ? `${label} — Premium${soon ? " · Coming soon" : ""}`
                      : undefined
                  }
                  onClick={goPremium}
                  className={`
        group relative flex h-11 w-full items-center rounded-xl
        border border-transparent text-sm
        text-mutedtext transition-all duration-200
        hover:bg-primarylight hover:text-primary
        sm:h-12 sm:text-[15px]
        ${collapsed ? "justify-center px-0" : "gap-3 px-3.5"}
      `}
                >
                  <Icon
                    size={20}
                    strokeWidth={1.6}
                    className="
          shrink-0 text-mutedtext
          transition-colors
          group-hover:text-primary
        "
                  />

                  {!collapsed &&
                    (soon ? (
                      <>
                        <span className="min-w-0 flex-1 truncate text-left">
                          {label}
                        </span>

                        <span className="ml-auto flex shrink-0 items-center gap-1">
                          <span
                            className="
                  rounded-md bg-purple-600 px-1.5 py-0.5
                  text-[8px] font-semibold uppercase
                  tracking-wide text-background
                "
                          >
                            PRO
                          </span>
                          <span
                            className="
                  rounded-md bg-secondary px-1.5 py-0.5
                  text-[8px] font-semibold uppercase
                  tracking-wide text-white
                "
                          >
                            Soon
                          </span>
                          <LockKeyhole
                            size={12}
                            strokeWidth={2}
                            className="shrink-0 text-purple-600"
                          />
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="min-w-0 flex-1 truncate text-left">
                          {label}
                        </span>

                        <span className="ml-auto flex shrink-0 items-center gap-1">
                          <span
                            className="
                rounded-md bg-purple-600 px-1.5 py-0.5
                text-[9px] font-semibold uppercase
                tracking-wide text-background
              "
                          >
                            PRO
                          </span>

                          <LockKeyhole
                            size={14}
                            strokeWidth={2}
                            className="shrink-0 text-purple-600"
                          />
                        </span>
                      </>
                    ))}

                  {collapsed && (
                    <LockKeyhole
                      size={11}
                      strokeWidth={2.2}
                      className="
            absolute right-1.5 top-1.5
            text-mutedtext
          "
                    />
                  )}
                </button>
              ) : (
                <NavLink
                  key={path}
                  to={path}
                  end={path === "/dashboard"}
                  title={collapsed ? label : undefined}
                  onClick={onClose}
                  className={({ isActive }) => `
        group flex h-11 items-center rounded-xl
        border text-sm transition-all duration-200
        sm:h-12 sm:text-[15px]

        ${collapsed ? "justify-center px-0" : "gap-3 px-3.5"}

        ${
          isActive
            ? "border-primary bg-primary font-medium text-white shadow-sm"
            : "border-transparent font-normal text-mutedtext hover:bg-primarylight hover:text-primary"
        }
      `}
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={20}
                        strokeWidth={isActive ? 2.4 : 1.6}
                        className={`
              shrink-0 transition-colors
              ${
                isActive
                  ? "text-white"
                  : "text-mutedtext group-hover:text-primary"
              }
            `}
                      />

                      {!collapsed && (
                        <span className="truncate text-left">{label}</span>
                      )}

                      {!collapsed && premium && isPro && (
                        <span className="ml-auto rounded-md bg-linear-to-r from-purple-600 to-purple-700 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                          PRO
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              ),
            )}
          </nav>

          {/* =========================
              BOTTOM NAVIGATION
          ========================= */}
          <div className="mt-2 shrink-0 border-t border-border pt-4">
            <nav className="space-y-1.5">
              {bottomNavItems.map(({ label, path, icon: Icon }) =>
                label === "Logout" ? (
                  <button
                    key={path}
                    type="button"
                    title={collapsed ? label : undefined}
                    onClick={() => {
                      onClose();
                      setShowLogoutConfirm(true);
                    }}
                    className={`
                      group flex h-11 w-full cursor-pointer items-center rounded-xl
                      border text-sm transition-all duration-200
                      sm:h-12 sm:text-[15px]

                      ${collapsed ? "justify-center px-0" : "gap-3 px-3.5"}

                      border-transparent font-normal text-mutedtext hover:bg-primarylight hover:text-primary
                      `}
                  >
                    <Icon
                      size={20}
                      strokeWidth={1.6}
                      className="shrink-0 transition-colors text-mutedtext group-hover:text-primary"
                    />

                    {!collapsed && <span className="truncate">{label}</span>}
                  </button>
                ) : (
                  <NavLink
                    key={path}
                    to={path}
                    title={collapsed ? label : undefined}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `
                      group flex h-11 items-center rounded-xl
                      border text-sm transition-all duration-200
                      sm:h-12 sm:text-[15px]

                      ${collapsed ? "justify-center px-0" : "gap-3 px-3.5"}

                      ${
                        isActive
                          ? "border-primary bg-primary font-medium text-white shadow-sm"
                          : "border-transparent font-normal text-mutedtext hover:bg-primarylight hover:text-primary"
                      }
                      `
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon
                          size={20}
                          strokeWidth={isActive ? 2.4 : 1.6}
                          className={`
                            shrink-0 transition-colors
                            ${
                              isActive
                                ? "text-white"
                                : "text-mutedtext group-hover:text-primary"
                            }
                          `}
                        />

                        {!collapsed && (
                          <span className="truncate">{label}</span>
                        )}
                      </>
                    )}
                  </NavLink>
                ),
              )}
            </nav>
          </div>
        </div>
      </aside>
      <ConfirmModal
        open={showLogoutConfirm}
        title="Log out?"
        description="You'll be signed out on this device and redirected to the sign-in page."
        confirmLabel="Log Out"
        tone="danger"
        busy={loggingOut}
        onConfirm={confirmLogout}
        onCancel={() => setShowLogoutConfirm(false)}
      />
    </>
  );
};

export default Sidebar;
