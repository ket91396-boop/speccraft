# SpecCraft 原型 DOM 与运行时契约规范（DOM Contract v1.0.0）

> 本契约由 **W0** 锁定，**W2（`@speccraft/runtime` & 样板）**、**W3（`@speccraft/auditor` 真机审计）** 与 **W5（`@speccraft/devbar` 评审条）** 必须共同严格遵守。
> 所有约定直接服务于 `UI设计规范/00-全局规则.md`（R001–R106）与 15 套同构样式体系的稳定运行和自动化验收。

---

## 1. 通用属性命名原则

- 所有 SpecCraft 运行时/审计语义锚点统一使用 `data-sc-*` 前缀，**严禁占用业务语义属性或外部批注工具属性（如 `data-annotation-id`、`data-act`）**。
- 样式类继续沿用 15 套风格既定 `components.css` 语义类名；行为定位与自动化检测以 `data-sc-*` 为准，避免因视觉皮肤替换或类名微调导致 W3 / W5 失效。
- 全站颜色、圆角、阴影必须引用语义 CSS 变量（`--bg`、`--surface`、`--surface-2`、`--panel`、`--ink`、`--line`、`--brand` 等），严禁硬编码亮色/暗色十六进制色值（R046）。

---

## 2. 页面壳层与主题挂载（Page Shell & Theme Attributes）

| 属性 | 挂载位置 | 必填 | 说明与约束 |
|---|---|---|---|
| `data-sc-app` | 应用根容器（推荐 `<html>` 或 `#app`） | 必填 | 标识 SpecCraft 原型根节点；`data-sc-style` 与 `data-sc-accent` 同步挂在此节点或 `document.documentElement` |
| `data-sc-style="<styleId>"` | `document.documentElement` / `data-sc-app` | 必填 | 当前生效风格 ID（必须为 `contracts/catalog-alignment.json` 中 15 个风格 `id` 之一） |
| `data-sc-accent="<accentId>"` | `document.documentElement` / `data-sc-app` | 必填 | 当前生效主题色预设 ID（必须属于当前 `styleId` 的 `accentIds`） |
| `data-sc-topbar` | 顶部通栏 `<header>` | 推荐 | 全局模块标识、命令搜索（`⌘K`）、主视图切换入口；内容区严禁重复同级大标题（R036） |
| `data-sc-sidebar` | 左侧导航 `<aside>` | 推荐 | 折叠为图标轨时必须彻底隐藏文字与分组标题、图标水平居中且带 Tooltip（R053） |
| `data-sc-main` | 主内容区 `<main>` | 必填 | 根容器与主体区在常规断点下禁止出现整页横向滚动条（R042） |

---

## 3. 浮层与 Esc 优先级栈（Overlay Stack & Esc Priority）

### 3.1 `data-sc-layer` 层级枚举与 Esc 关闭顺序

所有弹出浮层必须声明 `data-sc-layer`，运行时维护全局浮层栈；按下键盘 `Esc` 时，**严格一次只关闭当前栈顶的 1 个浮层**，绝不连带误关下层浮层（R072）。

关闭优先级从高到低（栈内同级按打开先后 LIFO）：

1. `select` — 自绘下拉菜单（`data-sc-layer="select"`）
2. `popover` — 行内 `···` 溢出菜单、Popconfirm、气泡卡片、右键菜单（`data-sc-layer="popover"`）
3. `modal` — 居中模态弹窗与危险二次确认框（`data-sc-layer="modal"`）
4. `fullscreen` — 全屏预览 / 大屏视图（`data-sc-layer="fullscreen"`）
5. `drawer` — 右侧悬浮详情/配置抽屉（`data-sc-layer="drawer"`）

### 3.2 抽屉顶层激活类名铁律（R078）

- 抽屉支持多级层叠，距屏幕顶/右/底留缝悬浮。
- **当前最上层激活抽屉强制使用类名 `is-top`**（例如 `.drawer.on.show.is-top`）。
- **严禁将激活态类名命名为 `.top`**，避免命中顶栏 `.top { height: 56px }` 导致抽屉高度塌缩成 56px 细线。

### 3.3 z-index 区间划分约定

为保证 15 套风格、Portal 浮层、DevBar 与外部批注工具（如 Axhub）互不遮挡、有序叠放，全站 `z-index` 严格遵守以下区间：

| 层级 | z-index 区间 | 适用元素 |
|---|---|---|
| 基础内容与吸顶表头 | `1` – `99` | 卡片、吸顶表头、局部角标 |
| 侧栏与吸底保存条 | `100` – `499` | `[data-sc-sidebar]`、`[data-sc-topbar]`、Save Bar |
| 抽屉栈（Drawer） | `1000` – `1099` | `[data-sc-layer="drawer"]`（多级抽屉依次递增） |
| 全屏视图（Fullscreen） | `1100` – `1199` | `[data-sc-layer="fullscreen"]` |
| 居中弹窗（Modal） | `1200` – `1299` | `[data-sc-layer="modal"]`（二次确认小窗高于普通表单窗） |
| 气泡与自绘下拉（Portal） | `1400` – `1599` | `[data-sc-layer="popover"]`、`[data-sc-layer="select"]`、`[data-sc-chart-tooltip]` |
| Toast 反馈 | `1700` – `1799` | 全局轻量 Toast |
| 外部批注锚点层（Axhub） | `2000` – `2999` | `#__axhub_annotation_host__` 等外部评审批注层 |
| SpecCraft DevBar | `9000` – `9099` | `[data-sc-devbar]`（仅开发/评审模式注入，纯净交付版移除） |

---

## 4. 表格与行交互契约（Tables & Row Interactions）

| 属性 | 挂载位置 | 约束与验收标准 |
|---|---|---|
| `data-sc-table` | `<table>` 或表格外层组件根 | 宽表须在所属滚动容器内局部 `overflow-x: auto`，严禁挤压复选框或把中文表头挤成竖排（R027）；表头与数字列 `tabular-nums` 同步右对齐（R026）；空态保留表头骨架并区分“首次无数据”与“筛选无命中”（R031） |
| `data-sc-row-trigger` | 支持点击进详情的 `<tr>` 或主名称触发器 | 主名称默认加粗（`var(--ink)`），悬停变主题色且支持键盘 `Tab` 聚焦 + `Enter` 触发详情（R024） |
| `data-sc-row-actions` | 每行末尾的操作列容器（`<td>` 或内部 wrapper） | 严格收敛：至多 1 个主色主操作 + 1 个高频中性次操作 + 1 个 28×28 的 `···` 溢出菜单（R019）；禁止出现“详情/查看”文字按钮或纯箭头跳转列（R018）；状态列有独立 Switch 时严禁再放“启用/停用”按钮（R022） |
| `data-sc-no-row-click` | 复选框列、Switch、行内按钮、链接、`[data-sc-row-actions]`、`[data-sc-copy]` | 整行点击事件代理必须检查 `event.target.closest('[data-sc-no-row-click], input, button, a, select, [role="switch"]')` 并忽略触发，彻底杜绝勾选或切换开关时误弹详情抽屉（R023） |

---

## 5. 自绘下拉与筛选栏契约（CustomSelect & Filter Bar）

### 5.1 自绘下拉（R073–R077）

- 严禁在业务界面渲染未接管的原生 `<select>` 与调用 `window.alert/confirm/prompt`（R073）。
- `[data-sc-select]` 为触发器容器，展开后的菜单必须声明 `data-sc-select-menu` 与 `data-sc-layer="select"`，**通过 Portal 挂载到 `document.body` 顶层**（z-index 处于 `1400–1599`），严禁留在带 `overflow: hidden/auto` 的弹窗或表格内被裁切（R074）。
- 靠近视口底部时自动向上翻转；菜单最小宽度 `>=` 触发器宽度；最大高度约 `320px` 内部滚动（R075）。
- 监听 `resize` 自动关闭时，必须比对 `window.innerWidth` 与 `window.innerHeight` 是否真实变化，忽略无尺寸变化的空 `resize` 事件（R076）。
- 支持 `↑` / `↓` / `Enter` / `Space` / `Esc` / `Tab` 完整键盘导航（R077）。

### 5.2 筛选栏与已选条件条（R037, R049, R105, R106）

- `[data-sc-filter-bar]`：统一采用“首行维度 Tab + 次行左搜索框、右分段/下拉筛选”的双层平衡结构，严禁折行后出现“左空右悬”（R105, R106）。
- `[data-sc-active-filters]`：已选筛选条件 Chip 与“清除全部”容器。**当激活筛选数为 0 时，必须完全不渲染或 `display: none` 零高度隐藏（`getBoundingClientRect().height === 0`）**，严禁保留“暂无筛选”占位空行（R037）。

---

## 6. 图表与提示框契约（Charts & Clamped Tooltip）

- `[data-sc-chart]`：图表卡片容器，必须包含清晰业务标题与时间/范围副标题（R091）；区间全空时展示结构化空态，严禁空白坐标系或 NaN/畸形 SVG（R100）。
- `[data-sc-chart-item]`：柱状图柱体、折线交互点或环形图扇区（均支持键盘/鼠标聚焦）。
- `[data-sc-chart-tooltip]`：统一挂在图表容器内部或受其边界约束的悬浮提示框，固定三段式输出（① 图表主体 → ② 时间/类目 → ③ 带单位数值；多对象展示分项明细，R089, R090）。
  - **边界钳制硬指标**：鼠标悬浮首/中/尾 `[data-sc-chart-item]` 时，`tooltipRect` 必须完全落在 `chartRect`（允许 ±2px 误差）内部，绝不飘出卡片或遮挡上方 KPI。
- Tooltip（纯文本提示）必须设置 `pointer-events: none`；含可点击链接/按钮的内容必须改用 `data-sc-layer="popover"`（R083）。

---

## 7. 状态圆点与快捷复制契约（Status Dots & Quick Copy）

- `[data-sc-dot]`：状态圆点与微指示灯，CSS 必须锁定固定宽高（如 `width: 7px; height: 7px; min-width: 7px; max-width: 7px; flex: 0 0 auto; border-radius: 999px`），在无头真机审计中满足 `Math.abs(rect.width - rect.height) <= 1`，严禁被 Flex 文本挤压成竖椭圆（R029）。
- `[data-sc-copy]`：长 ID / Trace ID / URL 旁边的轻量快捷复制按钮（同时带 `data-sc-no-row-click`、`aria-label` 与原生 `title`），点击后写入剪贴板、图标短暂切换为对勾并触发 Toast（R035, R084, R086）。

---

## 8. 外部批注工具共存约定（Axhub Annotation Coexistence）

1. **DOM 隔离**：外部批注工具通过 Shadow DOM 宿主（如 `#__axhub_annotation_host__`）与业务锚点属性 `data-annotation-id` 工作；SpecCraft 组件、Runtime 与 DevBar **不得读取、修改或覆盖 `data-annotation-id` 及 `#__axhub_annotation_host__`**。
2. **z-index 隔离**：SpecCraft 业务浮层（`<= 1799`）位于外部批注标记层（`2000–2999`）下方，DevBar 悬浮条（`9000–9099`）仅在评审态置顶且避开右上角默认批注面板开关区域（建议 DevBar 默认停靠**左下角或底部居中**，提供一键折叠为小胶囊）。
3. **事件隔离**：DevBar 与 SpecCraft 浮层点击/键盘拦截不得阻止 `data-axhub-annotation-marker` 所在 ShadowRoot 内的事件，且 DevBar 自身根节点标记 `data-sc-ignore-audit="true"`，避免 W3 自检误扫 DevBar 内部 UI。

---

## 9. DevBar 挂载与纯净交付剔除约定（DevBar & Clean Strip）

- 开发态与在线评审态 HTML 必须包含明确的成对注释占位标记与根节点标识：
  ```html
  <!-- SPECCRAFT:DEVBAR:START -->
  <div id="speccraft-devbar" data-sc-devbar data-sc-ignore-audit="true"></div>
  <!-- SPECCRAFT:DEVBAR:END -->
  ```
  （单行占位标记 `<!-- SPECCRAFT:DEVBAR -->` 在编译注入阶段展开为上述 `START/END` 块。）
- **纯净交付剔除规则（`speccraft build --clean`）**：
  - CLI 构建纯净交付版单文件 HTML 时，必须完整删除 `<!-- SPECCRAFT:DEVBAR:START -->` 至 `<!-- SPECCRAFT:DEVBAR:END -->` 之间的全部 HTML/CSS/JS，以及任何残留的 `[data-sc-devbar]` 节点，并替换回（或清空）`<!-- SPECCRAFT:DEVBAR -->`，确保最终交付客户的 HTML 产物零评审条痕迹、零外部请求。
- **审计隔离规则**：W3 `@speccraft/auditor` 在执行静态与真机 DOM 扫描时，必须跳过 `[data-sc-devbar]` 与 `[data-sc-ignore-audit="true"]` 子树，只审计产品业务界面本身。
