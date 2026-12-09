import React, { useState } from 'react';

export function ScPopover({ triggerLabel, children }: { triggerLabel: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative inline-block">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="h-7 px-2.5 text-xs border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded"
      >
        {triggerLabel}
      </button>
      {open ? (
        <div
          data-sc-layer="popover"
          role="dialog"
          className="absolute right-0 mt-1.5 z-[1420] min-w-[200px] p-3 bg-[var(--surface)] border border-[var(--line)] shadow-[var(--shadow-lg)] rounded-[var(--radius-md,10px)]"
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
