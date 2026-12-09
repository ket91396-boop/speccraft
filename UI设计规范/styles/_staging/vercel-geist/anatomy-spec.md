# vercel-geist · 原生结构采集

## 来源和精度
- https://vercel.com/geist/colors
- 本包为可交互结构研究；不是官方 React 组件库导出，也未声称像素级全量完成。

## 与通用后台的结构差异
- 纯黑白高对比与 Mono 部署信息，1px 边框只绘制一次。
- CLI 命令条支持复制；表格、项目设置和阶段式日志为不同原生布局。

## 演示与整合
- 主实现：web/src/staging/systems/vercel-geist/components/NativeShowcase.tsx。
- 四件套目录保留转导出，避免同一实现出现两份版本。
- CSS 前缀 stg-geist-；主题变量 --stg-geist-*。
- 所有状态在会话内，不连接真实上传、部署、AI 或支付服务。
