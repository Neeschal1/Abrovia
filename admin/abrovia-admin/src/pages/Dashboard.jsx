import { useEffect, useState } from "react";
import { fetchStats } from "../api";
import { PageHead, Loading } from "../ui.jsx";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats().then(({ status, data }) => {
      if (status === 200) setStats(data.data);
    });
  }, []);

  if (!stats) return <Loading text="Loading stats…" />;
  const pay = stats.payments_by_status || {};

  const cards = [
    ["Total users", stats.total_users, `${stats.new_users_7d} new in 7 days`],
    ["Active users (30d)", stats.active_users_30d, "logged in recently"],
    ["Revenue earned", `Rs ${Number(stats.revenue_total).toLocaleString()}`, stats.revenue_currency],
    ["Pending payments", pay.pending || 0, "awaiting review"],
    ["Approved", pay.approved || 0, "subscribed users"],
    ["Total reviews", stats.total_reviews, "student reviews"],
    ["Research notes", stats.total_notes, "across users"],
    ["Saved universities", stats.total_saved_universities, "bookmarks"],
    ["Profiles", stats.total_profiles, "completed setups"],
    ["Notifications", stats.total_notifications, "broadcasts sent"],
    ["Admins", stats.total_admins, "panel accounts"],
  ];

  return (
    <div>
      <PageHead title="Dashboard" sub="Abrovia at a glance." />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
        {cards.map(([label, value, hint]) => (
          <div key={label} className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
            <div className="text-[11px] font-semibold text-mutedtext sm:text-[12px]">{label}</div>
            <div className="mt-1 text-xl font-extrabold text-text sm:text-2xl">{value}</div>
            <div className="mt-0.5 text-[11px] text-mutedtext sm:text-[12px]">{hint}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
