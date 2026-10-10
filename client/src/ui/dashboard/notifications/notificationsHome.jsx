import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  BadgeDollarSign,
  BellRing,
  CalendarDays,
  CheckCircle2,
  CheckCheck,
  Clock,
  GraduationCap,
  Megaphone,
  UserRound,
} from "lucide-react";
import { UniversityDataStatic } from "../../../constants/UniversityDataStatic";
import { getSavedUniversityIds } from "../../../utils/savedUniversities";
import { getAppliedUniversityIds } from "../../../utils/appliedUniversities";
import { computeCompletion } from "../../../utils/profile";
import {
  ADMIN_WHATSAPP_URL,
  getSubscription,
  isPendingUser,
} from "../../../utils/subscription";
import { extractUSD, usePrices } from "../../../utils/currency";
import { usePreferences } from "../../../utils/preferences";
import {
  getMyNotifications,
  markNotificationRead,
} from "../../../services/notification/notificationApi";
import {
  Description,
  NormalTags,
  SmallDescription,
  SubTitle,
  Tags,
  Title,
} from "../../../components/componentsLayout";

const NotificationsHome = () => {
  const navigate = useNavigate();
  const { price } = usePrices();
  const { prefs } = usePreferences();

  const saved = useMemo(
    () =>
      getSavedUniversityIds()
        .map((id) => UniversityDataStatic.find((u) => u.id === id))
        .filter(Boolean),
    []
  );
  const appliedCount = getAppliedUniversityIds().length;
  const completion = useMemo(() => computeCompletion(), []);
  const subscription = getSubscription();
  const [broadcasts, setBroadcasts] = useState([]);

  // Admin broadcasts from the server — newest first, unread highlighted.
  useEffect(() => {
    let active = true;
    const load = async () => {
      const { status, data } = await getMyNotifications();
      if (!active || status !== 200) return;
      setBroadcasts(data?.data || []);
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const markRead = async (id) => {
    setBroadcasts((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    window.dispatchEvent(new Event("abrovia-notifications-changed"));
    await markNotificationRead(id);
  };

  const markAllRead = async () => {
    const unread = broadcasts.filter((n) => !n.read);
    setBroadcasts((prev) => prev.map((n) => ({ ...n, read: true })));
    window.dispatchEvent(new Event("abrovia-notifications-changed"));
    await Promise.all(unread.map((n) => markNotificationRead(n.id)));
  };

  const topScholarship = useMemo(() => {
    let best = null;
    UniversityDataStatic.forEach((u) => {
      (u.scholarships || []).forEach((s) => {
        const usd = extractUSD(s.detail);
        if (usd && (!best || usd > best.usd)) best = { ...s, usd, university: u };
      });
    });
    return best;
  }, []);

  const items = [];
  broadcasts.forEach((n) => {
    items.push({
      key: `admin-${n.id}`,
      icon: Megaphone,
      tone: n.read ? "bg-background text-mutedtext" : "bg-purple-600/10 text-purple-700",
      title: n.read ? n.title : `NEW · ${n.title}`,
      description: n.message,
      action: n.link ? { label: "Open", to: n.link } : null,
      unreadId: n.read ? null : n.id,
    });
  });
  if (isPendingUser(subscription)) {
    items.push({
      key: "pending",
      icon: Clock,
      tone: "bg-secondary/10 text-secondarydark",
      title: "Pro activation pending",
      description: "Screenshot received — message the admin for fast activation.",
      action: { label: "WhatsApp Admin", href: ADMIN_WHATSAPP_URL, external: true },
    });
  }
  if (completion.percent < 100) {
    items.push({
      key: "profile",
      icon: UserRound,
      tone: "bg-primarylight text-primary",
      title: `Profile ${completion.percent}% complete`,
      description: `${completion.totalCount - completion.filledCount} fields left — sharper matches await.`,
      action: { label: "Complete Profile", to: "/user-profile" },
    });
  }
  if (prefs.deadlineReminders) {
    saved.slice(0, 3).forEach((u) => {
      const next = u.deadlines?.[0];
      if (!next) return;
      items.push({
        key: `deadline-${u.id}`,
        icon: CalendarDays,
        tone: "bg-primarylight text-primary",
        title: `${u.name} — ${next.intake}`,
        description: `Deadline: ${next.date} · ${u.country}`,
        action: { label: "View", to: `/dashboard/universities/${u.id}` },
      });
    });
  }
  if (prefs.scholarshipAlerts && topScholarship) {
    items.push({
      key: "scholarship",
      icon: BadgeDollarSign,
      tone: "bg-secondary/10 text-secondarydark",
      title: `Scholarship up to ${price(topScholarship.usd)}/yr`,
      description: `${topScholarship.name} · ${topScholarship.university.name}`,
      action: { label: "View", to: `/dashboard/universities/${topScholarship.university.id}` },
    });
  }
  if (appliedCount > 0) {
    items.push({
      key: "applied",
      icon: CheckCircle2,
      tone: "bg-success/10 text-success",
      title: `Tracking ${appliedCount} application${appliedCount > 1 ? "s" : ""}`,
      description: "Review statuses and portal links in Applications.",
      action: { label: "Open", to: "/dashboard/applications" },
    });
  }
  if (saved.length === 0) {
    items.push({
      key: "saved-empty",
      icon: GraduationCap,
      tone: "bg-tertiary text-secondarydark",
      title: "No saved universities yet",
      description: "Heart universities in Explore to get deadline reminders here.",
      action: { label: "Explore", to: "/dashboard/universities" },
    });
  }
  if (!prefs.deadlineReminders && !prefs.scholarshipAlerts) {
    items.push({
      key: "muted",
      icon: BellRing,
      tone: "bg-background text-mutedtext",
      title: "Reminders are muted",
      description: "Turn deadline and scholarship alerts back on in Settings.",
      action: { label: "Settings", to: "/dashboard/settings" },
    });
  }

  return (
    <section className="mx-auto flex w-full flex-col gap-5 lg:w-[80%]">
      <div className="flex flex-col items-start gap-2">
        <Tags tagText="Notifications" />
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Your" />
          <span className="text-2xl font-bold text-primary">Alerts :)</span>
        </div>
        <div className="w-full lg:w-[80%]">
          <Description text="Deadlines, activation status and nudges — generated live from your saved list, profile and preferences." />
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <NormalTags tagText={`${items.length} notification${items.length === 1 ? "" : "s"}`} />
        {broadcasts.some((n) => !n.read) && (
          <button
            type="button"
            onClick={markAllRead}
            className="flex cursor-pointer items-center gap-1.5 text-[12px] font-semibold text-primary transition hover:text-primarydark"
          >
            <CheckCheck size={14} />
            Mark all read
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
          <SubTitle text="All caught up" />
          <SmallDescription text="Nothing needs your attention right now." />
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {items.map((item) => (
            <article
              key={item.key}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm transition-all duration-200 hover:border-primary/30 hover:shadow-md sm:flex-row sm:items-center"
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${item.tone}`}
              >
                <item.icon size={19} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-semibold text-text">
                  {item.title}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[12px] leading-5 text-mutedtext">
                  {item.description}
                </p>
              </div>
              {item.action ? (
                item.action.external ? (
                  <a
                    href={item.action.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 text-[12px] font-semibold text-white transition hover:bg-primarydark"
                  >
                    {item.action.label}
                    <ArrowUpRight size={13} />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (item.unreadId) markRead(item.unreadId);
                      navigate(item.action.to);
                    }}
                    className="h-10 shrink-0 cursor-pointer rounded-xl border border-border px-4 text-[12px] font-semibold text-primary transition hover:border-primary hover:bg-primarylight"
                  >
                    {item.action.label}
                  </button>
                )
              ) : item.unreadId ? (
                <button
                  type="button"
                  onClick={() => markRead(item.unreadId)}
                  className="h-10 shrink-0 cursor-pointer rounded-xl border border-border px-4 text-[12px] font-semibold text-primary transition hover:border-primary hover:bg-primarylight"
                >
                  Mark read
                </button>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default NotificationsHome;
