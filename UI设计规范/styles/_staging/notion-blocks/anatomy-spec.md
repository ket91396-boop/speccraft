# notion-blocks · 原生结构采集

## 来源和精度
- https://www.notion.com/help/writing-and-editing-basics
- 本包为可交互结构研究；不是官方 React 组件库导出，也未声称像素级全量完成。

## 与通用后台的结构差异
- 正文不套卡片；悬停句柄、插入钮和内容块构成文档流。
- 块类型切换、拖拽排序与 Table/Board/List 真实结构切换，不是通用表格替色。

## 演示与整合
- 主实现：web/src/staging/systems/notion/components/NativeShowcase.tsx。
- 四件套目录保留转导出，避免同一实现出现两份版本。
- CSS 前缀 stg-notion-；主题变量 --stg-notion-*。
- 所有状态在会话内，不连接真实上传、部署、AI 或支付服务。
