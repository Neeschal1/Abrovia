import { useEffect, useState } from "react";
import { fetchReviews, deleteReview } from "../api";
import { PageHead, Panel, TableWrap, Th, Td, SmallBtn } from "../ui.jsx";

export default function Reviews() {
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);

  const load = async () => {
    const { status, data } = await fetchReviews({ limit: 200 });
    if (status === 200) {
      setRows(data.data);
      setTotal(data.total);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!window.confirm(`Delete review #${id}?`)) return;
    const { status } = await deleteReview(id);
    if (status === 200) load();
  };

  return (
    <div>
      <PageHead title="Reviews" sub={`${total} student reviews.`} />
      <Panel>
        <TableWrap>
          <thead><tr><Th>ID</Th><Th>Author</Th><Th>Stars</Th><Th>Review</Th><Th></Th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="transition hover:bg-primarylight/40">
                <Td className="font-mono text-[12px]">{r.id}</Td>
                <Td>{r.author}<br /><span className="text-mutedtext">{r.email || ""}</span></Td>
                <Td className="text-secondary">{"★".repeat(r.stars)}</Td>
                <Td>{r.description}</Td>
                <Td><SmallBtn tone="bad" onClick={() => remove(r.id)}>Delete</SmallBtn></Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </Panel>
    </div>
  );
}
