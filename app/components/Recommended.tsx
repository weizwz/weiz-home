import { useState, useCallback, useMemo } from 'react'
import { ArrowLeftOutlined, ArrowRightOutlined, PauseOutlined, CaretRightOutlined } from '@ant-design/icons'
import { useI18n } from './I18nProvider'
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

const PRODUCT_META = [
  {
    id: 1,
    tag: 'Navigation',
    urlLabel: 'nav.weizwz.com',
    image: 'https://p.weizwz.com/nav/nav.weizwz.com_8_5_202511261144_a5f666e34b9e4abc.webp',
    link: 'https://nav.weizwz.com/',
    stack: ['Vue 3', 'Vite', 'UnoCSS']
  },
  {
    id: 2,
    tag: 'VitePress',
    urlLabel: 'note.weizwz.com',
    image: 'https://p.weizwz.com/siteshot_note.webp',
    link: 'https://note.weizwz.com/',
    stack: ['VitePress', 'TypeScript', 'Markdown'],
    border: true
  },
  {
    id: 3,
    tag: 'Next.js',
    urlLabel: 'cover.weizwz.com',
    image: 'https://p.weizwz.com/cover/cover.weizwz.com_8_5_b3d6c714f8bb59de.webp',
    link: 'https://cover.weizwz.com/',
    stack: ['Next.js', 'TailwindCSS', 'Iconify API', 'Unsplash API'],
    border: true
  },
  {
    id: 4,
    tag: 'uni-app',
    urlLabel: 'github.com/weizwz/weiz-shop',
    image: 'https://p.weizwz.com/weizshop/weizshop_design_7c5778e27ee7238e.webp',
    link: 'https://github.com/weizwz/weiz-shop',
    stack: ['uni-app', 'Vue', 'Sass']
  },
  {
    id: 5,
    tag: 'ECharts',
    urlLabel: 'vue3-charts.weizwz.com',
    image: 'https://p.weizwz.com/vue3-charts.weizwz.com_8_5_ec7fa3cd203a193d.webp',
    link: 'https://vue3-charts.weizwz.com/',
    stack: ['Vue 3', 'ECharts', 'TypeScript'],
    border: true
  },
  {
    id: 6,
    tag: 'Hexo Plugin',
    urlLabel: 'note.weizwz.com/hexo/extend',
    image: 'https://p.weizwz.com/weizwz.com_7a5050486184930b.webp',
    link: 'https://note.weizwz.com/hexo/extend/hexo-butterfly-recommend',
    stack: ['Hexo', 'JavaScript', 'Pug / Stylus'],
    border: true
  },
  {
    id: 7,
    tag: 'CSS / Motion',
    urlLabel: 'animation.weizwz.com',
    image: 'https://p.weizwz.com/animation.weizwz.com_8_5_27b63074250acd5b.webp',
    link: 'https://animation.weizwz.com/',
    stack: ['CSS3', 'SVG', 'Motion'],
    border: true
  }
]

export function Recommended({ title, subtitle }: RecommendedProps) {
  const { t } = useI18n()
  const [activeIndex, setActiveIndex] = useState(0)
  const [cycleKey, setCycleKey] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isManualPaused, setIsManualPaused] = useState(false)

  const products: Product[] = useMemo(
    () =>
      PRODUCT_META.map((meta) => {
        const localized = t.recommended.products.find((p) => p.id === meta.id) ?? t.recommended.products[0]
        return {
          ...meta,
          title: localized.title,
          subtitle: localized.subtitle,
          imageAlt: localized.imageAlt,
          highlights: localized.highlights
        }
      }),
    [t]
  )

  const total = products.length
  const activeProduct = products[activeIndex]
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
          <h2 className='text-3xl md:text-4xl font-bold tracking-tight text-gray-950 dark:text-white mt-2'>{title ?? t.recommended.title}</h2>
          <p className='text-gray-600 dark:text-slate-400 mt-2'>{subtitle ?? t.recommended.subtitle}</p>
        </div>

        <div className='flex items-center gap-2 self-start md:self-end'>
          <span className='font-mono text-xs text-gray-500 dark:text-slate-400 mr-2 tabular-nums'>
            {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <button
            type='button'
            onClick={() => setIsManualPaused((prev) => !prev)}
            aria-label={isManualPaused ? t.recommended.resumeAutoplay : t.recommended.pauseAutoplay}
            title={isManualPaused ? t.recommended.resumeAutoplay : t.recommended.pauseAutoplay}
            className='w-8 h-8 rounded-lg border border-gray-950/10 dark:border-white/10 bg-white dark:bg-gray-900/75 text-gray-600 dark:text-slate-300 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400 flex items-center justify-center transition-colors cursor-pointer'>
            {isManualPaused ? <CaretRightOutlined className='text-xs' /> : <PauseOutlined className='text-xs' />}
          </button>
          <button
            type='button'
            onClick={handlePrev}
            aria-label={t.recommended.prevProject}
            className='w-8 h-8 rounded-lg border border-gray-950/10 dark:border-white/10 bg-white dark:bg-gray-900/75 text-gray-600 dark:text-slate-300 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400 flex items-center justify-center transition-colors cursor-pointer'>
            <ArrowLeftOutlined className='text-xs' />
          </button>
          <button
            type='button'
            onClick={handleNext}
            aria-label={t.recommended.nextProject}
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
          aria-label={t.recommended.switchProjectLabel}
          className='grid grid-flow-col auto-cols-[minmax(130px,1fr)] lg:grid-cols-7 border-b border-gray-950/8 dark:border-white/10 overflow-x-auto bg-gray-50/60 dark:bg-gray-950/60'>
          {products.map((product, index) => {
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
                {t.recommended.visitProject}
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
              <div className={`w-full aspect-16/10 rounded-lg overflow-hidden ${activeProduct.border ? 'bg-gray-100 dark:bg-gray-950' : ''}`}>
                <img
                  src={activeProduct.image}
                  alt={activeProduct.imageAlt}
                  className='w-full h-full object-cover object-top group-hover:scale-[1.015] transition-transform duration-300 rounded-lg'
                />
              </div>
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}
