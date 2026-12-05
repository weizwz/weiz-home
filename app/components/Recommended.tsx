import { Button } from 'antd'
import { ArrowRightOutlined, LeftOutlined, RightOutlined } from '@ant-design/icons'
import { useState, useEffect } from 'react'
import { Section } from './common/Section'
import { Card } from './common/Card'

interface Product {
  id: number
  title: string
  subtitle: string
  tag: string
  image: string
  imageAlt?: string
  border?: boolean
  link: string
}

interface RecommendedProps {
  title?: string
  subtitle?: string
}

export function Recommended({
  title = '推荐项目',
  subtitle = '看看我做了哪些有趣的项目',
}: RecommendedProps) {
  const products: Product[] = [
    {
      id: 1,
      title: '唯知导航',
      subtitle: '简洁、高效的网页导航',
      tag: 'Navigation',
      border: false,
      image: 'https://p.weizwz.com/nav/nav.weizwz.com_8_5_202511261144_a5f666e34b9e4abc.webp',
      imageAlt: '唯知导航截图展示',
      link: 'https://nav.weizwz.com/',
    },
    {
      id: 2,
      title: '唯知笔记',
      subtitle: '探索知识的无限可能',
      tag: 'VitePress',
      image: 'https://p.weizwz.com/siteshot_note.webp',
      imageAlt: '唯知笔记截图展示',
      link: 'https://note.weizwz.com/',
    },
    {
      id: 3,
      title: 'ThisCover',
      subtitle: '免费、漂亮的封面生成器',
      tag: 'Next.js',
      image: 'https://p.weizwz.com/cover/cover.weizwz.com_8_5_b3d6c714f8bb59de.webp',
      imageAlt: 'ThisCover截图展示',
      link: 'https://cover.weizwz.com/',
    },
    {
      id: 4,
      title: '味值商城',
      subtitle: '适配多端的移动商城',
      tag: 'uni-app',
      border: false,
      image: 'https://p.weizwz.com/weizshop/weizshop_design_7c5778e27ee7238e.webp',
      imageAlt: '味值商城截图展示',
      link: 'https://github.com/weizwz/weiz-shop',
    },
    {
      id: 5,
      title: '资源监控中心',
      subtitle: '信息可视化大屏系统',
      tag: 'ECharts',
      image: 'https://p.weizwz.com/vue3-charts.weizwz.com_8_5_ec7fa3cd203a193d.webp',
      imageAlt: '资源监控中心截图展示',
      link: 'https://vue3-charts.weizwz.com/',
    },
    {
      id: 6,
      title: 'Recommend',
      subtitle: '漂亮的Hexo博客推荐模块',
      tag: 'Hexo Plugin',
      image: 'https://p.weizwz.com/weizwz.com_7a5050486184930b.webp',
      imageAlt: 'hexo 博客导航插件',
      link: 'https://note.weizwz.com/hexo/extend/hexo-butterfly-recommend',
    },
    {
      id: 7,
      title: 'funAnimation',
      subtitle: '有趣的样式和动画',
      tag: 'CSS / Motion',
      image: 'https://p.weizwz.com/animation.weizwz.com_8_5_27b63074250acd5b.webp',
      imageAlt: 'funAnimation截图展示',
      link: 'https://animation.weizwz.com/',
    },
  ]

  const [currentSlide, setCurrentSlide] = useState(0)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkIsMobile()
    window.addEventListener('resize', checkIsMobile)
    return () => window.removeEventListener('resize', checkIsMobile)
  }, [])

  const maxSlidePC = Math.max(0, products.length - 3)

  const nextSlide = () => {
    if (isMobile) {
      setCurrentSlide((prev) => (prev === products.length - 1 ? 0 : prev + 1))
    } else {
      setCurrentSlide((prev) => {
        const next = prev + 3
        return prev >= maxSlidePC ? 0 : Math.min(next, maxSlidePC)
      })
    }
  }

  const prevSlide = () => {
    if (isMobile) {
      setCurrentSlide((prev) => (prev === 0 ? products.length - 1 : prev - 1))
    } else {
      setCurrentSlide((prev) => {
        if (prev === 0) return maxSlidePC
        return Math.max(0, prev - 3)
      })
    }
  }

  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.targetTouches[0].clientX)
  const handleTouchMove = (e: React.TouchEvent) => setTouchEnd(e.targetTouches[0].clientX)
  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 100) nextSlide()
    if (touchStart - touchEnd < -100) prevSlide()
  }

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(() => {
      nextSlide()
    }, 5000)
    return () => clearInterval(interval)
  }, [currentSlide, products.length, isPaused, isMobile])

  return (
    <Section id='recommend' className='bg-gray-50/60 dark:bg-gray-950' maxWidth='max-w-7xl'>
      <div className='flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4'>
        <div>
          <span className='font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400'>
            01 / Featured Projects
          </span>
          <h2 className='text-3xl md:text-4xl font-bold tracking-tight text-gray-950 dark:text-white mt-2'>
            {title}
          </h2>
          <p className='text-gray-600 dark:text-slate-400 mt-2'>{subtitle}</p>
        </div>

        <div className='flex items-center gap-2'>
          <Button icon={<LeftOutlined />} onClick={prevSlide} aria-label='上一个项目' />
          <Button icon={<RightOutlined />} onClick={nextSlide} aria-label='下一个项目' />
        </div>
      </div>

      <div
        className='overflow-hidden'
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className='flex transition-transform duration-500 ease-in-out'
          style={{
            transform: isMobile
              ? `translateX(-${currentSlide * 100}%)`
              : `translateX(-${currentSlide * 33.3333}%)`,
          }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className={`${isMobile ? 'w-full' : 'w-1/3'} flex-shrink-0 md:px-2.5`}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <a
                href={product.link}
                target='_blank'
                rel='noreferrer'
                className='block h-full group'
              >
                <Card className='p-5 h-full flex flex-col'>
                  <div className='flex items-start justify-between gap-3 mb-4'>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors'>
                        {product.title}
                      </h3>
                      <p className='text-sm text-gray-500 dark:text-slate-400 mt-0.5'>
                        {product.subtitle}
                      </p>
                    </div>
                    <span className='w-8 h-8 rounded-lg border border-gray-950/10 dark:border-white/10 flex items-center justify-center text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:border-blue-500/30 transition-colors shrink-0'>
                      <ArrowRightOutlined className='-rotate-45 text-xs' />
                    </span>
                  </div>

                  {/* Outer-Inner Preview Frame */}
                  <div className='mt-auto p-1.5 rounded-xl bg-gray-950/[0.03] dark:bg-white/[0.03] border border-gray-950/8 dark:border-white/10'>
                    <div className='w-full aspect-8/5 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-950'>
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        className='w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300'
                      />
                    </div>
                  </div>

                  <div className='mt-4 pt-3 border-t border-gray-950/6 dark:border-white/8 flex items-center justify-between'>
                    <span className='font-mono text-xs px-2 py-0.5 rounded bg-gray-950/[0.04] dark:bg-white/[0.06] text-gray-600 dark:text-slate-300'>
                      {product.tag}
                    </span>
                    <span className='text-xs font-medium text-blue-600 dark:text-blue-400 inline-flex items-center gap-1'>
                      进一步了解
                      <ArrowRightOutlined className='text-[10px] group-hover:translate-x-0.5 transition-transform' />
                    </span>
                  </div>
                </Card>
              </a>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
