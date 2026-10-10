import { useEffect, useState } from "react";
import { fetchNotifications, createNotification, deleteNotification } from "../api";

export default function Notifications() {
  const [rows, setRows] = useState([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [link, setLink] = useState("");
  const [msg, setMsg] = useState("");

  const load = async () => {
    const { status, data } = await fetchNotifications({ limit: 200 });
    if (status === 200) setRows(data.data);
  };

  useEffect(() => {
    load();
  }, []);

  const post = async (e) => {
    e.preventDefault();
    const { status } = await createNotification({ title, message, link });
    if (status === 201) {
      setTitle("");
      setMessage("");
      setLink("");
      setMsg("Broadcast posted.");
      load();
    } else {
      setMsg("Post failed.");
    }
  };

  const remove = async (id) => {
    if (!window.confirm(`Delete notification #${id}?`)) return;
    const { status } = await deleteNotification(id);
    if (status === 200) load();
  };

  return (
    <div>
      <h2>Notifications</h2>
      <p className="page-sub">Broadcasts reach every user.</p>
      <div className="panel">
        <h3>New broadcast</h3>
        <form onSubmit={post}>
          <div className="field">
            <label>Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div className="field">
            <label>Message</label>
            <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} />
          </div>
          <div className="field">
            <label>Link (optional)</label>
            <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="/dashboard/matches" />
          </div>
          <button className="btn small">Post broadcast</button>
          {msg && <span className="muted" style={{ marginLeft: 10 }}>{msg}</span>}
        </form>
      </div>
      <div className="panel">
        <table className="tbl">
          <thead><tr><th>ID</th><th>Title</th><th>Message</th><th>Posted</th><th></th></tr></thead>
          <tbody>
            {rows.map((n) => (
              <tr key={n.id}>
                <td className="mono">{n.id}</td>
                <td>{n.title}</td>
                <td>{n.message}</td>
                <td className="muted">{n.created_at ? new Date(n.created_at).toLocaleString() : "—"}</td>
                <td>
                  <button className="btn small bad" onClick={() => remove(n.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
