import React, { useState } from 'react';

export function AiCodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-[var(--radius-md,10px)] border border-[var(--line)] bg-[var(--surface-2,var(--surface))] overflow-hidden">
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-[var(--line-2)] text-xs text-[var(--ink-3)]">
        <span className="font-mono">{language}</span>
        <button type="button" data-sc-copy aria-label="复制代码" onClick={handleCopy} className="px-2 py-0.5 rounded hover:bg-[var(--hover)] text-[var(--ink-2)]">
          {copied ? '已复制' : '复制'}
        </button>
      </div>
      <pre className="p-3 m-0 overflow-x-auto text-xs font-mono text-[var(--ink)] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}
