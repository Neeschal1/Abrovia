import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchUsers, toggleUserAdmin } from "../api";

const planPill = (plan) =>
  plan === "premium" ? "green" : plan === "pending" ? "amber" : "grey";

export default function Users() {
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState("");

  const load = async (query = "") => {
    const { status, data } = await fetchUsers({ limit: 200, q: query });
    if (status === 200) {
      setRows(data.data);
      setTotal(data.total);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const flip = async (u) => {
    if (!window.confirm(`${u.is_admin ? "Remove" : "Grant"} app-admin for ${u.email}?`)) return;
    const { status } = await toggleUserAdmin(u.id, !u.is_admin);
    if (status === 200) {
      setMsg("Updated.");
      load(q);
    } else {
      setMsg("Update failed.");
    }
  };

  return (
    <div>
      <h2>Users</h2>
      <p className="page-sub">{total} signed up.</p>
      <div className="toolbar">
        <input
          placeholder="Search name or email…"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            load(e.target.value);
          }}
        />
        {msg && <span className="muted">{msg}</span>}
      </div>
      <div className="panel">
        <table className="tbl">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Plan</th>
              <th>Profile</th>
              <th>Last login</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((u) => (
              <tr key={u.id}>
                <td className="mono">{u.id}</td>
                <td>{u.fullname || "—"}</td>
                <td>{u.email}</td>
                <td>
                  <span className={`pill ${planPill(u.plan)}`}>{u.plan}</span>
                  {u.is_admin && <span className="pill blue"> admin</span>}
                </td>
                <td>{u.has_profile ? "yes" : "no"}</td>
                <td className="muted">{u.last_login ? new Date(u.last_login).toLocaleString() : "never"}</td>
                <td>
                  <div className="row-actions">
                    <Link className="btn small ghost" to={`/users/${u.id}`}>
                      View
                    </Link>
                    <button className="btn small ghost" onClick={() => flip(u)}>
                      {u.is_admin ? "Unmake admin" : "Make admin"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
