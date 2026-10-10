import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchUserDetail } from "../api";
import { PageHead, Panel, Loading } from "../ui.jsx";

const fmt = (v) => (v ? new Date(v).toLocaleString() : "—");

const KV = ({ k, v }) => (
  <tr className="transition hover:bg-primarylight/40">
    <td className="w-32 border-b border-border px-2.5 py-2.5 text-[12px] font-semibold text-mutedtext last:border-b-0">{k}</td>
    <td className="border-b border-border px-2.5 py-2.5 text-[13px] text-text last:border-b-0">{v}</td>
  </tr>
);

export default function UserDetail() {
  const { id } = useParams();
  const [u, setU] = useState(null);

  useEffect(() => {
    fetchUserDetail(id).then(({ status, data }) => {
      if (status === 200) setU(data.data);
    });
  }, [id]);

  if (!u) return <Loading text="Loading user…" />;
  const p = u.profile || {};

  return (
    <div>
      <PageHead
        title={u.fullname || u.email}
        sub={`${u.email} · joined ${fmt(u.created_at)} · last login ${fmt(u.last_login)}`}
      />
      <Link to="/users" className="mb-4 inline-block text-[13px] font-semibold text-primary hover:text-primarydark">
        ← all users
      </Link>

      <Panel title="Profile">
        {p.basic ? (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <tbody>
                <KV k="Name" v={p.basic.fullname} />
                <KV k="Email" v={p.basic.email} />
                <KV k="Phone" v={p.basic.phonenumber} />
                <KV k="Address" v={p.basic.address} />
                <KV k="Education" v={`${p.academics?.education_level || ""} · ${p.academics?.cgpa_or_percent || ""} · ${p.academics?.graduation_year || ""}`} />
                <KV k="Destination" v={`${p.goals?.preferred_destination || ""} · ${p.goals?.degree || ""} · ${p.goals?.field_of_study || ""}`} />
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-[13px] text-mutedtext">No profile yet.</p>
        )}
      </Panel>

      <Panel title={`Payments (${u.payments.length})`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-[13px]">
            <tbody>
              {u.payments.map((x) => (
                <tr key={x.id} className="transition hover:bg-primarylight/40">
                  <td className="border-b border-border px-2.5 py-2.5 font-mono text-[12px] last:border-b-0">{x.id}</td>
                  <td className="border-b border-border px-2.5 py-2.5 last:border-b-0">{x.currency} {x.amount}</td>
                  <td className="border-b border-border px-2.5 py-2.5 last:border-b-0">{x.status}</td>
                  <td className="border-b border-border px-2.5 py-2.5 text-mutedtext last:border-b-0">{fmt(x.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title={`Notes (${u.notes.length}) · Saved (${u.saved_universities.length}) · Reviews (${u.reviews.length})`}>
        <div className="flex flex-col gap-1.5 text-[13px] text-mutedtext">
          {u.notes.map((n) => (
            <p key={n.id}>• {n.heading} — {n.description?.slice(0, 80)}</p>
          ))}
          {u.saved_universities.map((s) => (
            <p key={s.id}>• saved {s.name} ({s.country})</p>
          ))}
          {u.reviews.map((r) => (
            <p key={r.id}>• {r.stars}★ — {r.description?.slice(0, 80)}</p>
          ))}
        </div>
      </Panel>
    </div>
  );
}
