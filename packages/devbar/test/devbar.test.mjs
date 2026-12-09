import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

import {
  DEVBAR_SCRIPT_PATH,
  buildDevBarInjectionBlock,
  createDevBarState,
  getDevBarScript,
  stripDevBarBlock
} from '../src/index.mjs';
import { buildDevBar } from '../src/build.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PACKAGE_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(PACKAGE_ROOT, '../..');

function findChrome() {
  const candidates = [
    process.env.CHROME,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium'
  ].filter(Boolean);
  return candidates.find((p) => fs.existsSync(p)) || null;
}

async function runInHeadlessChrome(htmlPath) {
  const chromeBin = findChrome();
  assert.ok(chromeBin, 'Chrome binary required for Shadow DOM integration test');
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sc-devbar-test-'));
  let proc = null;
  let ws = null;

  try {
    proc = spawn(
      chromeBin,
      [
        '--headless=new',
        '--no-sandbox',
        '--disable-gpu',
        '--no-first-run',
        '--no-default-browser-check',
        '--remote-debugging-port=0',
        `--user-data-dir=${userDataDir}`,
        'about:blank'
      ],
      { stdio: ['ignore', 'pipe', 'pipe'] }
    );

    let stderr = '';
    const wsBrowserUrl = await new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error('Chrome startup timeout: ' + stderr)), 10000);
      proc.stderr.on('data', (c) => {
        stderr += c.toString();
        const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
        if (m) {
          clearTimeout(t);
          resolve(m[1]);
        }
      });
    });

    const port = new URL(wsBrowserUrl).port;
    const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    const pageWsUrl = targets.find((t) => t.type === 'page').webSocketDebuggerUrl;
    ws = new WebSocket(pageWsUrl);
    await new Promise((r) => ws.addEventListener('open', r));

    let nextId = 1;
    const pending = new Map();
    const jsErrors = [];
    const loadWaiters = [];

    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method === 'Runtime.exceptionThrown') {
        jsErrors.push(msg.params?.exceptionDetails?.text || 'exception');
      } else if (msg.method === 'Page.loadEventFired') {
        while (loadWaiters.length) loadWaiters.shift()();
      }
    });

    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const id = nextId++;
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });

    await send('Page.enable');
    await send('Runtime.enable');
    const loaded = new Promise((r) => {
      loadWaiters.push(r);
      setTimeout(r, 5000);
    });
    await send('Page.navigate', { url: pathToFileURL(htmlPath).href });
    await loaded;
    await new Promise((r) => setTimeout(r, 200));

    const evalJs = async (expression) => {
      const res = await send('Runtime.evaluate', { expression, returnByValue: true });
      if (res.exceptionDetails) throw new Error(res.exceptionDetails.text);
      return res.result?.value;
    };

    const result = await evalJs(`(() => {
      const host = document.querySelector('[data-sc-devbar]');
      const shadow = host && host.shadowRoot;
      if (!host || !shadow) return { ok: false, reason: 'missing shadowRoot' };

      const ignoreAttr = host.getAttribute('data-sc-ignore-audit');
      const z = Number(getComputedStyle(host).zIndex);

      const readStyleSnapshot = () => {
        const btnPrimary = document.querySelector('.btn.primary');
        const side = document.querySelector('.side');
        const top = document.querySelector('.top');
        const card = document.querySelector('.card');
        const navActive = document.querySelector('.nav a.on');
        const btnCs = btnPrimary ? getComputedStyle(btnPrimary) : null;
        const bodyCs = getComputedStyle(document.body);
        const sideCs = side ? getComputedStyle(side) : null;
        const topCs = top ? getComputedStyle(top) : null;
        const cardCs = card ? getComputedStyle(card) : null;
        const navCs = navActive ? getComputedStyle(navActive) : null;
        return {
          styleId: document.documentElement.getAttribute('data-sc-style'),
          btnPrimaryRadius: btnCs ? btnCs.borderRadius : '',
          btnPrimaryBg: btnCs ? btnCs.backgroundColor : '',
          bodyBgImage: bodyCs.backgroundImage,
          sideBorderRightStyle: sideCs ? sideCs.borderRightStyle : '',
          topBorderBottomStyle: topCs ? topCs.borderBottomStyle : '',
          cardRadius: cardCs ? cardCs.borderRadius : '',
          cardBoxShadow: cardCs ? cardCs.boxShadow : '',
          navActiveBg: navCs ? navCs.backgroundColor : '',
          navActiveShadow: navCs ? navCs.boxShadow : ''
        };
      };

      const craftedInitial = readStyleSnapshot();

      let themeEventFired = null;
      document.addEventListener('speccraft:theme-change', (e) => { themeEventFired = e.detail; });

      // Open theme panel and switch to minimal-bw
      shadow.querySelector('[data-panel="theme"]').click();
      const styleCount = shadow.querySelectorAll('[data-style-option]').length;
      shadow.querySelector('[data-style-option="minimal-bw"]').click();
      const minimalSnapshot = readStyleSnapshot();
      const appliedStyle = document.documentElement.getAttribute('data-sc-style');
      const liveCssText = document.getElementById('sc-devbar-live-tokens')?.textContent || '';
      const liveComponentsCssText = document.getElementById('sc-devbar-live-components')?.textContent || '';

      // Switch to wireframe-gray
      shadow.querySelector('[data-style-option="wireframe-gray"]').click();
      const wireframeSnapshot = readStyleSnapshot();

      // Switch back to crafted-studio-blue to verify full restoration
      shadow.querySelector('[data-style-option="crafted-studio-blue"]').click();
      const craftedRestored = readStyleSnapshot();

      // Switch back to minimal-bw for remaining assertions
      shadow.querySelector('[data-style-option="minimal-bw"]').click();

      // Enable Audit Overlay
      shadow.querySelector('[data-panel="audit"]').click();
      const highlightCount = shadow.querySelectorAll('.hl-box').length;
      const highlightBadges = [...shadow.querySelectorAll('.hl-badge')].map(b => b.textContent);

      // Collapse & expand
      shadow.querySelector('[data-action="collapse"]').click();
      const collapsedExists = Boolean(shadow.querySelector('[data-action="expand"]'));
      shadow.querySelector('[data-action="expand"]').click();
      const expandedBack = Boolean(shadow.querySelector('[data-panel="theme"]'));

      // Hotkey Ctrl+Shift+D toggle hidden -> visible
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'D', ctrlKey: true, shiftKey: true, bubbles: true }));
      const hiddenDisplay = host.style.display;
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'D', ctrlKey: true, shiftKey: true, bubbles: true }));
      const visibleDisplay = host.style.display;

      return {
        ok: true,
        ignoreAttr,
        z,
        styleCount,
        appliedStyle,
        hasMinimalBrandToken: liveCssText.includes('--brand:#111'),
        hasLiveComponentsCss: liveComponentsCssText.length > 0,
        snapshots: {
          craftedInitial,
          minimalSnapshot,
          wireframeSnapshot,
          craftedRestored
        },
        themeEventFired,
        highlightCount,
        highlightBadges,
        collapsedExists,
        expandedBack,
        hiddenDisplay,
        visibleDisplay
      };
    })()`);

    return { result, jsErrors };
  } finally {
    if (ws) ws.close();
    if (proc) {
      try {
        proc.kill('SIGKILL');
      } catch {
        // ignore
      }
    }
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // ignore temp cleanup race on Chrome exit
    }
  }
}

test('dist/sc-devbar.js exists, compiles cleanly, and is valid classic browser JS', () => {
  if (!fs.existsSync(DEVBAR_SCRIPT_PATH)) {
    buildDevBar({ quiet: true });
  }
  const src = getDevBarScript();
  assert.ok(src.length > 5000, 'sc-devbar.js bundle should be non-empty');
  new vm.Script(src, { filename: 'sc-devbar.js' });
});

test('createDevBarState manages 3 styles, accents, collapse, panels, hotkey, and fix prompt', () => {
  const catalog = JSON.parse(
    fs.readFileSync(path.join(REPO_ROOT, 'contracts/catalog-alignment.json'), 'utf8')
  );
  const themes = catalog.styles.map((s) => ({
    id: s.id,
    name: s.name,
    defaultAccentId: s.accentIds[0],
    accents: s.accentIds.map((aid, idx) => ({ id: aid, name: aid, isDefault: idx === 0 }))
  }));

  const store = createDevBarState({ themes, initialStyleId: 'crafted-studio-blue' });
  assert.equal(store.getState().styleId, 'crafted-studio-blue');
  assert.equal(store.getState().accentId, 'sky');

  const events = [];
  store.subscribe((_st, reason) => events.push(reason));

  store.setStyle('minimal-bw', 'blue');
  assert.equal(store.getState().styleId, 'minimal-bw');
  assert.equal(store.getState().accentId, 'blue');

  store.toggleCollapsed(true);
  assert.equal(store.getState().collapsed, true);
  assert.equal(store.getState().activePanel, null);

  store.setPanel('theme');
  assert.equal(store.getState().collapsed, false);
  assert.equal(store.getState().activePanel, 'theme');

  assert.equal(store.isToggleHotkey({ ctrlKey: true, shiftKey: true, key: 'D' }), true);
  assert.equal(store.isToggleHotkey({ ctrlKey: false, shiftKey: true, key: 'D' }), false);

  store.toggleHidden(true);
  assert.equal(store.getState().hidden, true);
  assert.equal(store.getState().activePanel, null);

  const fixPrompt = store.buildIssueFixPrompt({
    ruleId: 'R073',
    severity: 'warning',
    message: '未接管原生 select',
    selector: 'select',
    suggestion: '改用 CustomSelect'
  });
  assert.ok(fixPrompt.includes('R073') && fixPrompt.includes('CustomSelect'));
  assert.ok(events.includes('theme') && events.includes('visibility'));
});

test('buildDevBarInjectionBlock and stripDevBarBlock cleanly inject and strip DevBar', () => {
  const block = buildDevBarInjectionBlock({ style: 'crafted-studio-blue' });
  assert.ok(block.includes('<!-- SPECCRAFT:DEVBAR:START -->'));
  assert.ok(block.includes('data-sc-devbar'));
  assert.ok(block.includes('data-sc-ignore-audit="true"'));
  assert.ok(block.includes('<!-- SPECCRAFT:DEVBAR:END -->'));

  const html = `<html><body><main>Hello</main>\n${block}\n</body></html>`;
  const cleaned = stripDevBarBlock(html);
  assert.ok(cleaned.includes('<main>Hello</main>'));
  assert.ok(!cleaned.includes('SPECCRAFT:DEVBAR'));
  assert.ok(!cleaned.includes('data-sc-devbar'));
  assert.ok(!cleaned.includes('__SPECCRAFT_DEVBAR_CONFIG__'));
});

test('DevBar renders in Shadow DOM over real headless Chrome CDP, switches 3 styles live, highlights violations, and coexists with Axhub', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sc-devbar-page-'));
  const htmlPath = path.join(tmpDir, 'proto.html');
  try {
    const craftedTokensCss = fs.readFileSync(
      path.join(REPO_ROOT, 'packages/registry/dist/styles/crafted-studio-blue/tokens.css'),
      'utf8'
    );
    const craftedComponentsCss = fs.readFileSync(
      path.join(REPO_ROOT, 'packages/registry/dist/styles/crafted-studio-blue/components.css'),
      'utf8'
    );

    const html = `<!DOCTYPE html>
<html lang="zh-CN" data-sc-app data-sc-style="crafted-studio-blue" data-sc-accent="sky">
<head>
  <meta charset="UTF-8" />
  <title>DevBar Test</title>
  <style data-sc-inlined="tokens.css" data-sc-ignore-audit="true">${craftedTokensCss}</style>
  <style data-sc-inlined="components.css" data-sc-ignore-audit="true">${craftedComponentsCss}</style>
</head>
<body>
  <div class="app">
    <aside class="side">
      <nav class="nav">
        <a class="on" href="#overview">概览</a>
      </nav>
    </aside>
    <main class="main" data-sc-main>
      <header class="top">
        <h1>控制台</h1>
        <button class="btn primary" type="button">新建项目</button>
      </header>
      <div class="pad">
        <div class="card">
          <div class="card-b">
            <p>包含禁用词：模拟数据</p>
            <select aria-label="原生下拉"><option>A</option></select>
          </div>
        </div>
      </div>
    </main>
  </div>
  <div id="__axhub_annotation_host__"><p>模拟数据 inside axhub must be ignored</p></div>
  <!-- SPECCRAFT:DEVBAR:START -->
  <div id="speccraft-devbar" data-sc-devbar data-sc-ignore-audit="true"></div>
  <script data-sc-ignore-audit="true" src="${pathToFileURL(DEVBAR_SCRIPT_PATH).href}"></script>
  <!-- SPECCRAFT:DEVBAR:END -->
</body>
</html>`;
    fs.writeFileSync(htmlPath, html, 'utf8');

    const { result, jsErrors } = await runInHeadlessChrome(htmlPath);
    assert.deepEqual(jsErrors, [], `Unexpected JS errors: ${JSON.stringify(jsErrors)}`);
    assert.equal(result.ok, true, result.reason);
    assert.equal(result.ignoreAttr, 'true');
    assert.ok(result.z >= 9000 && result.z <= 9099, `Expected z-index in 9000..9099, got ${result.z}`);
    assert.equal(result.styleCount, 3);
    assert.equal(result.appliedStyle, 'minimal-bw');
    assert.equal(result.hasMinimalBrandToken, true);
    assert.equal(result.hasLiveComponentsCss, true);
    assert.deepEqual(result.themeEventFired, { styleId: 'minimal-bw', accentId: 'ink' });

    const { craftedInitial, minimalSnapshot, wireframeSnapshot, craftedRestored } = result.snapshots;

    // 1. crafted-studio-blue initial state
    assert.equal(craftedInitial.btnPrimaryRadius, '999px');
    assert.ok(
      craftedInitial.bodyBgImage.includes('repeating-linear-gradient'),
      `Expected crafted-studio-blue diagonal stripe background, got ${craftedInitial.bodyBgImage}`
    );
    assert.equal(craftedInitial.sideBorderRightStyle, 'dashed');
    assert.equal(craftedInitial.topBorderBottomStyle, 'dashed');
    assert.notEqual(craftedInitial.cardBoxShadow, 'none');

    // 2. switched to minimal-bw: pill radius -> <= 8px, stripes cleared, solid borders, flat card
    const minimalRadiusPx = Number.parseFloat(minimalSnapshot.btnPrimaryRadius);
    assert.ok(
      Number.isFinite(minimalRadiusPx) && minimalRadiusPx <= 8,
      `Expected minimal-bw .btn.primary borderRadius <= 8px, got ${minimalSnapshot.btnPrimaryRadius}`
    );
    assert.ok(
      !minimalSnapshot.bodyBgImage.includes('repeating-linear-gradient'),
      `Expected minimal-bw body backgroundImage without repeating-linear-gradient, got ${minimalSnapshot.bodyBgImage}`
    );
    assert.equal(minimalSnapshot.sideBorderRightStyle, 'solid');
    assert.equal(minimalSnapshot.topBorderBottomStyle, 'solid');
    assert.equal(minimalSnapshot.cardBoxShadow, 'none');

    // 3. switched to wireframe-gray: 4px radius, zero shadow, dashed side border
    assert.equal(wireframeSnapshot.btnPrimaryRadius, '4px');
    assert.equal(wireframeSnapshot.cardRadius, '4px');
    assert.equal(wireframeSnapshot.cardBoxShadow, 'none');
    assert.equal(wireframeSnapshot.sideBorderRightStyle, 'dashed');
    assert.ok(!wireframeSnapshot.bodyBgImage.includes('repeating-linear-gradient'));

    // 4. switched back to crafted-studio-blue: restored pill button & diagonal stripe
    assert.equal(craftedRestored.btnPrimaryRadius, '999px');
    assert.ok(craftedRestored.bodyBgImage.includes('repeating-linear-gradient'));

    assert.equal(result.highlightCount, 2, `Expected 2 highlights (R001 + R073, skipping axhub/devbar), got ${JSON.stringify(result.highlightBadges)}`);
    assert.equal(result.collapsedExists, true);
    assert.equal(result.expandedBack, true);
    assert.equal(result.hiddenDisplay, 'none');
    assert.equal(result.visibleDisplay, 'block');
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
