import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./sidebar";
import DashboardHeader from "./header";

const SCROLL_KEY = "abrovia-dashboard-scroll";
const SIDEBAR_WIDTH_KEY = "abrovia-sidebar-width";
const SIDEBAR_MIN = 80;
const SIDEBAR_DEFAULT = 256;

const readSidebarWidth = () => {
  try {
    const saved = Number(localStorage.getItem(SIDEBAR_WIDTH_KEY));
    if (Number.isFinite(saved)) {
      return Math.min(
        Math.floor(window.innerWidth / 2),
        Math.max(SIDEBAR_MIN, saved),
      );
    }
  } catch {
    /* storage unavailable */
  }
  return SIDEBAR_DEFAULT;
};

const readScrollStore = () => {
  try {
    return JSON.parse(sessionStorage.getItem(SCROLL_KEY) || "{}") || {};
  } catch {
    return {};
  }
};

const Template = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(readSidebarWidth);
  const [resizing, setResizing] = useState(false);
  const { pathname } = useLocation();
  const prevPath = useRef(pathname);

  const toggleSidebar = () => {
    setCollapsed((prev) => !prev);
  };

  // Manual resize: 80px (closed) minimum, half the viewport maximum.
  const clampWidth = (px) =>
    Math.min(Math.floor(window.innerWidth / 2), Math.max(SIDEBAR_MIN, px));

  const handleWidthChange = (px, done = false) => {
    const next = clampWidth(px);
    setSidebarWidth(next);
    setResizing(!done);
    if (next <= SIDEBAR_MIN + 40) {
      // Released near the closed size: snap shut.
      if (done) setCollapsed(true);
    } else {
      setCollapsed(false);
    }
    if (done) {
      try {
        localStorage.setItem(SIDEBAR_WIDTH_KEY, String(next));
      } catch {
        /* storage unavailable */
      }
    }
  };

  // Keep the saved width valid if the viewport itself shrinks.
  useEffect(() => {
    const onResize = () => setSidebarWidth((w) => clampWidth(w));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const toggleMobileSidebar = () => {
    setMobileOpen((prev) => !prev);
  };

  const closeMobileSidebar = () => {
    setMobileOpen(false);
  };

  // A full page refresh drops every remembered position — scroll state only
  // lives across in-app navigation, never across reloads.
  useEffect(() => {
    try {
      const nav = performance.getEntriesByType("navigation")[0];
      if (nav && nav.type === "reload") sessionStorage.removeItem(SCROLL_KEY);
    } catch {
      /* performance API unavailable */
    }
  }, []);

  // Remember each dashboard screen's scroll position and restore it when the
  // user comes back; fresh screens start at the top. University detail pages
  // always start at the top — never restore a remembered position there.
  useEffect(() => {
    const from = prevPath.current;
    if (from === pathname) return;
    try {
      const store = readScrollStore();
      store[from] = window.scrollY;
      sessionStorage.setItem(SCROLL_KEY, JSON.stringify(store));
    } catch {
      /* storage unavailable */
    }
    const isUniversityDetail = /^\/dashboard\/universities\/[^/]+\/?$/.test(pathname);
    const y = isUniversityDetail ? 0 : readScrollStore()[pathname] || 0;
    requestAnimationFrame(() => window.scrollTo(0, y));
    prevPath.current = pathname;
  }, [pathname]);

  return (
    <div className="min-h-screen bg-background" style={{ "--sbw": `${collapsed ? SIDEBAR_MIN : sidebarWidth}px` }}>
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onClose={closeMobileSidebar}
        onWidthChange={handleWidthChange}
      />
      <div
        className={`sb-content min-h-screen ${resizing ? "" : "transition-[margin] duration-200"} ${
          !collapsed && sidebarWidth >= 420 ? "sb-wide" : ""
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
