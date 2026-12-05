# weiz-home

[中文](README.md) | [English](README.en.md)

简洁优雅、具备工程蓝图（Editorial Blueprint）美感的个人主页展示项目 `home page`。

![](public/preview/image.png)

## 界面风格与交互特性

基于 **Tailwind CSS 官网** 工程蓝图网格（Editorial Blueprint）的极简开发者工作台美学：

- **工程蓝图风格**：外侧斜线轨道、1px 细线网格、点阵底纹与深色代码终端，呈现克制且富有秩序感的开发者视觉体验。
- **中英文双语**：内置完整的中英文切换支持，适配多语言浏览。
- **明暗双主题**：支持跟随系统 / 明亮 / 黑夜模式无缝切换，Tailwind CSS v4 与 Ant Design v6 主题同步联动。
- **克制流畅动效**：涵盖错峰入场、项目焦点轮播、封面瀑布流与响应式视口标尺等交互，并支持 `prefers-reduced-motion` 降级。

## 技术栈

- React 19 + React Router 8 + Vite 8 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Ant Design v6 (`ConfigProvider` 动态明暗主题 + `@ant-design/icons`)
- `@iconify/react`（文章卡片图标）

## 本地开发与构建

```bash
# 安装依赖
pnpm i

# 本地开发
pnpm run dev

# 类型检查
pnpm run typecheck

# 生产构建
pnpm run build
```

_本地开发推荐使用 `pnpm run dev`。_

## 部署

支持部署到 Cloudflare Pages 或 Vercel：

```bash
# 登录 Cloudflare
npx wrangler login

# 部署
pnpm run deploy
```

## 其他说明

- 带壳截图工具：https://mockuphone.com/
- Iconify 图标 API：https://iconify.design/docs/icon-components/react/
- 文章卡片图标：使用 `@iconify/react` 构建，详见 `app/utils/Icon.ts` 与 `app/components/common/Icon.tsx`
- 文章订阅接口：`https://note.weizwz.com/feed.xml`，解析逻辑见 `app/routes/home.tsx` 的 `parseRSS` 方法
- 设计规范与工作流：见 [.agent/workflows/weiz-style.md](.agent/workflows/weiz-style.md)、[.agents/rules/ui-design-system.md](.agents/rules/ui-design-system.md) 与 [.agents/skills/weiz-ui-design/SKILL.md](.agents/skills/weiz-ui-design/SKILL.md)
