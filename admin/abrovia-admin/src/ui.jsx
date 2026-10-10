export const PageHead = ({ title, sub }) => (
  <div className="mb-5">
    <h2 className="text-2xl font-bold text-text">{title}</h2>
    {sub && <p className="mt-1 text-[13px] text-mutedtext">{sub}</p>}
  </div>
);

export const Panel = ({ title, children }) => (
  <section className="mb-4 rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
    {title && <h3 className="mb-3 text-[15px] font-bold text-text">{title}</h3>}
    {children}
  </section>
);

const PILL = {
  green: "bg-success/10 text-success",
  amber: "bg-secondary/15 text-secondarydark",
  red: "bg-error/10 text-error",
  blue: "bg-primary/10 text-primary",
  grey: "bg-background text-mutedtext",
};

export const Pill = ({ tone = "grey", children }) => (
  <span className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-bold ${PILL[tone]}`}>
    {children}
  </span>
);

export const planTone = (plan) =>
  plan === "premium" ? "green" : plan === "pending" ? "amber" : "grey";

export const statusTone = (s) =>
  s === "approved" ? "green" : s === "pending" ? "amber" : s === "rejected" ? "red" : "grey";

export const TableWrap = ({ children }) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-[640px] border-collapse text-[13px]">{children}</table>
  </div>
);

export const Th = ({ children }) => (
  <th className="border-b border-border px-2.5 py-2 text-left text-[11px] font-bold uppercase tracking-wide text-mutedtext">
    {children}
  </th>
);

export const Td = ({ children, className = "" }) => (
  <td className={`border-b border-border px-2.5 py-2.5 align-middle last:border-b-0 ${className}`}>{children}</td>
);

export const SmallBtn = ({ tone = "", onClick, children, type = "button" }) => (
  <button
    type={type}
    onClick={onClick}
    className={`flex h-9 cursor-pointer items-center justify-center rounded-xl px-3.5 text-[12px] font-bold transition ${
      tone === "ok"
        ? "bg-success text-white hover:opacity-90"
        : tone === "bad"
          ? "bg-error text-white hover:opacity-90"
          : "border border-border text-mutedtext hover:border-error hover:text-error"
    }`}
  >
    {children}
  </button>
);

export const Loading = ({ text = "Loading…" }) => (
  <div className="p-10 text-center text-[13px] text-mutedtext">{text}</div>
);
