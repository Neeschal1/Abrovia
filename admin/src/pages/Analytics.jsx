import { useEffect, useState } from "react";
import { fetchApiHits } from "../api";
import { PageHead, Panel, TableWrap, Th, Td, Loading } from "../ui.jsx";

export default function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchApiHits().then(({ status, data }) => {
      if (status === 200) setData(data.data);
    });
  }, []);

  if (!data) return <Loading text="Loading analytics…" />;

  return (
    <div>
      <PageHead
        title="API Analytics"
        sub={`${data.total} hits tracked since last server restart. Counters reset on deploy — treat as a live window, not history.`}
      />
      <Panel title="Hits per URL">
        <TableWrap>
          <thead><tr><Th>URL</Th><Th>Hits</Th></tr></thead>
          <tbody>
            {(data.by_url || []).map((r) => (
              <tr key={r.url} className="transition hover:bg-primarylight/40">
                <Td className="font-mono text-[12px]">{r.url}</Td>
                <Td className="font-bold">{r.hits}</Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </Panel>
      <Panel title="Heaviest hitters (identity : IP)">
        <TableWrap>
          <thead><tr><Th>Who</Th><Th>Hits</Th></tr></thead>
          <tbody>
            {(data.top_hitters || []).map((r) => (
              <tr key={r.who} className="transition hover:bg-primarylight/40">
                <Td className="font-mono text-[12px]">{r.who}</Td>
                <Td className="font-bold">{r.hits}</Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </Panel>
      <Panel title="Recent hits">
        <TableWrap>
          <thead><tr><Th>Time</Th><Th>Method</Th><Th>Path</Th><Th>Status</Th><Th>Identity</Th></tr></thead>
          <tbody>
            {(data.recent || []).slice(0, 50).map((r, i) => (
              <tr key={i} className="transition hover:bg-primarylight/40">
                <Td className="text-mutedtext">{new Date(r.ts * 1000).toLocaleTimeString()}</Td>
                <Td className="font-mono text-[12px]">{r.method}</Td>
                <Td className="font-mono text-[12px]">{r.path}</Td>
                <Td>{r.status}</Td>
                <Td className="font-mono text-[12px]">{r.identity}</Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </Panel>
    </div>
  );
}
