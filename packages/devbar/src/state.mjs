/**
 * Pure state machine for SpecCraft DevBar (shared between browser bundle and Node unit tests).
 */
export function createDevBarState({
  themes = [],
  initialStyleId,
  initialAccentId,
  collapsed = false,
  hidden = false,
  activePanel = null,
  auditActive = false,
  inspectActive = false,
  auditReport = null
} = {}) {
  const themeMap = new Map(themes.map((t) => [t.id, t]));
  const fallbackTheme = themes[0] || { id: 'crafted-studio-blue', defaultAccentId: 'sky', accents: [] };

  let styleId = themeMap.has(initialStyleId) ? initialStyleId : fallbackTheme.id;
  const activeTheme = themeMap.get(styleId) || fallbackTheme;
  let accentId =
    initialAccentId && activeTheme.accents?.some((a) => a.id === initialAccentId)
      ? initialAccentId
      : activeTheme.defaultAccentId || activeTheme.accents?.[0]?.id || 'default';

  const state = {
    styleId,
    accentId,
    collapsed: Boolean(collapsed),
    hidden: Boolean(hidden),
    activePanel,
    auditActive: Boolean(auditActive),
    inspectActive: Boolean(inspectActive),
    auditReport
  };

  const listeners = new Set();
  function emit(reason) {
    const snap = getState();
    for (const fn of listeners) {
      fn(snap, reason);
    }
    return snap;
  }

  function getState() {
    return { ...state };
  }

  function setStyle(nextStyleId, nextAccentId) {
    const t = themeMap.get(nextStyleId);
    if (!t) return getState();
    state.styleId = t.id;
    const validAccent =
      nextAccentId && t.accents?.some((a) => a.id === nextAccentId)
        ? nextAccentId
        : t.defaultAccentId || t.accents?.[0]?.id || 'default';
    state.accentId = validAccent;
    return emit('theme');
  }

  function setAccent(nextAccentId) {
    const t = themeMap.get(state.styleId);
    if (!t || !t.accents?.some((a) => a.id === nextAccentId)) return getState();
    state.accentId = nextAccentId;
    return emit('theme');
  }

  function toggleCollapsed(force) {
    state.collapsed = typeof force === 'boolean' ? force : !state.collapsed;
    if (state.collapsed) state.activePanel = null;
    return emit('collapse');
  }

  function toggleHidden(force) {
    state.hidden = typeof force === 'boolean' ? force : !state.hidden;
    if (state.hidden) {
      state.activePanel = null;
      state.auditActive = false;
      state.inspectActive = false;
    }
    return emit('visibility');
  }

  function setPanel(panel) {
    state.activePanel = state.activePanel === panel ? null : panel;
    if (state.activePanel !== null) {
      state.collapsed = false;
      state.hidden = false;
    }
    return emit('panel');
  }

  function toggleAuditOverlay(force) {
    state.auditActive = typeof force === 'boolean' ? force : !state.auditActive;
    if (state.auditActive) state.inspectActive = false;
    return emit('audit');
  }

  function toggleInspectMode(force) {
    state.inspectActive = typeof force === 'boolean' ? force : !state.inspectActive;
    if (state.inspectActive) state.auditActive = false;
    return emit('inspect');
  }

  function setAuditReport(report) {
    state.auditReport = report || null;
    return emit('report');
  }

  function isToggleHotkey(evt) {
    if (!evt) return false;
    const key = String(evt.key || '').toLowerCase();
    return Boolean((evt.ctrlKey || evt.metaKey) && evt.shiftKey && key === 'd');
  }

  function buildIssueFixPrompt(issue) {
    if (!issue) return '';
    const loc = issue.selector ? `（选择器 \`${issue.selector}\`）` : '';
    return `请修复 SpecCraft 规则 [${issue.ruleId}/${issue.severity || 'error'}]：${issue.message}${loc}。\n修复建议：${issue.suggestion}`;
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  return {
    getState,
    setStyle,
    setAccent,
    toggleCollapsed,
    toggleHidden,
    setPanel,
    toggleAuditOverlay,
    toggleInspectMode,
    setAuditReport,
    isToggleHotkey,
    buildIssueFixPrompt,
    subscribe
  };
}
