import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildAuditReport } from './reporter.mjs';

export const RUNTIME_RULE_IDS = [
  'R023',
  'R029',
  'R036',
  'R037',
  'R042',
  'R043',
  'R072',
  'R078',
  'R087',
  'R089'
];

export function findChromeBinary(explicitPath) {
  const candidates = [
    explicitPath,
    process.env.CHROME,
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser'
  ].filter(Boolean);

  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }

  async connect(timeoutMs = 8000) {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('CDP WebSocket connect timeout')), timeoutMs);
      this.ws.addEventListener('open', () => {
        clearTimeout(timer);
        resolve();
      });
      this.ws.addEventListener('error', (err) => {
        clearTimeout(timer);
        reject(new Error(err?.message || 'CDP WebSocket error'));
      });
    });

    this.ws.addEventListener('message', (event) => {
      let msg;
      try {
        msg = JSON.parse(event.data);
      } catch {
        return;
      }
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject, timer } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        clearTimeout(timer);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      } else if (msg.method) {
        const list = this.listeners.get(msg.method);
        if (list) {
          for (const fn of list) fn(msg.params || {});
        }
      }
    });
  }

  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }

  send(method, params = {}, timeoutMs = 15000) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP timeout on ${method}`));
      }, timeoutMs);
      this.pending.set(id, { resolve, reject, timer });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evaluate(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true
    });
    if (res?.exceptionDetails) {
      throw new Error(res.exceptionDetails.text || res.exceptionDetails.exception?.description || 'Runtime evaluation error');
    }
    return res?.result?.value;
  }

  close() {
    try {
      this.ws.close();
    } catch {
      // ignore
    }
  }
}

async function launchChrome(chromeBin, userDataDir, timeoutMs = 10000) {
  const proc = spawn(
    chromeBin,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-extensions',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-background-networking',
      '--remote-debugging-port=0',
      `--user-data-dir=${userDataDir}`,
      'about:blank'
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] }
  );

  let stderrBuf = '';
  const wsBrowserUrl = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`Chrome DevTools startup timeout: ${stderrBuf.slice(-300)}`));
    }, timeoutMs);

    proc.stderr.on('data', (chunk) => {
      stderrBuf += chunk.toString();
      const m = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolve(m[1]);
      }
    });

    proc.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited prematurely (${code}): ${stderrBuf.slice(-300)}`));
    });
  });

  const port = new URL(wsBrowserUrl).port;
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
  if (!pageTarget?.webSocketDebuggerUrl) {
    throw new Error('Failed to locate CDP page target');
  }
  return { proc, pageWsUrl: pageTarget.webSocketDebuggerUrl };
}

/**
 * In-page inspection script run via CDP Runtime.evaluate.
 * Skips [data-sc-devbar], [data-sc-ignore-audit="true"], and #__axhub_annotation_host__.
 */
const IN_PAGE_AUDIT_EXPR = `(() => {
  const findings = [];
  const isIgnored = (el) => {
    let cur = el;
    while (cur) {
      if (
        cur.hasAttribute?.('data-sc-devbar') ||
        cur.getAttribute?.('data-sc-ignore-audit') === 'true' ||
        cur.id === '__axhub_annotation_host__'
      ) return true;
      cur = cur.parentElement;
    }
    return false;
  };
  const isVisible = (el) => {
    if (!el || isIgnored(el)) return false;
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const snippetOf = (el) => (el?.outerHTML || '').slice(0, 180);

  // 1. R042: Global horizontal scrollbar check
  const docEl = document.documentElement;
  if (docEl.scrollWidth > window.innerWidth + 2) {
    findings.push({
      ruleId: 'R042',
      severity: 'error',
      category: '布局与页面减法',
      message: '页面出现全局横向溢出（scrollWidth=' + docEl.scrollWidth + 'px > innerWidth=' + window.innerWidth + 'px）',
      selector: 'html',
      snippet: '<html scrollWidth="' + docEl.scrollWidth + '" innerWidth="' + window.innerWidth + '">',
      suggestion: '排查未设 min-width: 0 的 Flex/Grid 子项或超宽块级元素，并将宽表格收敛在 overflow-x: auto 局部容器内。'
    });
  }

  // 2. R043: Container text/code right-edge overflow check
  const overflowSelectors = ['.card', '[data-sc-layer="drawer"]', '.sc-ev-card', '.ai-bubble'];
  const overflowContainers = document.querySelectorAll(overflowSelectors.join(','));
  for (const box of overflowContainers) {
    if (!isVisible(box)) continue;
    const cs = getComputedStyle(box);
    if (cs.overflowX === 'auto' || cs.overflowX === 'scroll') continue;
    const boxRect = box.getBoundingClientRect();
    const textChildren = box.querySelectorAll('p, span, b, a, pre, code, h2, h3, h4, div');
    for (const ch of textChildren) {
      if (!isVisible(ch)) continue;
      const chStyle = getComputedStyle(ch);
      if (chStyle.overflowX === 'auto' || chStyle.overflowX === 'scroll' || chStyle.overflowX === 'hidden') continue;
      if (ch.closest('.sc-tbl-wrap, [data-sc-chart]')) continue;
      const r = ch.getBoundingClientRect();
      if (r.right > boxRect.right + 4 || (ch.scrollWidth > ch.clientWidth + 4 && ch.clientWidth > 0)) {
        findings.push({
          ruleId: 'R043',
          severity: 'error',
          category: '布局与页面减法',
          message: '容器内文本或代码块横向穿出右边界',
          selector: ch.tagName.toLowerCase() + (ch.id ? '#' + ch.id : ''),
          snippet: snippetOf(ch),
          suggestion: '为父容器补充 min-width: 0 与 overflow: hidden，为长文本/代码增加 overflow-wrap: anywhere 或局部 overflow-x: auto。'
        });
        break;
      }
    }
  }

  // 3. R036: Duplicate topbar vs content heading check
  const topbarH1 = document.querySelector('[data-sc-topbar] h1, header.top h1');
  if (topbarH1 && isVisible(topbarH1)) {
    const topText = topbarH1.textContent.trim();
    const otherH1s = [...document.querySelectorAll('h1')].filter((h) => h !== topbarH1 && isVisible(h));
    for (const h of otherH1s) {
      if (h.textContent.trim() === topText || otherH1s.length > 0) {
        findings.push({
          ruleId: 'R036',
          severity: 'error',
          category: '布局与页面减法',
          message: '内容区出现与顶栏重复的同级 H1 大标题“' + h.textContent.trim() + '”',
          selector: 'h1',
          snippet: snippetOf(h),
          suggestion: '保留顶栏唯一标题，删除内容区重复 H1 及多余空白容器。'
        });
        break;
      }
    }
  }

  // 4. R029: Status dot aspect ratio check
  for (const dot of document.querySelectorAll('[data-sc-dot]')) {
    if (!isVisible(dot)) continue;
    const r = dot.getBoundingClientRect();
    if (Math.abs(r.width - r.height) > 1.5) {
      findings.push({
        ruleId: 'R029',
        severity: 'error',
        category: '表格与操作列',
        message: '状态圆点被挤压变形（width=' + r.width.toFixed(1) + 'px, height=' + r.height.toFixed(1) + 'px）',
        selector: '[data-sc-dot]',
        snippet: snippetOf(dot),
        suggestion: '为 [data-sc-dot] 锁定固定宽高、min/max-width/height 及 flex: 0 0 auto。'
      });
      break;
    }
  }

  // 5. R037: Empty active filters zero-height check
  for (const box of document.querySelectorAll('[data-sc-active-filters]')) {
    if (isIgnored(box)) continue;
    const chips = box.querySelectorAll('[data-sc-filter-chip], .chip');
    if (chips.length === 0) {
      const r = box.getBoundingClientRect();
      if (r.height > 1) {
        findings.push({
          ruleId: 'R037',
          severity: 'error',
          category: '布局与页面减法',
          message: '无激活筛选条件时 [data-sc-active-filters] 仍占用了 ' + Math.round(r.height) + 'px 高度',
          selector: '[data-sc-active-filters]',
          snippet: snippetOf(box),
          suggestion: '无激活筛选条件时隐藏 [data-sc-active-filters]（display: none / hidden），保证高度为 0px。'
        });
      }
    }
  }

  // 6. R078: Drawer .top class conflict check
  for (const dr of document.querySelectorAll('.drawer.top, [data-sc-layer="drawer"].top')) {
    if (isIgnored(dr)) continue;
    findings.push({
      ruleId: 'R078',
      severity: 'error',
      category: '浮层与键盘交互',
      message: '抽屉元素在运行时仍挂载了冲突类名 .top',
      selector: '.drawer.top',
      snippet: snippetOf(dr),
      suggestion: '将抽屉顶层激活态类名替换为 is-top，避免命中顶栏 .top 高度样式。'
    });
  }

  // 7. R023: Table row-click isolation check (clicking checkbox or switch must NOT open drawer)
  const rowTrigger = document.querySelector('[data-sc-table] tr[data-sc-row-trigger]');
  if (rowTrigger && !isIgnored(rowTrigger)) {
    const beforeDrawers = document.querySelectorAll('.drawer.on, [data-sc-layer="drawer"].on').length;
    const probeControl = rowTrigger.querySelector('input[type="checkbox"], [role="switch"], .switch');
    if (probeControl && isVisible(probeControl)) {
      const wasChecked = 'checked' in probeControl ? probeControl.checked : null;
      probeControl.click();
      const afterDrawers = document.querySelectorAll('.drawer.on, [data-sc-layer="drawer"].on').length;
      if (wasChecked !== null && probeControl.checked !== wasChecked) {
        probeControl.click(); // restore original checkbox state
      }
      if (afterDrawers > beforeDrawers) {
        findings.push({
          ruleId: 'R023',
          severity: 'error',
          category: '表格与操作列',
          message: '点击表格行内复选框或 Switch 开关误触发了详情抽屉打开',
          selector: '[data-sc-table] tr[data-sc-row-trigger]',
          snippet: snippetOf(probeControl),
          suggestion: '整行点击代理必须通过 isNoRowClickTarget 排除 [data-sc-no-row-click]、checkbox、Switch 与操作列。'
        });
        // Close accidentally opened drawer
        const openDr = document.querySelector('.drawer.on, [data-sc-layer="drawer"].on');
        if (openDr && window.SC?.closeDrawer) window.SC.closeDrawer(openDr);
      }
    }
  }

  // 8. R089: Chart tooltip boundary clamping check (first, middle, last bar/item)
  const charts = document.querySelectorAll('[data-sc-chart]');
  for (const chart of charts) {
    if (!isVisible(chart)) continue;
    const tip = chart.querySelector('[data-sc-chart-tooltip]');
    const items = chart.querySelectorAll('[data-sc-chart-item]');
    if (!tip || items.length === 0) continue;
    const indices = [...new Set([0, Math.floor(items.length / 2), items.length - 1])];
    const cRect = chart.getBoundingClientRect();

    for (const idx of indices) {
      const item = items[idx];
      item.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
      item.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
      const tRect = tip.getBoundingClientRect();
      if (tRect.width > 0 && tRect.height > 0) {
        const outside =
          tRect.left < cRect.left - 2 ||
          tRect.right > cRect.right + 2 ||
          tRect.top < cRect.top - 2 ||
          tRect.bottom > cRect.bottom + 2;
        if (outside) {
          findings.push({
            ruleId: 'R089',
            severity: 'error',
            category: '图表与数据口径',
            message: '悬停图表第 ' + (idx + 1) + ' 项时，Tooltip 超出 [data-sc-chart] 容器边界',
            selector: '[data-sc-chart] [data-sc-chart-tooltip]',
            snippet: snippetOf(tip),
            suggestion: '使用 SC.clampTooltipCoords() 将 Tooltip 坐标严格钳制在图表容器宽高内部。'
          });
          item.dispatchEvent(new MouseEvent('mouseleave', { bubbles: true }));
          break;
        }
      }
      item.dispatchEvent(new MouseEvent('mouseleave', { bubbles: true }));
    }
  }

  return findings;
})()`;

/**
 * Probes EscStack layer-by-layer closing using real CDP Escape key events when SC.escStack is present.
 */
async function probeEscStackOverCdp(cdp) {
  const probeSetup = await cdp.evaluate(`(() => {
    if (!window.SC || !window.SC.escStack) return { supported: false };
    window.__scEscClosed = [];
    window.SC.escStack.push({ id: '__probe_drawer', layer: 'drawer', close: () => window.__scEscClosed.push('drawer') });
    window.SC.escStack.push({ id: '__probe_select', layer: 'select', close: () => window.__scEscClosed.push('select') });
    return { supported: true, size: window.SC.escStack.size() };
  })()`);

  if (!probeSetup?.supported) return null;

  await cdp.send('Input.dispatchKeyEvent', {
    type: 'keyDown',
    key: 'Escape',
    code: 'Escape',
    windowsVirtualKeyCode: 27,
    nativeVirtualKeyCode: 27
  });
  await cdp.send('Input.dispatchKeyEvent', {
    type: 'keyUp',
    key: 'Escape',
    code: 'Escape',
    windowsVirtualKeyCode: 27,
    nativeVirtualKeyCode: 27
  });

  const checkResult = await cdp.evaluate(`(() => {
    const closed = window.__scEscClosed ? [...window.__scEscClosed] : [];
    const remaining = window.SC.escStack.size();
    window.SC.escStack.remove('__probe_drawer');
    window.SC.escStack.remove('__probe_select');
    delete window.__scEscClosed;
    return { closed, remaining };
  })()`);

  if (checkResult.closed.length !== 1 || checkResult.closed[0] !== 'select') {
    return {
      id: 'R072:runtime:esc-stack',
      ruleId: 'R072',
      engine: 'runtime',
      severity: 'error',
      category: '浮层与键盘交互',
      message: `按下 Esc 未按单层优先级关闭（实际关闭序列：${JSON.stringify(checkResult.closed)}）`,
      location: { selector: '[data-sc-layer]' },
      suggestion: '通过 SC.escStack 管理全部浮层，确保按下一次 Esc 只关闭最上层 1 个浮层（select → popover → modal → fullscreen → drawer）。'
    };
  }
  return null;
}

/**
 * Runs headless Chrome CDP runtime audit against a local HTML file or HTTP URL.
 */
export async function auditRuntime(htmlPathOrUrl, options = {}) {
  const start = Date.now();
  const viewport = {
    width: options.viewport?.width || 1440,
    height: options.viewport?.height || 900
  };
  const targetStr = String(htmlPathOrUrl || '');

  let targetUrl;
  let targetFileLabel = targetStr;
  if (/^https?:\/\//i.test(targetStr) || /^file:\/\//i.test(targetStr)) {
    targetUrl = targetStr;
  } else {
    const abs = path.resolve(targetStr);
    if (!fs.existsSync(abs)) {
      return buildAuditReport({
        target: targetStr,
        mode: 'runtime',
        viewport,
        toolError: `Target HTML file does not exist: ${abs}`
      });
    }
    targetFileLabel = abs;
    targetUrl = pathToFileURL(abs).href;
  }

  const chromeBin = findChromeBinary(options.chromePath);
  if (!chromeBin) {
    return buildAuditReport({
      target: targetFileLabel,
      mode: 'runtime',
      viewport,
      toolError: 'Google Chrome / Chromium binary not found. Set CHROME env or options.chromePath.'
    });
  }

  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'speccraft-audit-'));
  let proc = null;
  let cdp = null;

  try {
    const launched = await launchChrome(chromeBin, userDataDir);
    proc = launched.proc;
    cdp = new CdpClient(launched.pageWsUrl);
    await cdp.connect();

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: false
    });

    const jsErrors = [];
    cdp.on('Runtime.exceptionThrown', (params) => {
      const msg =
        params.exceptionDetails?.exception?.description ||
        params.exceptionDetails?.text ||
        'Uncaught runtime exception';
      if (!/Permissions check failed/i.test(msg)) {
        jsErrors.push(msg);
      }
    });
    cdp.on('Runtime.consoleAPICalled', (params) => {
      if (params.type === 'error') {
        const text = (params.args || []).map((a) => a.value ?? a.description ?? '').join(' ');
        if (text && !/Permissions check failed/i.test(text)) {
          jsErrors.push(text);
        }
      }
    });

    const loadedPromise = new Promise((resolve) => {
      cdp.on('Page.loadEventFired', resolve);
      setTimeout(resolve, 6000);
    });
    await cdp.send('Page.navigate', { url: targetUrl });
    await loadedPromise;
    await new Promise((r) => setTimeout(r, options.settleMs ?? 250));

    let screenshotPath;
    if (options.screenshotDir) {
      fs.mkdirSync(options.screenshotDir, { recursive: true });
      const base = path.basename(targetFileLabel).replace(/[^a-zA-Z0-9._-]/g, '_') || 'page';
      screenshotPath = path.join(options.screenshotDir, `audit-${base}-${Date.now()}.png`);
      const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(screenshotPath, Buffer.from(shot.data, 'base64'));
    }

    const domFindings = (await cdp.evaluate(IN_PAGE_AUDIT_EXPR)) || [];
    const escFinding = await probeEscStackOverCdp(cdp);

    const issues = [];
    for (let i = 0; i < jsErrors.length; i++) {
      issues.push({
        id: `R087:runtime:js-error-${i}`,
        ruleId: 'R087',
        engine: 'runtime',
        severity: 'error',
        category: '浮层与键盘交互',
        message: `页面运行期控制台异常：${jsErrors[i].split('\n')[0].slice(0, 180)}`,
        location: { file: targetFileLabel, selector: 'window' },
        suggestion: '修复页面脚本运行时错误，并确保 localStorage 访问包裹 try/catch，保证控制台零报错。',
        ...(screenshotPath ? { screenshotPath } : {})
      });
    }

    for (let i = 0; i < domFindings.length; i++) {
      const f = domFindings[i];
      issues.push({
        id: `${f.ruleId}:runtime:${i}`,
        ruleId: f.ruleId,
        engine: 'runtime',
        severity: f.severity,
        category: f.category,
        message: f.message,
        location: {
          file: targetFileLabel,
          ...(f.selector ? { selector: f.selector } : {})
        },
        ...(f.snippet ? { snippet: f.snippet } : {}),
        suggestion: f.suggestion,
        ...(screenshotPath ? { screenshotPath } : {})
      });
    }

    if (escFinding) {
      escFinding.location.file = targetFileLabel;
      if (screenshotPath) escFinding.screenshotPath = screenshotPath;
      issues.push(escFinding);
    }

    const disabled = new Set(options.rules?.disabled || []);
    const overrides = options.rules?.severityOverrides || {};
    const filteredIssues = issues.filter((iss) => {
      if (disabled.has(iss.ruleId)) return false;
      const ov = overrides[iss.ruleId];
      if (ov === 'off') return false;
      if (ov && ['error', 'warning', 'info'].includes(ov)) iss.severity = ov;
      return true;
    });

    return buildAuditReport({
      target: targetFileLabel,
      mode: 'runtime',
      issues: filteredIssues,
      checkedRulesCount: RUNTIME_RULE_IDS.length,
      durationMs: Math.max(0, Date.now() - start),
      viewport,
      failOn: options.failOn || 'error'
    });
  } catch (err) {
    return buildAuditReport({
      target: targetFileLabel,
      mode: 'runtime',
      viewport,
      durationMs: Math.max(0, Date.now() - start),
      toolError: err?.message || String(err)
    });
  } finally {
    if (cdp) cdp.close();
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
      // ignore
    }
  }
}
