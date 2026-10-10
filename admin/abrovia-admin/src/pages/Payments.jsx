import { useEffect, useState } from "react";
import { fetchPayments, reviewPayment, receiptUrl } from "../api";
import { PageHead, Panel, Pill, TableWrap, Th, Td, SmallBtn, statusTone } from "../ui.jsx";

export default function Payments() {
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [filter, setFilter] = useState("");
  const [view, setView] = useState(null);
  const [msg, setMsg] = useState("");

  const load = async (f = "") => {
    const { status, data } = await fetchPayments({ limit: 200, status_filter: f });
    if (status === 200) {
      setRows(data.data);
      setTotal(data.total);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const decide = async (id, decision) => {
    if (!window.confirm(`${decision} payment #${id}?`)) return;
    const { status } = await reviewPayment(id, decision);
    if (status === 200) {
      setMsg(`Payment ${decision}.`);
      setView(null);
      load(filter);
    } else {
      setMsg("Action failed.");
    }
  };

  return (
    <div>
      <PageHead title="Payments" sub={`${total} submissions. Open the screenshot, then approve or reject.`} />
      <div className="mb-3.5 flex flex-wrap items-center gap-2.5">
        <select
          value={filter}
          onChange={(e) => { setFilter(e.target.value); load(e.target.value); }}
          className="h-11 rounded-xl border border-border bg-surface px-3 text-[13px] text-text outline-none focus:border-primary"
        >
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="cancelled">Cancelled</option>
        </select>
        {msg && <span className="text-[13px] text-mutedtext">{msg}</span>}
      </div>
      <Panel>
        <TableWrap>
          <thead>
            <tr><Th>ID</Th><Th>User</Th><Th>Receipt</Th><Th>Amount</Th><Th>Status</Th><Th>Submitted</Th><Th></Th></tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id} className="transition hover:bg-primarylight/40">
                <Td className="font-mono text-[12px]">{p.id}</Td>
                <Td>{p.fullname || p.email}<br /><span className="text-mutedtext">{p.email}</span></Td>
                <Td>
                  {p.receipt_url ? (
                    <img
                      className="h-16 w-16 cursor-zoom-in rounded-xl border border-border object-cover"
                      src={receiptUrl(p.receipt_path)}
                      alt="receipt"
                      onClick={() => setView(p)}
                    />
                  ) : "—"}
                </Td>
                <Td>{p.currency} {p.amount}</Td>
                <Td><Pill tone={statusTone(p.status)}>{p.status}</Pill></Td>
                <Td className="text-mutedtext">{p.created_at ? new Date(p.created_at).toLocaleString() : "—"}</Td>
                <Td>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    {p.receipt_url && <SmallBtn onClick={() => setView(p)}>Screenshot</SmallBtn>}
                    {p.status === "pending" && (
                      <>
                        <SmallBtn tone="ok" onClick={() => decide(p.id, "approved")}>Approve</SmallBtn>
                        <SmallBtn tone="bad" onClick={() => decide(p.id, "rejected")}>Reject</SmallBtn>
                      </>
                    )}
                  </div>
                </Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </Panel>

      {view && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setView(null)}>
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-surface p-5 shadow-xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[15px] font-bold text-text">Payment #{view.id} — {view.fullname || view.email}</h3>
            <p className="mt-1 text-[13px] text-mutedtext">{view.currency} {view.amount} · {view.status}</p>
            <img className="mt-3 w-full rounded-xl" src={receiptUrl(view.receipt_path)} alt="payment screenshot" />
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              {view.status === "pending" && (
                <>
                  <SmallBtn tone="ok" onClick={() => decide(view.id, "approved")}>Approve</SmallBtn>
                  <SmallBtn tone="bad" onClick={() => decide(view.id, "rejected")}>Reject</SmallBtn>
                </>
              )}
              <SmallBtn onClick={() => setView(null)}>Close</SmallBtn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
