import { useEffect, useState } from "react";
import { fetchReviews, deleteReview } from "../api";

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
      <h2>Reviews</h2>
      <p className="page-sub">{total} student reviews.</p>
      <div className="panel">
        <table className="tbl">
          <thead><tr><th>ID</th><th>Author</th><th>Stars</th><th>Review</th><th></th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="mono">{r.id}</td>
                <td>{r.author}<br /><span className="muted">{r.email || ""}</span></td>
                <td>{"★".repeat(r.stars)}</td>
                <td>{r.description}</td>
                <td>
                  <button className="btn small bad" onClick={() => remove(r.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
