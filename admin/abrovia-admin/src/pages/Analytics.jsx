import { useEffect, useState } from "react";
import { fetchApiHits } from "../api";

export default function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchApiHits().then(({ status, data }) => {
      if (status === 200) setData(data.data);
    });
  }, []);

  if (!data) return <div className="loading">Loading analytics…</div>;

  return (
    <div>
      <h2>API Analytics</h2>
      <p className="page-sub">
        {data.total} hits tracked since last server restart. Counters reset on deploy — treat as a live window, not history.
      </p>
      <div className="panel">
        <h3>Hits per URL</h3>
        <table className="tbl">
          <thead><tr><th>URL</th><th>Hits</th></tr></thead>
          <tbody>
            {(data.by_url || []).map((r) => (
              <tr key={r.url}>
                <td className="mono">{r.url}</td>
                <td><strong>{r.hits}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="panel">
        <h3>Heaviest hitters (identity : IP)</h3>
        <table className="tbl">
          <thead><tr><th>Who</th><th>Hits</th></tr></thead>
          <tbody>
            {(data.top_hitters || []).map((r) => (
              <tr key={r.who}>
                <td className="mono">{r.who}</td>
                <td><strong>{r.hits}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="panel">
        <h3>Recent hits</h3>
        <table className="tbl">
          <thead><tr><th>Time</th><th>Method</th><th>Path</th><th>Status</th><th>Identity</th></tr></thead>
          <tbody>
            {(data.recent || []).slice(0, 50).map((r, i) => (
              <tr key={i}>
                <td className="muted">{new Date(r.ts * 1000).toLocaleTimeString()}</td>
                <td className="mono">{r.method}</td>
                <td className="mono">{r.path}</td>
                <td>{r.status}</td>
                <td className="mono">{r.identity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
