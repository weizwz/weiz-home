import { useState, useCallback } from 'react'
import { ArrowLeftOutlined, ArrowRightOutlined, PauseOutlined, CaretRightOutlined } from '@ant-design/icons'
import { Section } from './common/Section'
import { TechStack } from './common/TechStack'

interface Product {
  id: number
  title: string
  subtitle: string
  tag: string
  urlLabel: string
  image: string
  imageAlt?: string
  link: string
  highlights: string[]
  stack: string[]
  border?: Boolean
}

interface RecommendedProps {
  title?: string
  subtitle?: string
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    title: '唯知导航',
    subtitle: '简洁、高效的网页导航与资源聚合，收录设计、开发与 AI 常用效率站点。',
    tag: 'Navigation',
    urlLabel: 'nav.weizwz.com',
    image: 'https://p.weizwz.com/nav/nav.weizwz.com_8_5_202511261144_a5f666e34b9e4abc.webp',
    imageAlt: '唯知导航截图展示',
    link: 'https://nav.weizwz.com/',
    highlights: ['高频工具与灵感站点分类聚合，毫秒级首屏直达', '自适应网页端（移动 & PC），同步提供 Chrome 插件', '本地数据存储更安全，支持数据导入与导出'],
    stack: ['Vue 3', 'Vite', 'UnoCSS']
  },
  {
    id: 2,
    title: '唯知笔记',
    subtitle: '专注知识沉淀与内容分享的个人博客，系统记录 AI 教程、实用软件与精选资源。',
    tag: 'VitePress',
    urlLabel: 'note.weizwz.com',
    image: 'https://p.weizwz.com/siteshot_note.webp',
    imageAlt: '唯知笔记截图展示',
    link: 'https://note.weizwz.com/',
    highlights: ['VitePress 驱动，深度适配 Markdown 语法与增强', '支持全文搜索、RSS 订阅与深浅色主题', '内容覆盖 AI 教程、实用软件与精选资源'],
    stack: ['VitePress', 'TypeScript', 'Markdown'],
    border: true
  },
  {
    id: 3,
    title: 'ThisCover',
    subtitle: '一个免费、漂亮的封面生成器，提供丰富的素材和众多模板。支持多种格式导出。',
    tag: 'Next.js',
    urlLabel: 'cover.weizwz.com',
    image: 'https://p.weizwz.com/cover/cover.weizwz.com_8_5_b3d6c714f8bb59de.webp',
    imageAlt: 'ThisCover截图展示',
    link: 'https://cover.weizwz.com/',
    highlights: ['内置博客、公众号、小红书等常用比例模板', '集成海量图标与高清图库，支持丰富的自定义配置', '纯前端实时渲染导出 PNG / WebP，快速出图'],
    stack: ['Next.js', 'TailwindCSS', 'Iconify API', 'Unsplash API'],
    border: true
  },
  {
    id: 4,
    title: '味值商城',
    subtitle: '适配 H5、微信小程序与 App 多端的移动电商解决方案，流程完整且轻量可定制。',
    tag: 'uni-app',
    urlLabel: 'github.com/weizwz/weiz-shop',
    image: 'https://p.weizwz.com/weizshop/weizshop_design_7c5778e27ee7238e.webp',
    imageAlt: '味值商城截图展示',
    link: 'https://github.com/weizwz/weiz-shop',
    highlights: ['一套代码多端编译，兼容主流小程序生态', '完整的商品浏览、购物车与订单状态流转', '模块化组件封装，便于业务二次扩展'],
    stack: ['uni-app', 'Vue', 'Sass']
  },
  {
    id: 5,
    title: '资源监控中心',
    subtitle: '面向运维与业务指标的信息可视化大屏系统，直观呈现多维度实时运行状态。',
    tag: 'ECharts',
    urlLabel: 'vue3-charts.weizwz.com',
    image: 'https://p.weizwz.com/vue3-charts.weizwz.com_8_5_ec7fa3cd203a193d.webp',
    imageAlt: '资源监控中心截图展示',
    link: 'https://vue3-charts.weizwz.com/',
    highlights: ['自适应大屏网格布局，适配多分辨率终端', '多种动态图表联动与异常状态告警展示', '数据刷新平滑过渡，无闪烁重绘'],
    stack: ['Vue 3', 'ECharts', 'TypeScript'],
    border: true
  },
  {
    id: 6,
    title: 'Recommend',
    subtitle: '漂亮的 Hexo 博客推荐模块插件，帮助静态博客优雅展示精选文章与友链专题。',
    tag: 'Hexo Plugin',
    urlLabel: 'note.weizwz.com/hexo/extend',
    image: 'https://p.weizwz.com/weizwz.com_7a5050486184930b.webp',
    imageAlt: 'hexo 博客导航插件',
    link: 'https://note.weizwz.com/hexo/extend/hexo-butterfly-recommend',
    highlights: ['专为 Butterfly 主题深度适配，零侵入集成', '支持自定义卡片封面、描述与权重排序', '开源发布于 npm，开箱配置即生效'],
    stack: ['Hexo', 'JavaScript', 'Pug / Stylus']
  },
  {
    id: 7,
    title: 'funAnimation',
    subtitle: '有趣的 CSS 样式与交互动效实验合集，探索纯样式与微交互的视觉边界。',
    tag: 'CSS / Motion',
    urlLabel: 'animation.weizwz.com',
    image: 'https://p.weizwz.com/animation.weizwz.com_8_5_27b63074250acd5b.webp',
    imageAlt: 'funAnimation截图展示',
    link: 'https://animation.weizwz.com/',
    highlights: ['纯 CSS 与轻量 JS 实现的创意交互案例', '涵盖按钮反馈、光效、卡片与加载动画', '源码直观可预览，便于直接借鉴复用'],
    stack: ['CSS3', 'SVG', 'Motion'],
    border: true
  }
]

export function Recommended({ title = '推荐项目', subtitle = '探索我构建的开源工具、效率应用与实验作品' }: RecommendedProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [cycleKey, setCycleKey] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isManualPaused, setIsManualPaused] = useState(false)

  const total = PRODUCTS.length
  const activeProduct = PRODUCTS[activeIndex]
  const isPaused = isHovered || isManualPaused

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex((index + total) % total)
      setCycleKey((k) => k + 1)
    },
    [total]
  )

  const handleNext = useCallback(() => {
    goTo(activeIndex + 1)
  }, [activeIndex, goTo])

  const handlePrev = useCallback(() => {
    goTo(activeIndex - 1)
  }, [activeIndex, goTo])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      handleNext()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      handlePrev()
    }
  }

  return (
    <Section id='recommend' className='bg-gray-50/50 dark:bg-gray-950' maxWidth='max-w-7xl'>
      {/* Header + Controls */}
      <div className='flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4'>
        <div>
          <span className='font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400'>01 / Featured Projects</span>
          <h2 className='text-3xl md:text-4xl font-bold tracking-tight text-gray-950 dark:text-white mt-2'>{title}</h2>
          <p className='text-gray-600 dark:text-slate-400 mt-2'>{subtitle}</p>
        </div>

        <div className='flex items-center gap-2 self-start md:self-end'>
          <span className='font-mono text-xs text-gray-500 dark:text-slate-400 mr-2 tabular-nums'>
            {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <button
            type='button'
            onClick={() => setIsManualPaused((prev) => !prev)}
            aria-label={isManualPaused ? '恢复自动轮播' : '暂停自动轮播'}
            title={isManualPaused ? '恢复自动轮播' : '暂停自动轮播'}
            className='w-8 h-8 rounded-lg border border-gray-950/10 dark:border-white/10 bg-white dark:bg-gray-900/75 text-gray-600 dark:text-slate-300 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400 flex items-center justify-center transition-colors cursor-pointer'>
            {isManualPaused ? <CaretRightOutlined className='text-xs' /> : <PauseOutlined className='text-xs' />}
          </button>
          <button
            type='button'
            onClick={handlePrev}
            aria-label='上一个项目'
            className='w-8 h-8 rounded-lg border border-gray-950/10 dark:border-white/10 bg-white dark:bg-gray-900/75 text-gray-600 dark:text-slate-300 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400 flex items-center justify-center transition-colors cursor-pointer'>
            <ArrowLeftOutlined className='text-xs' />
          </button>
          <button
            type='button'
            onClick={handleNext}
            aria-label='下一个项目'
            className='w-8 h-8 rounded-lg border border-gray-950/10 dark:border-white/10 bg-white dark:bg-gray-900/75 text-gray-600 dark:text-slate-300 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400 flex items-center justify-center transition-colors cursor-pointer'>
            <ArrowRightOutlined className='text-xs' />
          </button>
        </div>
      </div>

      {/* Interactive Showcase Container */}
      <div
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className='rounded-2xl border border-gray-950/10 dark:border-white/10 bg-white dark:bg-gray-900/75 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40'>
        {/* Top Tab Rail with Progress Bar */}
        <div
          role='tablist'
          aria-label='推荐项目切换'
          className='grid grid-flow-col auto-cols-[minmax(130px,1fr)] lg:grid-cols-7 border-b border-gray-950/8 dark:border-white/10 overflow-x-auto bg-gray-50/60 dark:bg-gray-950/60'>
          {PRODUCTS.map((product, index) => {
            const isActive = index === activeIndex
            return (
              <button
                key={product.id}
                type='button'
                role='tab'
                aria-selected={isActive}
                onClick={() => goTo(index)}
                className={`relative px-4 py-3.5 text-left transition-colors cursor-pointer border-r last:border-r-0 border-gray-950/8 dark:border-white/8 ${
                  isActive
                    ? 'bg-white dark:bg-gray-900 text-gray-950 dark:text-white'
                    : 'text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-slate-200 hover:bg-white/60 dark:hover:bg-white/2'
                }`}>
                <div className='flex items-center gap-2'>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-blue-600 dark:text-blue-400 font-semibold' : 'text-gray-400 dark:text-slate-500'
                    }`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className='text-xs font-medium truncate'>{product.title}</span>
                </div>

                {/* Active Progress Bar */}
                {isActive && (
                  <span
                    key={`${activeIndex}-${cycleKey}`}
                    onAnimationEnd={handleNext}
                    style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
                    className='absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400 animate-progress-x'
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Main Spotlight Stage */}
        <div className='grid grid-cols-1 lg:grid-cols-12'>
          {/* Left: Details */}
          <div className='lg:col-span-5 p-6 md:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-gray-950/8 dark:border-white/10'>
            <div key={`info-${activeProduct.id}`} className='animate-showcase-enter space-y-5'>
              <div className='flex items-center justify-between gap-2'>
                <div className='flex items-center gap-2'>
                  <span className='font-mono text-xs text-blue-600 dark:text-blue-400 font-semibold'>#{String(activeIndex + 1).padStart(2, '0')}</span>
                  <span className='font-mono text-xs px-2 py-0.5 rounded bg-gray-950/4 dark:bg-white/6 border border-gray-950/8 dark:border-white/10 text-gray-700 dark:text-slate-300'>
                    {activeProduct.tag}
                  </span>
                </div>
                <span className='inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400'>
                  <span className='w-1.5 h-1.5 rounded-full bg-emerald-500' />
                  LIVE
                </span>
              </div>

              <div>
                <h3 className='text-2xl md:text-3xl font-bold tracking-tight text-gray-950 dark:text-white'>{activeProduct.title}</h3>
                <p className='text-sm md:text-base text-gray-600 dark:text-slate-400 mt-2.5 leading-relaxed'>{activeProduct.subtitle}</p>
              </div>

              <ul className='space-y-2.5 pt-1'>
                {activeProduct.highlights.map((item) => (
                  <li key={item} className='flex items-start gap-2.5 text-sm text-gray-700 dark:text-slate-300'>
                    <span className='w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 mt-2 shrink-0' />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className='pt-1'>
                <TechStack items={activeProduct.stack} />
              </div>
            </div>

            <div className='mt-8 pt-5 border-t border-gray-950/8 dark:border-white/10 flex items-center justify-between gap-4'>
              <a
                href={activeProduct.link}
                target='_blank'
                rel='noreferrer'
                className='inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white text-sm font-medium transition-colors'>
                访问项目
                <ArrowRightOutlined className='-rotate-45 text-xs' />
              </a>
              <span className='font-mono text-xs text-gray-400 dark:text-slate-500 truncate'>{activeProduct.urlLabel}</span>
            </div>
          </div>

          {/* Right: Preview Stage */}
          <div className='lg:col-span-7 p-5 md:p-7 bg-gray-50/80 dark:bg-gray-950/70 relative flex items-center justify-center overflow-hidden'>
            <div className='absolute inset-0 blueprint-dots opacity-60 pointer-events-none' />
            <a
              key={`preview-${activeProduct.id}`}
              href={activeProduct.link}
              target='_blank'
              rel='noreferrer'
              className={`w-full block group animate-showcase-enter relative z-10 ${
                activeProduct.border
                  ? 'p-1.5 rounded-xl bg-gray-950/3 dark:bg-white/3 border border-gray-950/8 dark:border-white/10 hover:border-blue-500/40 dark:hover:border-blue-400/40 transition-colors'
                  : ''
              }`}>
              <div
                className={`w-full aspect-16/10 rounded-lg overflow-hidden ${
                  activeProduct.border ? 'bg-gray-100 dark:bg-gray-950' : ''
                }`}>
                <img
                  src={activeProduct.image}
                  alt={activeProduct.imageAlt}
                  className='w-full h-full object-cover object-top group-hover:scale-[1.015] transition-transform duration-300'
                />
              </div>
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}
