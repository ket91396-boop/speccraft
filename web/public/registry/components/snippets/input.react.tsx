import React from 'react';

export interface ScInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function ScInput({ label, error, id, className = '', ...rest }: ScInputProps) {
  const inputId = id || React.useId();
  return (
    <div className="flex flex-col gap-1.5 max-w-[640px]">
      <label htmlFor={inputId} className="text-xs font-medium text-[var(--ink-2)]">{label}</label>
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        className={`h-[34px] px-3 text-[13px] rounded-[var(--radius-sm,8px)] border bg-[var(--surface)] text-[var(--ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-ring)] ${error ? 'border-[var(--error)]' : 'border-[var(--line)] focus:border-[var(--brand)]'} ${className}`}
        {...rest}
      />
      {error ? <p className="text-xs text-[var(--error)]">{error}</p> : null}
    </div>
  );
}
