import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchUserDetail } from "../api";

const fmt = (v) => (v ? new Date(v).toLocaleString() : "—");

export default function UserDetail() {
  const { id } = useParams();
  const [u, setU] = useState(null);

  useEffect(() => {
    fetchUserDetail(id).then(({ status, data }) => {
      if (status === 200) setU(data.data);
    });
  }, [id]);

  if (!u) return <div className="loading">Loading user…</div>;
  const p = u.profile || {};

  return (
    <div>
      <h2>{u.fullname || u.email}</h2>
      <p className="page-sub">
        <Link to="/users">← all users</Link> · {u.email} · joined {fmt(u.created_at)} · last login {fmt(u.last_login)}
      </p>

      <div className="panel">
        <h3>Profile</h3>
        {p.basic ? (
          <table className="tbl">
            <tbody>
              <tr><td>Name</td><td>{p.basic.fullname}</td></tr>
              <tr><td>Email</td><td>{p.basic.email}</td></tr>
              <tr><td>Phone</td><td>{p.basic.phonenumber}</td></tr>
              <tr><td>Address</td><td>{p.basic.address}</td></tr>
              <tr><td>Education</td><td>{p.academics?.education_level} · {p.academics?.cgpa_or_percent} · {p.academics?.graduation_year}</td></tr>
              <tr><td>Destination</td><td>{p.goals?.preferred_destination} · {p.goals?.degree} · {p.goals?.field_of_study}</td></tr>
            </tbody>
          </table>
        ) : (
          <p className="muted">No profile yet.</p>
        )}
      </div>

      <div className="panel">
        <h3>Payments ({u.payments.length})</h3>
        <table className="tbl">
          <thead><tr><th>ID</th><th>Amount</th><th>Status</th><th>Submitted</th></tr></thead>
          <tbody>
            {u.payments.map((x) => (
              <tr key={x.id}>
                <td className="mono">{x.id}</td>
                <td>{x.currency} {x.amount}</td>
                <td><span className="pill grey">{x.status}</span></td>
                <td className="muted">{fmt(x.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="panel">
        <h3>Notes ({u.notes.length}) · Saved ({u.saved_universities.length}) · Reviews ({u.reviews.length})</h3>
        {u.notes.map((n) => (
          <p key={n.id} className="muted">• {n.heading} — {n.description?.slice(0, 80)}</p>
        ))}
        {u.saved_universities.map((s) => (
          <p key={s.id} className="muted">• saved {s.name} ({s.country})</p>
        ))}
        {u.reviews.map((r) => (
          <p key={r.id} className="muted">• {r.stars}★ — {r.description?.slice(0, 80)}</p>
        ))}
      </div>
    </div>
  );
}
