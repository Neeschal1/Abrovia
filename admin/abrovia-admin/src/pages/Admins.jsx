import { useEffect, useState } from "react";
import { fetchAdmins, createAdmin } from "../api";
import { PageHead, Panel, TableWrap, Th, Td } from "../ui.jsx";

const inputCls =
  "mt-1.5 h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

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
      <PageHead title="Admins" sub="Anyone here can open this panel. New admins sign in with their own username + password." />
      <Panel title="Add admin">
        <form onSubmit={add}>
          <label className="block text-[12px] font-semibold text-text">
            Username (min 3 chars)
            <input value={username} onChange={(e) => setUsername(e.target.value)} required className={inputCls} />
          </label>
          <label className="mt-3 block text-[12px] font-semibold text-text">
            Password (min 6 chars)
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className={inputCls} />
          </label>
          <div className="mt-4 flex items-center gap-2.5">
            <button className="flex h-9 cursor-pointer items-center rounded-xl bg-primary px-3.5 text-[12px] font-bold text-white transition hover:bg-primarydark">
              Add admin
            </button>
            {msg && <span className="text-[13px] text-mutedtext">{msg}</span>}
          </div>
        </form>
      </Panel>
      <Panel>
        <TableWrap>
          <thead><tr><Th>ID</Th><Th>Username</Th><Th>Created</Th></tr></thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.id} className="transition hover:bg-primarylight/40">
                <Td className="font-mono text-[12px]">{a.id}</Td>
                <Td className="font-bold">{a.username}</Td>
                <Td className="text-mutedtext">{a.created_at ? new Date(a.created_at).toLocaleString() : "—"}</Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </Panel>
    </div>
  );
}
