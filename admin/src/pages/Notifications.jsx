import { useEffect, useState } from "react";
import { fetchNotifications, createNotification, deleteNotification } from "../api";
import { PageHead, Panel, TableWrap, Th, Td, SmallBtn } from "../ui.jsx";

const inputCls =
  "mt-1.5 h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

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
      <PageHead title="Notifications" sub="Broadcasts reach every user." />
      <Panel title="New broadcast">
        <form onSubmit={post}>
          <label className="block text-[12px] font-semibold text-text">
            Title
            <input value={title} onChange={(e) => setTitle(e.target.value)} required className={inputCls} />
          </label>
          <label className="mt-3 block text-[12px] font-semibold text-text">
            Message
            <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} className={`${inputCls} h-auto py-3`} />
          </label>
          <label className="mt-3 block text-[12px] font-semibold text-text">
            Link (optional)
            <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="/dashboard/matches" className={inputCls} />
          </label>
          <div className="mt-4 flex items-center gap-2.5">
            <SmallBtn type="submit">Post broadcast</SmallBtn>
            {msg && <span className="text-[13px] text-mutedtext">{msg}</span>}
          </div>
        </form>
      </Panel>
      <Panel>
        <TableWrap>
          <thead><tr><Th>ID</Th><Th>Title</Th><Th>Message</Th><Th>Posted</Th><Th></Th></tr></thead>
          <tbody>
            {rows.map((n) => (
              <tr key={n.id} className="transition hover:bg-primarylight/40">
                <Td className="font-mono text-[12px]">{n.id}</Td>
                <Td className="font-semibold">{n.title}</Td>
                <Td>{n.message}</Td>
                <Td className="text-mutedtext">{n.created_at ? new Date(n.created_at).toLocaleString() : "—"}</Td>
                <Td><SmallBtn tone="bad" onClick={() => remove(n.id)}>Delete</SmallBtn></Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </Panel>
    </div>
  );
}
