import { useEffect, useState } from "react";
import { fetchPayments, reviewPayment, fetchReceiptUrl } from "../api";
import { PageHead, Panel, Pill, TableWrap, Th, Td, SmallBtn, statusTone } from "../ui.jsx";

const ReceiptThumb = ({ payment, onOpen }) => {
  const [src, setSrc] = useState(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let active = true;
    if (!payment.has_receipt) {
      setMissing(true);
      return;
    }
    fetchReceiptUrl(payment.id).then((url) => {
      if (!active) return;
      if (url) setSrc(url);
      else setMissing(true);
    });
    return () => {
      active = false;
    };
  }, [payment.id, payment.has_receipt]);

  if (missing) return <span className="text-[12px] text-mutedtext">gone</span>;
  if (!src) return <span className="text-[12px] text-mutedtext">…</span>;
  return (
    <img
      className="h-16 w-16 cursor-zoom-in rounded-xl border border-border object-cover"
      src={src}
      alt="receipt"
      onClick={() => onOpen(payment)}
    />
  );
};

const ReceiptView = ({ payment }) => {
  const [src, setSrc] = useState(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let active = true;
    if (!payment.has_receipt) {
      setMissing(true);
      return;
    }
    fetchReceiptUrl(payment.id).then((url) => {
      if (!active) return;
      if (url) setSrc(url);
      else setMissing(true);
    });
    return () => {
      active = false;
    };
  }, [payment.id, payment.has_receipt]);

  if (missing)
    return (
      <p className="mt-3 rounded-xl bg-secondary/10 p-4 text-[13px] leading-6 text-mutedtext">
        Screenshot file was lost before persistent storage was enabled on the
        server. Ask the user to resubmit — new uploads are kept permanently.
      </p>
    );
  if (!src) return <p className="mt-3 text-[13px] text-mutedtext">Loading screenshot…</p>;
  return <img className="mt-3 w-full rounded-xl" src={src} alt="payment screenshot" />;
};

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

  const decide = async (id, decision, plan) => {
    const label = decision === "approved" ? `approve as ${plan}` : decision;
    if (!window.confirm(`${label} payment #${id}?`)) return;
    const { status } = await reviewPayment(id, decision, plan);
    if (status === 200) {
      setMsg(`Payment ${decision}${decision === "approved" ? ` (${plan})` : ""}.`);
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
            <tr><Th>ID</Th><Th>User</Th><Th>Receipt</Th><Th>Amount</Th><Th>Plan</Th><Th>Status</Th><Th>Submitted</Th><Th></Th></tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id} className="transition hover:bg-primarylight/40">
                <Td className="font-mono text-[12px]">{p.id}</Td>
                <Td>{p.fullname || p.email}<br /><span className="text-mutedtext">{p.email}</span></Td>
                <Td>
                  <ReceiptThumb payment={p} onOpen={setView} />
                </Td>
                <Td>{p.currency} {p.amount}</Td>
                <Td><Pill tone={p.plan === "vip" ? "amber" : "blue"}>{p.plan || "premium"}</Pill></Td>
                <Td><Pill tone={statusTone(p.status)}>{p.status}</Pill></Td>
                <Td className="text-mutedtext">{p.created_at ? new Date(p.created_at).toLocaleString() : "—"}</Td>
                <Td>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    {p.has_receipt && <SmallBtn onClick={() => setView(p)}>Screenshot</SmallBtn>}
                    {p.status === "pending" && (
                      <>
                        <SmallBtn tone="ok" onClick={() => decide(p.id, "approved", p.plan || "premium")}>Premium</SmallBtn>
                        <SmallBtn tone="ok" onClick={() => decide(p.id, "approved", "vip")}>VIP</SmallBtn>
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
            <ReceiptView payment={view} />
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              {view.status === "pending" && (
                <>
                  <SmallBtn tone="ok" onClick={() => decide(view.id, "approved", view.plan || "premium")}>Premium</SmallBtn>
                  <SmallBtn tone="ok" onClick={() => decide(view.id, "approved", "vip")}>VIP</SmallBtn>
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
