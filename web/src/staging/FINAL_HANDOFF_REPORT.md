# SpecCraft 隔离设计系统 · 最终总交接报告

日期：2026-12-04。交付范围：本地 `web/src/staging/`，未接入主站路由、数据或正式组件目录。

## 1. 交付结论
- 12 套系统、313 个可挂载注册演示；无重复 componentKey、无注册字段缺失。
- 全项目 TypeScript、跨风格包 TypeScript、主站 npm run build、staging 独立生产构建均通过。
- 100 份 CSS、12 份 tokens、39 组 keyframes、4,819 个选择器审计通过；组件选择器带所属系统容器边界，动画具备显式 from/to。
- 已归档根目录 70 个过程文件及旧 preview-build 目录。主站源码与依赖配置共 41 文件内容摘要前后一致；dist 为用户要求构建产生的输出。
- **可集成不等于全量 1:1 验收完成。** 所有 catalog.complete 保持 false；缺失公共槽位明确显示为 —，不回退到其他系统的通用换色组件。

## 2. 主控 AI 的权威入口
1. `systems/index.ts`：全部 12 套 `<name>_META` / `<name>_REGISTRY` 命名导出。
2. `systems/<systemId>/registry.ts`：实际组件槽位、标题、分类、官网参考 URL、anatomyDiff、无必填 props 的 Component。
3. `coverage-summary.json`：schemaVersion=2；包含 systemOrder、systems、commonKeys、matrix、keyAliases 和检查证据路径。**此前是数组，现在是对象，应读 .systems。**
4. `DELIVERY_FILES.json`：263 个系统源码/资源/证据文件的相对路径及字节数。
5. `systems/<systemId>/CATALOG_AUDIT.md` 与 `catalog.json`：公开目录证据及“相关演示≠完整官方能力”的边界；最终注册快照优先于历史阶段列表。

## 3. 注册数量
| systemId | 注册数 | 27 个高频键直接覆盖 | 入口 |
|---|---:|---:|---|
| `antd` | 68 | 25/27 | `systems/antd/registry.ts` |
| `tdesign` | 43 | 20/27 | `systems/tdesign/registry.ts` |
| `material3` | 30 | 12/27 | `systems/material3/registry.ts` |
| `beautifului` | 21 | 8/27 | `systems/beautifului/registry.ts` |
| `carbon` | 25 | 15/27 | `systems/carbon/registry.ts` |
| `polaris` | 26 | 13/27 | `systems/polaris/registry.ts` |
| `apple-hig` | 25 | 14/27 | `systems/apple-hig/registry.ts` |
| `vercel-geist` | 23 | 12/27 | `systems/vercel-geist/registry.ts` |
| `linear` | 13 | 12/27 | `systems/linear/registry.ts` |
| `notion` | 13 | 12/27 | `systems/notion/registry.ts` |
| `stripe` | 13 | 12/27 | `systems/stripe/registry.ts` |
| `neo-brutalism` | 13 | 12/27 | `systems/neo-brutalism/registry.ts` |

总计 **313**。组合演示只计一项；同一官方目录多个条目映射同一组合演示，不可累加为独立组件数。

## 4. 高频公共槽位覆盖矩阵
● = registry 中存在该标准键；— = 无此直接注册键（不表示系统规范永远不适用）。只表达存在性，不表达官网 API 完整度或像素精度。

| 标准 componentKey | AntD | TD | M3 | BU | Carbon | Polaris | Apple | Geist | Linear | Notion | Stripe | Brutal |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `button` | ● | ● | ● | — | ● | ● | ● | ● | ● | ● | ● | ● |
| `form` | ● | ● | ● | — | ● | ● | ● | ● | ● | ● | ● | ● |
| `input-number` | ● | ● | — | — | ● | — | — | — | ● | ● | ● | ● |
| `select` | ● | ● | — | — | ● | ● | ● | ● | ● | ● | ● | ● |
| `date-picker` | ● | ● | ● | — | ● | ● | ● | — | ● | ● | ● | ● |
| `time-picker` | ● | ● | ● | — | — | — | ● | — | — | — | — | — |
| `table` | ● | ● | — | ● | ● | ● | ● | ● | ● | ● | ● | ● |
| `filter` | — | — | — | ● | — | — | — | — | ● | ● | ● | ● |
| `tabs-segmented` | ● | ● | ● | — | ● | ● | ● | — | ● | ● | ● | ● |
| `modal` | ● | ● | ● | — | ● | ● | ● | ● | ● | ● | ● | ● |
| `drawer` | ● | ● | ● | — | — | ● | — | ● | — | — | — | — |
| `pagination` | ● | ● | — | — | ● | ● | — | — | — | — | — | — |
| `steps` | ● | ● | — | — | — | — | — | — | — | — | — | — |
| `tree` | ● | ● | — | — | ● | — | ● | ● | — | — | — | — |
| `accordion` | ● | ● | — | — | ● | — | ● | ● | — | — | — | — |
| `upload` | ● | ● | — | — | ● | ● | — | — | — | — | — | — |
| `choice-controls` | ● | ● | ● | — | ● | ● | ● | ● | — | — | — | — |
| `slider-rate` | ● | ● | ● | — | — | — | ● | — | — | — | — | — |
| `tooltip-popover` | ● | ● | ● | — | ● | ● | ● | ● | — | — | — | — |
| `toast-message` | ● | — | ● | — | — | — | — | — | ● | ● | ● | ● |
| `alert` | ● | ● | — | — | — | ● | — | ● | — | — | — | — |
| `sidebar-nav` | ● | ● | ● | ● | ● | — | ● | — | ● | ● | ● | ● |
| `ai-chat` | ● | — | — | ● | — | — | — | — | — | — | — | — |
| `ai-thought` | ● | — | — | ● | — | — | — | — | — | — | — | — |
| `ai-prompt-bar` | ● | — | — | ● | — | — | — | — | — | — | — | — |
| `ai-approval` | — | — | — | ● | — | — | — | — | — | — | — | — |
| `ai-command-search` | ● | — | — | ● | — | — | — | ● | ● | ● | ● | ● |

- `sidebar-nav` 在 10 套中有直接入口；Polaris 与 Geist 暂无同键，不能用其它结构冒充。其他高频键的交集/缺口按 matrix 处理。
- BeautifulUI 以 21 个 AI 原生交互为主，不为凑通用覆盖而注册虚假的 button/form。
- M3 当前没有 table/input-number/select 等独立注册槽位；Geist 以 calendar 命名的完整月历不冒充 date-picker；Apple 的 date-picker/color-picker 等仍有历史聚合演示。

## 5. 本轮键名归一化
- Geist：`kbd-action → ai-command-search`。
- Polaris：`tooltip → tooltip-popover`。
- M3：`m3-toolbars → toolbar`。
- 旧键迁移表在 `_scripts/component-key-aliases.json`，以及 coverage-summary.keyAliases。运行时 registry 不重复注册 alias；已有 URL/收藏如使用旧键，主控 AI 可在路由解析时迁移。
- `popover` / `skeleton` / `spinner` 等 Polaris 独立细分入口保留：它们不是将一个复合组件随意改名或丢弃原能力。
- 未发现 datepicker/date_picker/tabsSegmented 等拼写混用。

## 6. 推荐接入契约（不改主站即可先复核）
```tsx
import { antd_META, antd_REGISTRY } from './staging/systems';
const entry = antd_REGISTRY.find(item => item.componentKey === requestedKey);
const Demo = entry?.Component;
return Demo
  ? <div data-stg-system={antd_META.systemId} key={antd_META.systemId + requestedKey}><Demo /></div>
  : <p>该系统尚未提供此组件入口</p>;
```
- 保留外层 **data-stg-system**，值用 META.systemId，不能用展示名称。CSS 现在不依赖主站裸全局选择器。
- 切系统/组件使用稳定 key 触发卸载，清理计时器、指针、音视频和全局监听；不要把 12 个系统同时保持在隐藏 DOM 中运行。
- systems/index.ts 是静态聚合导出，会带入全部 CSS 与示例源码。正式主站建议按明确路径懒加载 `import('./staging/systems/antd/registry')`，其余 11 套使用同样的显式路径表，而不是一次打包全部演示。
- `apple-hig`、`vercel-geist`、`neo-brutalism` 的聚合导出名称分别为 apple_hig、vercel_geist、neo_brutalism；元数据 systemId 仍为连字符格式。
- Registry Component 是展示 Demo，尤其 BeautifulUI 默认导出包含源码/变体/主题控制。嵌入业务控件时可读取 BeautifulUI `components/index.ts` 中的 *Primitive 导出，但 props API 尚未跨系统统一，不应把 Demo 当官方库组件直接替换业务输入。
- CSS 主边界是 `[data-stg-system="<id>"]`，内部是系统前缀；新增容器 guard 使用 :where/:is，保持原 class 优先级。主站自身高权重全局样式仍可能向演示区渗入，正式集成需复测宿主 reset；本交付不是 Shadow DOM 隔离。
- BeautifulUI Portal 自动携带系统容器与局部明暗主题；新 Portal 必须同样包装。Insight 图表本轮改为读取局部主题 Context，不依赖 document.documentElement.dark。
- Neo-Brutalism 原 Showcase 的历史类/变量前缀 `stg-neo-*` 保留，新单组件为 `stg-brutal-*`，两者均限定在 neo-brutalism 容器内。
- Token 通过容器自定义属性覆盖；`tokens-raw.json` 的观测值/本地默认值说明保留，不宣称所有系统 token 均已官网逐值实测。

## 7. 风格包路径与结构差异
共同根目录：`UI设计规范/styles/_staging/`。每套有 tokens-raw.json、anatomy-spec.md、NativeShowcase.tsx、NativeShowcase.css；TSX/CSS 转向 systems 单一实现，不要维护两份副本。

| 风格包目录 | canonical systemId | 接入注意 |
|---|---|---|
| vercel-geist | vercel-geist | 开发者表格、CLI、日志与设置结构；23 项 |
| linear-dark | linear | 微紫暗夜、紧凑 Issue、行 C/L/S、自然语言日期、团队树、快速创建药丸栏 |
| stripe-fintech | stripe | Checkout 拼合字段、Luhn/税号格式、上一周期对比、右对齐金额、派生 KPI |
| notion-blocks | notion | 无卡片文档流、Property rows、Table/Board/List 不同 DOM、Peek、日期提醒 |
| neo-brutalism | neo-brutalism | 2px 黑边、4px 硬影、按压位移、跨年月历、高反差选择 |

CSS 已限定系统容器，直接使用旧风格包 Showcase 时也要在外层补 data-stg-system。

## 8. BeautifulUI 终检
- 21 对编号 TSX/CSS、聚合导出、21 个注册项和 14 个本地字体/视频资产均存在，资产字节数匹配记录。
- 最终 313 个演示 SSR 挂载全通过，其中 BeautifulUI 21 个；SSR 不执行 effects，不能当完整浏览器 E2E。
- 6 项确定性局部状态回归通过：Search 空态/方向键/Enter、DiffTable Apply/Undo、ContextCards 全文展开、Flowchart Else If 增删、FineTune W 324→325、CRM 60 条唯一中文记录。
- 本轮修复：局部图表主题；Demo 重置清空上次交互反馈；CRM anatomy 描述改为本地中文数据口径。
- 历史浏览器证据包含 Prompt Canvas、CRM 列宽/统计、主题切换、AgentScreen 等，保存在 _scripts；未在本轮全部重跑。图标替换、Canvas/SVG 图表与 glimm 替代、所有官网变体/像素差分仍未完成严格验收。

## 9. 编译与检查证据
| 检查 | 结果 | 证据 |
|---|---|---|
| 全项目 npx tsc --noEmit | 通过 | _scripts/build-verification-results.json |
| staging + 风格包 tsc | 通过 | 同上 |
| npm run build | 通过，1640 modules | 同上；dist 为主站构建输出 |
| staging 独立 Vite build | 通过，1809 modules | _scripts/preview-build |
| 十二系统注册协议 | 313 项，无重复/非法项 | _scripts/registry-audit-results.json |
| CSS/Token/动画 | 100 CSS / 12 tokens / 39 keyframes，无审计错误 | _scripts/static-audit-results.json |
| 全部挂载与 BU 局部状态 | 313 挂载 + 6 项状态测试通过 | _scripts/final-validation-results.json |

构建仅有大 chunk 警告：主站 JS 1328.10 kB，验收台 JS 1360.51 kB / CSS 940.35 kB（含全部演示、源码查看及隔离 CSS，gzip CSS约97.60 kB）。未通过调高警告阈值隐藏问题；建议主控集成时按系统/组件拆包。

可复跑的检查命令：
```sh
cd /Users/kt/Desktop/UIWEB/web
npx tsc --noEmit
npx tsc --noEmit -p src/staging/check-staging.tsconfig.json
npm run build
npx vite build --config src/staging/preview-build.config.ts
node src/staging/_scripts/validate-registries.mjs
node src/staging/_scripts/final-audit.mjs
node src/staging/_scripts/final-validation.mjs
node src/staging/_scripts/component-coverage.mjs
```

## 10. 归档与已知边界
- staging 根目录只保留权威报告/覆盖 JSON/源码聚合/预览配置/兼容入口；过程材料统一位于 _scripts。
- 归档脚本的结果读写路径已修正。**不要批量运行历史 build/migrate/register/normalize 脚本**：早期生成器可能覆盖后续人工精修。test-*.mjs 是此前浏览器驱动的历史测试，不是本轮默认验收命令。
- Apple 64 个 HIG 主题中仍有 32 个未建立独立注册映射；Watch/VisionOS/Home Screen/Live Activity 等平台主题不作为 Web 原生能力交付。Apple 25 不是 64 个主题的全量原生重写。
- AntD/TD/Carbon/M3/Polaris/Geist 的“relatedDemos”是目录链接到相关演示的映射，不是该目录所有组件、API、变体已完整实现。
- Polaris 旧 React IndexTable/Annotated/Layout 与当前 App Home Web Components 的版本边界仍存在；绿色倒角按钮是本地风格研究，不声称最新官方默认主钮。
- QRCode 限 Version1-L / 17 UTF-8 字节；Mermaid 仅已解析流程演示；代码高亮/图表为现有依赖下替代实现。
- 所有支付/退款/AI/上传/语音/导出等按钮只操作本地演示；不连接真实账号或服务。中文业务数据、人民币及涨红跌绿是本地适配，部分原站文案仍为英文。
- 官方素材/公开源码来源记录保留在 BeautifulUI official-source.json、asset-sources.json。对外发布前仍需核查相应许可与品牌使用条件，本轮未做法律许可审查。

**交付动作已完成，主站集成尚未执行。下一步由主控 AI 按覆盖矩阵接入，并在宿主环境验证视觉、键盘、浮层边界和包体。**
