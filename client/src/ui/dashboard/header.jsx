import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
} from "lucide-react";

import { ProfileButton, ThemeToggle } from "../../components/componentsLayout";
import { usePreferences } from "../../utils/preferences";
import { USER_CHANGED_EVENT, getUserData } from "../../utils/profile";

const pageTitles = {
  "/dashboard": "Home",
  "/dashboard/universities": "Universities",
  "/dashboard/subjects": "Subjects",
  "/dashboard/research": "Research",
  "/dashboard/applications": "Applications",
  "/dashboard/documents": "Documents",
  "/dashboard/services": "Services",
  "/dashboard/profile": "Profile",
  "/dashboard/notifications": "Notifications",
  "/dashboard/settings": "Settings",
  "/dashboard/saved": "Saved",
  "/dashboard/blogs": "Blogs",
  "/dashboard/matches": "Matches",
  "/dashboard/communities": "Communities",
};

const DashboardHeader = ({
  collapsed = false,
  onCollapse,
  onMenuClick,
  hasUnread = true,
}) => {
  const { pathname } = useLocation();
  const title = pageTitles[pathname.replace(/\/$/, "")] ?? "Dashboard";
  const [userData, setUserData] = useState(getUserData);
  const navigation = useNavigate()
  const { prefs } = usePreferences();

  useEffect(() => {
    const sync = () => setUserData(getUserData());
    window.addEventListener(USER_CHANGED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(USER_CHANGED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  // The top-bar alert dot follows the notification preferences in Settings.
  const showAlertDot = hasUnread && (prefs.deadlineReminders || prefs.scholarshipAlerts);

  const handleNotification = () => {
    navigation('/notifications')
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between gap-3 border-b border-border bg-surface/90 px-4 backdrop-blur sm:h-18 sm:px-6 lg:h-20 lg:px-8 xl:px-10">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onCollapse}
          aria-label="Toggle sidebar"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-mutedtext transition-all duration-200 hover:bg-primarylight hover:text-primary lg:flex"
        >
          {collapsed ? (
            <PanelLeftOpen size={18} />
          ) : (
            <PanelLeftClose size={18} />
          )}
        </button>
        <div className="hidden h-5 w-px bg-border lg:block" />
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-mutedtext transition-all duration-200 hover:bg-primarylight hover:text-primary lg:hidden"
        >
          <Menu size={19} />
        </button>
        <h1 className="truncate text-sm font-medium text-text sm:text-[15px]">
          {title}
        </h1>
      </div>
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {/* <ThemeToggle /> */}
        <button
          type="button"
          aria-label="Notifications"
          onClick={handleNotification}
          className="relative flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-mutedtext transition-all duration-200 hover:bg-primarylight hover:text-primary sm:h-10 sm:w-10"
        >
          <Bell size={18} />

          {showAlertDot && (
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full border-2 border-white bg-error sm:right-3 sm:top-3" />
          )}
        </button>
        <ProfileButton data={userData} />
      </div>
    </header>
  );
};

export default DashboardHeader;