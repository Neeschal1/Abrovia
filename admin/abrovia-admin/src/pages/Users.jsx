import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchUsers, toggleUserAdmin } from "../api";
import { PageHead, Panel, Pill, TableWrap, Th, Td, planTone } from "../ui.jsx";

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
      <PageHead title="Users" sub={`${total} signed up.`} />
      <div className="mb-3.5 flex flex-wrap items-center gap-2.5">
        <input
          placeholder="Search name or email…"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            load(e.target.value);
          }}
          className="h-11 w-full rounded-xl border border-border bg-surface px-4 text-sm text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 sm:max-w-xs"
        />
        {msg && <span className="text-[13px] text-mutedtext">{msg}</span>}
      </div>
      <Panel>
        <TableWrap>
          <thead>
            <tr>
              <Th>ID</Th>
              <Th>Name</Th>
              <Th>Email</Th>
              <Th>Plan</Th>
              <Th>Profile</Th>
              <Th>Last login</Th>
              <Th></Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((u) => (
              <tr key={u.id} className="transition hover:bg-primarylight/40">
                <Td className="font-mono text-[12px]">{u.id}</Td>
                <Td>{u.fullname || "—"}</Td>
                <Td>{u.email}</Td>
                <Td>
                  <Pill tone={planTone(u.plan)}>{u.plan}</Pill>{" "}
                  {u.is_admin && <Pill tone="blue">admin</Pill>}
                </Td>
                <Td>{u.has_profile ? "yes" : "no"}</Td>
                <Td className="text-mutedtext">{u.last_login ? new Date(u.last_login).toLocaleString() : "never"}</Td>
                <Td>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Link
                      to={`/users/${u.id}`}
                      className="flex h-9 items-center justify-center rounded-xl border border-border px-3.5 text-[12px] font-bold text-mutedtext transition hover:border-primary hover:text-primary"
                    >
                      View
                    </Link>
                    <button
                      onClick={() => flip(u)}
                      className="flex h-9 cursor-pointer items-center justify-center rounded-xl border border-border px-3.5 text-[12px] font-bold text-mutedtext transition hover:border-error hover:text-error"
                    >
                      {u.is_admin ? "Unmake admin" : "Make admin"}
                    </button>
                  </div>
                </Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </Panel>
    </div>
  );
}
