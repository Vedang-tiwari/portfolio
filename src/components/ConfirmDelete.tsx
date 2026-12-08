import { useEffect, useState } from "react";
import { AlertTriangle } from "lucide-react";

/** Typed-confirmation phrase required before anything is deleted. */
export const PROJECT_NAME = "Vedang Tiwari";

/**
 * Destructive-action guard. Nothing is removed until the owner types the
 * project name exactly, so accidental clicks can never delete content.
 */
export function ConfirmDelete({
  open,
  title,
  description,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title: string;
  description?: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const [value, setValue] = useState("");

  useEffect(() => {
    if (open) setValue("");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  if (!open) return null;

  const matches = value.trim() === PROJECT_NAME;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#080808]/80 p-5 backdrop-blur-xs"
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md border-2 border-[#ff5c65] bg-[#171717] p-6 shadow-[6px_6px_0_0_#000000]"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#ff5c65]" aria-hidden="true" />
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#ff5c65]">
              CONFIRM DESTRUCTIVE ACTION
            </p>
            <h2 className="mt-1 font-sans text-lg font-bold text-[#f4f4f0]">{title}</h2>
            {description && <p className="mt-1.5 text-sm text-[#aaa99f]">{description}</p>}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (matches) onConfirm();
          }}
          className="mt-5 grid gap-4"
        >
          <label className="text-sm">
            <span className="font-mono text-xs text-[#f4f4f0]">
              Type <code className="bg-[#080808] px-1.5 py-0.5 text-[#b7ff5a]">{PROJECT_NAME}</code>{" "}
              to confirm
            </span>
            <input
              autoFocus
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={PROJECT_NAME}
              className="mt-2 w-full border border-[#3b3b3b] bg-[#080808] px-3 py-2 text-sm text-[#f4f4f0] placeholder:text-[#77766f] focus-visible:border-[#ff5c65]"
            />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="submit"
              disabled={!matches}
              className="min-h-[40px] border border-[#ff5c65] bg-[#ff5c65] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#080808] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
            >
              Delete
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="min-h-[40px] border border-[#3b3b3b] bg-[#080808] px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#aaa99f] transition-colors hover:border-[#f4f4f0] hover:text-[#f4f4f0]"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
