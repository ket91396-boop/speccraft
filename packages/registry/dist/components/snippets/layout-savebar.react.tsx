import React from 'react';

export function DirtySaveBar({
  dirty,
  saving = false,
  onDiscard,
  onSave
}: {
  dirty: boolean;
  saving?: boolean;
  onDiscard: () => void;
  onSave: () => void;
}) {
  if (!dirty) return null;
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-3 px-4 py-2.5 bg-[var(--tip-bg)] text-white shadow-[var(--shadow-lg)] rounded-full">
      <span className="text-xs">存在未保存的配置更改</span>
      <button type="button" onClick={onDiscard} className="px-2.5 py-1 text-xs bg-white/15 hover:bg-white/25 rounded-full">
        放弃更改
      </button>
      <button type="button" disabled={saving} onClick={onSave} className="px-3 py-1 text-xs font-medium bg-[var(--brand)] rounded-full disabled:opacity-60">
        {saving ? '保存中…' : '保存'}
      </button>
    </div>
  );
}
