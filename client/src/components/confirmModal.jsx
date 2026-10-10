import { LogOut, X } from "lucide-react";

export const ConfirmModal = ({
  open,
  title = "Are you sure?",
  description = "",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  tone = "primary",
  busy = false,
  onConfirm,
  onCancel,
}) => {
  if (!open) return null;

  const confirmClass =
    tone === "danger"
      ? "bg-error hover:opacity-90"
      : "bg-primary hover:bg-primarydark";

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      onClick={onCancel}
      role="presentation"
    >
      <div
        className="w-full max-w-sm overflow-hidden rounded-3xl border border-border bg-surface shadow-xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="flex items-start justify-between gap-3 p-5 pb-0">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
              tone === "danger"
                ? "bg-error/10 text-error"
                : "bg-primarylight text-primary"
            }`}
          >
            <LogOut size={19} />
          </span>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close dialog"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-mutedtext transition hover:bg-primarylight hover:text-primary"
          >
            <X size={15} />
          </button>
        </div>
        <div className="p-5">
          <h3 className="text-[16px] font-bold text-text">{title}</h3>
          {description && (
            <p className="mt-1.5 text-[13px] leading-6 text-mutedtext">
              {description}
            </p>
          )}
          <div className="mt-5 flex gap-2">
            <button
              type="button"
              onClick={onCancel}
              disabled={busy}
              className="h-11 flex-1 cursor-pointer rounded-[20px] border border-border text-[13px] font-semibold text-mutedtext transition hover:border-primary hover:text-primary disabled:opacity-50"
            >
              {cancelLabel}
            </button>
            <button
              type="button"
              onClick={onConfirm}
              disabled={busy}
              className={`h-11 flex-1 cursor-pointer rounded-[20px] text-[13px] font-semibold text-white shadow-sm transition disabled:opacity-60 ${confirmClass}`}
            >
              {busy ? "Please wait…" : confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
