/**
 * SpecCraft Embeddable Review DevBar (W5) — Zero external dependencies, Shadow DOM isolated.
 * Built at 2026-12-09T02:24:00.546Z
 */
(function (root) {
  'use strict';
  var THEMES_CATALOG = [{"id":"crafted-studio-blue","name":"精雕素白 · Beautiful UI","isDark":false,"defaultAccentId":"sky","accents":[{"id":"sky","name":"晴空蓝（原版）","isDefault":true,"brand":"#0285FF","brandD":"#0070DD","brand2":"#3BA0FF","brandBg":"#E9F3FF","brandLine":"#BBD9FF","brandRing":"rgba(2,133,255,.16)"},{"id":"ink","name":"石墨黑","isDefault":false,"brand":"#1F2124","brandD":"#000000","brand2":"#52555B","brandBg":"#F1F2F3","brandLine":"#D5D8DD","brandRing":"rgba(31,33,36,.12)","btnBg":"#1F2124","btnBgH":"#000000","btnLine":"#1F2124","btnSh":"rgba(0,0,0,.18)"},{"id":"emerald","name":"翡翠绿","isDefault":false,"brand":"#199A4D","brandD":"#137A3C","brand2":"#34C76E","brandBg":"#E8F5ED","brandLine":"#B7E4C9","brandRing":"rgba(25,154,77,.16)","btnBg":"#199A4D","btnBgH":"#137A3C","btnLine":"#137A3C","btnSh":"rgba(25,154,77,.22)"}],"tokensCss":"/* ============================================================\n   风格：精雕素白-晴蓝 · 设计变量 tokens.css\n   用法：先引入本文件，再引入同目录 components.css。\n   灵感参考：beautifului.dev — 素白中性层次 + 1px 细线环与 6 级漫反射柔和阴影 +\n            晴空蓝胶囊主钮 + 虚线结构分隔 + 精致高密度表单与列表。\n   ============================================================ */\n:root{\n  /* 底色与面板（对齐 beautifului.dev Light Mode） */\n  --bg:#F5F5F5;--panel:#FAFAFB;--canvas:#F1F2F3;--surface:#fff;--surface-2:#F7F8F9;\n  --line:#ECEDEF;--line-2:#F3F4F5;--line-h:#E0E2E5;--line-soft:rgba(31,33,36,.07);\n  --fill:#F2F2F3;--hover:#F4F5F6;--hover-2:#E7E9EB;--tint:rgba(31,33,36,.04);--tint-2:rgba(31,33,36,.065);\n  --stripe:rgba(74,74,74,.055);\n  --glass:rgba(250,250,251,.88);--glass-2:rgba(255,255,255,.76);--scrim:rgba(17,19,24,.22);--tip-bg:#25272B;\n  /* 文字 */\n  --ink:#1F2124;--ink-2:#62656B;--ink-3:#9A9DA3;--ink-4:#B8BCC2;\n  /* 主色：晴空蓝（beautifului.dev --accent oklch(62.6% .205 254.947)） */\n  --brand:#0285FF;--brand-d:#0070DD;--brand-2:#3BA0FF;--brand-bg:#E9F3FF;--brand-line:#BBD9FF;\n  --brand-ring:rgba(2,133,255,.16);--brand-sel:#CFE5FF;--brand-on-dark:#7CC0FF;\n  --btn-primary-bg:#0285FF;--btn-primary-bg-h:#0070DD;\n  --btn-primary-line:#0075E2;--btn-primary-sh:rgba(2,133,255,.22);\n  /* 氛围：无彩色光晕，保留素雅微蓝 AI 提示区 */\n  --bg-glow-1:transparent;--bg-glow-2:transparent;--ai-line:#DCEBFF;--ai-a:#F6FAFF;--ai-b:#FAFAFB;\n  /* 状态色（柔和粉彩浅底 + 清晰语义字；--info 切青色避免与主色撞色） */\n  --fatal:#7C3AED;--error:#E3474C;--warn:#EF720D;--info:#0891B2;--debug:#9A9DA3;\n  --fatal-bg:#F3EEFE;--error-bg:#FCECEC;--warn-bg:#FDF1E5;--info-bg:#E6F6FA;--debug-bg:#F2F2F3;\n  --ok:#199A4D;--ok-bg:#E8F5ED;\n  --error-ink:#B4232A;--error-line:#F6C5C7;--warn-ink:#B85200;--warn-line:#F8D3B0;--ok-line:#B7E4C9;\n  --incident-a:#FCECEC;--incident-b:#FFFFFF;--incident-line:#F6C5C7;--mark:#FEF0B3;\n  /* 数字大屏（呼应 beautifului.dev 深炭灰暗色模式） */\n  --bs-bg:#17181B;--bs-glow-1:#1C2738;--bs-glow-2:#1E2028;--bs-title-1:#7CC0FF;--bs-title-2:#D4E8FF;\n  --bs-line:rgba(255,255,255,.12);--bs-orb:#0285FF44;--bs-glow-text:rgba(2,133,255,.45);--bs-h3:#D4D7DD;\n  /* 字体与 6 级超漫反射微雕阴影 */\n  --mono:\"JetBrains Mono\",\"SF Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans:\"Inter\",\"PingFang SC\",\"HarmonyOS Sans SC\",\"Microsoft YaHei\",-apple-system,\"Segoe UI\",sans-serif;\n  --sh-sm:0 0 4px 0 rgba(0,0,0,.04);\n  --sh-card:0 18px 47px 0 rgba(0,0,0,.032),0 7.5px 19px 0 rgba(0,0,0,.02),0 4px 10.5px 0 rgba(0,0,0,.02),0 2.3px 5.8px 0 rgba(0,0,0,.012),0 1.2px 3.1px 0 rgba(0,0,0,.012),0 .5px 1.3px 0 rgba(0,0,0,.012);\n  --shadow-lg:0 0 0 1px var(--line),0 25px 50px 0 rgba(0,0,0,.05),0 12px 24px 0 rgba(0,0,0,.04),0 6px 12px 0 rgba(0,0,0,.032),0 3px 6px 0 rgba(0,0,0,.02),0 1.5px 3px 0 rgba(0,0,0,.02);\n}\n"},{"id":"material-tonal-violet","name":"色阶柔和 · Material 3","isDark":false,"defaultAccentId":"morandi-violet","accents":[{"id":"morandi-violet","name":"莫兰迪紫（Baseline）","isDefault":true,"brand":"#6750A4","brandD":"#4F378B","brand2":"#8C74C9","brandBg":"#EADDFF","brandLine":"#D0BCFF","brandRing":"rgba(103,80,164,.18)"},{"id":"sage-green","name":"鼠尾草绿","isDefault":false,"brand":"#386A20","brandD":"#22510C","brand2":"#5A9140","brandBg":"#B8F397","brandLine":"#9ED67F","brandRing":"rgba(56,106,32,.18)","btnBg":"#386A20","btnBgH":"#2B5317","btnLine":"#386A20","btnSh":"rgba(56,106,32,.2)"},{"id":"terracotta","name":"陶土绯红","isDefault":false,"brand":"#9C4146","brandD":"#7D292F","brand2":"#BF6468","brandBg":"#FFDAD9","brandLine":"#F5B8B6","brandRing":"rgba(156,65,70,.18)","btnBg":"#9C4146","btnBgH":"#803237","btnLine":"#9C4146","btnSh":"rgba(156,65,70,.2)"}],"tokensCss":"/* ============================================================\n   风格：色阶柔和-莫兰迪 · 设计变量 tokens.css\n   用法：先引入本文件，再引入同目录 components.css。\n   灵感参考：Google Material Design 3 — Tonal Surface 同色相明度色阶分层 +\n            低饱和莫兰迪紫调 + 全圆角胶囊主操作与柔和表达力容器。\n   ============================================================ */\n:root{\n  /* 底色与面板（M3 Tonal Surfaces） */\n  --bg:#F3EDF7;--panel:#FEF7FF;--surface:#fff;--surface-2:#F7F2FA;\n  --line:#CAC4D0;--line-2:#E7E0EC;--line-h:#79747E;--line-soft:rgba(29,27,32,.08);\n  --fill:#ECE6F0;--hover:#E6E0E9;--tint:rgba(103,80,164,.06);--tint-2:rgba(103,80,164,.10);\n  --glass:rgba(254,247,255,.88);--glass-2:rgba(247,242,250,.76);--scrim:rgba(29,27,32,.32);--tip-bg:#322F35;\n  /* 文字 */\n  --ink:#1D1B20;--ink-2:#49454F;--ink-3:#79747E;--ink-4:#938F99;\n  /* 主色：M3 莫兰迪紫 */\n  --brand:#6750A4;--brand-d:#4F378B;--brand-2:#8C74C9;--brand-bg:#EADDFF;--brand-line:#D0BCFF;\n  --brand-ring:rgba(103,80,164,.18);--brand-sel:#D0BCFF;--brand-on-dark:#D0BCFF;\n  --btn-primary-bg:#6750A4;--btn-primary-bg-h:#594396;--btn-primary-line:#6750A4;--btn-primary-sh:rgba(103,80,164,.22);\n  /* 氛围 */\n  --bg-glow-1:transparent;--bg-glow-2:transparent;--ai-line:#D0BCFF;--ai-a:#F7F2FA;--ai-b:#F3EDF7;\n  /* 状态色（M3 柔和容器色阶） */\n  --fatal:#7D5260;--error:#B3261E;--warn:#B56C00;--info:#00639B;--debug:#79747E;\n  --fatal-bg:#FFD8E4;--error-bg:#F9DEDC;--warn-bg:#FFEFD3;--info-bg:#CEE5FF;--debug-bg:#ECE6F0;\n  --ok:#146C2E;--ok-bg:#C4EED0;\n  --error-ink:#8C1D18;--error-line:#F2B8B5;--warn-ink:#7A4700;--warn-line:#F2D091;--ok-line:#94D9A8;\n  --incident-a:#F9DEDC;--incident-b:#FEF7FF;--incident-line:#F2B8B5;--mark:#FFE8A3;\n  /* 数字大屏 */\n  --bs-bg:#141218;--bs-glow-1:#2B1F47;--bs-glow-2:#1F2438;--bs-title-1:#D0BCFF;--bs-title-2:#F2B8E4;\n  --bs-line:rgba(208,188,255,.18);--bs-orb:#D0BCFF44;--bs-glow-text:rgba(208,188,255,.45);--bs-h3:#E6E0E9;\n  /* 字体与阴影 */\n  --mono:\"JetBrains Mono\",\"SF Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans:\"Roboto\",\"PingFang SC\",\"HarmonyOS Sans SC\",-apple-system,sans-serif;\n  --sh-sm:none;\n  --sh-card:0 1px 2px rgba(29,27,32,.06),0 1px 3px 1px rgba(29,27,32,.04);\n  --shadow-lg:0 12px 32px rgba(29,27,32,.16),0 2px 6px rgba(29,27,32,.08);\n}\n"},{"id":"carbon-sharp-grid","name":"瑞士直角 · IBM Carbon","isDark":false,"defaultAccentId":"ibm-blue","accents":[{"id":"ibm-blue","name":"IBM Blue 60（原版）","isDefault":true,"brand":"#0F62FE","brandD":"#0043CE","brand2":"#4589FF","brandBg":"#EDF5FF","brandLine":"#A6C8FF","brandRing":"rgba(15,98,254,.24)"},{"id":"carbon-teal","name":"工业青 Teal 60","isDefault":false,"brand":"#007D79","brandD":"#005D5D","brand2":"#08BDBA","brandBg":"#D9FBFB","brandLine":"#9EF0F0","brandRing":"rgba(0,125,121,.22)","btnBg":"#007D79","btnBgH":"#005D5D","btnLine":"#007D79","btnSh":"transparent"},{"id":"carbon-magenta","name":"警示洋红 Magenta 60","isDefault":false,"brand":"#D02670","brandD":"#9F1853","brand2":"#EE5396","brandBg":"#FFF0F7","brandLine":"#FFAFD2","brandRing":"rgba(208,38,112,.22)","btnBg":"#D02670","btnBgH":"#9F1853","btnLine":"#D02670","btnSh":"transparent"}],"tokensCss":"/* ============================================================\n   风格：瑞士直角-工业蓝 · 设计变量 tokens.css\n   用法：先引入本文件，再引入同目录 components.css。\n   灵感参考：IBM Carbon Design System — 0px 纯锐利直角 + 3px 左侧激活条 +\n            底线输入框 + 高密度精密数据网格。\n   ============================================================ */\n:root{\n  /* 底色与面板（IBM Gray 10 + White） */\n  --bg:#F4F4F4;--panel:#FFFFFF;--surface:#fff;--surface-2:#F4F4F4;\n  --line:#E0E0E0;--line-2:#EAEAEA;--line-h:#8D8D8D;--line-soft:rgba(22,22,22,.10);\n  --fill:#E0E0E0;--hover:#E8E8E8;--tint:rgba(22,22,22,.05);--tint-2:rgba(22,22,22,.09);\n  --glass:#FFFFFF;--glass-2:#F4F4F4;--scrim:rgba(22,22,22,.50);--tip-bg:#161616;\n  /* 文字（IBM Gray 100 / 70 / 60） */\n  --ink:#161616;--ink-2:#525252;--ink-3:#6F6F6F;--ink-4:#A8A8A8;\n  /* 主色：IBM Blue 60 */\n  --brand:#0F62FE;--brand-d:#0043CE;--brand-2:#4589FF;--brand-bg:#EDF5FF;--brand-line:#A6C8FF;\n  --brand-ring:rgba(15,98,254,.24);--brand-sel:#D0E2FF;--brand-on-dark:#78A9FF;\n  --btn-primary-bg:#0F62FE;--btn-primary-bg-h:#0353E9;--btn-primary-line:#0F62FE;--btn-primary-sh:transparent;\n  /* 氛围 */\n  --bg-glow-1:transparent;--bg-glow-2:transparent;--ai-line:#A6C8FF;--ai-a:#EDF5FF;--ai-b:#F4F4F4;\n  /* 状态色（Carbon Support Tokens） */\n  --fatal:#8A3FFC;--error:#DA1E28;--warn:#F1C21B;--info:#0072C3;--debug:#6F6F6F;\n  --fatal-bg:#F6F2FF;--error-bg:#FFF1F1;--warn-bg:#FCF4D6;--info-bg:#E5F6FF;--debug-bg:#E0E0E0;\n  --ok:#198038;--ok-bg:#DEFBE6;\n  --error-ink:#A2191F;--error-line:#FFB3B8;--warn-ink:#8E6A00;--warn-line:#F1C21B;--ok-line:#6FDC8C;\n  --incident-a:#FFF1F1;--incident-b:#FFFFFF;--incident-line:#FFB3B8;--mark:#FCF4D6;\n  /* 数字大屏 */\n  --bs-bg:#161616;--bs-glow-1:#002D9C;--bs-glow-2:#262626;--bs-title-1:#78A9FF;--bs-title-2:#FFFFFF;\n  --bs-line:#393939;--bs-orb:#0F62FE44;--bs-glow-text:rgba(15,98,254,.45);--bs-h3:#F4F4F4;\n  /* 字体与无阴影直觉 */\n  --mono:\"IBM Plex Mono\",\"JetBrains Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans:\"IBM Plex Sans\",\"PingFang SC\",\"HarmonyOS Sans SC\",-apple-system,sans-serif;\n  --sh-sm:none;\n  --sh-card:none;\n  --shadow-lg:0 4px 16px rgba(0,0,0,.18);\n}\n"},{"id":"frosted-glass-apple","name":"通透磨砂 · Apple HIG","isDark":false,"defaultAccentId":"system-blue","accents":[{"id":"system-blue","name":"System Blue（原版）","isDefault":true,"brand":"#007AFF","brandD":"#005EC4","brand2":"#4DA3FF","brandBg":"rgba(0,122,255,.11)","brandLine":"rgba(0,122,255,.28)","brandRing":"rgba(0,122,255,.22)"},{"id":"apple-purple","name":"System Purple","isDefault":false,"brand":"#AF52DE","brandD":"#8944AB","brand2":"#DA8FFF","brandBg":"rgba(175,82,222,.12)","brandLine":"rgba(175,82,222,.28)","brandRing":"rgba(175,82,222,.22)","btnBg":"linear-gradient(180deg,#C066EC,#A042CE)","btnBgH":"linear-gradient(180deg,#B054DD,#8F36BC)","btnLine":"#8F36BC","btnSh":"rgba(175,82,222,.26)"},{"id":"graphite","name":"macOS 石墨灰","isDefault":false,"brand":"#515154","brandD":"#1D1D1F","brand2":"#86868B","brandBg":"rgba(81,81,84,.10)","brandLine":"rgba(81,81,84,.24)","brandRing":"rgba(81,81,84,.18)","btnBg":"linear-gradient(180deg,#68686C,#4A4A4E)","btnBgH":"linear-gradient(180deg,#58585C,#3A3A3E)","btnLine":"#3A3A3E","btnSh":"rgba(29,29,31,.22)"}],"tokensCss":"/* ============================================================\n   风格：通透磨砂-极光蓝 · 设计变量 tokens.css\n   用法：先引入本文件，再引入同目录 components.css。\n   灵感参考：Apple HIG / Microsoft Fluent 2 — 亚克力与云母通透磨砂材质 +\n            柔和极光底色 + 白色内描边高光 + 系统蓝交互。\n   ============================================================ */\n:root{\n  /* 底色与半透磨砂面板 */\n  --bg:#E7ECF3;--panel:rgba(255,255,255,.76);--surface:rgba(255,255,255,.88);--surface-2:rgba(246,248,252,.78);\n  --line:rgba(15,23,42,.09);--line-2:rgba(15,23,42,.06);--line-h:rgba(15,23,42,.18);--line-soft:rgba(15,23,42,.06);\n  --fill:rgba(15,23,42,.055);--hover:rgba(15,23,42,.045);--tint:rgba(15,23,42,.045);--tint-2:rgba(15,23,42,.08);\n  --glass:rgba(255,255,255,.68);--glass-2:rgba(255,255,255,.52);--scrim:rgba(15,23,42,.26);--tip-bg:rgba(29,29,31,.92);\n  /* 文字 */\n  --ink:#1D1D1F;--ink-2:#515154;--ink-3:#86868B;--ink-4:#AEAEB2;\n  /* 主色：Apple System Blue */\n  --brand:#007AFF;--brand-d:#005EC4;--brand-2:#4DA3FF;--brand-bg:rgba(0,122,255,.11);--brand-line:rgba(0,122,255,.28);\n  --brand-ring:rgba(0,122,255,.22);--brand-sel:rgba(0,122,255,.18);--brand-on-dark:#64B5FF;\n  --btn-primary-bg:linear-gradient(180deg,#1A88FF,#0071EB);--btn-primary-bg-h:linear-gradient(180deg,#0A7DF8,#0062CC);\n  --btn-primary-line:#0066D6;--btn-primary-sh:rgba(0,122,255,.28);\n  /* 氛围：冷调极光云母光晕 */\n  --bg-glow-1:#C8DEFF;--bg-glow-2:#DFD2FA;--ai-line:rgba(0,122,255,.22);--ai-a:rgba(235,244,255,.78);--ai-b:rgba(246,240,255,.78);\n  /* 状态色（Apple HIG） */\n  --fatal:#AF52DE;--error:#FF3B30;--warn:#FF9500;--info:#0EA5E9;--debug:#86868B;\n  --fatal-bg:rgba(175,82,222,.12);--error-bg:rgba(255,59,48,.11);--warn-bg:rgba(255,149,0,.13);--info-bg:rgba(14,165,233,.13);--debug-bg:rgba(15,23,42,.06);\n  --ok:#28A745;--ok-bg:rgba(52,199,89,.13);\n  --error-ink:#C62118;--error-line:rgba(255,59,48,.28);--warn-ink:#A85F00;--warn-line:rgba(255,149,0,.32);--ok-line:rgba(52,199,89,.32);\n  --incident-a:rgba(255,59,48,.10);--incident-b:rgba(255,255,255,.82);--incident-line:rgba(255,59,48,.24);--mark:#FFF0A6;\n  /* 数字大屏 */\n  --bs-bg:#0D1320;--bs-glow-1:#0B366B;--bs-glow-2:#2F1E57;--bs-title-1:#7DC3FF;--bs-title-2:#D6B8FF;\n  --bs-line:rgba(255,255,255,.14);--bs-orb:#007AFF55;--bs-glow-text:rgba(0,122,255,.45);--bs-h3:#DCE8F7;\n  /* 字体与玻璃立体高光阴影 */\n  --mono:\"SF Mono\",\"JetBrains Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"PingFang SC\",\"HarmonyOS Sans SC\",sans-serif;\n  --sh-sm:0 1px 2px rgba(15,23,42,.06),inset 0 1px 0 rgba(255,255,255,.8);\n  --sh-card:0 4px 20px rgba(15,23,42,.06),0 1px 2px rgba(15,23,42,.04),inset 0 1px 0 rgba(255,255,255,.85);\n  --shadow-lg:0 24px 60px rgba(15,23,42,.18),0 2px 10px rgba(15,23,42,.08),inset 0 1px 0 rgba(255,255,255,.75);\n}\n"},{"id":"polaris-merchant-green","name":"商家务实 · Shopify Polaris","isDark":false,"defaultAccentId":"merchant-green","accents":[{"id":"merchant-green","name":"商家墨绿（经典）","isDefault":true,"brand":"#008060","brandD":"#006E52","brand2":"#00A47C","brandBg":"#E3F1DF","brandLine":"#95C9B4","brandRing":"rgba(0,128,96,.18)"},{"id":"polaris-charcoal","name":"新版炭黑（Admin v12）","isDefault":false,"brand":"#303030","brandD":"#1A1A1A","brand2":"#616161","brandBg":"#EBEBEB","brandLine":"#CCCCCC","brandRing":"rgba(48,48,48,.16)","btnBg":"linear-gradient(180deg,#404040,#242424)","btnBgH":"linear-gradient(180deg,#303030,#1A1A1A)","btnLine":"#1A1A1A","btnSh":"rgba(26,26,26,.28)"},{"id":"polaris-blue","name":"商务蓝","isDefault":false,"brand":"#2C6ECB","brandD":"#1F5199","brand2":"#4B8AE6","brandBg":"#EBF5FA","brandLine":"#A4C8F0","brandRing":"rgba(44,110,203,.18)","btnBg":"linear-gradient(180deg,#3479DB,#225FB8)","btnBgH":"linear-gradient(180deg,#2C6ECB,#1B4F9E)","btnLine":"#1A4B96","btnSh":"rgba(44,110,203,.26)"}],"tokensCss":"/* ============================================================\n   风格：商家务实-墨绿 · 设计变量 tokens.css\n   用法：先引入本文件，再引入同目录 components.css。\n   灵感参考：Shopify Polaris — 务实商家后台、#F1F1F1 浅灰底配微立体白卡、\n            标志性底部微立体倒角按钮（3D Bevel）与墨绿主操作。\n   ============================================================ */\n:root{\n  /* 底色与面板（Polaris Flat Gray + White Cards） */\n  --bg:#F1F1F1;--panel:#F1F1F1;--surface:#fff;--surface-2:#F7F7F7;\n  --line:#E3E3E3;--line-2:#EBEBEB;--line-h:#B5B5B5;--line-soft:rgba(26,26,26,.08);\n  --fill:#EBEBEB;--hover:#F3F3F3;--tint:rgba(26,26,26,.04);--tint-2:rgba(26,26,26,.07);\n  --glass:#FFFFFF;--glass-2:#F7F7F7;--scrim:rgba(26,26,26,.40);--tip-bg:#1A1A1A;\n  /* 文字 */\n  --ink:#303030;--ink-2:#616161;--ink-3:#8A8A8A;--ink-4:#B5B5B5;\n  /* 主色：Polaris 商家墨绿 */\n  --brand:#008060;--brand-d:#006E52;--brand-2:#00A47C;--brand-bg:#E3F1DF;--brand-line:#95C9B4;\n  --brand-ring:rgba(0,128,96,.18);--brand-sel:#C2E5D5;--brand-on-dark:#5EEAD4;\n  --btn-primary-bg:linear-gradient(180deg,#008D6A,#007558);--btn-primary-bg-h:linear-gradient(180deg,#007B5C,#00664D);\n  --btn-primary-line:#005E46;--btn-primary-sh:rgba(0,70,50,.28);\n  /* 氛围 */\n  --bg-glow-1:transparent;--bg-glow-2:transparent;--ai-line:#C2E5D5;--ai-a:#F2FAF6;--ai-b:#FFFFFF;\n  /* 状态色（Polaris Status） */\n  --fatal:#6E3FF3;--error:#D72C0D;--warn:#B98900;--info:#2C6ECB;--debug:#8A8A8A;\n  --fatal-bg:#F3EEFE;--error-bg:#FED3D1;--warn-bg:#FFD79D;--info-bg:#EBF5FA;--debug-bg:#EBEBEB;\n  --ok:#008060;--ok-bg:#AEE9D1;\n  --error-ink:#8E1F0B;--error-line:#F2A7A2;--warn-ink:#5E4200;--warn-line:#E8B866;--ok-line:#76CEAE;\n  --incident-a:#FFF4F4;--incident-b:#FFFFFF;--incident-line:#F2A7A2;--mark:#FFE799;\n  /* 数字大屏 */\n  --bs-bg:#111514;--bs-glow-1:#0B3B2E;--bs-glow-2:#1A2421;--bs-title-1:#5EEAD4;--bs-title-2:#A7F3D0;\n  --bs-line:rgba(167,243,208,.18);--bs-orb:#00A47C55;--bs-glow-text:rgba(0,164,124,.45);--bs-h3:#D1FAE5;\n  /* 字体与 Polaris 微立体倒角阴影 */\n  --mono:\"JetBrains Mono\",\"SF Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans:\"Inter\",\"PingFang SC\",\"HarmonyOS Sans SC\",-apple-system,sans-serif;\n  --sh-sm:0 -1px 0 0 #B5B5B5 inset,0 1px 0 0 rgba(26,26,26,.07);\n  --sh-card:0 1px 0 0 rgba(26,26,26,.07),0 -1px 0 0 rgba(0,0,0,.04),1px 0 0 0 rgba(0,0,0,.04),-1px 0 0 0 rgba(0,0,0,.04);\n  --shadow-lg:0 20px 24px -8px rgba(26,26,26,.18),0 0 0 1px rgba(26,26,26,.08);\n}\n"},{"id":"minimal-bw","name":"极简黑白 · Vercel Geist","isDark":false,"defaultAccentId":"pure-black","accents":[{"id":"pure-black","name":"极简纯黑（原版）","isDefault":true,"brand":"#111111","brandD":"#000000","brand2":"#555555","brandBg":"#F2F2F2","brandLine":"#D4D4D4","brandRing":"rgba(0,0,0,.10)"},{"id":"vercel-blue","name":"Geist 电光蓝","isDefault":false,"brand":"#0070F3","brandD":"#0051B3","brand2":"#3291FF","brandBg":"#EAF3FF","brandLine":"#B8D6FF","brandRing":"rgba(0,112,243,.14)","btnBg":"#0070F3","btnBgH":"#005AD1","btnLine":"#0070F3","btnSh":"rgba(0,112,243,.16)"},{"id":"linear-indigo","name":"Linear 靛紫","isDefault":false,"brand":"#5E6AD2","brandD":"#4852B3","brand2":"#7C86E8","brandBg":"#EEF0FC","brandLine":"#C6CBF5","brandRing":"rgba(94,106,210,.15)","btnBg":"#5E6AD2","btnBgH":"#4852B3","btnLine":"#5E6AD2","btnSh":"rgba(94,106,210,.18)"}],"tokensCss":"/* ============================================================\n   风格：极简黑白 · 设计变量 tokens.css\n   用法：先引入本文件，再引入同目录 components.css。\n   要点：黑白灰 + 一点点状态色；主色就是\"黑\"；细线分层，几乎没有阴影和渐变；圆角收小。\n        参考气质：Linear / Vercel / Notion 这类效率工具。\n   ============================================================ */\n:root{\n  /* 底色与面板 */\n  --bg:#F5F5F5;--panel:#FFFFFF;--surface:#fff;--surface-2:#FAFAFA;\n  --line:#EAEAEA;--line-2:#F0F0F0;--line-h:#CFCFCF;--line-soft:rgba(0,0,0,.08);\n  --fill:#F2F2F2;--hover:#F7F7F7;--tint:rgba(0,0,0,.045);--tint-2:rgba(0,0,0,.07);\n  --glass:rgba(255,255,255,.9);--glass-2:rgba(255,255,255,.7);--scrim:rgba(0,0,0,.24);--tip-bg:#111;\n  /* 文字 */\n  --ink:#111;--ink-2:#555;--ink-3:#8F8F8F;--ink-4:#B3B3B3;\n  /* 主色：黑 */\n  --brand:#111;--brand-d:#000;--brand-2:#555;--brand-bg:#F2F2F2;--brand-line:#D4D4D4;\n  --brand-ring:rgba(0,0,0,.10);--brand-sel:#E0E0E0;--brand-on-dark:#fff;\n  --btn-primary-bg:#111;--btn-primary-bg-h:#333;--btn-primary-line:#111;--btn-primary-sh:rgba(0,0,0,.18);\n  /* 氛围：去掉彩色光晕 */\n  --bg-glow-1:transparent;--bg-glow-2:transparent;--ai-line:#E5E5E5;--ai-a:#FAFAFA;--ai-b:#F5F3FF;\n  /* 状态色：保留，但只用于语义 */\n  --fatal:#7C3AED;--error:#E5484D;--warn:#F5A524;--info:#0070F3;--debug:#8F8F8F;\n  --fatal-bg:#F3EEFE;--error-bg:#FDEDED;--warn-bg:#FEF5E6;--info-bg:#EAF3FF;--debug-bg:#F2F2F2;\n  --ok:#18A058;--ok-bg:#E8F6EE;\n  --error-ink:#B42318;--error-line:#F5C2C3;--warn-ink:#A35F00;--warn-line:#F7D9A4;--ok-line:#B5E3C8;\n  --incident-a:#FDEDED;--incident-b:#FFFFFF;--incident-line:#F5C2C3;--mark:#FFF1A8;\n  /* 数字大屏 */\n  --bs-bg:#000;--bs-glow-1:#1A1A1A;--bs-glow-2:#111;--bs-title-1:#FFFFFF;--bs-title-2:#A3A3A3;\n  --bs-line:rgba(255,255,255,.14);--bs-orb:#ffffff22;--bs-glow-text:rgba(255,255,255,.35);--bs-h3:#E5E5E5;\n  /* 字体与阴影 */\n  --mono:\"JetBrains Mono\",\"SF Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans:\"Inter\",\"PingFang SC\",\"HarmonyOS Sans SC\",\"Microsoft YaHei\",-apple-system,\"Segoe UI\",sans-serif;\n  --sh-sm:none;\n  --sh-card:none;\n  --shadow-lg:0 16px 48px rgba(0,0,0,.14),0 0 0 1px rgba(0,0,0,.06);\n}\n"},{"id":"antd-enterprise","name":"蚂蚁企业 · Ant Design + X","isDark":false,"defaultAccentId":"antd-blue","accents":[{"id":"antd-blue","name":"蚂蚁蓝 #1677FF","isDefault":true,"brand":"#1677FF","brandD":"#0958D9","brand2":"#4096FF","brandBg":"#E6F4FF","brandLine":"#91CAFF","brandRing":"rgba(22,119,255,.16)"},{"id":"antd-cyan","name":"极客青 #13C2C2","isDefault":false,"brand":"#13C2C2","brandD":"#08979C","brand2":"#36CFC9","brandBg":"#E6FFFB","brandLine":"#87E8DE","brandRing":"rgba(19,194,194,.16)"}],"tokensCss":"/* ============================================================\n   风格：蚂蚁企业 · Ant Design + X (antd-enterprise) · 设计变量 tokens.css\n   类型：derived-preset（基于 精雕素白-晴蓝 组件基座 + Ant Design 定制 Token）\n   ============================================================ */\n:root {\n  --bg: #F5F5F5;\n  --panel: #FFFFFF;\n  --canvas: #F5F5F5;\n  --surface: #FFFFFF;\n  --surface-2: #FAFAFA;\n  --line: #E6E8EB;\n  --line-2: #F0F0F0;\n  --line-h: #D9D9D9;\n  --line-soft: rgba(16,24,40,.06);\n  --fill: #F5F5F5;\n  --hover: #F5F7FA;\n  --hover-2: #E6E8EB;\n  --tint: rgba(16,24,40,.04);\n  --tint-2: rgba(16,24,40,.07);\n  --stripe: transparent;\n  --glass: rgba(255,255,255,.88);\n  --glass-2: rgba(255,255,255,.72);\n  --scrim: rgba(16,24,40,.26);\n  --tip-bg: #141923;\n  --ink: #1F1F1F;\n  --ink-2: #595959;\n  --ink-3: #8C8C8C;\n  --ink-4: #8C8C8C;\n  --brand: #1677FF;\n  --brand-d: #0958D9;\n  --brand-2: #4096FF;\n  --brand-bg: #E6F4FF;\n  --brand-line: #91CAFF;\n  --brand-ring: rgba(22,119,255,.16);\n  --brand-sel: #E6F4FF;\n  --brand-on-dark: #4096FF;\n  --btn-primary-bg: #1677FF;\n  --btn-primary-bg-h: #0958D9;\n  --btn-primary-line: #0958D9;\n  --btn-primary-sh: rgba(22,119,255,.16);\n  --bg-glow-1: transparent;\n  --bg-glow-2: transparent;\n  --ai-line: #91CAFF;\n  --ai-a: #E6F4FF;\n  --ai-b: #FAFAFA;\n  --fatal: #7C3AED;\n  --error: #DC2626;\n  --warn: #D97706;\n  --info: #0284C7;\n  --debug: #8C8C8C;\n  --fatal-bg: #F3EEFE;\n  --error-bg: #FEE2E2;\n  --warn-bg: #FEF3C7;\n  --info-bg: #E0F2FE;\n  --debug-bg: #F5F5F5;\n  --ok: #16A34A;\n  --ok-bg: #DCFCE7;\n  --error-ink: #991B1B;\n  --error-line: #FECACA;\n  --warn-ink: #92400E;\n  --warn-line: #FDE68A;\n  --ok-line: #BBF7D0;\n  --incident-a: #FEF2F2;\n  --incident-b: #FFFFFF;\n  --incident-line: #FECACA;\n  --mark: #FEF08A;\n  --bs-bg: #0B1120;\n  --bs-glow-1: #1E293B;\n  --bs-glow-2: #172554;\n  --bs-title-1: #4096FF;\n  --bs-title-2: #E2E8F0;\n  --bs-line: rgba(255,255,255,.12);\n  --bs-orb: rgba(22,119,255,.16);\n  --bs-glow-text: rgba(22,119,255,.16);\n  --bs-h3: #CBD5E1;\n  --mono: \"JetBrains Mono\",\"SF Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans: \"Inter\",\"PingFang SC\",\"HarmonyOS Sans SC\",-apple-system,sans-serif;\n  --sh-sm: 0 1px 2px rgba(0,0,0,.04);\n  --sh-card: 0 1px 2px rgba(0,0,0,.04), 0 1px 6px -1px rgba(0,0,0,.03);\n  --shadow-lg: 0 6px 16px rgba(0,0,0,.08), 0 3px 6px -4px rgba(0,0,0,.12);\n}\n"},{"id":"tdesign-tencent","name":"腾讯企业 · TDesign","isDark":false,"defaultAccentId":"td-blue","accents":[{"id":"td-blue","name":"腾讯蓝 #0052D9","isDefault":true,"brand":"#0052D9","brandD":"#003CAB","brand2":"#366EF4","brandBg":"#ECF2FE","brandLine":"#B5C7FF","brandRing":"rgba(0,82,217,.16)"},{"id":"td-emerald","name":"云服务绿 #00A870","isDefault":false,"brand":"#00A870","brandD":"#008858","brand2":"#2BA471","brandBg":"#E3F9E9","brandLine":"#92DAB2","brandRing":"rgba(0,168,112,.16)"}],"tokensCss":"/* ============================================================\n   风格：腾讯企业 · TDesign (tdesign-tencent) · 设计变量 tokens.css\n   类型：derived-preset（基于 精雕素白-晴蓝 组件基座 + Tencent TDesign 定制 Token）\n   ============================================================ */\n:root {\n  --bg: #F3F4F7;\n  --panel: #FFFFFF;\n  --canvas: #EEEEEE;\n  --surface: #FFFFFF;\n  --surface-2: #F3F3F3;\n  --line: #DCDCDC;\n  --line-2: #EEEEEE;\n  --line-h: #C5C5C5;\n  --line-soft: rgba(16,24,40,.06);\n  --fill: #EEEEEE;\n  --hover: #F3F3F3;\n  --hover-2: #DCDCDC;\n  --tint: rgba(16,24,40,.04);\n  --tint-2: rgba(16,24,40,.07);\n  --stripe: transparent;\n  --glass: rgba(255,255,255,.88);\n  --glass-2: rgba(255,255,255,.72);\n  --scrim: rgba(16,24,40,.26);\n  --tip-bg: #141923;\n  --ink: rgba(0,0,0,.90);\n  --ink-2: rgba(0,0,0,.60);\n  --ink-3: rgba(0,0,0,.40);\n  --ink-4: rgba(0,0,0,.40);\n  --brand: #0052D9;\n  --brand-d: #003CAB;\n  --brand-2: #366EF4;\n  --brand-bg: #ECF2FE;\n  --brand-line: #B5C7FF;\n  --brand-ring: rgba(0,82,217,.16);\n  --brand-sel: #ECF2FE;\n  --brand-on-dark: #366EF4;\n  --btn-primary-bg: #0052D9;\n  --btn-primary-bg-h: #003CAB;\n  --btn-primary-line: #003CAB;\n  --btn-primary-sh: rgba(0,82,217,.16);\n  --bg-glow-1: transparent;\n  --bg-glow-2: transparent;\n  --ai-line: #B5C7FF;\n  --ai-a: #ECF2FE;\n  --ai-b: #F3F3F3;\n  --fatal: #7C3AED;\n  --error: #DC2626;\n  --warn: #D97706;\n  --info: #0284C7;\n  --debug: rgba(0,0,0,.40);\n  --fatal-bg: #F3EEFE;\n  --error-bg: #FEE2E2;\n  --warn-bg: #FEF3C7;\n  --info-bg: #E0F2FE;\n  --debug-bg: #EEEEEE;\n  --ok: #16A34A;\n  --ok-bg: #DCFCE7;\n  --error-ink: #991B1B;\n  --error-line: #FECACA;\n  --warn-ink: #92400E;\n  --warn-line: #FDE68A;\n  --ok-line: #BBF7D0;\n  --incident-a: #FEF2F2;\n  --incident-b: #FFFFFF;\n  --incident-line: #FECACA;\n  --mark: #FEF08A;\n  --bs-bg: #0B1120;\n  --bs-glow-1: #1E293B;\n  --bs-glow-2: #172554;\n  --bs-title-1: #366EF4;\n  --bs-title-2: #E2E8F0;\n  --bs-line: rgba(255,255,255,.12);\n  --bs-orb: rgba(0,82,217,.16);\n  --bs-glow-text: rgba(0,82,217,.16);\n  --bs-h3: #CBD5E1;\n  --mono: \"JetBrains Mono\",\"SF Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans: \"Inter\",\"PingFang SC\",\"HarmonyOS Sans SC\",-apple-system,sans-serif;\n  --sh-sm: 0 1px 2px rgba(0,0,0,.04);\n  --sh-card: 0 1px 10px rgba(0,0,0,.05);\n  --shadow-lg: 0 6px 30px 5px rgba(0,0,0,.05), 0 16px 24px 2px rgba(0,0,0,.04);\n}\n"},{"id":"linear-dark","name":"暗夜丝绒 · Linear","isDark":true,"defaultAccentId":"linear-indigo","accents":[{"id":"linear-indigo","name":"Linear 暮紫 #6B65D8","isDefault":true,"brand":"#6B65D8","brandD":"#8D88EB","brand2":"#A39FF5","brandBg":"rgba(107,101,216,.18)","brandLine":"rgba(107,101,216,.42)","brandRing":"rgba(107,101,216,.28)"},{"id":"linear-sky","name":"电光天蓝 #38BDF8","isDefault":false,"brand":"#38BDF8","brandD":"#7DD3FC","brand2":"#BAE6FD","brandBg":"rgba(56,189,248,.16)","brandLine":"rgba(56,189,248,.38)","brandRing":"rgba(56,189,248,.25)"}],"tokensCss":"/* ============================================================\n   风格：暗夜丝绒 · Linear (linear-dark) · 设计变量 tokens.css\n   类型：derived-preset（基于 深色专业-靛紫 组件基座 + Linear 定制 Token）\n   ============================================================ */\n:root {\n  color-scheme: dark;\n  --bg: #101012;\n  --panel: #17171A;\n  --surface: #1D1D21;\n  --surface-2: #202024;\n  --line: #2B2B32;\n  --line-2: #232329;\n  --line-h: #3C3C46;\n  --line-soft: rgba(255,255,255,.06);\n  --fill: #25252B;\n  --hover: #232329;\n  --tint: rgba(255,255,255,.05);\n  --tint-2: rgba(255,255,255,.09);\n  --glass: rgba(16,16,18,.84);\n  --glass-2: rgba(23,23,26,.72);\n  --scrim: rgba(0,0,0,.55);\n  --tip-bg: #2A2A32;\n  --ink: #EEEDF1;\n  --ink-2: #B0AFBA;\n  --ink-3: #8A8994;\n  --ink-4: #8A8994;\n  --brand: #6B65D8;\n  --brand-d: #8D88EB;\n  --brand-2: #A39FF5;\n  --brand-bg: rgba(107,101,216,.18);\n  --brand-line: rgba(107,101,216,.42);\n  --brand-ring: rgba(107,101,216,.28);\n  --brand-sel: rgba(107,101,216,.18);\n  --brand-on-dark: #A39FF5;\n  --btn-primary-bg: #6B65D8;\n  --btn-primary-bg-h: #8D88EB;\n  --btn-primary-line: #8D88EB;\n  --btn-primary-sh: rgba(107,101,216,.28);\n  --bg-glow-1: transparent;\n  --bg-glow-2: transparent;\n  --ai-line: rgba(107,101,216,.42);\n  --ai-a: rgba(107,101,216,.18);\n  --ai-b: #202024;\n  --fatal: #7C3AED;\n  --error: #F87171;\n  --warn: #FBBF24;\n  --info: #60A5FA;\n  --debug: #8A8994;\n  --fatal-bg: rgba(192,132,252,.16);\n  --error-bg: rgba(248,113,113,.15);\n  --warn-bg: rgba(251,191,36,.15);\n  --info-bg: rgba(96,165,250,.15);\n  --debug-bg: #25252B;\n  --ok: #34D399;\n  --ok-bg: rgba(52,211,153,.15);\n  --error-ink: #FCA5A5;\n  --error-line: rgba(248,113,113,.38);\n  --warn-ink: #FCD34D;\n  --warn-line: rgba(251,191,36,.38);\n  --ok-line: rgba(52,211,153,.38);\n  --incident-a: rgba(248,113,113,.16);\n  --incident-b: #1D1D21;\n  --incident-line: rgba(248,113,113,.36);\n  --mark: rgba(250,204,21,.34);\n  --bs-bg: #0B1120;\n  --bs-glow-1: #1E293B;\n  --bs-glow-2: #172554;\n  --bs-title-1: #A39FF5;\n  --bs-title-2: #E2E8F0;\n  --bs-line: rgba(255,255,255,.12);\n  --bs-orb: rgba(107,101,216,.28);\n  --bs-glow-text: rgba(107,101,216,.28);\n  --bs-h3: #CBD5E1;\n  --mono: \"JetBrains Mono\",\"SF Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans: \"Inter\",\"PingFang SC\",\"HarmonyOS Sans SC\",-apple-system,sans-serif;\n  --sh-sm: 0 1px 2px rgba(0,0,0,.35);\n  --sh-card: inset 0 1px rgba(255,255,255,.04), 0 8px 24px rgba(0,0,0,.4);\n  --shadow-lg: inset 0 1px rgba(255,255,255,.06), 0 24px 80px rgba(0,0,0,.6);\n  --canvas: #25252B;\n  --hover-2: #2B2B32;\n}\n"},{"id":"stripe-fintech","name":"金融精雕 · Stripe","isDark":false,"defaultAccentId":"stripe-indigo","accents":[{"id":"stripe-indigo","name":"Stripe 靛紫 #635BFF","isDefault":true,"brand":"#635BFF","brandD":"#4B45C6","brand2":"#807BFF","brandBg":"#F0EFFF","brandLine":"#C5C2FF","brandRing":"rgba(99,91,255,.18)"},{"id":"stripe-mint","name":"金融青 #00D4B6","isDefault":false,"brand":"#00A68C","brandD":"#00826D","brand2":"#00D4B6","brandBg":"#E6FAF6","brandLine":"#9FE6D8","brandRing":"rgba(0,166,140,.18)"}],"tokensCss":"/* ============================================================\n   风格：金融精雕 · Stripe (stripe-fintech) · 设计变量 tokens.css\n   类型：derived-preset（基于 精雕素白-晴蓝 组件基座 + Stripe Fintech 定制 Token）\n   ============================================================ */\n:root {\n  --bg: #F6F9FC;\n  --panel: #FFFFFF;\n  --canvas: #EDF2F7;\n  --surface: #FFFFFF;\n  --surface-2: #F7FAFC;\n  --line: #E6EBF1;\n  --line-2: #EFF3F7;\n  --line-h: #CBD5E1;\n  --line-soft: rgba(16,24,40,.06);\n  --fill: #EDF2F7;\n  --hover: #F4F7FA;\n  --hover-2: #E6EBF1;\n  --tint: rgba(16,24,40,.04);\n  --tint-2: rgba(16,24,40,.07);\n  --stripe: transparent;\n  --glass: rgba(255,255,255,.88);\n  --glass-2: rgba(255,255,255,.72);\n  --scrim: rgba(16,24,40,.26);\n  --tip-bg: #141923;\n  --ink: #0A2540;\n  --ink-2: #425466;\n  --ink-3: #6B7C93;\n  --ink-4: #6B7C93;\n  --brand: #635BFF;\n  --brand-d: #4B45C6;\n  --brand-2: #807BFF;\n  --brand-bg: #F0EFFF;\n  --brand-line: #C5C2FF;\n  --brand-ring: rgba(99,91,255,.18);\n  --brand-sel: #F0EFFF;\n  --brand-on-dark: #807BFF;\n  --btn-primary-bg: #635BFF;\n  --btn-primary-bg-h: #4B45C6;\n  --btn-primary-line: #4B45C6;\n  --btn-primary-sh: rgba(99,91,255,.18);\n  --bg-glow-1: transparent;\n  --bg-glow-2: transparent;\n  --ai-line: #C5C2FF;\n  --ai-a: #F0EFFF;\n  --ai-b: #F7FAFC;\n  --fatal: #7C3AED;\n  --error: #DC2626;\n  --warn: #D97706;\n  --info: #0284C7;\n  --debug: #6B7C93;\n  --fatal-bg: #F3EEFE;\n  --error-bg: #FEE2E2;\n  --warn-bg: #FEF3C7;\n  --info-bg: #E0F2FE;\n  --debug-bg: #EDF2F7;\n  --ok: #16A34A;\n  --ok-bg: #DCFCE7;\n  --error-ink: #991B1B;\n  --error-line: #FECACA;\n  --warn-ink: #92400E;\n  --warn-line: #FDE68A;\n  --ok-line: #BBF7D0;\n  --incident-a: #FEF2F2;\n  --incident-b: #FFFFFF;\n  --incident-line: #FECACA;\n  --mark: #FEF08A;\n  --bs-bg: #0B1120;\n  --bs-glow-1: #1E293B;\n  --bs-glow-2: #172554;\n  --bs-title-1: #807BFF;\n  --bs-title-2: #E2E8F0;\n  --bs-line: rgba(255,255,255,.12);\n  --bs-orb: rgba(99,91,255,.18);\n  --bs-glow-text: rgba(99,91,255,.18);\n  --bs-h3: #CBD5E1;\n  --mono: \"JetBrains Mono\",\"SF Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans: \"Inter\",\"PingFang SC\",\"HarmonyOS Sans SC\",-apple-system,sans-serif;\n  --sh-sm: 0 1px 2px rgba(0,0,0,.04);\n  --sh-card: 0 6px 12px -2px rgba(50,50,93,.08), 0 3px 7px -3px rgba(0,0,0,.06);\n  --shadow-lg: 0 15px 35px rgba(50,50,93,.12), 0 5px 15px rgba(0,0,0,.07);\n}\n"},{"id":"notion-blocks","name":"无框文档 · Notion","isDark":false,"defaultAccentId":"notion-blue","accents":[{"id":"notion-blue","name":"Notion 柔蓝 #2383E2","isDefault":true,"brand":"#2383E2","brandD":"#1A6AC2","brand2":"#529CCA","brandBg":"#EBF5FE","brandLine":"#B5D7F8","brandRing":"rgba(35,131,226,.16)"},{"id":"notion-ink","name":"素墨炭黑 #37352F","isDefault":false,"brand":"#37352F","brandD":"#191917","brand2":"#6B6860","brandBg":"#F1F1EF","brandLine":"#DFDFDC","brandRing":"rgba(55,53,47,.12)"}],"tokensCss":"/* ============================================================\n   风格：无框文档 · Notion (notion-blocks) · 设计变量 tokens.css\n   类型：derived-preset（基于 精雕素白-晴蓝 组件基座 + Notion Blocks 定制 Token）\n   ============================================================ */\n:root {\n  --bg: #FFFFFF;\n  --panel: #FFFFFF;\n  --canvas: #F1F1EF;\n  --surface: #FFFFFF;\n  --surface-2: #F7F7F5;\n  --line: #E9E9E7;\n  --line-2: #F1F1EF;\n  --line-h: #DFDFDC;\n  --line-soft: rgba(16,24,40,.06);\n  --fill: #F1F1EF;\n  --hover: #F1F1EF;\n  --hover-2: #E9E9E7;\n  --tint: rgba(16,24,40,.04);\n  --tint-2: rgba(16,24,40,.07);\n  --stripe: transparent;\n  --glass: rgba(255,255,255,.88);\n  --glass-2: rgba(255,255,255,.72);\n  --scrim: rgba(16,24,40,.26);\n  --tip-bg: #141923;\n  --ink: #37352F;\n  --ink-2: #686660;\n  --ink-3: #9B9A97;\n  --ink-4: #9B9A97;\n  --brand: #2383E2;\n  --brand-d: #1A6AC2;\n  --brand-2: #529CCA;\n  --brand-bg: #EBF5FE;\n  --brand-line: #B5D7F8;\n  --brand-ring: rgba(35,131,226,.16);\n  --brand-sel: #EBF5FE;\n  --brand-on-dark: #529CCA;\n  --btn-primary-bg: #2383E2;\n  --btn-primary-bg-h: #1A6AC2;\n  --btn-primary-line: #1A6AC2;\n  --btn-primary-sh: rgba(35,131,226,.16);\n  --bg-glow-1: transparent;\n  --bg-glow-2: transparent;\n  --ai-line: #B5D7F8;\n  --ai-a: #EBF5FE;\n  --ai-b: #F7F7F5;\n  --fatal: #7C3AED;\n  --error: #DC2626;\n  --warn: #D97706;\n  --info: #0284C7;\n  --debug: #9B9A97;\n  --fatal-bg: #F3EEFE;\n  --error-bg: #FEE2E2;\n  --warn-bg: #FEF3C7;\n  --info-bg: #E0F2FE;\n  --debug-bg: #F1F1EF;\n  --ok: #16A34A;\n  --ok-bg: #DCFCE7;\n  --error-ink: #991B1B;\n  --error-line: #FECACA;\n  --warn-ink: #92400E;\n  --warn-line: #FDE68A;\n  --ok-line: #BBF7D0;\n  --incident-a: #FEF2F2;\n  --incident-b: #FFFFFF;\n  --incident-line: #FECACA;\n  --mark: #FEF08A;\n  --bs-bg: #0B1120;\n  --bs-glow-1: #1E293B;\n  --bs-glow-2: #172554;\n  --bs-title-1: #529CCA;\n  --bs-title-2: #E2E8F0;\n  --bs-line: rgba(255,255,255,.12);\n  --bs-orb: rgba(35,131,226,.16);\n  --bs-glow-text: rgba(35,131,226,.16);\n  --bs-h3: #CBD5E1;\n  --mono: \"JetBrains Mono\",\"SF Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans: \"Inter\",\"PingFang SC\",\"HarmonyOS Sans SC\",-apple-system,sans-serif;\n  --sh-sm: 0 1px 2px rgba(0,0,0,.04);\n  --sh-card: none;\n  --shadow-lg: 0 4px 18px rgba(0,0,0,.10), 0 0 0 1px rgba(15,15,15,.05);\n}\n"},{"id":"neo-brutalism","name":"新粗野主义 · Neo-Brutalism","isDark":false,"defaultAccentId":"brutal-yellow","accents":[{"id":"brutal-yellow","name":"明黄撞色 #FFDC58","isDefault":true,"brand":"#FFDC58","brandD":"#000000","brand2":"#FF90E8","brandBg":"#FFF3B0","brandLine":"#000000","brandRing":"rgba(0,0,0,.22)","btnBg":"#FFDC58","btnBgH":"#F5CE3E","btnLine":"#000000","btnSh":"#000000"},{"id":"brutal-pink","name":"芭比粉 #FF90E8","isDefault":false,"brand":"#FF90E8","brandD":"#000000","brand2":"#A6D8FF","brandBg":"#FFE3FA","brandLine":"#000000","brandRing":"rgba(0,0,0,.22)","btnBg":"#FF90E8","btnBgH":"#F774DB","btnLine":"#000000","btnSh":"#000000"},{"id":"brutal-sky","name":"波普蓝 #A6D8FF","isDefault":false,"brand":"#A6D8FF","brandD":"#000000","brand2":"#FFDC58","brandBg":"#DFF0FF","brandLine":"#000000","brandRing":"rgba(0,0,0,.22)","btnBg":"#A6D8FF","btnBgH":"#85C7FA","btnLine":"#000000","btnSh":"#000000"}],"tokensCss":"/* ============================================================\n   风格：新粗野主义 · Neo-Brutalism (neo-brutalism) · 设计变量 tokens.css\n   类型：derived-preset（基于 精雕素白-晴蓝 组件基座 + Neo-Brutalism 定制 Token）\n   ============================================================ */\n:root {\n  --bg: #FFFDF5;\n  --panel: #FFFFFF;\n  --canvas: #FEF3C7;\n  --surface: #FFFFFF;\n  --surface-2: #FFF8D6;\n  --line: #000000;\n  --line-2: #000000;\n  --line-h: #000000;\n  --line-soft: rgba(16,24,40,.06);\n  --fill: #FEF3C7;\n  --hover: #FFF3B0;\n  --hover-2: #000000;\n  --tint: rgba(16,24,40,.04);\n  --tint-2: rgba(16,24,40,.07);\n  --stripe: transparent;\n  --glass: rgba(255,255,255,.88);\n  --glass-2: rgba(255,255,255,.72);\n  --scrim: rgba(16,24,40,.26);\n  --tip-bg: #141923;\n  --ink: #000000;\n  --ink-2: #1F1F1F;\n  --ink-3: #4A4A4A;\n  --ink-4: #4A4A4A;\n  --brand: #111111;\n  --brand-d: #000000;\n  --brand-2: #FFDC58;\n  --brand-bg: #FFDC58;\n  --brand-line: #000000;\n  --brand-ring: rgba(0,0,0,.22);\n  --brand-sel: #FFDC58;\n  --brand-on-dark: #FFDC58;\n  --btn-primary-bg: #111111;\n  --btn-primary-bg-h: #000000;\n  --btn-primary-line: #000000;\n  --btn-primary-sh: rgba(0,0,0,.22);\n  --bg-glow-1: transparent;\n  --bg-glow-2: transparent;\n  --ai-line: #000000;\n  --ai-a: #FFDC58;\n  --ai-b: #FFF8D6;\n  --fatal: #7C3AED;\n  --error: #DC2626;\n  --warn: #D97706;\n  --info: #0284C7;\n  --debug: #4A4A4A;\n  --fatal-bg: #F3EEFE;\n  --error-bg: #FEE2E2;\n  --warn-bg: #FEF3C7;\n  --info-bg: #E0F2FE;\n  --debug-bg: #FEF3C7;\n  --ok: #16A34A;\n  --ok-bg: #DCFCE7;\n  --error-ink: #991B1B;\n  --error-line: #FECACA;\n  --warn-ink: #92400E;\n  --warn-line: #FDE68A;\n  --ok-line: #BBF7D0;\n  --incident-a: #FEF2F2;\n  --incident-b: #FFFFFF;\n  --incident-line: #FECACA;\n  --mark: #FEF08A;\n  --bs-bg: #0B1120;\n  --bs-glow-1: #1E293B;\n  --bs-glow-2: #172554;\n  --bs-title-1: #FFDC58;\n  --bs-title-2: #E2E8F0;\n  --bs-line: rgba(255,255,255,.12);\n  --bs-orb: rgba(0,0,0,.22);\n  --bs-glow-text: rgba(0,0,0,.22);\n  --bs-h3: #CBD5E1;\n  --mono: \"JetBrains Mono\",\"SF Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans: \"Space Grotesk\",\"PingFang SC\",\"Arial Black\",sans-serif;\n  --sh-sm: 0 1px 2px rgba(0,0,0,.04);\n  --sh-card: 4px 4px 0 #000000;\n  --shadow-lg: 6px 6px 0 #000000;\n}\n"},{"id":"light-float-teal","name":"浅色悬浮 · B端标准","isDark":false,"defaultAccentId":"teal","accents":[{"id":"teal","name":"青绿（运维监控母版）","isDefault":true,"brand":"#0E9F8E","brandD":"#0A7A6D","brand2":"#22D3B6","brandBg":"#E6F6F3","brandLine":"#BCE4DD","brandRing":"rgba(14,159,142,.15)","btnBg":"linear-gradient(180deg,#17AE9C,#0C8E7F)","btnBgH":"linear-gradient(180deg,#14A594,#0A8173)","btnLine":"#0B8577","btnSh":"rgba(10,120,105,.35)"},{"id":"tech-blue","name":"科技蓝（SaaS / CRM）","isDefault":false,"brand":"#2B63F0","brandD":"#1D4ED8","brand2":"#4F8BFF","brandBg":"#EBF1FF","brandLine":"#C3D5FD","brandRing":"rgba(43,99,240,.16)","btnBg":"linear-gradient(180deg,#3B73F7,#2457E0)","btnBgH":"linear-gradient(180deg,#336AF0,#1F4FD3)","btnLine":"#2152D6","btnSh":"rgba(33,82,214,.35)"},{"id":"warm-orange","name":"活力橙（电商 / 运营）","isDefault":false,"brand":"#F2600C","brandD":"#C94A04","brand2":"#FF843D","brandBg":"#FFF0E6","brandLine":"#FFD1B5","brandRing":"rgba(242,96,12,.16)","btnBg":"linear-gradient(180deg,#FF711F,#E05306)","btnBgH":"linear-gradient(180deg,#F2600C,#C94A04)","btnLine":"#C94A04","btnSh":"rgba(224,83,6,.32)"},{"id":"navy-blue","name":"深海蓝（政企 / ERP）","isDefault":false,"brand":"#1F5FBF","brandD":"#174A99","brand2":"#3B7DE0","brandBg":"#E8F0FB","brandLine":"#BBD1F4","brandRing":"rgba(31,95,191,.16)","btnBg":"#1F5FBF","btnBgH":"#174A99","btnLine":"#174A99","btnSh":"rgba(31,95,191,.28)"}],"tokensCss":"/* ============================================================\n   风格：浅色悬浮-青绿 · 设计变量 tokens.css\n   用法：先引入本文件，再引入 components.css。\n   换色板/换阴影/换字体，只改这里；组件样式通过 var(--xxx) 引用，不要在组件里写死主色。\n   来源：核心系统日志管理平台二期原型 style.css 第 1–13 行（逐字一致）。\n   ============================================================ */\n:root{\n  --bg:#EDF1F5;--panel:#F7F9FB;--surface:#fff;--line:#E3E8EE;--line-2:#EEF1F5;\n  --ink:#101C28;--ink-2:#4A5A6B;--ink-3:#8896A5;\n  --brand:#0E9F8E;--brand-d:#0A7A6D;--brand-bg:#E6F6F3;--brand-line:#BCE4DD;\n  --fatal:#7C2D92;--error:#D92D20;--warn:#E09400;--info:#2563EB;--debug:#8896A5;\n  --fatal-bg:#F5E9F9;--error-bg:#FDECEA;--warn-bg:#FFF4DB;--info-bg:#E8EFFD;--debug-bg:#EEF1F4;\n  --ok:#12945A;--ok-bg:#E1F5EB;\n  --mono:\"JetBrains Mono\",\"SF Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans:\"PingFang SC\",\"HarmonyOS Sans SC\",\"Microsoft YaHei\",-apple-system,\"Segoe UI\",sans-serif;\n  --sh-sm:0 1px 2px rgba(16,28,40,.05);\n  --sh-card:0 1px 2px rgba(16,28,40,.04),0 3px 10px rgba(16,28,40,.04);\n  --shadow-lg:0 24px 64px rgba(12,24,36,.24),0 4px 14px rgba(12,24,36,.10);\n  /* SpecCraft W1 补全变量（与衍生体系同构） */\n  --canvas: #EDF1F5;\n  --surface-2: #FAFBFC;\n  --line-h: #C9D2DB;\n  --line-soft: rgba(16,28,40,.06);\n  --fill: #EEF1F5;\n  --hover: #F0F4F7;\n  --hover-2: #E3E8EE;\n  --tint: rgba(16,28,40,.05);\n  --tint-2: rgba(16,28,40,.07);\n  --glass: rgba(255,255,255,.86);\n  --glass-2: rgba(255,255,255,.66);\n  --scrim: rgba(14,26,38,.30);\n  --tip-bg: #101C28;\n  --ink-4: #9AA6B3;\n  --brand-2: #22D3B6;\n  --brand-ring: rgba(14,159,142,.15);\n  --brand-sel: #BFE8E1;\n  --brand-on-dark: #7FE3C5;\n  --btn-primary-bg: linear-gradient(180deg,#17AE9C,#0C8E7F);\n  --btn-primary-bg-h: linear-gradient(180deg,#14A594,#0A8173);\n  --btn-primary-line: #0B8577;\n  --btn-primary-sh: rgba(10,120,105,.35);\n  --error-ink: #8C1D14;\n  --error-line: #F2C6C1;\n  --warn-ink: #A66B00;\n  --warn-line: #F2D58A;\n  --ok-line: #A9DEC4;\n}\n"},{"id":"dark-pro-indigo","name":"深色专业 · 暗夜控制台","isDark":true,"defaultAccentId":"indigo","accents":[{"id":"indigo","name":"靛紫（原版）","isDefault":true,"brand":"#7C7FFF","brandD":"#A9ABFF","brand2":"#9E9FFF","brandBg":"rgba(124,127,255,.14)","brandLine":"rgba(124,127,255,.32)","brandRing":"rgba(124,127,255,.24)"},{"id":"cyber-cyan","name":"极客青","isDefault":false,"brand":"#06B6D4","brandD":"#67E8F9","brand2":"#22D3EE","brandBg":"rgba(6,182,212,.14)","brandLine":"rgba(6,182,212,.32)","brandRing":"rgba(6,182,212,.24)","btnBg":"linear-gradient(180deg,#0891B2,#0E7490)","btnBgH":"linear-gradient(180deg,#06B6D4,#0891B2)","btnLine":"#0E7490","btnSh":"rgba(6,182,212,.28)"},{"id":"matrix-green","name":"终端绿","isDefault":false,"brand":"#10B981","brandD":"#6EE7B7","brand2":"#34D399","brandBg":"rgba(16,185,129,.14)","brandLine":"rgba(16,185,129,.32)","brandRing":"rgba(16,185,129,.24)","btnBg":"linear-gradient(180deg,#10B981,#059669)","btnBgH":"linear-gradient(180deg,#34D399,#10B981)","btnLine":"#059669","btnSh":"rgba(16,185,129,.28)"}],"tokensCss":"/* ============================================================\n   风格：深色专业-靛紫 · 设计变量 tokens.css\n   用法：先引入本文件，再引入同目录 components.css。\n   要点：深色底 + 逐级提亮的面板（bg < panel < surface），靠\"亮度台阶\"分层而不是阴影；\n        状态色浅底全部改为半透明，深字改为提亮色，保证在深底上可读。\n   ============================================================ */\n:root{\n  color-scheme:dark;\n  /* 底色与面板：越\"上层\"越亮 */\n  --bg:#0A0D14;--panel:#10141D;--surface:#161B26;--surface-2:#1A202C;\n  --line:#252C3A;--line-2:#1E2431;--line-h:#363F52;--line-soft:rgba(255,255,255,.06);\n  --fill:#212836;--hover:#1D2330;--tint:rgba(255,255,255,.05);--tint-2:rgba(255,255,255,.09);\n  --glass:rgba(16,20,29,.82);--glass-2:rgba(22,27,38,.7);--scrim:rgba(0,0,0,.55);--tip-bg:#2A3242;\n  /* 文字 */\n  --ink:#E7EAF0;--ink-2:#A9B1C1;--ink-3:#747E92;--ink-4:#596276;\n  /* 主色：靛紫（深色下 brand-d 用作\"浅底上的文字\"，所以比主色更亮） */\n  --brand:#7C7FFF;--brand-d:#A9ABFF;--brand-2:#A78BFA;--brand-bg:rgba(124,127,255,.14);--brand-line:rgba(124,127,255,.38);\n  --brand-ring:rgba(124,127,255,.28);--brand-sel:rgba(124,127,255,.35);--brand-on-dark:#B4B6FF;\n  --btn-primary-bg:linear-gradient(180deg,#8B8EFF,#6A6DF2);--btn-primary-bg-h:linear-gradient(180deg,#9598FF,#7376F5);\n  --btn-primary-line:#6366F1;--btn-primary-sh:rgba(99,102,241,.45);\n  /* 氛围 */\n  --bg-glow-1:#1B1B45;--bg-glow-2:#0F2A3A;--ai-line:rgba(124,127,255,.28);--ai-a:rgba(124,127,255,.10);--ai-b:rgba(56,189,248,.06);\n  /* 状态色：半透明浅底 + 提亮文字 */\n  --fatal:#C084FC;--error:#F87171;--warn:#FBBF24;--info:#60A5FA;--debug:#747E92;\n  --fatal-bg:rgba(192,132,252,.16);--error-bg:rgba(248,113,113,.14);--warn-bg:rgba(251,191,36,.14);--info-bg:rgba(96,165,250,.14);--debug-bg:rgba(255,255,255,.06);\n  --ok:#34D399;--ok-bg:rgba(52,211,153,.14);\n  --error-ink:#FCA5A5;--error-line:rgba(248,113,113,.4);--warn-ink:#FCD34D;--warn-line:rgba(251,191,36,.4);--ok-line:rgba(52,211,153,.4);\n  --incident-a:rgba(248,113,113,.16);--incident-b:rgba(248,113,113,.04);--incident-line:rgba(248,113,113,.35);--mark:rgba(250,204,21,.38);\n  /* 数字大屏 */\n  --bs-bg:#05060C;--bs-glow-1:#1E1B4B;--bs-glow-2:#0C2F44;--bs-title-1:#B4B6FF;--bs-title-2:#7DD3FC;\n  --bs-line:rgba(180,182,255,.18);--bs-orb:#7C7FFF55;--bs-glow-text:rgba(124,127,255,.55);--bs-h3:#C7C8FF;\n  /* 字体与阴影：深色下阴影更重、更短 */\n  --mono:\"JetBrains Mono\",\"SF Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans:\"PingFang SC\",\"HarmonyOS Sans SC\",\"Microsoft YaHei\",-apple-system,\"Segoe UI\",sans-serif;\n  --sh-sm:0 1px 2px rgba(0,0,0,.35);\n  --sh-card:0 1px 2px rgba(0,0,0,.3),0 0 0 1px rgba(255,255,255,.02);\n  --shadow-lg:0 24px 64px rgba(0,0,0,.6),0 4px 14px rgba(0,0,0,.4);\n}\n"},{"id":"wireframe-gray","name":"低保真线框 · 需求评审","isDark":false,"defaultAccentId":"charcoal","accents":[{"id":"charcoal","name":"纯灰阶（推荐）","isDefault":true,"brand":"#333333","brandD":"#111111","brand2":"#666666","brandBg":"#EBEBEB","brandLine":"#BDBDBD","brandRing":"rgba(51,51,51,.14)"},{"id":"blueprint-blue","name":"蓝图线框蓝","isDefault":false,"brand":"#2F6FEB","brandD":"#1F4EB8","brand2":"#5C92F5","brandBg":"#EBF2FF","brandLine":"#B3CBFA","brandRing":"rgba(47,111,235,.15)","btnBg":"#2F6FEB","btnBgH":"#1F4EB8","btnLine":"#1F4EB8","btnSh":"none"}],"tokensCss":"/* ============================================================\n   风格：低保真线框-灰阶 · 设计变量 tokens.css\n   用法：先引入本文件，再引入同目录 components.css。\n   要点：全灰阶、无渐变、无阴影、小圆角。目的是让评审只讨论\"结构与流程\"，不讨论\"颜色好不好看\"。\n        仅保留一个蓝色作为\"批注 / 说明\"色，以及弱化的红色用于错误态（校验、删除等必须表达的语义）。\n   ============================================================ */\n:root{\n  /* 底色与面板 */\n  --bg:#F2F2F2;--panel:#FAFAFA;--surface:#fff;--surface-2:#F7F7F7;\n  --line:#CFCFCF;--line-2:#E2E2E2;--line-h:#9E9E9E;--line-soft:#D6D6D6;\n  --fill:#EBEBEB;--hover:#F2F2F2;--tint:rgba(0,0,0,.05);--tint-2:rgba(0,0,0,.08);\n  --glass:#fff;--glass-2:#fff;--scrim:rgba(0,0,0,.28);--tip-bg:#333;\n  /* 文字 */\n  --ink:#222;--ink-2:#555;--ink-3:#8C8C8C;--ink-4:#ADADAD;\n  /* 主色：深灰（主按钮、当前态都用它） */\n  --brand:#333;--brand-d:#222;--brand-2:#777;--brand-bg:#E8E8E8;--brand-line:#BDBDBD;\n  --brand-ring:rgba(0,0,0,.12);--brand-sel:#D9D9D9;--brand-on-dark:#fff;\n  --btn-primary-bg:#333;--btn-primary-bg-h:#1F1F1F;--btn-primary-line:#333;--btn-primary-sh:transparent;\n  /* 氛围：线框不需要，全部置为中性 */\n  --bg-glow-1:transparent;--bg-glow-2:transparent;--ai-line:#BDBDBD;--ai-a:#F7F7F7;--ai-b:#F7F7F7;\n  /* 状态色：灰阶为主；错误保留弱化红色 */\n  --fatal:#222;--error:#C0392B;--warn:#6B6B6B;--info:#555;--debug:#8C8C8C;\n  --fatal-bg:#DADADA;--error-bg:#F6E3E1;--warn-bg:#EBEBEB;--info-bg:#EBEBEB;--debug-bg:#F2F2F2;\n  --ok:#444;--ok-bg:#E6E6E6;\n  --error-ink:#9B2C20;--error-line:#E0B4AE;--warn-ink:#444;--warn-line:#BDBDBD;--ok-line:#BDBDBD;\n  --incident-a:#F6E3E1;--incident-b:#FAFAFA;--incident-line:#E0B4AE;--mark:#E6E6E6;\n  /* 批注色：线框里唯一的彩色，用于说明 / 编号 / 便签 */\n  --note:#2F6FEB;--note-bg:#EAF1FF;--sticky:#FFF6BF;--sticky-line:#E8D77A;\n  /* 数字大屏：线框里同样灰阶化 */\n  --bs-bg:#2B2B2B;--bs-glow-1:#3A3A3A;--bs-glow-2:#333;--bs-title-1:#F2F2F2;--bs-title-2:#BDBDBD;\n  --bs-line:rgba(255,255,255,.18);--bs-orb:transparent;--bs-glow-text:transparent;--bs-h3:#E0E0E0;\n  /* 字体与阴影：无阴影 */\n  --mono:\"JetBrains Mono\",\"SF Mono\",ui-monospace,Menlo,Consolas,monospace;\n  --sans:\"PingFang SC\",\"HarmonyOS Sans SC\",\"Microsoft YaHei\",-apple-system,\"Segoe UI\",sans-serif;\n  --sh-sm:none;--sh-card:none;\n  --shadow-lg:0 0 0 1px #9E9E9E,0 8px 24px rgba(0,0,0,.12);\n}\n"}];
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

    var liveStyle = d.getElementById(LIVE_STYLE_ID);
    if (!liveStyle) {
      liveStyle = d.createElement('style');
      liveStyle.id = LIVE_STYLE_ID;
      liveStyle.setAttribute('data-sc-ignore-audit', 'true');
      (d.head || d.documentElement).appendChild(liveStyle);
    }
    var css = theme.tokensCss || '';
    if (accent && !accent.isDefault) {
      css += buildAccentOverrides(accent);
    }
    liveStyle.textContent = css;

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
        panel.innerHTML = '<div class="ph"><span>换肤切换（15 套体系）</span><span class="mono" style="font-size:11px;opacity:.75">' + st.styleId + '</span></div>';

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
