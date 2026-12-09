import React from 'react';

export interface ScButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  loading?: boolean;
}

export function ScButton({ variant = 'secondary', loading = false, disabled, children, className = '', ...rest }: ScButtonProps) {
  const variantClass =
    variant === 'primary'
      ? 'bg-[var(--btn-primary-bg,var(--brand))] text-white border-[var(--btn-primary-line,var(--brand))]'
      : variant === 'danger'
        ? 'bg-transparent text-[var(--error)] border-[var(--error-line,var(--error))]'
        : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--line)] hover:bg-[var(--hover)]';

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`inline-flex items-center justify-center gap-1.5 h-[34px] px-3.5 text-[13px] font-medium border transition active:translate-y-[0.5px] disabled:opacity-50 ${variantClass} ${className}`}
      {...rest}
    >
      {loading ? <span aria-hidden="true">…</span> : null}
      {children}
    </button>
  );
}
