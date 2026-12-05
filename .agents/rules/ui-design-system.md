---
description: weiz-home UI 设计系统与编码约束（Tailwind Blueprint + 知了工具箱极简开发者风格）
trigger: always_on
---

# weiz-home UI 设计系统规范

本规则约束 `weiz-home` 项目中所有页面、区块与组件的视觉风格、双主题适配和 UI 组件使用方式。

## 1. 核心技术与主题联动

- **CSS 引擎**：Tailwind CSS v4（`app/app.css` 已配置 `@custom-variant dark (&:where(.dark, .dark *));`）
- **组件库**：Ant Design v6（`Button`, `Avatar`, `Drawer`, `Spin` 等交互组件）
- **双主题同步**：
  - 所有页面由 `app/components/ThemeProvider.tsx` 包裹，通过 `useTheme()` 获取或切换 `themeMode`（`system` | `light` | `dark`）与 `resolvedTheme`。
  - 禁止硬编码纯浅色样式（如裸写 `bg-white`、`text-gray-900`、`border-gray-200` 而不配 `dark:` 变体）。
  - Ant Design 组件的配色、圆角与背景由 `ThemeProvider` 的 `ConfigProvider` 统一控制，不要用内联重样式覆盖其暗色模式表现。

## 2. 色彩与边框系统

- **画布背景**：浅色 `bg-white` / `bg-gray-50/60`，深色 `dark:bg-gray-950`
- **抬升表面**：浅色 `bg-white`，深色 `dark:bg-gray-900/75`
- **高对比代码/指标卡片**：Hero 终端（`HeroTerminal.tsx`）与 About 指标卡采用固定深色 `#0b1120` + `border-white/10`，形成浅色画布中的视觉锚点
- **1px 细实线边框**：
  - 结构分割线：`border-gray-950/8 dark:border-white/10`
  - 卡片描边：`border-gray-950/10 dark:border-white/10`
  - 悬停强调：`hover:border-blue-500/40 dark:hover:border-blue-400/40`
- **主强调色**：功能型科技蓝（`blue-600` / `dark:text-blue-400` / `#2B7FFF`）
- **状态指示点**：客户端/技术栈等状态点使用小圆点（如 `bg-emerald-500`、`bg-blue-600 dark:bg-blue-400`）

## 3. 蓝图布局、氛围色彩与动效原语

- **外侧竖向轨道与区块容器**：
  - 全页主内容区（`max-w-7xl`）外侧在 `xl` 及以上宽屏保留两条贯通全高的 `w-10` `.blueprint-hatch` 竖向斜线轨道（外层容器需 `overflow-x-clip` 防溢出）。
  - 区块优先复用 `app/components/common/Section.tsx`（全幅 `border-b` 分割，默认 `withRails={false}`，不在内容区内部重复添加 `border-x` 竖线）。
- **纹理与氛围工具类**（定义于 `app/app.css`）：
  - `.hero-spotlight`：Hero 聚光氛围层，聚光中心置于 `50% 44%`，顶部边缘完全淡出为透明以与吸顶导航栏（`bg-white/90 dark:bg-gray-950/90`）无缝衔接。
  - `.blueprint-dots-masked`：带径向渐隐遮罩的点阵纹理，中心清晰、边缘自然消融。
  - `.blueprint-dots` / `.blueprint-hatch`：点阵与斜线纹理（`.blueprint-hatch` 用于全页外侧竖轨，`.blueprint-dots` 用于局部容器衬底）。
  - `.mask-fade-y`：纵向滚动瀑布流的上下边缘渐隐遮罩。
- **动效规范**：
  - 统一使用 `var(--ease-out)`（`cubic-bezier(0.23, 1, 0.32, 1)`），仅动画 `transform` 和 `opacity`（GPU compositor）。
  - 首屏使用 `.animate-hero-enter` 错峰入场，焦点舞台使用 `.animate-showcase-enter` 与 `.animate-progress-x`。
  - 瀑布流（`.waterfall-track`）禁止通过内联 `style={{ animation: ... }}` 简写定义动画，须使用 `.waterfall-track-up` / `.waterfall-track-down` 配合内联 `animationDuration`，以免覆盖 `.waterfall-pause-on-hover:hover .waterfall-track` 的暂停状态。
  - 所有自定义动画必须包含 `@media (prefers-reduced-motion: reduce)` 降级。
- **克制装饰**：禁止使用 `blur-2xl` 彩色模糊光晕块（Blob）或在单个 Hero 内堆砌多条横竖分割线；悬停卡片仅浮现轻量操作按钮（如「查看大图」），避免悬停直接自动弹出遮罩弹窗。

## 4. 组件与排版规范

- **排版层次**：
  - 区块导语：等宽编号 `font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400`（如 `01 / Featured Projects`）
  - 主标题：`font-bold tracking-tight text-gray-950 dark:text-white`
  - 正文说明：`text-gray-600 dark:text-slate-400 leading-relaxed`
- **卡片与嵌套画框**：
  - 通用卡片使用 `app/components/common/Card.tsx`（`rounded-2xl` + `1px` 细线边框）。
  - 截图/预览容器使用双层嵌套结构（外层 `p-1.5 rounded-xl bg-gray-950/[0.03] dark:bg-white/[0.03] border border-gray-950/8 dark:border-white/10` + 内层 `rounded-lg overflow-hidden`），或直接复用 `app/components/common/BrowserFrame.tsx`。
- **技术标签**：复用 `app/components/common/TechStack.tsx`（`font-mono text-xs` + 微底色 + `1px` 细边框）。
