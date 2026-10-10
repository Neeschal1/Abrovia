import { useEffect, useState } from "react";
import { fetchStats, fetchPresence } from "../api";
import { PageHead, Panel, TableWrap, Th, Td, Loading } from "../ui.jsx";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [live, setLive] = useState(null);

  useEffect(() => {
    fetchStats().then(({ status, data }) => {
      if (status === 200) setStats(data.data);
    });
  }, []);

  // Live presence refreshes every 15s while the dashboard is open.
  useEffect(() => {
    let active = true;
    const pull = async () => {
      const { status, data } = await fetchPresence();
      if (active && status === 200) setLive(data.data);
    };
    pull();
    const timer = setInterval(pull, 15000);
    return () => {
      active = false;
      clearInterval(timer);
    };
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

  const ago = (s) => (s < 5 ? "just now" : s < 60 ? `${s}s ago` : `${Math.floor(s / 60)}m ago`);

  return (
    <div>
      <PageHead title="Dashboard" sub="Abrovia at a glance." />
      <Panel
        title={`Live now — ${live ? live.live_count : "…"} online`}
      >
        {!live ? (
          <p className="text-[13px] text-mutedtext">Checking who is online…</p>
        ) : live.live_count === 0 ? (
          <p className="text-[13px] text-mutedtext">Nobody on the site right now.</p>
        ) : (
          <TableWrap>
            <thead>
              <tr><Th>User</Th><Th>Email</Th><Th>Last seen</Th><Th>On endpoint</Th></tr>
            </thead>
            <tbody>
              {live.users.map((u) => (
                <tr key={u.user_id} className="transition hover:bg-primarylight/40">
                  <Td className="font-semibold">
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-success" />
                    {u.fullname || `user #${u.user_id}`}
                  </Td>
                  <Td>{u.email || "—"}</Td>
                  <Td className="text-mutedtext">{ago(u.last_seen_seconds_ago)}</Td>
                  <Td className="font-mono text-[12px]">{u.last_endpoint}</Td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        )}
      </Panel>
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
