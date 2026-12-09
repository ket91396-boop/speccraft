/**
 * SpecCraft Embeddable Review DevBar (W5) — Zero external dependencies, Shadow DOM isolated.
 * Built at 2026-12-09T07:55:13.093Z
 */
(function (root) {
  'use strict';
  var THEMES_CATALOG = [{"id":"crafted-studio-blue","name":"精雕素白 · Beautiful UI","isDark":false,"defaultAccentId":"sky","accents":[{"id":"sky","name":"晴空蓝（原版）","isDefault":true,"brand":"#0285FF","brandD":"#0070DD","brand2":"#3BA0FF","brandBg":"#E9F3FF","brandLine":"#BBD9FF","brandRing":"rgba(2,133,255,.16)"},{"id":"ink","name":"石墨黑","isDefault":false,"brand":"#1F2124","brandD":"#000000","brand2":"#52555B","brandBg":"#F1F2F3","brandLine":"#D5D8DD","brandRing":"rgba(31,33,36,.12)","btnBg":"#1F2124","btnBgH":"#000000","btnLine":"#1F2124","btnSh":"rgba(0,0,0,.18)"},{"id":"emerald","name":"翡翠绿","isDefault":false,"brand":"#199A4D","brandD":"#137A3C","brand2":"#34C76E","brandBg":"#E8F5ED","brandLine":"#B7E4C9","brandRing":"rgba(25,154,77,.16)","btnBg":"#199A4D","btnBgH":"#137A3C","btnLine":"#137A3C","btnSh":"rgba(25,154,77,.22)"}],"tokensCss":"/* ============================================================\n   风格：精雕素白-晴蓝 · 设计变量 tokens.css\n   用法：先引入本文件，再引入同目录 components.css。\n   灵感参考：beautifului.dev — 素白中性层次 + 1px 细线环与 6 级漫反射柔和阴影 +\n            晴空蓝胶囊主钮 + 虚线结构分隔 + 精致高密度表单与列表。\n   ============================================================ */\n:root{\n  /* 底色与面板（对齐 beautifului.dev Light Mode） */\n  --bg:#F5F5F5;--panel:#FAFAFB;--canvas:#F1F2F3;--surface:#fff;--surface-2:#F7F8F9;\n  --line:#ECEDEF;--line-2:#F3F4F5;--line-h:#E0E2E5;--line-soft:rgba(31,33,36,.07);\n  --fill:#F2F2F3;--hover:#F4F5F6;--hover-2:#E7E9EB;--tint:rgba(31,33,36,.04);--tint-2:rgba(31,33,36,.065);\n  --stripe:rgba(74,74,74,.055);\n  --glass:rgba(250,250,251,.88);--glass-2:rgba(255,255,255,.76);--scrim:rgba(17,19,24,.22);--tip-bg:#25272B;\n  /* 文字 */\n  --ink:#1F2124;--ink-2:#62656B;--ink-3:#9A9DA3;--ink-4:#B8BCC2;\n  /* 主色：晴空蓝（beautifului.dev --accent oklch(62.6% .205 254.947)） */\n  --brand:#0285FF;--brand-d:#0070DD;--brand-2:#3BA0FF;--brand-bg:#E9F3FF;--brand-line:#BBD9FF;\n  --brand-ring:rgba(2,133,255,.16);--brand-sel:#CFE5FF;--brand-on-dark:#7CC0FF;\n  --btn-primary-bg:#0285FF;--btn-primary-bg-h:#0070DD;\n  --btn-primary-line:#0075E2;--btn-primary-sh:rgba(2,133,255,.22);\n  /* 氛围：无彩色光晕，保留素雅微蓝 AI 提示区 */\n  --bg-glow-1:transparent;--bg-glow-2:transparent;--ai-line:#DCEBFF;--ai-a:#F6FAFF;--ai-b:#FAFAFB;\n  /* 状态色（柔和粉彩浅底 + 清晰语义字；--info 切青色避免与主色撞色） */\n  --fatal:#7C3AED;--error:#E3474C;--warn:#EF720D;--info:#0891B2;--debug:#9A9DA3;\n  --fatal-bg:#F3EEFE;--error-bg:#FCECEC;--warn-bg:#FDF1E5;--info-bg:#E6F6FA;--debug-bg:#F2F2F3;\n  --ok:#199A4D;--ok-bg:#E8F5ED;\n  --error-ink:#B4232A;--error-line:#F6C5C7;--warn-ink:#B85200;--warn-line:#F8D3B0;--ok-line:#B7E4C9;\n  --incident-a:#FCECEC;--incident-b:#FFFFFF;--incident-line:#F6C5C7;--mark:#FEF0B3;\n  /* 数字大屏（呼应 beautifului.dev 深炭灰暗色模式） */\n  --bs-bg:#17181B;--bs-glow-1:#1C2738;--bs-glow-2:#1E2028;--bs-title-1:#7CC0FF;--bs-title-2:#D4E8FF;\n  --bs-line:rgba(255,255,255,.12);--bs-orb:#0285FF44;--bs-glow-text:rgba(2,133,255,.45);--bs-h3:#D4D7DD;\n  /* 字体与 6 级超漫反射微雕阴影 */\n  --mono:\"JetBrains Mono\",\"SF Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans:\"Inter\",\"PingFang SC\",\"HarmonyOS Sans SC\",\"Microsoft YaHei\",-apple-system,\"Segoe UI\",sans-serif;\n  --sh-sm:0 0 4px 0 rgba(0,0,0,.04);\n  --sh-card:0 18px 47px 0 rgba(0,0,0,.032),0 7.5px 19px 0 rgba(0,0,0,.02),0 4px 10.5px 0 rgba(0,0,0,.02),0 2.3px 5.8px 0 rgba(0,0,0,.012),0 1.2px 3.1px 0 rgba(0,0,0,.012),0 .5px 1.3px 0 rgba(0,0,0,.012);\n  --shadow-lg:0 0 0 1px var(--line),0 25px 50px 0 rgba(0,0,0,.05),0 12px 24px 0 rgba(0,0,0,.04),0 6px 12px 0 rgba(0,0,0,.032),0 3px 6px 0 rgba(0,0,0,.02),0 1.5px 3px 0 rgba(0,0,0,.02);\n}\n","componentsOverrideCss":"/* 精雕素白-晴蓝：斜线建筑底纹 + 1px dashed 架构分隔 + 悬浮圆角主面板 + 纯白细线环卡片 + 999px 晴空蓝胶囊主操作 */\n*{scrollbar-color:#D5D8DD transparent}\n*::-webkit-scrollbar-thumb{background:#D5D8DD;background-clip:content-box}\n*::-webkit-scrollbar-thumb:hover{background:#B8BCC2;background-clip:content-box}\nbody{background-color:var(--bg);background-image:repeating-linear-gradient(-45deg,transparent 0 10px,var(--stripe) 10px 11px);letter-spacing:-.01em;font-feature-settings:\"cv11\",\"ss01\"}\n.side{background:var(--panel);border-right:1px dashed var(--line)}\n.brand .logo,img,.kpi .spark{filter:none}\n.nav a{height:32px;border-radius:7px;font-size:12.5px;transition:background .14s cubic-bezier(.23,1,.32,1),color .14s,box-shadow .14s}\n.nav a:hover{background:var(--hover);color:var(--ink)}\n.nav a.on{background:var(--surface);color:var(--ink);font-weight:550;box-shadow:0 0 0 1px var(--line-h),var(--sh-sm)}\n.nav a.on .i{color:var(--brand)}\n.main{margin:10px;border-radius:14px;border:1px solid var(--line);background:var(--panel);box-shadow:var(--sh-card)}\n.top{height:56px;background:var(--panel);border-bottom:1px dashed var(--line);backdrop-filter:none}\n.top h1{font-size:17px;font-weight:600;letter-spacing:-.02em}\n.top .sub{background:var(--fill);color:var(--ink-2);border-radius:6px;font-size:11.5px}\n.tabbar{background:var(--panel);border-bottom:1px dashed var(--line)}\n.tabs button.on::after,.tabbar button.on::after{height:2px;background:var(--brand)}\n.btn{height:32px;padding:0 13px;border-radius:8px;border:0;background:var(--surface);color:var(--ink);font-size:12.5px;font-weight:500;box-shadow:0 0 0 1px var(--line-h),var(--sh-sm);transition:transform .15s cubic-bezier(.23,1,.32,1),background-color .15s,box-shadow .15s,color .15s}\n.btn:hover{background:var(--surface-2);box-shadow:0 0 0 1px #D2D5DA,var(--sh-sm)}\n.btn:active{transform:scale(.96)}\n.btn.primary{border-radius:999px;padding:0 15px;border:0;background:var(--btn-primary-bg);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 1px 2px var(--btn-primary-sh)}\n.btn.primary:hover{background:var(--btn-primary-bg-h);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 1px 3px var(--btn-primary-sh)}\n.btn.ghost{border:0;background:transparent;box-shadow:none;color:var(--ink-2)}\n.btn.ghost:hover{background:var(--hover);color:var(--ink);box-shadow:none}\n.btn.sm{height:27px;padding:0 11px;font-size:12px;border-radius:7px}\n.btn.primary.sm{border-radius:999px;padding:0 12px}\n.btn.on{border:0;background:var(--brand-bg);color:var(--brand-d);box-shadow:0 0 0 1px var(--brand-line)}\n.btn.danger{border:0;color:var(--error);background:var(--surface);box-shadow:0 0 0 1px var(--error-line),var(--sh-sm)}\n.btn.danger:hover{background:var(--error-bg);box-shadow:0 0 0 1px var(--error-line)}\n.btn.danger.solid{border-radius:999px;border:0;background:var(--error);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 1px 2px rgba(227,71,76,.28)}\n.iconbtn{width:28px;height:28px;border-radius:8px;color:var(--ink-3)}\n.iconbtn:hover{background:var(--hover);color:var(--ink)}\n.card{border-radius:10px;border:1px solid var(--line);background:var(--surface);box-shadow:var(--sh-card)}\n.card-h{padding:12px 16px;border-bottom:1px solid var(--line-2)}\n.card-h h3{font-size:13.5px;font-weight:600;letter-spacing:-.01em}\n.card-b{padding:14px 16px 16px}\n.kpi{padding:14px 16px}\n.kpi .tile{border-radius:8px}\n.kpi .v{font-weight:600;letter-spacing:-.03em}\n.tbl th{background:var(--surface);color:var(--ink-2);font-size:12px;font-weight:500;padding:9px 14px;border-bottom:1px solid var(--line);border-right:1px solid var(--line-2)}\n.tbl td{padding:10px 14px;font-size:12.5px;border-bottom:1px solid var(--line-2);border-right:1px solid var(--line-2)}\n.tbl th:last-child,.tbl td:last-child{border-right:0}\n.tbl tbody tr:hover{background:var(--surface-2)}\n.tbl .table-main-name{font-weight:550;letter-spacing:-.01em}\n.table-row-actions .tra-action{border-radius:6px;font-size:12px}\n.table-row-actions .tra-primary{color:var(--brand-d);text-decoration:none}\n.list .li,.list-r .it{padding:10px 12px;margin:0;border-radius:0;border-bottom:1px solid var(--line-2);transition:background .12s}\n.list .li:last-child,.list-r .it:last-child{border-bottom:0}\n.list .li:hover,.list-r .it:hover{background:var(--surface-2)}\n.li .ico{width:28px;height:28px;border-radius:999px}\n.input,.select,textarea.input{height:32px;border-radius:8px;border:1px solid var(--line);background-color:var(--surface-2);font-size:12.5px;box-shadow:none;transition:border-color .14s,background-color .14s,box-shadow .14s}\ntextarea.input{height:auto;padding:8px 11px}\n.input:hover,.select:hover,textarea.input:hover{border-color:var(--line-h);background-color:var(--surface)}\n.input:focus,.select:focus,textarea.input:focus,.select.open{background-color:var(--surface);border-color:var(--brand);box-shadow:0 0 0 3px var(--brand-ring)}\n.select.sm{height:27px;border-radius:6px;font-size:12px}\n.field>label,.lbl{font-size:12px;font-weight:550;color:var(--ink-2)}\n.seg{background:var(--fill);border-radius:8px;padding:2px;gap:2px}\n.seg button{height:24px;padding:0 11px;border-radius:6px;font-size:12px;font-weight:500;color:var(--ink-2)}\n.seg button.on{background:var(--surface);color:var(--ink);box-shadow:0 0 0 1px var(--line-h),var(--sh-sm)}\n.opt{padding:11px 13px;border-radius:10px;border:1px solid var(--line);background:var(--surface)}\n.opt:hover{background:var(--surface-2);border-color:var(--line-h)}\n.opt:has(input:checked){border-color:var(--brand);background:var(--brand-bg);box-shadow:0 0 0 1px var(--brand)}\n.chk{height:30px;padding:0 11px;border-radius:999px;font-size:12px;background:var(--surface);border-color:var(--line)}\n.chk:has(input:checked){background:var(--brand-bg);border-color:var(--brand-line);color:var(--brand-d)}\n.switch{width:34px;height:20px;background:var(--line-h)}\n.switch::after{width:16px;height:16px;box-shadow:0 1px 2px rgba(0,0,0,.16)}\n.switch.on{background:var(--brand)}.switch.on::after{left:16px}\n.tag{height:22px;padding:0 8px;border-radius:999px;font-size:11.5px;font-weight:500;background:var(--fill);color:var(--ink-2)}\n.lv{border-radius:6px;font-size:10.5px}\n.chip{height:26px;padding:0 10px;border-radius:999px;border:0;background:transparent;color:var(--ink-2);font-size:12px;font-weight:500;box-shadow:0 0 0 1px var(--line);transition:background .14s,color .14s,box-shadow .14s}\n.chip:hover{background:var(--hover);color:var(--ink);box-shadow:0 0 0 1px var(--line-h)}\n.chip.on{background:var(--surface);color:var(--ink);font-weight:550;box-shadow:0 0 0 1px var(--line-h),var(--sh-sm)}\n.drawer,.modal{border-radius:14px;border:1px solid var(--line);box-shadow:var(--shadow-lg)}\n.pop,.selmenu{border-radius:10px;border:1px solid var(--line);box-shadow:var(--shadow-lg);padding:4px}\n.pop .mi,.selmenu .si{border-radius:6px;font-size:12.5px;padding:7px 9px}\n.toast{border-radius:999px;padding:9px 16px;font-size:12.5px}\n.avatar{background:linear-gradient(135deg,var(--brand-2),var(--brand))}\n.rkn.t{background:var(--brand)}\n.ai-box{border-radius:10px;border-style:dashed}\n.empty .art{border:0;background:transparent;border-radius:0}\nkbd{border-radius:5px;background:var(--surface-2);border-color:var(--line-h);border-bottom-width:1px}\n/* beautifului.dev Records Table 与 8 色低饱和粉彩胶囊标签 */\n.records-stage{background:var(--canvas);border-radius:14px;padding:12px;box-shadow:0 0 0 1px var(--line)}\n.records-shell{border:1px solid var(--line);border-radius:10px;background:var(--surface);box-shadow:var(--sh-card);overflow:hidden}\n.records-tbl{width:100%;border-collapse:collapse;font-size:12.5px}\n.records-tbl th{padding:8px 12px;text-align:left;font-weight:500;color:var(--ink-2);border-bottom:1px solid var(--line);border-right:1px solid var(--line-2);background:var(--surface)}\n.records-tbl td{padding:7px 12px;border-bottom:1px solid var(--line-2);border-right:1px solid var(--line-2);color:var(--ink)}\n.records-tbl th:last-child,.records-tbl td:last-child{border-right:0}\n.records-tbl tbody tr:hover{background:var(--surface-2)}\n.records-idx-cell{width:34px;text-align:center;color:var(--ink-3);font:11.5px var(--mono)}\n.records-monogram{width:20px;height:20px;border-radius:5px;background:var(--fill);color:var(--ink-2);font:600 11px/20px var(--sans);text-align:center;display:inline-block;flex:none}\n.records-footer{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--line);background:var(--surface-2);font-size:12px;color:var(--ink-2)}\n.records-footer>div{padding:7px 12px;border-right:1px solid var(--line-2)}\n.records-footer>div:last-child{border-right:0}\n.ptag{display:inline-flex;align-items:center;height:21px;padding:0 8px;border-radius:999px;font-size:11.5px;font-weight:500;white-space:nowrap}\n.ptag-purple{background:#EFEAFF;color:#6E46C8}.ptag-pink{background:#FCEAF6;color:#BA3B8A}.ptag-amber{background:#FDF1E3;color:#B56114}.ptag-sky{background:#E6F4FC;color:#1873A8}.ptag-mint{background:#E6F7EE;color:#1C8454}.ptag-coral{background:#FDECEC;color:#C24145}.ptag-lime{background:#EFF6DF;color:#557B1C}.ptag-peach{background:#FBEEDE;color:#AE5721}"},{"id":"minimal-bw","name":"极简黑白 · Vercel Geist","isDark":false,"defaultAccentId":"ink","accents":[{"id":"ink","name":"极简纯黑（原版）","isDefault":true,"brand":"#111111","brandD":"#000000","brand2":"#555555","brandBg":"#F2F2F2","brandLine":"#D4D4D4","brandRing":"rgba(0,0,0,.10)"},{"id":"blue","name":"Geist 电光蓝","isDefault":false,"brand":"#0070F3","brandD":"#0051B3","brand2":"#3291FF","brandBg":"#EAF3FF","brandLine":"#B8D6FF","brandRing":"rgba(0,112,243,.14)","btnBg":"#0070F3","btnBgH":"#005AD1","btnLine":"#0070F3","btnSh":"rgba(0,112,243,.16)"}],"tokensCss":"/* ============================================================\n   风格：极简黑白 · 设计变量 tokens.css\n   用法：先引入本文件，再引入同目录 components.css。\n   要点：黑白灰 + 一点点状态色；主色就是\"黑\"；细线分层，几乎没有阴影和渐变；圆角收小。\n        参考气质：Linear / Vercel / Notion 这类效率工具。\n   ============================================================ */\n:root{\n  /* 底色与面板 */\n  --bg:#F5F5F5;--panel:#FFFFFF;--surface:#fff;--surface-2:#FAFAFA;\n  --line:#EAEAEA;--line-2:#F0F0F0;--line-h:#CFCFCF;--line-soft:rgba(0,0,0,.08);\n  --fill:#F2F2F2;--hover:#F7F7F7;--tint:rgba(0,0,0,.045);--tint-2:rgba(0,0,0,.07);\n  --glass:rgba(255,255,255,.9);--glass-2:rgba(255,255,255,.7);--scrim:rgba(0,0,0,.24);--tip-bg:#111;\n  /* 文字 */\n  --ink:#111;--ink-2:#555;--ink-3:#8F8F8F;--ink-4:#B3B3B3;\n  /* 主色：黑 */\n  --brand:#111;--brand-d:#000;--brand-2:#555;--brand-bg:#F2F2F2;--brand-line:#D4D4D4;\n  --brand-ring:rgba(0,0,0,.10);--brand-sel:#E0E0E0;--brand-on-dark:#fff;\n  --btn-primary-bg:#111;--btn-primary-bg-h:#333;--btn-primary-line:#111;--btn-primary-sh:rgba(0,0,0,.18);\n  /* 氛围：去掉彩色光晕 */\n  --bg-glow-1:transparent;--bg-glow-2:transparent;--ai-line:#E5E5E5;--ai-a:#FAFAFA;--ai-b:#F5F3FF;\n  /* 状态色：保留，但只用于语义 */\n  --fatal:#7C3AED;--error:#E5484D;--warn:#F5A524;--info:#0070F3;--debug:#8F8F8F;\n  --fatal-bg:#F3EEFE;--error-bg:#FDEDED;--warn-bg:#FEF5E6;--info-bg:#EAF3FF;--debug-bg:#F2F2F2;\n  --ok:#18A058;--ok-bg:#E8F6EE;\n  --error-ink:#B42318;--error-line:#F5C2C3;--warn-ink:#A35F00;--warn-line:#F7D9A4;--ok-line:#B5E3C8;\n  --incident-a:#FDEDED;--incident-b:#FFFFFF;--incident-line:#F5C2C3;--mark:#FFF1A8;\n  /* 数字大屏 */\n  --bs-bg:#000;--bs-glow-1:#1A1A1A;--bs-glow-2:#111;--bs-title-1:#FFFFFF;--bs-title-2:#A3A3A3;\n  --bs-line:rgba(255,255,255,.14);--bs-orb:#ffffff22;--bs-glow-text:rgba(255,255,255,.35);--bs-h3:#E5E5E5;\n  /* 字体与阴影 */\n  --mono:\"JetBrains Mono\",\"SF Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans:\"Inter\",\"PingFang SC\",\"HarmonyOS Sans SC\",\"Microsoft YaHei\",-apple-system,\"Segoe UI\",sans-serif;\n  --sh-sm:none;\n  --sh-card:none;\n  --shadow-lg:0 16px 48px rgba(0,0,0,.14),0 0 0 1px rgba(0,0,0,.06);\n}\n","componentsOverrideCss":"/* 极简黑白：纯白/极浅灰平面画布 + 1px 实线网格 + 6-7px 克制圆角 + 纯黑实心主按钮 + 浅灰底导航激活态 */\nbody{background-color:var(--bg);background-image:none;letter-spacing:0;font-feature-settings:normal}\n.side{background:transparent;border-right:1px solid var(--line)}\n.brand .logo,img,.kpi .spark{filter:none}\n.main{margin:8px 8px 8px 0;border-radius:10px;border:1px solid var(--line);background:var(--panel);box-shadow:none}\n.top{height:56px;background:var(--panel);border-bottom:1px solid var(--line);backdrop-filter:none}\n.top h1{font-size:18px;font-weight:600;letter-spacing:-.02em}\n.top .sub{background:var(--fill);color:var(--ink-2);border-radius:6px;font-size:12px}\n.tabbar{background:var(--panel);border-bottom:1px solid var(--line)}\n.tabs button.on::after,.tabbar button.on::after{height:2px;background:var(--ink)}\n.card{border-radius:8px;border:1px solid var(--line);background:var(--surface);box-shadow:none}\n.card-h{padding:13px 16px;border-bottom:1px solid var(--line-2)}\n.card-h h3{font-size:13.5px;font-weight:600}\n.card-b{padding:14px 16px 16px}\n.btn{height:32px;padding:0 13px;border-radius:7px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font-size:12.5px;font-weight:500;box-shadow:none}\n.btn:hover{background:var(--hover);border-color:var(--line-h);box-shadow:none}\n.btn:active{transform:translateY(.5px)}\n.btn.sm,.select.sm{height:28px;padding:0 10px;border-radius:6px;font-size:12px}\n.btn.primary{border-radius:7px;padding:0 14px;border:1px solid var(--btn-primary-line);background:var(--btn-primary-bg);color:#fff;box-shadow:none}\n.btn.primary:hover{background:var(--btn-primary-bg-h);border-color:var(--btn-primary-bg-h);box-shadow:none}\n.btn.primary.sm{border-radius:6px;padding:0 10px}\n.btn.ghost{border:1px solid transparent;background:transparent;color:var(--ink-2);box-shadow:none}\n.btn.ghost:hover{background:var(--hover);color:var(--ink);box-shadow:none}\n.btn.danger{border:1px solid var(--error-line);color:var(--error);background:var(--surface);box-shadow:none}\n.btn.danger:hover{background:var(--error-bg);border-color:var(--error-line);box-shadow:none}\n.btn.danger.solid{border-radius:7px;border:1px solid var(--error);background:var(--error);color:#fff;box-shadow:none}\n.btn.on,.chip.on{background:var(--ink);border:1px solid var(--ink);color:#fff;box-shadow:none}\n.chip{height:26px;padding:0 10px;border-radius:6px;border:1px solid var(--line);background:var(--surface);color:var(--ink-2);box-shadow:none}\n.chip:hover{background:var(--hover);border-color:var(--line-h);color:var(--ink);box-shadow:none}\n.nav a{border-radius:7px;height:34px;font-size:13px}\n.nav a:hover{background:var(--hover);color:var(--ink)}\n.nav a.on{background:var(--tint-2);color:var(--ink);font-weight:600;box-shadow:none}\n.nav a.on .i{color:var(--ink)}\n.input,.select,textarea.input{height:32px;border-radius:7px;border:1px solid var(--line);background-color:var(--surface);box-shadow:none}\ntextarea.input{height:auto;padding:8px 11px}\n.input:hover,.select:hover,textarea.input:hover{border-color:var(--line-h);background-color:var(--surface)}\n.select.open,.input:focus,.select:focus,textarea.input:focus{border-color:var(--ink);background-color:var(--surface);box-shadow:0 0 0 3px var(--brand-ring)}\n.tbl th{background:var(--surface-2);color:var(--ink-2);font-size:12px;font-weight:500;padding:9px 14px;border-bottom:1px solid var(--line);border-right:0}\n.tbl td{padding:11px 14px;font-size:12.5px;border-bottom:1px solid var(--line-2);border-right:0}\n.tbl tbody tr:hover{background:var(--hover)}\n.seg{border-radius:7px}.seg button{border-radius:6px}.seg button.on{background:var(--surface);color:var(--ink);box-shadow:0 0 0 1px var(--line)}\n.tag{border-radius:6px}\n.lv{border-radius:5px}\n.drawer,.modal{border-radius:12px;border:1px solid var(--line);box-shadow:var(--shadow-lg)}\n.pop,.selmenu{border-radius:8px;border:1px solid var(--line);box-shadow:var(--shadow-lg)}\n.toast{border-radius:8px}\n.kpi .tile{border-radius:7px}\n.kpi .v{font-weight:600;letter-spacing:-.03em}\n.avatar{background:#111;box-shadow:none}\n.rkn.t{background:#111}\n.stepper .s.on i,.step.on i{box-shadow:none}\n.switch.on{background:var(--ink)}\n.ai-box{border-radius:8px;border-style:solid}\n.empty .art{border:0;background:transparent;border-radius:0}\n.table-row-actions .tra-primary{color:var(--ink);text-decoration:underline;text-underline-offset:3px}"},{"id":"wireframe-gray","name":"低保真线框 · 需求评审","isDark":false,"defaultAccentId":"gray","accents":[{"id":"gray","name":"纯灰阶（推荐）","isDefault":true,"brand":"#333333","brandD":"#111111","brand2":"#666666","brandBg":"#EBEBEB","brandLine":"#BDBDBD","brandRing":"rgba(51,51,51,.14)"}],"tokensCss":"/* ============================================================\n   风格：低保真线框-灰阶 · 设计变量 tokens.css\n   用法：先引入本文件，再引入同目录 components.css。\n   要点：全灰阶、无渐变、无阴影、小圆角。目的是让评审只讨论\"结构与流程\"，不讨论\"颜色好不好看\"。\n        仅保留一个蓝色作为\"批注 / 说明\"色，以及弱化的红色用于错误态（校验、删除等必须表达的语义）。\n   ============================================================ */\n:root{\n  /* 底色与面板 */\n  --bg:#F2F2F2;--panel:#FAFAFA;--surface:#fff;--surface-2:#F7F7F7;\n  --line:#CFCFCF;--line-2:#E2E2E2;--line-h:#9E9E9E;--line-soft:#D6D6D6;\n  --fill:#EBEBEB;--hover:#F2F2F2;--tint:rgba(0,0,0,.05);--tint-2:rgba(0,0,0,.08);\n  --glass:#fff;--glass-2:#fff;--scrim:rgba(0,0,0,.28);--tip-bg:#333;\n  /* 文字 */\n  --ink:#222;--ink-2:#555;--ink-3:#8C8C8C;--ink-4:#ADADAD;\n  /* 主色：深灰（主按钮、当前态都用它） */\n  --brand:#333;--brand-d:#222;--brand-2:#777;--brand-bg:#E8E8E8;--brand-line:#BDBDBD;\n  --brand-ring:rgba(0,0,0,.12);--brand-sel:#D9D9D9;--brand-on-dark:#fff;\n  --btn-primary-bg:#333;--btn-primary-bg-h:#1F1F1F;--btn-primary-line:#333;--btn-primary-sh:transparent;\n  /* 氛围：线框不需要，全部置为中性 */\n  --bg-glow-1:transparent;--bg-glow-2:transparent;--ai-line:#BDBDBD;--ai-a:#F7F7F7;--ai-b:#F7F7F7;\n  /* 状态色：灰阶为主；错误保留弱化红色 */\n  --fatal:#222;--error:#C0392B;--warn:#6B6B6B;--info:#555;--debug:#8C8C8C;\n  --fatal-bg:#DADADA;--error-bg:#F6E3E1;--warn-bg:#EBEBEB;--info-bg:#EBEBEB;--debug-bg:#F2F2F2;\n  --ok:#444;--ok-bg:#E6E6E6;\n  --error-ink:#9B2C20;--error-line:#E0B4AE;--warn-ink:#444;--warn-line:#BDBDBD;--ok-line:#BDBDBD;\n  --incident-a:#F6E3E1;--incident-b:#FAFAFA;--incident-line:#E0B4AE;--mark:#E6E6E6;\n  /* 批注色：线框里唯一的彩色，用于说明 / 编号 / 便签 */\n  --note:#2F6FEB;--note-bg:#EAF1FF;--sticky:#FFF6BF;--sticky-line:#E8D77A;\n  /* 数字大屏：线框里同样灰阶化 */\n  --bs-bg:#2B2B2B;--bs-glow-1:#3A3A3A;--bs-glow-2:#333;--bs-title-1:#F2F2F2;--bs-title-2:#BDBDBD;\n  --bs-line:rgba(255,255,255,.18);--bs-orb:transparent;--bs-glow-text:transparent;--bs-h3:#E0E0E0;\n  /* 字体与阴影：无阴影 */\n  --mono:\"JetBrains Mono\",\"SF Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans:\"PingFang SC\",\"HarmonyOS Sans SC\",\"Microsoft YaHei\",-apple-system,\"Segoe UI\",sans-serif;\n  --sh-sm:none;--sh-card:none;\n  --shadow-lg:0 0 0 1px #9E9E9E,0 8px 24px rgba(0,0,0,.12);\n}\n","componentsOverrideCss":"/* 低保真线框-灰阶：纯灰阶零阴影 + 4px 小圆角 + 虚线占位区块/线框标识，适合早期方案评审 */\nbody{background-color:var(--bg);background-image:none;letter-spacing:0;font-feature-settings:normal}\n.side{background:var(--panel);border-right:1px dashed var(--line-h)}\n.brand .logo{filter:grayscale(1)}\n.main{margin:8px 8px 8px 0;border-radius:6px;border:1px solid var(--line);background:var(--panel);box-shadow:none}\n.top{height:56px;background:var(--panel);border-bottom:1px solid var(--line);backdrop-filter:none}\n.tabbar{background:var(--panel);border-bottom:1px solid var(--line)}\n.tabs button.on::after,.tabbar button.on::after{height:2px;background:var(--ink)}\n.card{border-radius:4px;border:1px solid var(--line);background:var(--surface);box-shadow:none}\n.card-h{padding:12px 16px;border-bottom:1px dashed var(--line)}\n.card-b{padding:14px 16px 16px}\n.btn{height:32px;padding:0 12px;border-radius:4px;border:1px solid var(--line-h);background:var(--surface);color:var(--ink);font-size:12.5px;font-weight:500;box-shadow:none}\n.btn:hover{background:var(--hover);border-color:var(--ink-2);box-shadow:none}\n.btn:active{transform:none}\n.btn.sm,.select.sm{height:28px;padding:0 10px;border-radius:4px;font-size:12px}\n.btn.primary{border-radius:4px;padding:0 13px;border:1px solid var(--btn-primary-line);background:var(--btn-primary-bg);color:#fff;box-shadow:none}\n.btn.primary:hover{background:var(--btn-primary-bg-h);border-color:var(--btn-primary-bg-h);box-shadow:none}\n.btn.primary.sm{border-radius:4px;padding:0 10px}\n.btn.ghost{border:1px solid transparent;background:transparent;color:var(--ink-2);box-shadow:none}\n.btn.ghost:hover{background:var(--hover);color:var(--ink);box-shadow:none}\n.btn.danger{border:1px solid var(--error-line);color:var(--error);background:var(--surface);box-shadow:none}\n.btn.danger:hover{background:var(--error-bg);border-color:var(--error-line);box-shadow:none}\n.btn.danger.solid{border-radius:4px;border:1px solid var(--error);background:var(--error);color:#fff;box-shadow:none}\n.btn.on{background:var(--brand-bg);border:1px solid var(--line-h);color:var(--ink);box-shadow:none}\n.input,.select,textarea.input{height:32px;border-radius:4px;border:1px solid var(--line-h);background-color:var(--surface);box-shadow:none}\ntextarea.input{height:auto;padding:8px 11px}\n.input:hover,.select:hover,textarea.input:hover{border-color:var(--ink-2);background-color:var(--surface)}\n.input:focus,.select:focus,textarea.input:focus,.select.open{border-color:var(--ink);background-color:var(--surface);box-shadow:none}\n.nav a{border-radius:4px;height:34px}\n.nav a.on{background:var(--surface);color:var(--ink);font-weight:600;box-shadow:0 0 0 1px var(--line-h);border-radius:4px}\n.nav a.on .i{color:var(--ink)}\n.tbl th{background:var(--fill);color:var(--ink-2);border-bottom:1px solid var(--line);border-right:1px dashed var(--line-2)}\n.tbl td{border-bottom:1px solid var(--line-2);border-right:1px dashed var(--line-2)}\n.tbl th:last-child,.tbl td:last-child{border-right:0}\n.seg{border-radius:4px}.seg button{border-radius:4px}.seg button.on{background:var(--surface);color:var(--ink);box-shadow:0 0 0 1px var(--line-h)}\n.tag,.lv{border-radius:4px}\n.chip{height:26px;padding:0 10px;border-radius:4px;border:1px solid var(--line);background:var(--surface);color:var(--ink-2);box-shadow:none}\n.chip.on{background:var(--brand-bg);border-color:var(--line-h);color:var(--ink);box-shadow:none}\n.drawer,.modal{border-radius:6px;border:1px solid var(--line-h);box-shadow:var(--shadow-lg)}\n.pop,.selmenu,.tip,.toast{border-radius:4px;border:1px solid var(--line-h);box-shadow:none}\n.avatar{background:#BDBDBD;box-shadow:none}\n.rkn.t{background:#555}\n.toast>.i{color:#fff}\n.ai-box{border-radius:4px;border-style:dashed}\n.empty .art{border:1px dashed var(--line-h);background:var(--surface);border-radius:4px}\n.stepper .s.on i,.step.on i{box-shadow:none}\n.kpi .tile{border-radius:4px}\n.table-row-actions .tra-primary{color:var(--ink);text-decoration:none}\nimg,.kpi .spark{filter:grayscale(1)}\n\n/* —— 线框专用组件（只在本风格提供） —— */\n/* 图片 / 图表占位：灰框 + 对角线 X，内部可写\"Banner 750×300\"等说明 */\n.wf-img{position:relative;display:grid;place-items:center;min-height:120px;background:var(--fill);border:1px solid var(--line-h);border-radius:4px;color:var(--ink-3);font-size:12px;overflow:hidden}\n.wf-img::before,.wf-img::after{content:\"\";position:absolute;inset:0;background:linear-gradient(to top right,transparent calc(50% - .6px),var(--line-h) 50%,transparent calc(50% + .6px))}\n.wf-img::after{transform:scaleX(-1)}\n.wf-img>span{position:relative;z-index:1;background:var(--fill);padding:2px 8px;border-radius:3px}\n/* 文本骨架线：表示\"这里是一段文字\"，宽度用 .w30/.w60/.w80 */\n.wf-line{height:10px;border-radius:3px;background:var(--fill);margin:8px 0}\n.wf-line.w30{width:30%}.wf-line.w60{width:60%}.wf-line.w80{width:80%}\n/* 虚线区块：待定区域 / 二期功能 / 第三方嵌入 */\n.wf-box{border:1.5px dashed var(--line-h);border-radius:6px;padding:16px;color:var(--ink-3);text-align:center;background:var(--surface)}\n/* 批注编号：蓝色小圆点数字，与下方说明列表一一对应 */\n.wf-no{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--note);color:#fff;font:600 11px/1 var(--mono);vertical-align:1px;flex:none}\n/* 说明气泡：蓝色虚线框，写交互说明 */\n.wf-callout{border:1px dashed var(--note);background:var(--note-bg);color:var(--note);border-radius:4px;padding:8px 12px;font-size:12px;line-height:1.7}\n/* 便签：黄色，写待确认问题 */\n.wf-sticky{background:var(--sticky);border:1px solid var(--sticky-line);padding:10px 12px;border-radius:2px;font-size:12px;line-height:1.7;color:#5C4B00;box-shadow:2px 3px 0 rgba(0,0,0,.06);transform:rotate(-.6deg)}"}];
/**
 * Pure state machine for SpecCraft DevBar (shared between browser bundle and Node unit tests).
 */
function createDevBarState({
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

})(typeof globalThis !== 'undefined' ? globalThis : window);
