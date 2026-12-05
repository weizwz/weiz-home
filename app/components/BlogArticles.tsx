import { Button } from 'antd'
import { LeftOutlined, RightOutlined, ArrowRightOutlined } from '@ant-design/icons'
import { useState, useEffect } from 'react'
import type { Article } from '../types/article'
import { Section } from './common/Section'
import { Card } from './common/Card'
import MyIcon from './common/Icon'

interface BlogArticlesProps {
  title?: string
  subtitle?: string
  articles?: Article[]
}

export function BlogArticles({ title = '最新文章', subtitle = '分享最新的技术趋势、编程技巧和开发心得', articles = [] }: BlogArticlesProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const maxSlidePC = Math.max(0, articles.length - 3)

  const nextSlide = () => {
    const isMobile = window.innerWidth < 768
    if (isMobile) {
      setCurrentSlide((prev) => (prev === articles.length - 1 ? 0 : prev + 1))
    } else {
      setCurrentSlide((prev) => {
        const next = prev + 3
        return prev >= maxSlidePC ? 0 : Math.min(next, maxSlidePC)
      })
    }
  }

  const prevSlide = () => {
    const isMobile = window.innerWidth < 768
    if (isMobile) {
      setCurrentSlide((prev) => (prev === 0 ? articles.length - 1 : prev - 1))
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
    }, 6000)
    return () => clearInterval(interval)
  }, [currentSlide, articles.length, isPaused])

  if (articles.length === 0) {
    return null
  }

  const getTagStyle = (category: string) => {
    switch (category) {
      case '资源':
        return 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-500/20'
      case '技术':
        return 'bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-200/70 dark:border-blue-500/20'
      case '博客':
        return 'bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-200/70 dark:border-purple-500/20'
      default:
        return 'bg-gray-100 dark:bg-white/[0.06] text-gray-600 dark:text-slate-300 border-gray-200/70 dark:border-white/10'
    }
  }

  return (
    <Section id='article' className='bg-white dark:bg-gray-950 relative overflow-hidden' maxWidth='max-w-7xl'>
      <div className='relative z-10'>
        <div className='flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4'>
          <div>
            <span className='font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400'>02 / Latest Articles</span>
            <h2 className='text-3xl md:text-4xl font-bold tracking-tight text-gray-950 dark:text-white mt-2'>{title}</h2>
            <p className='text-gray-600 dark:text-slate-400 mt-2'>{subtitle}</p>
          </div>

          <div className='hidden md:flex items-center gap-2'>
            <Button icon={<LeftOutlined />} onClick={prevSlide} aria-label='上一组文章' />
            <Button icon={<RightOutlined />} onClick={nextSlide} aria-label='下一组文章' />
          </div>
        </div>

        <div className='relative'>
          <div className='overflow-hidden' onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}>
            <div
              className='flex transition-transform duration-500 ease-in-out [--slide-percentage:100%] md:[--slide-percentage:33.33333%]'
              style={{
                transform: `translateX(calc(-${currentSlide} * var(--slide-percentage)))`
              }}>
              {articles.map((article) => (
                <div
                  key={article.id}
                  className='w-full md:w-1/3 shrink-0 md:px-2.5'
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}>
                  <Card className='h-full p-6 flex flex-col group relative overflow-hidden text-left'>
                    {/* Header: Category and Icon */}
                    <div className='flex justify-between items-center mb-5'>
                      <span className={`px-2.5 py-0.5 rounded-md border text-xs font-medium ${getTagStyle(article.category)}`}>{article.category}</span>
                      <MyIcon tag={article.styleName} customClass='w-8 h-8' />
                    </div>

                    {/* Body: Title & Description */}
                    <div className='grow flex flex-col items-start mb-6'>
                      <a
                        href={article.link}
                        target='_blank'
                        rel='noreferrer'
                        className='w-full text-lg font-semibold text-gray-950 dark:text-white mb-2.5 line-clamp-1 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors'>
                        {article.title}
                      </a>
                      <p className='text-gray-600 dark:text-slate-400 text-sm leading-relaxed line-clamp-3 w-full'>{article.description}</p>
                    </div>

                    {/* Footer: Date & Read More */}
                    <div className='mt-auto pt-4 border-t border-gray-950/6 dark:border-white/8 w-full flex justify-between items-center'>
                      <span className='font-mono text-xs text-gray-400 dark:text-slate-500'>{article.date}</span>
                      <a
                        href={article.link}
                        target='_blank'
                        rel='noreferrer'
                        className='inline-flex items-center text-gray-900 dark:text-slate-200 font-medium text-xs group/link hover:text-blue-600 dark:hover:text-blue-400 transition-colors'>
                        阅读文章
                        <ArrowRightOutlined className='ml-1.5 text-[10px] transform group-hover/link:translate-x-0.5 transition-transform' />
                      </a>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          <div className='flex md:hidden justify-center mt-6 gap-2'>
            <Button icon={<LeftOutlined />} onClick={prevSlide} aria-label='上一组文章' />
            <Button icon={<RightOutlined />} onClick={nextSlide} aria-label='下一组文章' />
          </div>
        </div>
      </div>
    </Section>
  )
}
