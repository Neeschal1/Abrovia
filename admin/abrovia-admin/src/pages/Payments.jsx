import { useEffect, useState } from "react";
import { fetchPayments, reviewPayment, receiptUrl } from "../api";

const pill = (s) =>
  s === "approved" ? "green" : s === "pending" ? "amber" : s === "rejected" ? "red" : "grey";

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
      <h2>Payments</h2>
      <p className="page-sub">{total} submissions. Open the screenshot, then approve or reject.</p>
      <div className="toolbar">
        <select value={filter} onChange={(e) => { setFilter(e.target.value); load(e.target.value); }}>
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="cancelled">Cancelled</option>
        </select>
        {msg && <span className="muted">{msg}</span>}
      </div>
      <div className="panel">
        <table className="tbl">
          <thead>
            <tr><th>ID</th><th>User</th><th>Receipt</th><th>Amount</th><th>Status</th><th>Submitted</th><th></th></tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id}>
                <td className="mono">{p.id}</td>
                <td>{p.fullname || p.email}<br /><span className="muted">{p.email}</span></td>
                <td>
                  {p.receipt_url ? (
                    <img className="receipt-thumb" src={receiptUrl(p.receipt_path)} alt="receipt" onClick={() => setView(p)} />
                  ) : "—"}
                </td>
                <td>{p.currency} {p.amount}</td>
                <td><span className={`pill ${pill(p.status)}`}>{p.status}</span></td>
                <td className="muted">{p.created_at ? new Date(p.created_at).toLocaleString() : "—"}</td>
                <td>
                  <div className="row-actions">
                    {p.receipt_url && <button className="btn small ghost" onClick={() => setView(p)}>Screenshot</button>}
                    {p.status === "pending" && (
                      <>
                        <button className="btn small ok" onClick={() => decide(p.id, "approved")}>Approve</button>
                        <button className="btn small bad" onClick={() => decide(p.id, "rejected")}>Reject</button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {view && (
        <div className="modal-backdrop" onClick={() => setView(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Payment #{view.id} — {view.fullname || view.email}</h3>
            <p className="muted">{view.currency} {view.amount} · {view.status}</p>
            <img className="full" src={receiptUrl(view.receipt_path)} alt="payment screenshot" />
            <div className="row-actions" style={{ marginTop: 14 }}>
              {view.status === "pending" && (
                <>
                  <button className="btn small ok" onClick={() => decide(view.id, "approved")}>Approve</button>
                  <button className="btn small bad" onClick={() => decide(view.id, "rejected")}>Reject</button>
                </>
              )}
              <button className="btn small ghost" onClick={() => setView(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
