import { useEffect, useState } from "react";
import {
  fetchServices,
  createService,
  updateService,
  deleteService,
} from "../api";
import { PageHead, Panel, TableWrap, Th, Td, SmallBtn, Pill } from "../ui.jsx";

const EMPTY = {
  provider_name: "",
  address: "",
  image_url: "",
  whatsapp_url: "",
  availability: "",
  service_tag: "",
};

const FIELDS = [
  ["provider_name", "Provider name *"],
  ["address", "Address"],
  ["image_url", "Image URL"],
  ["whatsapp_url", "WhatsApp URL"],
  ["availability", "Availability (e.g. Mon–Sat, 10am–6pm)"],
  ["service_tag", "Service tag (e.g. Visa Consulting)"],
];

export default function Services() {
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState("");

  const load = async () => {
    const { status, data } = await fetchServices({ limit: 200 });
    if (status === 200) {
      setRows(data.data);
      setTotal(data.total);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const call = editingId
      ? updateService(editingId, form)
      : createService(form);
    const { status, data } = await call;
    if (status === 201 || status === 200) {
      setForm(EMPTY);
      setEditingId(null);
      setMsg(editingId ? "Service updated." : "Service added.");
      load();
    } else {
      setMsg(data?.detail || "Save failed. Provider name is required.");
    }
  };

  const startEdit = (s) => {
    setEditingId(s.id);
    setForm({
      provider_name: s.provider_name || "",
      address: s.address || "",
      image_url: s.image_url || "",
      whatsapp_url: s.whatsapp_url || "",
      availability: s.availability || "",
      service_tag: s.service_tag || "",
    });
    window.scrollTo(0, 0);
  };

  const remove = async (id) => {
    if (!window.confirm(`Delete service #${id}?`)) return;
    const { status } = await deleteService(id);
    if (status === 200) {
      setMsg("Service deleted.");
      load();
    } else {
      setMsg("Delete failed.");
    }
  };

  const inputCls =
    "mt-1.5 h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

  return (
    <div>
      <PageHead title="Services" sub={`${total} consultant services live for paid users.`} />
      <Panel title={editingId ? `Edit service #${editingId}` : "Add service"}>
        <form onSubmit={submit}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {FIELDS.map(([key, label]) => (
              <label key={key} className="block text-[12px] font-semibold text-text">
                {label}
                <input
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  required={key === "provider_name"}
                  className={inputCls}
                />
              </label>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2.5">
            <button className="flex h-11 cursor-pointer items-center rounded-[20px] bg-primary px-6 text-[13px] font-bold text-white transition hover:bg-primarydark">
              {editingId ? "Save changes" : "Add service"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(EMPTY);
                }}
                className="flex h-11 cursor-pointer items-center rounded-[20px] border border-border px-6 text-[13px] font-semibold text-mutedtext transition hover:text-text"
              >
                Cancel
              </button>
            )}
            {msg && <span className="text-[13px] text-mutedtext">{msg}</span>}
          </div>
        </form>
      </Panel>
      <Panel>
        <TableWrap>
          <thead>
            <tr><Th>ID</Th><Th>Provider</Th><Th>Tag</Th><Th>Availability</Th><Th></Th></tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.id} className="transition hover:bg-primarylight/40">
                <Td className="font-mono text-[12px]">{s.id}</Td>
                <Td>
                  <strong>{s.provider_name}</strong>
                  <br />
                  <span className="text-mutedtext">{s.address}</span>
                </Td>
                <Td>{s.service_tag && <Pill tone="blue">{s.service_tag}</Pill>}</Td>
                <Td className="text-mutedtext">{s.availability || "—"}</Td>
                <Td>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <SmallBtn onClick={() => startEdit(s)}>Edit</SmallBtn>
                    <SmallBtn tone="bad" onClick={() => remove(s.id)}>Delete</SmallBtn>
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
