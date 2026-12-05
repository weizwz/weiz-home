---
name: weiz-ui-design
description: >-
  Guide for designing, adding, or refactoring UI sections and components in weiz-home
  using the Tailwind Blueprint + Modern Developer Minimalism style with Light/Dark theme support.
  Use when creating new sections, updating homepage components, adjusting theme tokens, or reviewing UI consistency.
---

# weiz-home UI 设计与开发工作流

本技能指导如何在 `weiz-home` 项目中按照既定的「Tailwind 工程蓝图 + 知了工具箱极简开发者风格」新增或重构界面。

## 适用场景

- 新增首页展示区块（Section）或独立页面
- 修改或扩展轮播舞台、瀑布流展示、预览弹窗、终端卡片、导航栏、页脚等组件
- 调整 Light / Dark 双主题样式或 Ant Design Token

## 执行步骤

### 1. 复用公共布局与容器原语

在 `app/components/common/` 下优先复用现有基础组件，避免重复编写外框样式：

- **主内容外侧竖轨**：`PersonalHomepage` 主体已通过 `overflow-x-clip` 容器在 `xl+` 宽屏两侧挂载 `w-10` `.blueprint-hatch` 竖向斜线轨道，子区块内部无需自行再加外侧轨道。
- **区块包装**：使用 `Section`（`app/components/common/Section.tsx`），提供克制的全幅 `border-b` 分割线（默认 `withRails={false}`，避免内容区内部竖线割裂视线）。
- **内容卡片**：使用 `Card`（`app/components/common/Card.tsx`），保持 `rounded-2xl` 与 `1px` 细实线描边。
- **浏览器预览框**：使用 `BrowserFrame`（`app/components/common/BrowserFrame.tsx`），保持双层嵌套内衬与等宽地址栏。
- **技术栈标签**：使用 `TechStack`（`app/components/common/TechStack.tsx`）。

### 2. 遵循双主题与色彩规范

- 检查所有自定义 Tailwind 类，确保背景、文字、边框均成对提供浅色与 `dark:` 变体：
  - 画布：`bg-white dark:bg-gray-950` 或交替浅底 `bg-gray-50/60 dark:bg-gray-950`
  - 边框：`border-gray-950/8 dark:border-white/10`（分割线）或 `border-gray-950/10 dark:border-white/10`（卡片）
  - 主文本：`text-gray-950 dark:text-white`
  - 次文本：`text-gray-600 dark:text-slate-400`
- 高对比代码终端/指标卡片可固定采用 `bg-[#0b1120] border-white/10`，在双主题下保持统一的开发者终端质感。
- 如需在组件内读取当前主题状态，从 `app/components/ThemeProvider.tsx` 引入 `useTheme()`。
- 交互控件（按钮、抽屉、头像等）使用 `antd` 组件，不要硬编码覆盖 `ThemeProvider` 的暗色算法配色。

### 3. 动效、交互与工程蓝图节奏

- 每个新区块标题上方添加等宽编号导语（例如 `04 / Open Source`）：
  ```tsx
  <span className='font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400'>
    04 / Section Label
  </span>
  ```
- 区块与 Hero 内部避免堆砌多余分割线，优先通过留白与背景氛围层（如 `.hero-spotlight`、`.blueprint-dots-masked`）建立层次；顶部 Hero 背景在顶部边缘应保持透明，确保与吸顶导航栏自然衔接。
- 新增入场或微交互动效时，使用 `var(--ease-out)`（`cubic-bezier(0.23, 1, 0.32, 1)`）且仅驱动 `transform` / `opacity`，并附带 `prefers-reduced-motion` 降级：
  - 轮播/舞台切换使用 `.animate-showcase-enter` 与 `.animate-progress-x`（配合 `onAnimationEnd` 驱动切换）。
  - 纵向瀑布流使用 `.mask-fade-y` 渐隐边缘，使用 `.waterfall-track-up` / `.waterfall-track-down` 配合内联 `animationDuration`，确保 `.waterfall-pause-on-hover:hover .waterfall-track` 暂停生效。
  - 预览弹窗优先采用点击触发 + `450ms` 平滑缩放动画（支持点击遮罩、`×` 与 `Esc` 关闭），避免悬停直接自动弹窗打断浏览。
- 避免使用大圆角重阴影（`rounded-3xl shadow-xl`）和模糊大色块（`blur-2xl`）。

### 4. 验证清单

完成界面改动后，必须执行以下命令验证：

1. 类型检查：`pnpm run typecheck`
2. 生产构建：`pnpm run build`
3. 确认浅色模式与深色模式（点击顶栏或页脚主题切换器）下文字对比度、边框线条、动效悬停暂停、弹窗关闭及 Ant Design 控件均正常显示且无水合报错。
