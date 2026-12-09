import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

import {
  REACT_CONTRACT_FILES,
  TEMPLATE_IDS,
  getReactContract,
  getRuntimeScript,
  getTemplateHtml,
  listTemplates
} from '../src/index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PACKAGE_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(PACKAGE_ROOT, '../..');

function makeClassList(initial = []) {
  const set = new Set(initial);
  return {
    add: (...cls) => cls.forEach((c) => set.add(c)),
    remove: (...cls) => cls.forEach((c) => set.delete(c)),
    contains: (c) => set.has(c),
    toArray: () => [...set]
  };
}

function makeMockEl(tagName, { attrs = {}, classes = [], parent = null, children = [] } = {}) {
  const el = {
    tagName: tagName.toUpperCase(),
    id: attrs.id || '',
    attributes: { ...attrs },
    classList: makeClassList(classes),
    style: {},
    hidden: false,
    parentElement: parent,
    parentNode: parent,
    children,
    hasAttribute: (k) => Object.prototype.hasOwnProperty.call(el.attributes, k),
    getAttribute: (k) => (Object.prototype.hasOwnProperty.call(el.attributes, k) ? el.attributes[k] : null),
    setAttribute: (k, v) => {
      el.attributes[k] = String(v);
    },
    removeAttribute: (k) => {
      delete el.attributes[k];
    },
    querySelector: (sel) => {
      if (sel === '[data-sc-active-filters]') return el._activeFilters || null;
      if (sel === '[data-sc-clear-filters]') return el._clearBtn || null;
      return null;
    },
    querySelectorAll: (sel) => {
      if (sel === '[data-sc-filter-chip], .chip') return el._chips || [];
      return [];
    }
  };
  return el;
}

function loadRuntimeInSandbox() {
  const listeners = new Map();
  const mockWin = {
    innerWidth: 1440,
    innerHeight: 900,
    addEventListener: (type, fn) => {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    removeEventListener: (type, fn) => {
      const list = listeners.get(type) || [];
      listeners.set(type, list.filter((f) => f !== fn));
    },
    dispatchKeyDown: (key) => {
      let prevented = false;
      let stopped = false;
      const evt = {
        key,
        preventDefault: () => { prevented = true; },
        stopPropagation: () => { stopped = true; }
      };
      for (const fn of listeners.get('keydown') || []) fn(evt);
      return { prevented, stopped };
    }
  };

  const sandbox = {
    console,
    setTimeout,
    clearTimeout,
    Promise,
    window: mockWin,
    document: null
  };
  sandbox.globalThis = sandbox;

  const src = getRuntimeScript();
  vm.runInNewContext(src, sandbox, { filename: 'sc-runtime.js' });
  sandbox.SpecCraftRuntime.escStack.bindWindow(mockWin);
  return { SC: sandbox.SpecCraftRuntime, mockWin };
}

test('EscStack closes strictly 1 topmost layer per Escape in priority order (select > popover > modal > fullscreen > drawer)', () => {
  const { SC, mockWin } = loadRuntimeInSandbox();
  const closed = [];

  SC.escStack.push({ id: 'd1', layer: 'drawer', close: () => closed.push('drawer-1') });
  SC.escStack.push({ id: 'd2', layer: 'drawer', close: () => closed.push('drawer-2') });
  SC.escStack.push({ id: 'fs1', layer: 'fullscreen', close: () => closed.push('fullscreen') });
  SC.escStack.push({ id: 'm1', layer: 'modal', close: () => closed.push('modal') });
  SC.escStack.push({ id: 'p1', layer: 'popover', close: () => closed.push('popover') });
  SC.escStack.push({ id: 's1', layer: 'select', close: () => closed.push('select') });

  assert.equal(SC.escStack.size(), 6);

  const expectedOrder = ['select', 'popover', 'modal', 'fullscreen', 'drawer-2', 'drawer-1'];
  for (let i = 0; i < expectedOrder.length; i++) {
    const res = mockWin.dispatchKeyDown('Escape');
    assert.equal(res.prevented, true);
    assert.equal(res.stopped, true);
    assert.deepEqual(closed, expectedOrder.slice(0, i + 1));
    assert.equal(SC.escStack.size(), expectedOrder.length - i - 1);
  }

  // Pressing Escape on empty stack does not swallow events
  const emptyRes = mockWin.dispatchKeyDown('Escape');
  assert.equal(emptyRes.prevented, false);
});

test('openDrawer & closeDrawer strictly maintain `is-top` and strip `.top`', () => {
  const { SC } = loadRuntimeInSandbox();
  const d1 = makeMockEl('aside', { attrs: { id: 'd1' }, classes: ['drawer', 'top'] });
  const d2 = makeMockEl('aside', { attrs: { id: 'd2' }, classes: ['drawer'] });

  SC.openDrawer(d1);
  assert.equal(d1.classList.contains('is-top'), true);
  assert.equal(d1.classList.contains('top'), false);
  assert.equal(d1.getAttribute('data-sc-layer'), 'drawer');

  SC.openDrawer(d2);
  assert.equal(d1.classList.contains('is-top'), false);
  assert.equal(d2.classList.contains('is-top'), true);
  assert.equal(d2.classList.contains('top'), false);

  SC.closeDrawer(d2);
  assert.equal(d2.classList.contains('is-top'), false);
  assert.equal(d1.classList.contains('is-top'), true);
  assert.equal(d1.classList.contains('top'), false);
});

test('isNoRowClickTarget accurately excludes interactive controls & no-row-click regions while allowing row/main-name clicks', () => {
  const { SC } = loadRuntimeInSandbox();
  const row = makeMockEl('tr', { attrs: { 'data-sc-row-trigger': 'true' } });

  const checkboxTd = makeMockEl('td', { attrs: { 'data-sc-no-row-click': '' }, parent: row });
  const checkboxInput = makeMockEl('input', { attrs: { type: 'checkbox' }, parent: checkboxTd });
  assert.equal(SC.isNoRowClickTarget(checkboxInput, row), true);
  assert.equal(SC.isNoRowClickTarget(checkboxTd, row), true);

  const switchEl = makeMockEl('button', { attrs: { role: 'switch' }, classes: ['switch'], parent: row });
  assert.equal(SC.isNoRowClickTarget(switchEl, row), true);

  const actionsCell = makeMockEl('td', { attrs: { 'data-sc-row-actions': '' }, parent: row });
  const actionBtn = makeMockEl('button', { parent: actionsCell });
  assert.equal(SC.isNoRowClickTarget(actionBtn, row), true);

  const copyBtn = makeMockEl('button', { attrs: { 'data-sc-copy': '' }, parent: row });
  assert.equal(SC.isNoRowClickTarget(copyBtn, row), true);

  const link = makeMockEl('a', { parent: row });
  assert.equal(SC.isNoRowClickTarget(link, row), true);

  // Positive cases: plain text cell or explicit main-name trigger button outside no-row-click
  const textTd = makeMockEl('td', { parent: row });
  const textSpan = makeMockEl('span', { parent: textTd });
  const mainNameBtn = makeMockEl('button', { attrs: { 'data-sc-row-trigger': '' }, parent: textTd });
  assert.equal(SC.isNoRowClickTarget(textSpan, row), false);
  assert.equal(SC.isNoRowClickTarget(mainNameBtn, row), false);
});

test('clampTooltipCoords, shouldCloseOnResize, syncFilterBar, and safeStorage behave per contract', () => {
  const { SC } = loadRuntimeInSandbox();

  // Chart tooltip clamping at left edge, middle, and right edge
  const chartRect = { left: 100, top: 200, width: 500, height: 220 };
  const tipRect = { width: 160, height: 68 };
  const firstBar = { left: 104, top: 260, width: 14, height: 140 };
  const midBar = { left: 340, top: 240, width: 14, height: 160 };
  const lastBar = { left: 582, top: 220, width: 14, height: 180 };

  for (const bar of [firstBar, midBar, lastBar]) {
    const pos = SC.clampTooltipCoords(chartRect, bar, tipRect, 6);
    assert.ok(pos.left >= 6 && pos.left + tipRect.width <= chartRect.width - 6, `left out of bounds: ${pos.left}`);
    assert.ok(pos.top >= 6 && pos.top + tipRect.height <= chartRect.height - 6, `top out of bounds: ${pos.top}`);
  }

  // Empty resize ignored vs real dimension change
  assert.equal(SC.shouldCloseOnResize({ width: 1440, height: 900 }, { width: 1440, height: 900 }), false);
  assert.equal(SC.shouldCloseOnResize({ width: 1440, height: 900 }, { width: 1280, height: 900 }), true);

  // FilterBar zero-height collapse
  const activeBox = makeMockEl('div', { attrs: { 'data-sc-active-filters': '' } });
  const clearBtn = makeMockEl('button', { attrs: { 'data-sc-clear-filters': '' } });
  const bar = makeMockEl('section', { attrs: { 'data-sc-filter-bar': '' } });
  bar._activeFilters = activeBox;
  bar._clearBtn = clearBtn;

  activeBox._chips = [];
  assert.equal(SC.syncFilterBar(bar), 0);
  assert.equal(activeBox.hidden, true);
  assert.equal(activeBox.style.display, 'none');
  assert.equal(clearBtn.hidden, true);

  activeBox._chips = [makeMockEl('span', { classes: ['chip'] })];
  assert.equal(SC.syncFilterBar(bar), 1);
  assert.equal(activeBox.hidden, false);
  assert.equal(activeBox.style.display, '');
  assert.equal(clearBtn.hidden, false);

  // safeStorage swallows storage exceptions cleanly
  const throwingStorage = SC.createSafeStorage(() => {
    throw new Error('QuotaExceededError / SecurityError');
  });
  assert.equal(throwingStorage.get('k', 'fallback'), 'fallback');
  assert.equal(throwingStorage.set('k', 'v'), false);
  assert.equal(throwingStorage.getJson('k', { ok: true }).ok, true);
});

test('all 6 HTML templates match catalog-alignment.json, declare required data-sc-* & DevBar placeholder, and contain no anti-patterns', () => {
  const catalog = JSON.parse(
    fs.readFileSync(path.join(REPO_ROOT, 'contracts/catalog-alignment.json'), 'utf8')
  );
  assert.deepEqual(
    TEMPLATE_IDS,
    catalog.templates.map((t) => t.id)
  );
  assert.equal(listTemplates().length, 6);

  const forbiddenTerms = ['原型演示', '演示数据', '模拟数据', '示例数据', 'Lorem ipsum'];

  for (const id of TEMPLATE_IDS) {
    const html = getTemplateHtml(id);
    assert.ok(html.includes('data-sc-app'), `${id} missing data-sc-app`);
    assert.ok(html.includes('data-sc-style='), `${id} missing data-sc-style`);
    assert.ok(html.includes('data-sc-accent='), `${id} missing data-sc-accent`);
    assert.ok(html.includes('data-sc-topbar'), `${id} missing data-sc-topbar`);
    assert.ok(html.includes('data-sc-sidebar'), `${id} missing data-sc-sidebar`);
    assert.ok(html.includes('data-sc-main'), `${id} missing data-sc-main`);
    assert.ok(html.includes('sc-runtime.js'), `${id} missing sc-runtime.js script`);
    assert.ok(html.includes('<!-- SPECCRAFT:DEVBAR -->'), `${id} missing <!-- SPECCRAFT:DEVBAR -->`);

    assert.ok(!/class="[^"]*\bdrawer\b[^"]*\btop\b/.test(html), `${id} must never use .drawer.top`);
    for (const term of forbiddenTerms) {
      assert.ok(!html.includes(term), `${id} contains forbidden demo term "${term}"`);
    }
  }

  // Template-specific semantic data-sc-* spot checks
  const t1 = getTemplateHtml('list-detail-workbench');
  assert.ok(t1.includes('data-sc-filter-bar') && t1.includes('data-sc-active-filters'));
  assert.ok(t1.includes('data-sc-table') && t1.includes('data-sc-row-actions') && t1.includes('data-sc-no-row-click'));
  assert.ok(t1.includes('data-sc-layer="drawer"') && t1.includes('data-sc-layer="modal"'));
  assert.ok(!/>(?:详情|查看)<\/button>/.test(t1), 'list-detail-workbench must not expose 详情/查看 buttons');

  const t2 = getTemplateHtml('ops-monitoring-dashboard');
  assert.ok(t2.includes('data-sc-chart') && t2.includes('data-sc-chart-tooltip') && t2.includes('data-sc-dot'));
});

test('Track B React contract files exist, are non-empty, and follow DOM/Esc contracts', () => {
  assert.deepEqual(REACT_CONTRACT_FILES, ['useEscStack.ts', 'CustomSelect.tsx', 'RowActions.tsx']);

  const escTs = getReactContract('useEscStack.ts');
  assert.ok(escTs.includes('useEscLayer') && escTs.includes('useGlobalEscListener'));
  assert.ok(escTs.includes('select: 75') && escTs.includes('drawer: 51'));

  const selectTsx = getReactContract('CustomSelect.tsx');
  assert.ok(selectTsx.includes('data-sc-select') && selectTsx.includes('data-sc-select-menu'));
  assert.ok(selectTsx.includes('data-sc-layer="select"') && selectTsx.includes('createPortal'));

  const rowActionsTsx = getReactContract('RowActions.tsx');
  assert.ok(rowActionsTsx.includes('data-sc-row-actions') && rowActionsTsx.includes('data-sc-no-row-click'));
  assert.ok(rowActionsTsx.includes('isNoRowClickTarget') && rowActionsTsx.includes('data-sc-layer="popover"'));
});
