# SpecCraft 静态站点部署指南

SpecCraft Web UI 为纯前端静态站点，无需服务器或数据库。按下面步骤即可部署到 Cloudflare Pages、Vercel 或 GitHub Pages。

---

## 前置准备

确保仓库中保留 `web/`、`packages/` 与 `UI设计规范/` 目录。构建时会自动同步 Registry 样式与组件元数据并打包进 `web/dist/`。

```bash
# 本地构建验证
npm run build
cd web && npm run build
```

---

## 方案 A：Cloudflare Pages（推荐）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，关联本仓库。
2. 在 **Build settings** 中填写：
   - **Root directory（根目录）**：留空（保持仓库根目录，确保构建时能读取根目录 `packages/` 与 `UI设计规范/`）
   - **Build command（构建命令）**：
     ```bash
     npm run build && cd web && npm ci && npm run build
     ```
   - **Build output directory（输出目录）**：
     ```text
     web/dist
     ```
3. （可选）环境变量添加 `NODE_VERSION` = `20`。
4. 点击 **Save and Deploy**，等待构建完成即可获得 `https://xxx.pages.dev` 公网地址。

> 仓库已内置 `web/public/_redirects` 与 `web/public/_headers`，构建后会自动复制到 `web/dist/`。

---

## 方案 B：Vercel

1. 登录 [Vercel](https://vercel.com) → **Add New…** → **Project** → 导入 Git 仓库。
2. 在 **Configure Project** 中确认：
   - **Root Directory**：选择 **`web`**（并保持 Project Settings → General 中的 `Include files outside the root directory` 开启，以便读取上级 `packages/registry` 与 `UI设计规范/`）
   - **Framework Preset**：`Vite`
   - **Build Command**：`npm run build`
   - **Output Directory**：`dist`
3. 点击 **Deploy**，约 1 分钟即可获得 `https://xxx.vercel.app` 链接。

---

## 方案 C：GitHub Pages

如需托管在 GitHub Pages，可配置 GitHub Actions 在推送 `main` 分支时执行根目录 `npm run build` 与 `cd web && npm ci && npm run build`，并将 `web/dist` 作为 Pages 产物发布。
