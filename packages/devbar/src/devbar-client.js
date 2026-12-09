/* SpecCraft DevBar Browser Client (compiled into dist/sc-devbar.js by src/build.mjs) */
/* global THEMES_CATALOG, createDevBarState */
(function initDevBarRuntime() {
  var d = root.document;
  if (!d) return;

  var STORAGE_KEY = 'speccraft_devbar_prefs_v1';
  var LIVE_STYLE_ID = 'sc-devbar-live-tokens';
  var LIVE_COMPONENTS_STYLE_ID = 'sc-devbar-live-components';

  function safeReadPrefs() {
    try {
      var raw = root.localStorage && root.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_e) {
      return {};
    }
  }

  function safeWritePrefs(obj) {
    try {
      if (root.localStorage) root.localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch (_e) {
      // ignore privacy-mode storage errors
    }
  }

  function isIgnoredEl(el) {
    var cur = el;
    while (cur) {
      if (
        (cur.hasAttribute && cur.hasAttribute('data-sc-devbar')) ||
        (cur.getAttribute && cur.getAttribute('data-sc-ignore-audit') === 'true') ||
        cur.id === '__axhub_annotation_host__' ||
        (cur.hasAttribute && cur.hasAttribute('data-axhub-annotation-marker'))
      ) {
        return true;
      }
      cur = cur.parentElement;
    }
    return false;
  }

  function buildAccentOverrides(accent) {
    if (!accent) return '';
    return (
      '\n:root {\n' +
      '  --brand: ' + accent.brand + ';\n' +
      '  --brand-d: ' + accent.brandD + ';\n' +
      '  --brand-2: ' + accent.brand2 + ';\n' +
      '  --brand-bg: ' + accent.brandBg + ';\n' +
      '  --brand-line: ' + accent.brandLine + ';\n' +
      '  --brand-ring: ' + accent.brandRing + ';\n' +
      '  --btn-primary-bg: ' + (accent.btnBg || accent.brand) + ';\n' +
      '  --btn-primary-bg-h: ' + (accent.btnBgH || accent.brandD) + ';\n' +
      '  --btn-primary-line: ' + (accent.btnLine || accent.brand) + ';\n' +
      '  --btn-primary-sh: ' + (accent.btnSh || accent.brandRing) + ';\n' +
      '}\n'
    );
  }

  function applyThemeToDocument(styleId, accentId) {
    var theme = THEMES_CATALOG.find(function (t) { return t.id === styleId; }) || THEMES_CATALOG[0];
    if (!theme) return;
    var accent =
      theme.accents.find(function (a) { return a.id === accentId; }) || theme.accents[0];

    var appEl = d.querySelector('[data-sc-app]');
    d.documentElement.setAttribute('data-sc-style', theme.id);
    d.documentElement.setAttribute('data-sc-accent', accent ? accent.id : '');
    if (appEl && appEl !== d.documentElement) {
      appEl.setAttribute('data-sc-style', theme.id);
      appEl.setAttribute('data-sc-accent', accent ? accent.id : '');
    }

    var styleParent = d.head || d.documentElement;
    var liveStyle = d.getElementById(LIVE_STYLE_ID);
    if (!liveStyle) {
      liveStyle = d.createElement('style');
      liveStyle.id = LIVE_STYLE_ID;
      liveStyle.setAttribute('data-sc-ignore-audit', 'true');
      styleParent.appendChild(liveStyle);
    }
    var css = theme.tokensCss || '';
    if (accent && !accent.isDefault) {
      css += buildAccentOverrides(accent);
    }
    liveStyle.textContent = css;

    var liveComponentsStyle = d.getElementById(LIVE_COMPONENTS_STYLE_ID);
    if (!liveComponentsStyle) {
      liveComponentsStyle = d.createElement('style');
      liveComponentsStyle.id = LIVE_COMPONENTS_STYLE_ID;
      liveComponentsStyle.setAttribute('data-sc-ignore-audit', 'true');
      styleParent.appendChild(liveComponentsStyle);
    }
    liveComponentsStyle.textContent = theme.componentsOverrideCss || '';

    // Update components.css <link> if it follows `/styles/<styleId>/components.css` convention
    var links = d.querySelectorAll('link[rel="stylesheet"]');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href') || '';
      if (/\/styles\/[^/]+\/components\.css(?:\?|$)/.test(href)) {
        links[i].setAttribute('href', href.replace(/(\/styles\/)[^/]+(\/components\.css)/, '$1' + theme.id + '$2'));
      }
      if (/\/styles\/[^/]+\/tokens\.css(?:\?|$)/.test(href)) {
        links[i].setAttribute('href', href.replace(/(\/styles\/)[^/]+(\/tokens\.css)/, '$1' + theme.id + '$2'));
      }
    }

    try {
      d.dispatchEvent(
        new root.CustomEvent('speccraft:theme-change', {
          bubbles: true,
          detail: { styleId: theme.id, accentId: accent ? accent.id : '' }
        })
      );
    } catch (_e) {
      // ignore
    }
  }

  function scanDomForViolations(auditReport) {
    var findings = [];
    var seen = new Set();

    function addFinding(el, ruleId, severity, message, suggestion, selector) {
      if (!el || isIgnoredEl(el)) return;
      var rect = el.getBoundingClientRect();
      if (rect.width <= 0 && rect.height <= 0) return;
      var key = ruleId + ':' + Math.round(rect.left) + ':' + Math.round(rect.top);
      if (seen.has(key)) return;
      seen.add(key);
      findings.push({
        ruleId: ruleId,
        severity: severity,
        message: message,
        suggestion: suggestion,
        selector: selector || el.tagName.toLowerCase(),
        rect: { left: rect.left, top: rect.top, width: Math.max(rect.width, 18), height: Math.max(rect.height, 18) }
      });
    }

    // 1. R073: Unmanaged native <select>
    var selects = d.querySelectorAll('select');
    for (var i = 0; i < selects.length; i++) {
      var sel = selects[i];
      if (isIgnoredEl(sel) || sel.getAttribute('aria-hidden') === 'true' || sel.closest('[data-sc-select]')) continue;
      addFinding(sel, 'R073', 'warning', '未接管的原生 <select>', '改用包裹 [data-sc-select] 的自绘 CustomSelect 组件。', 'select');
    }

    // 2. R018 / R019: Table RowActions
    var actionCells = d.querySelectorAll('td[data-sc-row-actions], td.table-actions-cell');
    for (var j = 0; j < actionCells.length; j++) {
      var td = actionCells[j];
      if (isIgnoredEl(td)) continue;
      var btns = Array.prototype.filter.call(td.querySelectorAll('button, a'), function (b) {
        return !b.classList.contains('tra-more') && b.textContent.trim() !== '···';
      });
      if (btns.length > 2) {
        addFinding(td, 'R019', 'error', '操作列外露了 ' + btns.length + ' 个按钮（上限 2 个）', '收敛为 1 主 + 1 次 + ··· 溢出菜单。', 'td[data-sc-row-actions]');
      }
      for (var k = 0; k < btns.length; k++) {
        if (/^(?:查看|详情|查看详情)$/.test(btns[k].textContent.trim())) {
          addFinding(btns[k], 'R018', 'error', '操作列违规出现“详情/查看”按钮', '移除该按钮，统一改为点击主名称或整行进详情。', 'td[data-sc-row-actions] button');
        }
      }
    }

    // 3. R001 / R004: Disallowed copy
    var forbiddenCopy = ['原型演示', '演示数据', '模拟数据', '示例数据', '测试占位', 'Lorem ipsum', '张三', '李四'];
    var textBlocks = d.querySelectorAll('p, span, b, h1, h2, h3, div.banner, div.alert');
    for (var m = 0; m < textBlocks.length; m++) {
      var blk = textBlocks[m];
      if (isIgnoredEl(blk) || blk.children.length > 2) continue;
      var txt = blk.textContent || '';
      for (var f = 0; f < forbiddenCopy.length; f++) {
        if (txt.indexOf(forbiddenCopy[f]) !== -1) {
          addFinding(blk, 'R001', 'error', '发现禁用占位文案“' + forbiddenCopy[f] + '”', '替换为真实线上产品业务口径文案。', blk.tagName.toLowerCase());
          break;
        }
      }
    }

    // 4. R029: Squashed [data-sc-dot]
    var dots = d.querySelectorAll('[data-sc-dot]');
    for (var q = 0; q < dots.length; q++) {
      var dr = dots[q].getBoundingClientRect();
      if (dr.width > 0 && Math.abs(dr.width - dr.height) > 1.5) {
        addFinding(dots[q], 'R029', 'error', '状态圆点被挤压变形（' + dr.width.toFixed(0) + '×' + dr.height.toFixed(0) + '）', '设置固定宽高与 flex: 0 0 auto。', '[data-sc-dot]');
      }
    }

    // 5. R037: Non-zero-height empty [data-sc-active-filters]
    var afs = d.querySelectorAll('[data-sc-active-filters]');
    for (var a = 0; a < afs.length; a++) {
      var af = afs[a];
      if (af.querySelectorAll('[data-sc-filter-chip], .chip').length === 0 && af.getBoundingClientRect().height > 1) {
        addFinding(af, 'R037', 'error', '空筛选条仍占用页面高度', '无筛选条件时隐藏 [data-sc-active-filters] 使其高度为 0。', '[data-sc-active-filters]');
      }
    }

    // 6. R078: .drawer.top
    var badDrawers = d.querySelectorAll('.drawer.top, [data-sc-layer="drawer"].top');
    for (var bd = 0; bd < badDrawers.length; bd++) {
      addFinding(badDrawers[bd], 'R078', 'error', '抽屉误用了冲突类名 .top', '将抽屉顶层激活态改为 is-top。', '.drawer.top');
    }

    // 7. Loaded W3 auditReport issues with selectors
    if (auditReport && Array.isArray(auditReport.issues)) {
      auditReport.issues.forEach(function (iss) {
        var selStr = iss.location && iss.location.selector;
        if (!selStr) return;
        try {
          var target = d.querySelector(selStr);
          if (target) addFinding(target, iss.ruleId, iss.severity, iss.message, iss.suggestion, selStr);
        } catch (_e) {
          // ignore invalid selector
        }
      });
    }

    return findings;
  }

  function mountDevBar() {
    var host = d.querySelector('[data-sc-devbar]');
    if (!host) {
      host = d.createElement('div');
      host.id = 'speccraft-devbar';
      d.body.appendChild(host);
    }
    host.setAttribute('data-sc-devbar', '');
    host.setAttribute('data-sc-ignore-audit', 'true');
    host.style.position = 'fixed';
    host.style.left = '16px';
    host.style.bottom = '16px';
    host.style.zIndex = '9050';

    var shadow = host.shadowRoot || host.attachShadow({ mode: 'open' });
    var prefs = safeReadPrefs();
    var config = root.__SPECCRAFT_DEVBAR_CONFIG__ || {};
    var docStyle = d.documentElement.getAttribute('data-sc-style') || d.querySelector('[data-sc-app]')?.getAttribute('data-sc-style');
    var docAccent = d.documentElement.getAttribute('data-sc-accent') || d.querySelector('[data-sc-app]')?.getAttribute('data-sc-accent');

    var store = createDevBarState({
      themes: THEMES_CATALOG,
      initialStyleId: config.style || prefs.styleId || docStyle || THEMES_CATALOG[0]?.id,
      initialAccentId: config.accent || prefs.accentId || docAccent,
      collapsed: Boolean(prefs.collapsed),
      hidden: Boolean(prefs.hidden),
      auditReport: config.auditReport || null
    });

    var SHADOW_CSS = [
      ':host { all: initial; font-family: "Inter", "PingFang SC", -apple-system, sans-serif; color: #F8FAFC; }',
      '* { box-sizing: border-box; margin: 0; padding: 0; }',
      '.dock { position: relative; display: inline-flex; flex-direction: column; gap: 8px; }',
      '.bar { display: inline-flex; align-items: center; gap: 6px; padding: 6px 8px; border-radius: 999px; background: rgba(15, 23, 42, 0.94); border: 1px solid rgba(255,255,255,0.14); box-shadow: 0 12px 32px rgba(0,0,0,0.34); backdrop-filter: blur(10px); }',
      '.logo { display: inline-flex; align-items: center; gap: 6px; padding: 0 8px 0 6px; font-size: 12px; font-weight: 600; color: #E2E8F0; white-space: nowrap; }',
      '.dot { width: 8px; height: 8px; border-radius: 999px; background: var(--sc-active-brand, #0285FF); flex: none; }',
      '.btn { height: 28px; padding: 0 10px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.06); color: #E2E8F0; font: 500 12px/1 inherit; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; transition: background .12s, border-color .12s; }',
      '.btn:hover { background: rgba(255,255,255,0.14); }',
      '.btn.on { background: #0285FF; border-color: #3BA0FF; color: #FFFFFF; }',
      '.btn.icon { width: 28px; padding: 0; justify-content: center; }',
      '.panel { width: min(440px, calc(100vw - 32px)); max-height: min(420px, calc(100vh - 96px)); overflow-y: auto; background: rgba(15, 23, 42, 0.96); border: 1px solid rgba(255,255,255,0.16); border-radius: 14px; padding: 14px; box-shadow: 0 20px 48px rgba(0,0,0,0.42); backdrop-filter: blur(12px); color: #F1F5F9; }',
      '.ph { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; font-size: 13px; font-weight: 600; }',
      '.theme-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin-bottom: 12px; }',
      '.theme-card { display: flex; align-items: center; gap: 8px; padding: 7px 9px; border-radius: 9px; border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.04); color: #E2E8F0; text-align: left; cursor: pointer; font-size: 12px; }',
      '.theme-card:hover { background: rgba(255,255,255,0.1); }',
      '.theme-card.on { border-color: #3BA0FF; background: rgba(2, 133, 255, 0.22); }',
      '.theme-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
      '.accent-row { display: flex; flex-wrap: wrap; gap: 6px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.1); }',
      '.accent-pill { display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 10px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.16); background: rgba(255,255,255,0.05); color: #E2E8F0; font-size: 11.5px; cursor: pointer; }',
      '.accent-pill.on { border-color: #FFFFFF; background: rgba(255,255,255,0.18); font-weight: 600; }',
      '.overlay-layer { position: fixed; inset: 0; pointer-events: none; z-index: 9020; }',
      '.hl-box { position: fixed; border: 2px solid #EF4444; background: rgba(239, 68, 68, 0.14); border-radius: 4px; pointer-events: auto; cursor: pointer; }',
      '.hl-badge { position: absolute; top: -18px; left: 0; padding: 1px 6px; border-radius: 4px; background: #EF4444; color: #FFFFFF; font: 600 10px/15px ui-monospace, monospace; white-space: nowrap; }',
      '.inspect-box { position: fixed; border: 2px solid #38BDF8; background: rgba(56, 189, 248, 0.14); border-radius: 4px; pointer-events: none; z-index: 9020; }',
      '.pop-card { margin-top: 8px; padding: 10px 12px; border-radius: 10px; background: rgba(30, 41, 59, 0.96); border: 1px solid rgba(255,255,255,0.16); font-size: 12px; line-height: 1.55; }',
      '.kv-line { display: flex; justify-content: space-between; gap: 10px; font-size: 11.5px; padding: 3px 0; border-bottom: 1px dashed rgba(255,255,255,0.08); }',
      '.mono { font-family: "JetBrains Mono", ui-monospace, monospace; }'
    ].join('\n');

    shadow.innerHTML =
      '<style>' + SHADOW_CSS + '</style>' +
      '<div class="overlay-layer" id="sc-overlay-layer"></div>' +
      '<div class="inspect-box" id="sc-inspect-box" hidden></div>' +
      '<div class="dock" id="sc-dock"></div>';

    var overlayLayer = shadow.getElementById('sc-overlay-layer');
    var inspectBox = shadow.getElementById('sc-inspect-box');
    var dock = shadow.getElementById('sc-dock');

    var selectedFinding = null;
    var inspectedInfo = null;
    var copyFeedback = '';

    function renderOverlays() {
      var st = store.getState();
      overlayLayer.innerHTML = '';
      if (!st.auditActive || st.hidden) return;
      var findings = scanDomForViolations(st.auditReport);
      findings.forEach(function (f) {
        var box = d.createElement('div');
        box.className = 'hl-box';
        box.style.left = f.rect.left + 'px';
        box.style.top = f.rect.top + 'px';
        box.style.width = f.rect.width + 'px';
        box.style.height = f.rect.height + 'px';
        var badge = d.createElement('span');
        badge.className = 'hl-badge';
        badge.textContent = f.ruleId + ' · ' + f.severity;
        box.appendChild(badge);
        box.addEventListener('click', function (e) {
          e.stopPropagation();
          selectedFinding = f;
          store.setPanel('audit');
          render();
        });
        overlayLayer.appendChild(box);
      });
    }

    function render() {
      var st = store.getState();
      host.style.display = st.hidden ? 'none' : 'block';
      if (st.hidden) {
        overlayLayer.innerHTML = '';
        inspectBox.hidden = true;
        return;
      }

      var activeTheme = THEMES_CATALOG.find(function (t) { return t.id === st.styleId; }) || THEMES_CATALOG[0];
      var activeAccent = activeTheme?.accents.find(function (a) { return a.id === st.accentId; }) || activeTheme?.accents[0];
      host.style.setProperty('--sc-active-brand', activeAccent ? activeAccent.brand : '#0285FF');

      dock.innerHTML = '';

      if (!st.collapsed && st.activePanel === 'theme') {
        var panel = d.createElement('div');
        panel.className = 'panel';
        panel.innerHTML = '<div class="ph"><span>换肤切换（' + THEMES_CATALOG.length + ' 套体系）</span><span class="mono" style="font-size:11px;opacity:.75">' + st.styleId + '</span></div>';

        var grid = d.createElement('div');
        grid.className = 'theme-grid';
        THEMES_CATALOG.forEach(function (t) {
          var btn = d.createElement('button');
          btn.type = 'button';
          btn.className = 'theme-card' + (t.id === st.styleId ? ' on' : '');
          btn.setAttribute('data-style-option', t.id);
          var sw = t.accents[0] ? t.accents[0].brand : '#0285FF';
          btn.innerHTML = '<span class="dot" style="background:' + sw + '"></span><span class="theme-name">' + t.name + '</span>';
          btn.addEventListener('click', function () {
            store.setStyle(t.id);
          });
          grid.appendChild(btn);
        });
        panel.appendChild(grid);

        if (activeTheme && activeTheme.accents.length) {
          var accRow = d.createElement('div');
          accRow.className = 'accent-row';
          activeTheme.accents.forEach(function (a) {
            var ab = d.createElement('button');
            ab.type = 'button';
            ab.className = 'accent-pill' + (a.id === st.accentId ? ' on' : '');
            ab.setAttribute('data-accent-option', a.id);
            ab.innerHTML = '<span class="dot" style="background:' + a.brand + '"></span><span>' + a.name + '</span>';
            ab.addEventListener('click', function () {
              store.setAccent(a.id);
            });
            accRow.appendChild(ab);
          });
          panel.appendChild(accRow);
        }
        dock.appendChild(panel);
      }

      if (!st.collapsed && st.activePanel === 'audit') {
        var findings = scanDomForViolations(st.auditReport);
        var auditPanel = d.createElement('div');
        auditPanel.className = 'panel';
        auditPanel.innerHTML =
          '<div class="ph"><span>规则走查（检出 ' + findings.length + ' 项）</span>' +
          '<button type="button" class="btn ' + (st.auditActive ? 'on' : '') + '" id="panel-toggle-hl">' + (st.auditActive ? '隐藏高亮' : '开启规则走查') + '</button></div>';

        auditPanel.querySelector('#panel-toggle-hl').addEventListener('click', function () {
          store.toggleAuditOverlay();
        });

        if (selectedFinding) {
          var card = d.createElement('div');
          card.className = 'pop-card';
          card.innerHTML =
            '<div style="font-weight:600;color:#FCA5A5">[' + selectedFinding.ruleId + '/' + selectedFinding.severity + '] ' + selectedFinding.message + '</div>' +
            '<div style="margin-top:4px;opacity:.85">建议：' + selectedFinding.suggestion + '</div>' +
            '<div style="margin-top:8px;display:flex;align-items:center;gap:8px"><button type="button" class="btn on" id="copy-fix-btn">复制修复提示词</button><span style="font-size:11px;opacity:.8">' + copyFeedback + '</span></div>';
          card.querySelector('#copy-fix-btn').addEventListener('click', function () {
            var prompt = store.buildIssueFixPrompt(selectedFinding);
            if (root.navigator && root.navigator.clipboard && root.navigator.clipboard.writeText) {
              root.navigator.clipboard.writeText(prompt).catch(function () {});
            }
            copyFeedback = '已复制修复提示词';
            render();
          });
          auditPanel.appendChild(card);
        } else if (findings.length === 0) {
          var okNote = d.createElement('div');
          okNote.className = 'pop-card';
          okNote.textContent = '当前可视页面 DOM 未发现规则走查异常。';
          auditPanel.appendChild(okNote);
        }
        dock.appendChild(auditPanel);
      }

      if (!st.collapsed && st.activePanel === 'inspect') {
        var insPanel = d.createElement('div');
        insPanel.className = 'panel';
        insPanel.innerHTML = '<div class="ph"><span>元素属性检查器（悬停页面组件 · Esc 退出）</span></div>';
        if (inspectedInfo) {
          var box = d.createElement('div');
          box.className = 'pop-card';
          box.innerHTML =
            '<div class="kv-line"><span>节点</span><span class="mono">' + inspectedInfo.tag + '</span></div>' +
            '<div class="kv-line"><span>data-sc-*</span><span class="mono">' + (inspectedInfo.scAttrs.join(', ') || '无') + '</span></div>' +
            '<div class="kv-line"><span>--brand</span><span class="mono">' + inspectedInfo.tokens.brand + '</span></div>' +
            '<div class="kv-line"><span>--surface</span><span class="mono">' + inspectedInfo.tokens.surface + '</span></div>' +
            '<div class="kv-line"><span>--ink</span><span class="mono">' + inspectedInfo.tokens.ink + '</span></div>';
          insPanel.appendChild(box);
        } else {
          var hint = d.createElement('div');
          hint.className = 'pop-card';
          hint.textContent = '移动鼠标悬停主页面组件，即可查看其挂载的 data-sc-* 属性与生效 Token。';
          insPanel.appendChild(hint);
        }
        dock.appendChild(insPanel);
      }

      // Bottom capsule bar
      var bar = d.createElement('div');
      bar.className = 'bar';
      if (st.collapsed) {
        var expandBtn = d.createElement('button');
        expandBtn.type = 'button';
        expandBtn.className = 'btn';
        expandBtn.setAttribute('data-action', 'expand');
        expandBtn.innerHTML = '<span class="dot"></span><span>SpecCraft</span>';
        expandBtn.addEventListener('click', function () {
          store.toggleCollapsed(false);
        });
        bar.appendChild(expandBtn);
      } else {
        bar.innerHTML = '<span class="logo"><span class="dot"></span><span>SpecCraft</span></span>';

        var themeBtn = d.createElement('button');
        themeBtn.type = 'button';
        themeBtn.className = 'btn' + (st.activePanel === 'theme' ? ' on' : '');
        themeBtn.setAttribute('data-panel', 'theme');
        themeBtn.textContent = activeTheme ? activeTheme.id : '换肤';
        themeBtn.addEventListener('click', function () {
          store.setPanel('theme');
        });

        var auditBtn = d.createElement('button');
        auditBtn.type = 'button';
        auditBtn.className = 'btn' + (st.auditActive || st.activePanel === 'audit' ? ' on' : '');
        auditBtn.setAttribute('data-panel', 'audit');
        auditBtn.textContent = st.auditActive ? '走查中' : '规则走查';
        auditBtn.addEventListener('click', function () {
          if (st.activePanel !== 'audit') {
            store.toggleAuditOverlay(true);
            store.setPanel('audit');
          } else {
            store.toggleAuditOverlay(false);
            store.setPanel(null);
          }
        });

        var inspectBtn = d.createElement('button');
        inspectBtn.type = 'button';
        inspectBtn.className = 'btn' + (st.inspectActive || st.activePanel === 'inspect' ? ' on' : '');
        inspectBtn.setAttribute('data-panel', 'inspect');
        inspectBtn.textContent = '属性检查';
        inspectBtn.addEventListener('click', function () {
          var next = !st.inspectActive;
          store.toggleInspectMode(next);
          store.setPanel(next ? 'inspect' : null);
        });

        var collapseBtn = d.createElement('button');
        collapseBtn.type = 'button';
        collapseBtn.className = 'btn icon';
        collapseBtn.setAttribute('data-action', 'collapse');
        collapseBtn.setAttribute('title', '折叠工具条（Ctrl+Shift+D 完全隐藏）');
        collapseBtn.setAttribute('aria-label', '折叠工具条');
        collapseBtn.textContent = '−';
        collapseBtn.addEventListener('click', function () {
          store.toggleCollapsed(true);
        });

        bar.appendChild(themeBtn);
        bar.appendChild(auditBtn);
        bar.appendChild(inspectBtn);
        bar.appendChild(collapseBtn);
      }

      dock.appendChild(bar);
      renderOverlays();
    }

    store.subscribe(function (st, reason) {
      if (reason === 'theme') {
        applyThemeToDocument(st.styleId, st.accentId);
      }
      if (!st.inspectActive) inspectBox.hidden = true;
      safeWritePrefs({
        styleId: st.styleId,
        accentId: st.accentId,
        collapsed: st.collapsed,
        hidden: st.hidden
      });
      render();
    });

    // Global shortcut Ctrl + Shift + D
    root.addEventListener('keydown', function (e) {
      if (store.isToggleHotkey(e)) {
        e.preventDefault();
        store.toggleHidden();
      } else if (e.key === 'Escape' && store.getState().inspectActive) {
        store.toggleInspectMode(false);
        store.setPanel(null);
      }
    });

    // Inspect hover tracker (respecting Axhub & DevBar isolation)
    d.addEventListener('mousemove', function (e) {
      var st = store.getState();
      if (!st.inspectActive || st.hidden) {
        inspectBox.hidden = true;
        return;
      }
      var el = e.target;
      if (!el || isIgnoredEl(el) || el === d.documentElement || el === d.body) {
        inspectBox.hidden = true;
        return;
      }
      var rect = el.getBoundingClientRect();
      inspectBox.hidden = false;
      inspectBox.style.left = rect.left + 'px';
      inspectBox.style.top = rect.top + 'px';
      inspectBox.style.width = rect.width + 'px';
      inspectBox.style.height = rect.height + 'px';

      var scAttrs = [];
      var cur = el;
      while (cur && scAttrs.length < 6) {
        if (cur.attributes) {
          for (var i = 0; i < cur.attributes.length; i++) {
            var attrName = cur.attributes[i].name;
            if (attrName.indexOf('data-sc-') === 0 && scAttrs.indexOf(attrName) === -1) {
              scAttrs.push(attrName + (cur.attributes[i].value ? '=' + cur.attributes[i].value : ''));
            }
          }
        }
        cur = cur.parentElement;
      }

      var cs = root.getComputedStyle(el);
      inspectedInfo = {
        tag: el.tagName.toLowerCase() + (el.id ? '#' + el.id : ''),
        scAttrs: scAttrs,
        tokens: {
          brand: cs.getPropertyValue('--brand').trim() || '—',
          surface: cs.getPropertyValue('--surface').trim() || '—',
          ink: cs.getPropertyValue('--ink').trim() || '—'
        }
      };
      render();
    }, true);

    root.addEventListener('scroll', renderOverlays, true);
    root.addEventListener('resize', renderOverlays);

    applyThemeToDocument(store.getState().styleId, store.getState().accentId);
    render();

    root.SpecCraftDevBar = {
      store: store,
      host: host,
      shadowRoot: shadow,
      setStyle: store.setStyle,
      setAccent: store.setAccent,
      toggleCollapsed: store.toggleCollapsed,
      toggleHidden: store.toggleHidden,
      toggleAuditOverlay: store.toggleAuditOverlay,
      toggleInspectMode: store.toggleInspectMode
    };
  }

  if (d.readyState === 'loading') {
    d.addEventListener('DOMContentLoaded', mountDevBar);
  } else {
    mountDevBar();
  }
})();
