import React from 'react';

export function ScSearchBar({
  value,
  placeholder = '按名称或编号筛选',
  onChange
}: {
  value: string;
  placeholder?: string;
  onChange: (next: string) => void;
}) {
  return (
    <div className="relative inline-flex items-center w-full max-w-[320px]">
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full h-[34px] pl-3 pr-8 text-[13px] rounded-[var(--radius-sm,8px)] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] focus:border-[var(--brand)] focus:outline-none"
      />
      {value ? (
        <button
          type="button"
          aria-label="清空搜索"
          title="清空搜索"
          onClick={() => onChange('')}
          className="absolute right-1.5 w-6 h-6 inline-flex items-center justify-center rounded text-[var(--ink-3)] hover:bg-[var(--hover)] hover:text-[var(--ink)]"
        >
          ×
        </button>
      ) : null}
    </div>
  );
}
