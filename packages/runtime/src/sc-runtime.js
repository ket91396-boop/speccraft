/**
 * SpecCraft Zero-Dependency Browser Runtime (W2)
 * Implements contracts/dom-contract.md v1.0.0:
 *   - EscStack priority manager (select > popover > modal > fullscreen > drawer)
 *   - Portal CustomSelect (body portal, flip-up, empty-resize guard, full keyboard nav)
 *   - Table row-click delegation with [data-sc-no-row-click] filtering & mutual-exclusive RowActions popover
 *   - FloatingDrawer (strict `is-top`, never `.top`), Modal, ConfirmModal, Fullscreen
 *   - FilterBar zero-height active-filters collapse
 *   - ChartTooltip boundary clamping inside [data-sc-chart]
 *   - showToast, copyText, safeStorage
 */
(function (root) {
  'use strict';

  var ESC_PRIORITIES = {
    select: 75,
    popover: 70,
    modal: 60,
    fullscreen: 55,
    drawer: 51
  };

  var Z_LAYERS = {
    drawerBase: 1000,
    fullscreenBase: 1100,
    modalBase: 1200,
    popover: 1420,
    select: 1450,
    tooltip: 1450,
    toast: 1750
  };

  /* ==================== Safe Storage ==================== */
  function createSafeStorage(storageProvider) {
    function getStore() {
      if (typeof storageProvider === 'function') return storageProvider();
      if (storageProvider) return storageProvider;
      try {
        return root.localStorage || null;
      } catch (_err) {
        return null;
      }
    }
    return {
      get: function (key, fallback) {
        try {
          var s = getStore();
          if (!s) return fallback;
          var val = s.getItem(key);
          return val === null || val === undefined ? fallback : val;
        } catch (_err) {
          return fallback;
        }
      },
      set: function (key, value) {
        try {
          var s = getStore();
          if (!s) return false;
          s.setItem(key, String(value));
          return true;
        } catch (_err) {
          return false;
        }
      },
      remove: function (key) {
        try {
          var s = getStore();
          if (!s) return false;
          s.removeItem(key);
          return true;
        } catch (_err) {
          return false;
        }
      },
      getJson: function (key, fallback) {
        var raw = this.get(key, null);
        if (raw === null || raw === undefined) return fallback;
        try {
          return JSON.parse(raw);
        } catch (_err) {
          return fallback;
        }
      },
      setJson: function (key, value) {
        try {
          return this.set(key, JSON.stringify(value));
        } catch (_err) {
          return false;
        }
      }
    };
  }

  var safeStorage = createSafeStorage();

  /* ==================== EscStack ==================== */
  function createEscStack() {
    var layers = new Map();
    var seqCounter = 0;
    var boundWindow = null;
    var keyHandler = null;

    function resolvePriority(layer) {
      if (typeof layer.priority === 'number') return layer.priority;
      if (layer.layer && Object.prototype.hasOwnProperty.call(ESC_PRIORITIES, layer.layer)) {
        return ESC_PRIORITIES[layer.layer];
      }
      return ESC_PRIORITIES.drawer;
    }

    function getTopLayer() {
      var top = null;
      layers.forEach(function (entry) {
        if (
          !top ||
          entry.priority > top.priority ||
          (entry.priority === top.priority && entry.seq > top.seq)
        ) {
          top = entry;
        }
      });
      return top;
    }

    function push(layer) {
      if (!layer || !layer.id || typeof layer.close !== 'function') {
        throw new Error('EscStack.push requires { id, close }');
      }
      var entry = {
        id: String(layer.id),
        layer: layer.layer || 'drawer',
        priority: resolvePriority(layer),
        seq: ++seqCounter,
        close: layer.close
      };
      layers.set(entry.id, entry);
      return entry;
    }

    function remove(id) {
      return layers.delete(String(id));
    }

    function closeTop() {
      var top = getTopLayer();
      if (!top) return null;
      layers.delete(top.id);
      top.close();
      return top;
    }

    function bindWindow(win) {
      if (!win || typeof win.addEventListener !== 'function') return;
      if (boundWindow === win) return;
      unbindWindow();
      boundWindow = win;
      keyHandler = function (e) {
        if (!e || e.key !== 'Escape') return;
        if (layers.size === 0) return;
        if (typeof e.preventDefault === 'function') e.preventDefault();
        if (typeof e.stopPropagation === 'function') e.stopPropagation();
        closeTop();
      };
      win.addEventListener('keydown', keyHandler, true);
    }

    function unbindWindow() {
      if (boundWindow && keyHandler && typeof boundWindow.removeEventListener === 'function') {
        boundWindow.removeEventListener('keydown', keyHandler, true);
      }
      boundWindow = null;
      keyHandler = null;
    }

    return {
      push: push,
      remove: remove,
      closeTop: closeTop,
      getTop: getTopLayer,
      size: function () {
        return layers.size;
      },
      list: function () {
        return Array.from(layers.values()).sort(function (a, b) {
          return b.priority - a.priority || b.seq - a.seq;
        });
      },
      clear: function () {
        layers.clear();
      },
      bindWindow: bindWindow,
      unbindWindow: unbindWindow
    };
  }

  var escStack = createEscStack();

  /* ==================== Helpers ==================== */
  function hasAttr(el, attr) {
    if (!el) return false;
    if (typeof el.hasAttribute === 'function') return el.hasAttribute(attr);
    if (el.attributes && Object.prototype.hasOwnProperty.call(el.attributes, attr)) return true;
    return false;
  }

  function getAttr(el, attr) {
    if (!el) return null;
    if (typeof el.getAttribute === 'function') return el.getAttribute(attr);
    if (el.attributes && attr in el.attributes) return el.attributes[attr];
    return null;
  }

  function hasClass(el, cls) {
    if (!el) return false;
    if (el.classList && typeof el.classList.contains === 'function') {
      return el.classList.contains(cls);
    }
    var cn = typeof el.className === 'string' ? el.className : '';
    return cn.split(/\s+/).indexOf(cls) !== -1;
  }

  function isIgnoredAuditOrAnnotation(el) {
    var cur = el;
    while (cur) {
      if (
        hasAttr(cur, 'data-sc-devbar') ||
        getAttr(cur, 'data-sc-ignore-audit') === 'true' ||
        cur.id === '__axhub_annotation_host__'
      ) {
        return true;
      }
      cur = cur.parentElement || cur.parentNode || null;
    }
    return false;
  }

  /**
   * Checks whether a click target inside a table row must NOT trigger row-detail opening.
   * Excludes [data-sc-no-row-click], [data-sc-row-actions], [data-sc-copy],
   * checkboxes, switches, inputs, links, menus, and buttons (except explicit main-name [data-sc-row-trigger] outside no-click zones).
   */
  function isNoRowClickTarget(target, rowEl) {
    var cur = target;
    while (cur && cur !== rowEl) {
      var tag = typeof cur.tagName === 'string' ? cur.tagName.toLowerCase() : '';
      var role = getAttr(cur, 'role');

      if (
        hasAttr(cur, 'data-sc-no-row-click') ||
        hasAttr(cur, 'data-sc-row-actions') ||
        hasAttr(cur, 'data-sc-copy')
      ) {
        return true;
      }

      if (
        tag === 'input' ||
        tag === 'select' ||
        tag === 'textarea' ||
        tag === 'label' ||
        tag === 'a' ||
        role === 'switch' ||
        role === 'checkbox' ||
        role === 'menuitem' ||
        hasClass(cur, 'switch')
      ) {
        return true;
      }

      if (tag === 'button') {
        if (!hasAttr(cur, 'data-sc-row-trigger')) {
          return true;
        }
      }

      cur = cur.parentElement || cur.parentNode || null;
    }
    return false;
  }

  function shouldCloseOnResize(prevSize, nextSize) {
    if (!prevSize || !nextSize) return false;
    return prevSize.width !== nextSize.width || prevSize.height !== nextSize.height;
  }

  /**
   * Clamps a chart tooltip coordinates inside its parent [data-sc-chart] container box.
   */
  function clampTooltipCoords(chartRect, itemRect, tipRect, padding) {
    var pad = typeof padding === 'number' ? padding : 6;
    var chartW = Math.max(0, chartRect.width || 0);
    var chartH = Math.max(0, chartRect.height || 0);
    var tipW = Math.max(0, tipRect.width || 150);
    var tipH = Math.max(0, tipRect.height || 64);

    var itemCenterX = (itemRect.left - chartRect.left) + (itemRect.width || 0) / 2;
    var itemTopY = itemRect.top - chartRect.top;

    var rawLeft = itemCenterX - tipW / 2;
    var maxLeft = Math.max(pad, chartW - tipW - pad);
    var left = Math.max(pad, Math.min(rawLeft, maxLeft));

    var rawTop = itemTopY - tipH - 8;
    if (rawTop < pad) {
      rawTop = itemTopY + 8;
    }
    var maxTop = Math.max(pad, chartH - tipH - pad);
    var top = Math.max(pad, Math.min(rawTop, maxTop));

    return { left: Math.round(left), top: Math.round(top) };
  }

  /* ==================== Toast ==================== */
  var toastContainer = null;

  function ensureToastContainer(doc) {
    var d = doc || root.document;
    if (!d || !d.body) return null;
    if (toastContainer && d.body.contains(toastContainer)) return toastContainer;
    var existing = d.querySelector('.toasts[data-sc-toasts]');
    if (existing) {
      toastContainer = existing;
      return existing;
    }
    var box = d.createElement('div');
    box.className = 'toasts';
    box.setAttribute('data-sc-toasts', 'true');
    box.setAttribute('data-sc-ignore-audit', 'true');
    box.style.position = 'fixed';
    box.style.left = '50%';
    box.style.bottom = '28px';
    box.style.transform = 'translateX(-50%)';
    box.style.zIndex = String(Z_LAYERS.toast);
    box.style.display = 'flex';
    box.style.flexDirection = 'column';
    box.style.gap = '8px';
    box.style.alignItems = 'center';
    box.style.pointerEvents = 'none';
    d.body.appendChild(box);
    toastContainer = box;
    return box;
  }

  function showToast(message, type, duration) {
    var d = root.document;
    if (!d || !d.body) return null;
    var box = ensureToastContainer(d);
    if (!box) return null;
    var ms = typeof duration === 'number' ? duration : 2600;
    var el = d.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.style.pointerEvents = 'auto';
    var badgeColor =
      type === 'error'
        ? 'var(--error, #DC2626)'
        : type === 'warn'
          ? 'var(--warn, #D97706)'
          : 'var(--ok, #16A34A)';

    var dot = d.createElement('span');
    dot.setAttribute('data-sc-dot', 'true');
    dot.style.display = 'inline-block';
    dot.style.width = '8px';
    dot.style.height = '8px';
    dot.style.minWidth = '8px';
    dot.style.maxWidth = '8px';
    dot.style.minHeight = '8px';
    dot.style.maxHeight = '8px';
    dot.style.flex = '0 0 auto';
    dot.style.borderRadius = '999px';
    dot.style.background = badgeColor;

    var textNode = d.createElement('span');
    textNode.textContent = String(message || '');

    el.appendChild(dot);
    el.appendChild(textNode);
    box.appendChild(el);

    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, ms);

    return el;
  }

  /* ==================== Copy Text ==================== */
  function copyText(text, triggerEl) {
    var value = String(text || '');
    var doc = root.document;

    function markCopied() {
      if (triggerEl) {
        var prevTitle = getAttr(triggerEl, 'title') || '';
        var prevHtml = triggerEl.innerHTML;
        triggerEl.setAttribute('data-sc-copied', 'true');
        if (triggerEl.dataset) triggerEl.dataset.prevTitle = prevTitle;
        triggerEl.setAttribute('title', '已复制');
        if (!triggerEl.querySelector('span[data-sc-copy-keep]')) {
          triggerEl.textContent = '✓';
        }
        setTimeout(function () {
          triggerEl.removeAttribute('data-sc-copied');
          if (prevTitle) triggerEl.setAttribute('title', prevTitle);
          if (typeof prevHtml === 'string' && !triggerEl.querySelector('span[data-sc-copy-keep]')) {
            triggerEl.innerHTML = prevHtml;
          }
        }, 1200);
      }
      showToast('已复制到剪贴板', 'ok', 1800);
    }

    if (root.navigator && root.navigator.clipboard && typeof root.navigator.clipboard.writeText === 'function') {
      return root.navigator.clipboard.writeText(value).then(
        function () {
          markCopied();
          return true;
        },
        function () {
          return fallbackCopy(value, doc, markCopied);
        }
      );
    }
    return Promise.resolve(fallbackCopy(value, doc, markCopied));
  }

  function fallbackCopy(value, doc, onDone) {
    try {
      if (!doc || !doc.body) {
        onDone();
        return true;
      }
      var ta = doc.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', 'true');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      doc.body.appendChild(ta);
      ta.select();
      if (typeof doc.execCommand === 'function') {
        doc.execCommand('copy');
      }
      doc.body.removeChild(ta);
      onDone();
      return true;
    } catch (_err) {
      showToast('复制失败，请手动复制', 'warn', 2000);
      return false;
    }
  }

  /* ==================== Mutual-Exclusive Popover ==================== */
  var activePopover = null; // { menuEl, triggerEl, escId, close }

  function closeActivePopover() {
    if (!activePopover) return;
    var cur = activePopover;
    activePopover = null;
    escStack.remove(cur.escId);
    if (cur.cleanup) cur.cleanup();
    if (cur.menuEl && cur.menuEl.parentNode) {
      cur.menuEl.parentNode.removeChild(cur.menuEl);
    }
    if (cur.triggerEl) {
      cur.triggerEl.setAttribute('aria-expanded', 'false');
    }
  }

  function openActionPopover(triggerEl, items) {
    var d = root.document;
    if (!d || !d.body || !triggerEl) return null;

    if (activePopover && activePopover.triggerEl === triggerEl) {
      closeActivePopover();
      return null;
    }
    closeActiveSelect();
    closeActivePopover();

    var menu = d.createElement('div');
    menu.className = 'pop tra-pop on';
    menu.setAttribute('data-sc-layer', 'popover');
    menu.setAttribute('role', 'menu');
    menu.style.position = 'fixed';
    menu.style.zIndex = String(Z_LAYERS.popover);
    menu.style.display = 'block';

    var list = d.createElement('div');
    list.className = 'tra-menu';

    (items || []).forEach(function (item) {
      if (item.dividerBefore) {
        var hr = d.createElement('hr');
        list.appendChild(hr);
      }
      var btn = d.createElement('button');
      btn.type = 'button';
      btn.setAttribute('role', 'menuitem');
      btn.className = 'tra-action tra-item' + (item.danger ? ' tra-danger' : '');
      btn.textContent = item.label;
      if (item.disabled) btn.disabled = true;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        closeActivePopover();
        if (typeof item.onClick === 'function') item.onClick();
      });
      list.appendChild(btn);
    });

    menu.appendChild(list);
    d.body.appendChild(menu);

    var tRect = triggerEl.getBoundingClientRect();
    var mRect = menu.getBoundingClientRect();
    var left = Math.max(8, Math.min(tRect.right - mRect.width, root.innerWidth - mRect.width - 8));
    var top = tRect.bottom + 6;
    if (top + mRect.height > root.innerHeight - 8 && tRect.top > mRect.height + 12) {
      top = tRect.top - mRect.height - 6;
    }
    menu.style.left = Math.round(left) + 'px';
    menu.style.top = Math.round(top) + 'px';

    triggerEl.setAttribute('aria-expanded', 'true');
    var escId = 'sc-popover-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);

    var onDocDown = function (e) {
      if (menu.contains(e.target) || triggerEl.contains(e.target)) return;
      closeActivePopover();
    };
    d.addEventListener('mousedown', onDocDown, true);

    activePopover = {
      menuEl: menu,
      triggerEl: triggerEl,
      escId: escId,
      cleanup: function () {
        d.removeEventListener('mousedown', onDocDown, true);
      }
    };
    escStack.push({
      id: escId,
      layer: 'popover',
      priority: ESC_PRIORITIES.popover,
      close: closeActivePopover
    });
    return menu;
  }

  /* ==================== CustomSelect (Portal) ==================== */
  var activeSelect = null;

  function closeActiveSelect() {
    if (!activeSelect) return;
    var cur = activeSelect;
    activeSelect = null;
    escStack.remove(cur.escId);
    if (cur.cleanup) cur.cleanup();
    if (cur.menuEl && cur.menuEl.parentNode) {
      cur.menuEl.parentNode.removeChild(cur.menuEl);
    }
    if (cur.triggerEl) {
      cur.triggerEl.classList.remove('open');
      cur.triggerEl.setAttribute('aria-expanded', 'false');
    }
  }

  function enhanceSelect(hostEl) {
    var d = root.document;
    if (!d || !hostEl || hostEl.__scSelectBound) return;
    hostEl.__scSelectBound = true;

    var nativeSelect = hostEl.querySelector('select');
    var triggerBtn = hostEl.querySelector('button[data-sc-select-trigger], button.select');
    var options = [];

    if (nativeSelect) {
      nativeSelect.classList.add('sr-only-select');
      nativeSelect.style.position = 'absolute';
      nativeSelect.style.width = '1px';
      nativeSelect.style.height = '1px';
      nativeSelect.style.opacity = '0';
      nativeSelect.style.pointerEvents = 'none';
      nativeSelect.tabIndex = -1;
      nativeSelect.setAttribute('aria-hidden', 'true');
      Array.prototype.forEach.call(nativeSelect.options, function (opt) {
        options.push({ value: opt.value, label: opt.textContent || opt.value, disabled: !!opt.disabled });
      });
    } else if (getAttr(hostEl, 'data-options')) {
      try {
        options = JSON.parse(getAttr(hostEl, 'data-options'));
      } catch (_err) {
        options = [];
      }
    }

    var currentValue =
      (nativeSelect ? nativeSelect.value : getAttr(hostEl, 'data-value')) ||
      (options[0] ? options[0].value : '');

    if (!triggerBtn) {
      triggerBtn = d.createElement('button');
      triggerBtn.type = 'button';
      triggerBtn.className = 'select' + (getAttr(hostEl, 'data-size') === 'sm' ? ' sm' : '');
      triggerBtn.setAttribute('data-sc-select-trigger', 'true');
      hostEl.insertBefore(triggerBtn, hostEl.firstChild);
    }
    triggerBtn.setAttribute('role', 'combobox');
    triggerBtn.setAttribute('aria-haspopup', 'listbox');
    triggerBtn.setAttribute('aria-expanded', 'false');

    function syncTriggerText() {
      var found = options.find(function (o) {
        return o.value === currentValue;
      }) || options[0];
      var span = triggerBtn.querySelector('span') || triggerBtn;
      span.textContent = found ? found.label : '';
      hostEl.setAttribute('data-value', currentValue);
      if (nativeSelect && nativeSelect.value !== currentValue) {
        nativeSelect.value = currentValue;
      }
    }
    syncTriggerText();

    function commitValue(nextVal) {
      currentValue = nextVal;
      syncTriggerText();
      if (nativeSelect) {
        nativeSelect.dispatchEvent(new root.Event('change', { bubbles: true }));
      }
      hostEl.dispatchEvent(
        new root.CustomEvent('sc:change', { bubbles: true, detail: { value: nextVal } })
      );
    }

    function openMenu() {
      if (activeSelect && activeSelect.hostEl === hostEl) {
        closeActiveSelect();
        return;
      }
      closeActivePopover();
      closeActiveSelect();

      // Refresh options from nativeSelect if dynamically updated
      if (nativeSelect) {
        options = Array.prototype.map.call(nativeSelect.options, function (opt) {
          return { value: opt.value, label: opt.textContent || opt.value, disabled: !!opt.disabled };
        });
        currentValue = nativeSelect.value;
      }

      var menu = d.createElement('div');
      menu.className = 'selmenu on' + (triggerBtn.classList.contains('sm') ? ' sm' : '');
      menu.setAttribute('data-sc-select-menu', 'true');
      menu.setAttribute('data-sc-layer', 'select');
      menu.setAttribute('role', 'listbox');
      menu.style.position = 'fixed';
      menu.style.zIndex = String(Z_LAYERS.select);
      menu.style.maxHeight = 'min(320px, 60vh)';
      menu.style.overflowY = 'auto';

      var hiIndex = Math.max(
        0,
        options.findIndex(function (o) {
          return o.value === currentValue && !o.disabled;
        })
      );

      var itemEls = [];
      function renderHighlight() {
        itemEls.forEach(function (el, idx) {
          if (idx === hiIndex) el.classList.add('hi');
          else el.classList.remove('hi');
        });
      }

      options.forEach(function (opt, idx) {
        var row = d.createElement('div');
        row.setAttribute('role', 'option');
        var isSel = opt.value === currentValue;
        row.setAttribute('aria-selected', isSel ? 'true' : 'false');
        row.className = 'si' + (isSel ? ' on' : '') + (idx === hiIndex ? ' hi' : '') + (opt.disabled ? ' dis' : '');

        var labelSpan = d.createElement('span');
        labelSpan.textContent = opt.label;
        row.appendChild(labelSpan);

        if (isSel) {
          var ck = d.createElement('span');
          ck.className = 'i';
          ck.setAttribute('aria-hidden', 'true');
          ck.textContent = '✓';
          row.appendChild(ck);
        }

        row.addEventListener('mouseenter', function () {
          if (opt.disabled) return;
          hiIndex = idx;
          renderHighlight();
        });

        row.addEventListener('mousedown', function (e) {
          e.preventDefault();
          if (opt.disabled) return;
          commitValue(opt.value);
          closeActiveSelect();
        });

        itemEls.push(row);
        menu.appendChild(row);
      });

      d.body.appendChild(menu);

      var rect = triggerBtn.getBoundingClientRect();
      var estimatedH = Math.min(320, options.length * 34 + 12);
      var spaceBelow = root.innerHeight - rect.bottom - 12;
      var flipUp = spaceBelow < Math.min(180, estimatedH) && rect.top > spaceBelow;
      var minW = Math.max(rect.width, 140);
      var left = Math.max(8, Math.min(rect.left, root.innerWidth - minW - 8));
      var top = flipUp
        ? Math.max(8, rect.top - Math.min(estimatedH, rect.top - 10) - 4)
        : rect.bottom + 4;

      menu.style.left = Math.round(left) + 'px';
      menu.style.top = Math.round(top) + 'px';
      menu.style.minWidth = Math.round(rect.width) + 'px';
      menu.style.transformOrigin = flipUp ? 'bottom center' : 'top center';

      triggerBtn.classList.add('open');
      triggerBtn.setAttribute('aria-expanded', 'true');

      var prevWinSize = { width: root.innerWidth, height: root.innerHeight };
      var escId = 'sc-select-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);

      var onDocDown = function (e) {
        if (triggerBtn.contains(e.target) || menu.contains(e.target)) return;
        closeActiveSelect();
      };
      var onResize = function () {
        var nextSize = { width: root.innerWidth, height: root.innerHeight };
        if (shouldCloseOnResize(prevWinSize, nextSize)) {
          prevWinSize = nextSize;
          closeActiveSelect();
        }
      };
      var onScroll = function (e) {
        if (e && e.target && menu.contains(e.target)) return;
        closeActiveSelect();
      };

      d.addEventListener('mousedown', onDocDown, true);
      root.addEventListener('resize', onResize);
      root.addEventListener('scroll', onScroll, true);

      activeSelect = {
        hostEl: hostEl,
        triggerEl: triggerBtn,
        menuEl: menu,
        escId: escId,
        getOptions: function () {
          return options;
        },
        getHiIndex: function () {
          return hiIndex;
        },
        setHiIndex: function (next) {
          hiIndex = next;
          renderHighlight();
        },
        commitIndex: function (idx) {
          var picked = options[idx];
          if (picked && !picked.disabled) {
            commitValue(picked.value);
            closeActiveSelect();
          }
        },
        cleanup: function () {
          d.removeEventListener('mousedown', onDocDown, true);
          root.removeEventListener('resize', onResize);
          root.removeEventListener('scroll', onScroll, true);
        }
      };

      escStack.push({
        id: escId,
        layer: 'select',
        priority: ESC_PRIORITIES.select,
        close: closeActiveSelect
      });
    }

    triggerBtn.addEventListener('click', function () {
      openMenu();
    });

    triggerBtn.addEventListener('keydown', function (e) {
      var isOpen = activeSelect && activeSelect.hostEl === hostEl;
      if (!isOpen) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          openMenu();
        }
        return;
      }

      if (e.key === 'Tab') {
        closeActiveSelect();
        return;
      }

      var opts = activeSelect.getOptions();
      var enabled = [];
      for (var i = 0; i < opts.length; i++) {
        if (!opts[i].disabled) enabled.push(i);
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (enabled.length === 0) return;
        var pos = enabled.indexOf(activeSelect.getHiIndex());
        var nextPos =
          e.key === 'ArrowDown'
            ? (pos + 1) % enabled.length
            : (pos - 1 + enabled.length) % enabled.length;
        activeSelect.setHiIndex(enabled[nextPos]);
        return;
      }

      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activeSelect.commitIndex(activeSelect.getHiIndex());
      }
    });
  }

  function enhanceSelects(container) {
    var d = root.document;
    if (!d) return;
    var scope = container || d;
    var nodes = scope.querySelectorAll('[data-sc-select]');
    for (var i = 0; i < nodes.length; i++) {
      if (!isIgnoredAuditOrAnnotation(nodes[i])) enhanceSelect(nodes[i]);
    }
  }

  /* ==================== FloatingDrawer / Modal / Fullscreen ==================== */
  var drawerStack = []; // ordered array of drawer elements (bottom -> top)

  function syncDrawerTopClass() {
    for (var i = 0; i < drawerStack.length; i++) {
      var el = drawerStack[i];
      el.classList.remove('top'); // Enforce DOM contract: NEVER `.top`
      el.style.zIndex = String(Z_LAYERS.drawerBase + i);
      if (i === drawerStack.length - 1) {
        el.classList.add('is-top');
      } else {
        el.classList.remove('is-top');
      }
    }
  }

  function ensureDrawerId(drawerEl) {
    if (!drawerEl.id) {
      drawerEl.id = 'sc-drawer-' + Math.random().toString(36).slice(2, 8);
    }
    return drawerEl.id;
  }

  function syncScrim() {
    var d = root.document;
    if (!d) return;
    var scrim = d.querySelector('[data-sc-scrim], .scrim');
    if (!scrim) return;
    if (drawerStack.length > 0) {
      scrim.classList.add('on', 'show');
      scrim.style.zIndex = String(Z_LAYERS.drawerBase - 1);
    } else {
      scrim.classList.remove('show', 'on');
    }
  }

  function openDrawer(drawerEl) {
    if (!drawerEl) return;
    var id = ensureDrawerId(drawerEl);
    var existingIdx = drawerStack.indexOf(drawerEl);
    if (existingIdx !== -1) drawerStack.splice(existingIdx, 1);
    drawerStack.push(drawerEl);

    drawerEl.setAttribute('data-sc-layer', 'drawer');
    drawerEl.classList.add('on', 'show');
    syncDrawerTopClass();
    syncScrim();

    escStack.push({
      id: 'drawer:' + id,
      layer: 'drawer',
      priority: ESC_PRIORITIES.drawer + Math.min(3, drawerStack.length - 1),
      close: function () {
        closeDrawer(drawerEl);
      }
    });
  }

  function closeDrawer(drawerEl) {
    if (!drawerEl) return;
    var id = ensureDrawerId(drawerEl);
    var idx = drawerStack.indexOf(drawerEl);
    if (idx !== -1) drawerStack.splice(idx, 1);
    escStack.remove('drawer:' + id);
    drawerEl.classList.remove('is-top', 'show', 'on', 'top');
    syncDrawerTopClass();
    syncScrim();
  }

  function openModal(modalWrapEl) {
    if (!modalWrapEl) return;
    if (!modalWrapEl.id) modalWrapEl.id = 'sc-modal-' + Math.random().toString(36).slice(2, 8);
    modalWrapEl.setAttribute('data-sc-layer', 'modal');
    modalWrapEl.style.zIndex = String(Z_LAYERS.modalBase);
    modalWrapEl.classList.add('on', 'show');
    escStack.push({
      id: 'modal:' + modalWrapEl.id,
      layer: 'modal',
      priority: ESC_PRIORITIES.modal,
      close: function () {
        closeModal(modalWrapEl);
      }
    });
  }

  function closeModal(modalWrapEl) {
    if (!modalWrapEl) return;
    if (modalWrapEl.id) escStack.remove('modal:' + modalWrapEl.id);
    modalWrapEl.classList.remove('show', 'on');
  }

  function confirmDanger(opts) {
    var d = root.document;
    if (!d || !d.body) return;
    var options = opts || {};
    var wrap = d.createElement('div');
    wrap.className = 'modal-wrap on show';
    wrap.setAttribute('data-sc-layer', 'modal');
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.style.zIndex = String(Z_LAYERS.modalBase + 20);

    var modal = d.createElement('div');
    modal.className = 'modal';
    modal.style.maxWidth = '440px';

    var mh = d.createElement('div');
    mh.className = 'mh';
    var h2 = d.createElement('h2');
    h2.textContent = options.title || ('确认删除「' + (options.targetName || '该对象') + '」？');
    mh.appendChild(h2);

    var mb = d.createElement('div');
    mb.className = 'mb';
    var p = d.createElement('p');
    p.style.color = 'var(--ink-2)';
    p.style.lineHeight = '1.65';
    p.textContent =
      options.consequence ||
      '删除「' + (options.targetName || '该记录') + '」后将立即停止生效且无法恢复，请确认是否继续。';
    mb.appendChild(p);

    var mf = d.createElement('div');
    mf.className = 'mf';

    var cancelBtn = d.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'btn';
    cancelBtn.textContent = options.cancelLabel || '取消';

    var confirmBtn = d.createElement('button');
    confirmBtn.type = 'button';
    confirmBtn.className = 'btn danger solid';
    confirmBtn.textContent = options.confirmLabel || '确认删除';

    mf.appendChild(cancelBtn);
    mf.appendChild(confirmBtn);
    modal.appendChild(mh);
    modal.appendChild(mb);
    modal.appendChild(mf);
    wrap.appendChild(modal);
    d.body.appendChild(wrap);

    var escId = 'confirm:' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
    function cleanup() {
      escStack.remove(escId);
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    }

    cancelBtn.addEventListener('click', cleanup);
    wrap.addEventListener('click', function (e) {
      if (e.target === wrap) cleanup();
    });
    confirmBtn.addEventListener('click', function () {
      cleanup();
      if (typeof options.onConfirm === 'function') options.onConfirm();
    });

    escStack.push({
      id: escId,
      layer: 'modal',
      priority: ESC_PRIORITIES.modal + 1,
      close: cleanup
    });
  }

  function openFullscreen(fsEl) {
    if (!fsEl) return;
    if (!fsEl.id) fsEl.id = 'sc-fs-' + Math.random().toString(36).slice(2, 8);
    fsEl.setAttribute('data-sc-layer', 'fullscreen');
    fsEl.style.zIndex = String(Z_LAYERS.fullscreenBase);
    fsEl.classList.add('on');
    escStack.push({
      id: 'fs:' + fsEl.id,
      layer: 'fullscreen',
      priority: ESC_PRIORITIES.fullscreen,
      close: function () {
        closeFullscreen(fsEl);
      }
    });
  }

  function closeFullscreen(fsEl) {
    if (!fsEl) return;
    if (fsEl.id) escStack.remove('fs:' + fsEl.id);
    fsEl.classList.remove('on');
  }

  /* ==================== FilterBar Zero-Height Sync ==================== */
  function syncFilterBar(barEl) {
    if (!barEl) return 0;
    var activeBox = barEl.querySelector('[data-sc-active-filters]');
    if (!activeBox) return 0;
    var chips = activeBox.querySelectorAll('[data-sc-filter-chip], .chip');
    var count = chips.length;
    var clearBtn = barEl.querySelector('[data-sc-clear-filters]');
    if (count === 0) {
      activeBox.hidden = true;
      activeBox.style.display = 'none';
      if (clearBtn) {
        clearBtn.hidden = true;
        clearBtn.style.display = 'none';
      }
    } else {
      activeBox.hidden = false;
      activeBox.style.display = '';
      if (clearBtn) {
        clearBtn.hidden = false;
        clearBtn.style.display = '';
      }
    }
    return count;
  }

  function syncAllFilterBars(container) {
    var d = root.document;
    if (!d) return;
    var bars = (container || d).querySelectorAll('[data-sc-filter-bar]');
    for (var i = 0; i < bars.length; i++) syncFilterBar(bars[i]);
  }

  /* ==================== Table & Chart Auto-Binding ==================== */
  function bindTables(container) {
    var d = root.document;
    if (!d) return;
    var tables = (container || d).querySelectorAll('[data-sc-table]');
    for (var i = 0; i < tables.length; i++) {
      (function (tbl) {
        if (tbl.__scTableBound || isIgnoredAuditOrAnnotation(tbl)) return;
        tbl.__scTableBound = true;
        tbl.addEventListener('click', function (e) {
          var row = e.target && typeof e.target.closest === 'function' ? e.target.closest('tr') : null;
          if (!row || !hasAttr(row, 'data-sc-row-trigger')) return;
          if (isNoRowClickTarget(e.target, row)) return;

          var rowId = getAttr(row, 'data-sc-row-id') || getAttr(row, 'data-id') || '';
          tbl.dispatchEvent(
            new root.CustomEvent('sc:row-open', {
              bubbles: true,
              detail: { row: row, rowId: rowId }
            })
          );
          var drawerSel = getAttr(row, 'data-sc-drawer-target');
          if (drawerSel) {
            var drawerEl = d.querySelector(drawerSel);
            if (drawerEl) openDrawer(drawerEl);
          }
        });
      })(tables[i]);
    }
  }

  function bindCharts(container) {
    var d = root.document;
    if (!d) return;
    var charts = (container || d).querySelectorAll('[data-sc-chart]');
    for (var i = 0; i < charts.length; i++) {
      (function (chart) {
        if (chart.__scChartBound || isIgnoredAuditOrAnnotation(chart)) return;
        chart.__scChartBound = true;
        if (root.getComputedStyle && root.getComputedStyle(chart).position === 'static') {
          chart.style.position = 'relative';
        }
        var tip = chart.querySelector('[data-sc-chart-tooltip]');
        if (!tip) return;
        tip.style.position = 'absolute';
        tip.style.right = 'auto';
        tip.style.bottom = 'auto';
        tip.style.pointerEvents = 'none';
        tip.style.zIndex = String(Z_LAYERS.tooltip);

        function showForItem(item) {
          var subject = getAttr(item, 'data-tip-title') || getAttr(chart, 'data-chart-title') || '指标趋势';
          var bucket = getAttr(item, 'data-tip-bucket') || '';
          var value = getAttr(item, 'data-tip-value') || '—';

          tip.innerHTML = '';
          var b = d.createElement('b');
          b.textContent = subject;
          var d1 = d.createElement('div');
          var s1 = d.createElement('span');
          s1.textContent = bucket;
          var s2 = d.createElement('span');
          s2.textContent = value;
          d1.appendChild(s1);
          d1.appendChild(s2);
          tip.appendChild(b);
          tip.appendChild(d1);

          tip.style.display = 'block';
          var cRect = chart.getBoundingClientRect();
          var iRect = item.getBoundingClientRect();
          var tRect = tip.getBoundingClientRect();
          var coords = clampTooltipCoords(cRect, iRect, tRect, 6);
          tip.style.left = coords.left + 'px';
          tip.style.top = coords.top + 'px';
        }

        function hideTip() {
          tip.style.display = 'none';
        }

        var items = chart.querySelectorAll('[data-sc-chart-item]');
        for (var k = 0; k < items.length; k++) {
          (function (item) {
            item.addEventListener('mouseenter', function () {
              showForItem(item);
            });
            item.addEventListener('focus', function () {
              showForItem(item);
            });
            item.addEventListener('mouseleave', hideTip);
            item.addEventListener('blur', hideTip);
          })(items[k]);
        }
      })(charts[i]);
    }
  }

  function bindCopyButtons(container) {
    var d = root.document;
    if (!d) return;
    var btns = (container || d).querySelectorAll('[data-sc-copy]');
    for (var i = 0; i < btns.length; i++) {
      (function (btn) {
        if (btn.__scCopyBound || isIgnoredAuditOrAnnotation(btn)) return;
        btn.__scCopyBound = true;
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var text = getAttr(btn, 'data-sc-copy-text') || getAttr(btn, 'data-copy') || btn.textContent || '';
          copyText(text.trim(), btn);
        });
      })(btns[i]);
    }
  }

  /* ==================== Init ==================== */
  function init(container) {
    if (root.window || root.addEventListener) {
      escStack.bindWindow(root.window || root);
    }
    enhanceSelects(container);
    bindTables(container);
    bindCharts(container);
    bindCopyButtons(container);
    syncAllFilterBars(container);
  }

  if (root.document && typeof root.document.addEventListener === 'function') {
    if (root.document.readyState === 'loading') {
      root.document.addEventListener('DOMContentLoaded', function () {
        init(root.document);
      });
    } else {
      init(root.document);
    }
  }

  var api = {
    version: '0.1.0',
    ESC_PRIORITIES: ESC_PRIORITIES,
    Z_LAYERS: Z_LAYERS,
    escStack: escStack,
    createEscStack: createEscStack,
    enhanceSelect: enhanceSelect,
    enhanceSelects: enhanceSelects,
    closeActiveSelect: closeActiveSelect,
    shouldCloseOnResize: shouldCloseOnResize,
    isNoRowClickTarget: isNoRowClickTarget,
    openActionPopover: openActionPopover,
    closeActivePopover: closeActivePopover,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    syncDrawerTopClass: syncDrawerTopClass,
    openModal: openModal,
    closeModal: closeModal,
    confirmDanger: confirmDanger,
    openFullscreen: openFullscreen,
    closeFullscreen: closeFullscreen,
    syncFilterBar: syncFilterBar,
    syncAllFilterBars: syncAllFilterBars,
    clampTooltipCoords: clampTooltipCoords,
    bindTables: bindTables,
    bindCharts: bindCharts,
    bindCopyButtons: bindCopyButtons,
    showToast: showToast,
    copyText: copyText,
    safeStorage: safeStorage,
    createSafeStorage: createSafeStorage,
    init: init
  };

  root.SpecCraftRuntime = api;
  if (!root.SC) root.SC = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
