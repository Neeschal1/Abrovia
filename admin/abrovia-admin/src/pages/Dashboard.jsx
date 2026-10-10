import { useEffect, useState } from "react";
import { fetchStats } from "../api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats().then(({ status, data }) => {
      if (status === 200) setStats(data.data);
    });
  }, []);

  if (!stats) return <div className="loading">Loading stats…</div>;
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
      <h2>Dashboard</h2>
      <p className="page-sub">Abrovia at a glance.</p>
      <div className="grid-cards">
        {cards.map(([label, value, hint]) => (
          <div className="stat" key={label}>
            <div className="label">{label}</div>
            <div className="value">{value}</div>
            <div className="hint">{hint}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
