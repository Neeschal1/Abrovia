import { useEffect, useState } from "react";
import { fetchAdmins, createAdmin } from "../api";

export default function Admins() {
  const [rows, setRows] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const load = async () => {
    const { status, data } = await fetchAdmins();
    if (status === 200) setRows(data.data);
  };

  useEffect(() => {
    load();
  }, []);

  const add = async (e) => {
    e.preventDefault();
    const { status, data } = await createAdmin(username.trim(), password);
    if (status === 201) {
      setUsername("");
      setPassword("");
      setMsg(`Admin "${data.data.username}" added.`);
      load();
    } else {
      setMsg(data?.detail || "Could not add admin.");
    }
  };

  return (
    <div>
      <h2>Admins</h2>
      <p className="page-sub">Anyone here can open this panel. New admins sign in with their own username + password.</p>
      <div className="panel">
        <h3>Add admin</h3>
        <form onSubmit={add}>
          <div className="field">
            <label>Username (min 3 chars)</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div className="field">
            <label>Password (min 6 chars)</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button className="btn small">Add admin</button>
          {msg && <span className="muted" style={{ marginLeft: 10 }}>{msg}</span>}
        </form>
      </div>
      <div className="panel">
        <table className="tbl">
          <thead><tr><th>ID</th><th>Username</th><th>Created</th></tr></thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.id}>
                <td className="mono">{a.id}</td>
                <td><strong>{a.username}</strong></td>
                <td className="muted">{a.created_at ? new Date(a.created_at).toLocaleString() : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
