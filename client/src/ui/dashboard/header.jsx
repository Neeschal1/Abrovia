import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  Clock,
  Crown,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
} from "lucide-react";

import { ProfileButton, ThemeToggle } from "../../components/componentsLayout";
import { usePreferences } from "../../utils/preferences";
import { USER_CHANGED_EVENT, getUserData } from "../../utils/profile";
import { SUBSCRIPTION_CHANGED_EVENT, getSubscription, isProUser, isVipUser, refreshSubscription } from "../../utils/subscription";
import { getUnreadCount } from "../../services/notification/notificationApi";

const pageTitles = {
  "/dashboard": "Home",
  "/dashboard/universities": "Universities",
  "/dashboard/subjects": "Subjects",
  "/dashboard/research": "Research",
  "/dashboard/applications": "Applications",
  "/dashboard/documents": "Documents",
  "/dashboard/matches": "Matches",
  "/dashboard/services": "Services",
  "/dashboard/countries": "Countries",
  "/dashboard/profile": "Profile",
  "/dashboard/notifications": "Notifications",
  "/dashboard/settings": "Settings",
  "/dashboard/saved": "Saved",
  "/dashboard/blogs": "Blogs",
  "/dashboard/matched-universities": "Premium",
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
  const [subscription, setSubscription] = useState(getSubscription);
  const navigation = useNavigate()
  const { prefs } = usePreferences();

  useEffect(() => {
    const syncUser = () => setUserData(getUserData());
    const syncSub = () => setSubscription(getSubscription());
    window.addEventListener(USER_CHANGED_EVENT, syncUser);
    window.addEventListener(SUBSCRIPTION_CHANGED_EVENT, syncSub);
    window.addEventListener("storage", syncUser);
    window.addEventListener("storage", syncSub);
    refreshSubscription();
    return () => {
      window.removeEventListener(USER_CHANGED_EVENT, syncUser);
      window.removeEventListener(SUBSCRIPTION_CHANGED_EVENT, syncSub);
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("storage", syncSub);
    };
  }, []);
  // The top-bar alert dot follows the notification preferences in Settings,
  // plus unread admin broadcasts from the server (polled every minute).
  const [serverUnread, setServerUnread] = useState(0);

  useEffect(() => {
    let active = true;
    const fetchUnread = async () => {
      // Skip background-tab / offline polls: the minute timer previously
      // fired even when hidden, wasting requests across all open sessions.
      if (document.hidden || !navigator.onLine) return;
      const { status, data } = await getUnreadCount();
      if (active && status === 200) setServerUnread(data?.unread || 0);
    };
    fetchUnread();
    const timer = setInterval(fetchUnread, 60000);
    const onChanged = () => fetchUnread();
    const onVisibility = () => {
      if (!document.hidden) fetchUnread();
    };
    window.addEventListener("abrovia-notifications-changed", onChanged);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener("abrovia-notifications-changed", onChanged);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const showAlertDot =
    serverUnread > 0 || (hasUnread && (prefs.deadlineReminders || prefs.scholarshipAlerts));

  const handleNotification = () => {
    navigation('/dashboard/notifications')
  }

  const goPremium = () => {
    navigation('/dashboard/matched-universities')
  }

  const isPro = isProUser(subscription);
  const isVip = isVipUser(subscription);
  const isPending = subscription.plan === "pending";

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
        {isVip ? (
          <button
            type="button"
            onClick={goPremium}
            title="VIP member — manage subscription"
            aria-label="VIP member — manage subscription"
            className="flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-amber-500/50 bg-amber-500/10 px-3 text-[12px] font-bold text-amber-700 transition hover:bg-amber-500/20 sm:h-10"
          >
            <Crown size={15} />
            <span className="hidden sm:inline">VIP</span>
          </button>
        ) : isPro ? (
          <button
            type="button"
            onClick={goPremium}
            title="Pro member — manage subscription"
            aria-label="Pro member — manage subscription"
            className="flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-purple-600/50 bg-purple-600/10 px-3 text-[12px] font-bold text-purple-700 transition hover:bg-purple-600/20 sm:h-10"
          >
            <Crown size={15} />
            <span className="hidden sm:inline">PRO</span>
          </button>
        ) : isPending ? (
          <button
            type="button"
            onClick={goPremium}
            title="Activation pending — check status"
            aria-label="Activation pending — check status"
            className="flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-secondary/50 bg-secondary/10 px-3 text-[12px] font-bold text-secondarydark transition hover:bg-secondary/20 sm:h-10"
          >
            <Clock size={15} />
            <span className="hidden sm:inline">Pending</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={goPremium}
            title="Go Premium — unlock Pro features"
            aria-label="Go Premium — unlock Pro features"
            className="flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-primary px-3 text-[12px] font-bold text-white shadow-sm transition hover:bg-primarydark sm:h-10 sm:px-4"
          >
            <Crown size={15} />
            <span className="hidden sm:inline">Go Premium</span>
          </button>
        )}
        <ThemeToggle />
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