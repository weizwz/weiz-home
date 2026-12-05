import { ArrowRightOutlined, CloseOutlined, EyeOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import { useEffect, useMemo, useState } from 'react'
import { useI18n } from './I18nProvider'
import { Section } from './common/Section'
import { BrowserFrame } from './common/BrowserFrame'
import { TechStack } from './common/TechStack'

interface ProjectShowcaseProps {
  title?: string
  subTitle?: string
  description?: string
  primaryButtonText?: string
  secondaryButtonText?: string
  primaryButtonLink?: string
  secondaryButtonLink?: string
}

const IMAGES = [
  'https://p.weizwz.com/cover/ThisCover_20250817_113149_50f33c9237daf1c6.webp',
  'https://p.weizwz.com/cover/ThisCover_20250817_170842_0f88bd188cabcecc.webp',
  'https://p.weizwz.com/cover/thiscover_example_1_2c9d37d69e1800f6.webp',
  'https://p.weizwz.com/cover/thiscover_example_2_1c118ab0f9fc93e0.webp',
  'https://p.weizwz.com/cover/thiscover_example_3_f41f7c9eb1e527a8.webp',
  'https://p.weizwz.com/cover/thiscover_example_4_8e2644481e476e28.webp',
  'https://p.weizwz.com/cover/ThisCover_20251122_200945_9817439a52309ebe.webp',
  'https://p.weizwz.com/cover/ThisCover_20251122_200033_d6ef3e567113ef9c.webp',
  'https://p.weizwz.com/cover/thiscover_example_5_1e1feb39361e31ca.webp',
  'https://p.weizwz.com/cover/thiscover_example_6_92b78a7283d015eb.webp',
  'https://p.weizwz.com/cover/thiscover_example_7_fdbfc2f7903cbd18.webp',
  'https://p.weizwz.com/cover/thiscover_example_8_db9eec43bc97cbd4.webp',
  'https://p.weizwz.com/cover/thiscover1_4x3_1c30c0287378464e.webp',
  'https://p.weizwz.com/cover/thiscover3_2x3_56c6e944063ea327.webp',
  'https://p.weizwz.com/cover/ThisCover_20251124_104354_aaf33287ee6a7ddd.webp'
]

export function ProjectShowcase({
  title,
  subTitle,
  description,
  primaryButtonText,
  secondaryButtonText,
  primaryButtonLink = 'https://cover.weizwz.com/editor/',
  secondaryButtonLink = 'https://cover.weizwz.com/'
}: ProjectShowcaseProps) {
  const { t } = useI18n()
  const [previewSrc, setPreviewSrc] = useState<string | null>(null)
  const [lastPreviewSrc, setLastPreviewSrc] = useState<string>(IMAGES[0])

  const isPreviewOpen = Boolean(previewSrc)

  useEffect(() => {
    if (!isPreviewOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewSrc(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isPreviewOpen])

  const handleOpenPreview = (src: string) => {
    setLastPreviewSrc(src)
    setPreviewSrc(src)
  }

  const handleClosePreview = () => {
    setPreviewSrc(null)
  }

  const columns = useMemo(() => {
    const columnCount = 3
    const itemsPerColumn = Math.ceil(IMAGES.length / columnCount)

    return Array.from({ length: columnCount }).map((_, i) => {
      const start = i * itemsPerColumn
      const end = start + itemsPerColumn
      const columnImages = IMAGES.slice(start, end)
      const duration = 26 + i * 4
      return { images: columnImages, duration }
    })
  }, [])

  const techStack = ['Next.js', 'TailwindCSS', 'Iconify API', 'Unsplash API']

  return (
    <Section className='bg-white dark:bg-gray-950' maxWidth='max-w-7xl'>
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center'>
        {/* Left Column: Content */}
        <div className='text-left space-y-5 lg:col-span-5'>
          <div>
            <span className='font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400'>{subTitle ?? t.projectShowcase.subTitle}</span>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-950 dark:text-white tracking-tight leading-tight mt-2'>{title ?? t.projectShowcase.title}</h2>
          </div>

          <p className='text-base md:text-lg text-gray-600 dark:text-slate-400 leading-relaxed'>{description ?? t.projectShowcase.description}</p>

          <ul className='space-y-2.5'>
            {t.projectShowcase.highlights.map((item) => (
              <li key={item} className='flex items-start gap-2.5 text-sm text-gray-700 dark:text-slate-300'>
                <span className='w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 mt-2 shrink-0' />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <TechStack items={techStack} />

          <div className='flex flex-wrap gap-3 pt-2'>
            <Button type='primary' size='large' href={primaryButtonLink} target='_blank' className='w-full sm:w-auto font-medium'>
              {primaryButtonText ?? t.projectShowcase.primaryButtonText}
            </Button>
            <Button size='large' href={secondaryButtonLink} target='_blank' className='w-full sm:w-auto font-medium'>
              {secondaryButtonText ?? t.projectShowcase.secondaryButtonText}
            </Button>
          </div>
        </div>

        {/* Right Column: Masked Waterfall Preview */}
        <div className='relative lg:col-span-7'>
          <BrowserFrame url={secondaryButtonLink}>
            <div className='h-100 md:h-115 px-3.5 overflow-hidden bg-gray-50/90 dark:bg-gray-900/90 blueprint-dots waterfall-pause-on-hover'>
              <div className='h-full relative overflow-hidden flex gap-3 mask-fade-y'>
                {columns.map((col, i) => (
                  <div key={i} className='w-1/3 h-full relative overflow-hidden'>
                    <div
                      className={`waterfall-track ${
                        i % 2 === 0 ? 'waterfall-track-up' : 'waterfall-track-down'
                      } w-full flex flex-col gap-3 pb-3 will-change-transform`}
                      style={{
                        animationDuration: `${col.duration}s`,
                        animationPlayState: isPreviewOpen ? 'paused' : undefined
                      }}>
                      {[0, 1].map((copyIndex) => (
                        <div key={copyIndex} className='flex flex-col gap-3'>
                          {col.images.map((src, j) => (
                            <button
                              key={`${copyIndex}-${j}`}
                              type='button'
                              onClick={() => handleOpenPreview(src)}
                              aria-label={t.projectShowcase.viewLarger}
                              className='group/item relative w-full h-fit rounded-lg border border-gray-950/8 dark:border-white/10 hover:border-blue-500/60 dark:hover:border-blue-400/60 overflow-hidden bg-white dark:bg-gray-950 transition-all duration-200 hover:-translate-y-0.5 block p-0 cursor-pointer'>
                              <img
                                src={src}
                                alt={t.projectShowcase.imageAlt}
                                loading='lazy'
                                className='w-full h-auto block object-cover transition-transform duration-300 group-hover/item:scale-[1.03]'
                              />

                              {/* Hover Overlay + View Larger Button */}
                              <span className='absolute inset-0 bg-gray-950/25 opacity-0 group-hover/item:opacity-100 transition-opacity duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] flex items-center justify-center'>
                                <span className='inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-950/80 dark:bg-gray-900/90 text-white text-xs font-medium border border-white/15 shadow-sm backdrop-blur-xs translate-y-1.5 group-hover/item:translate-y-0 transition-transform duration-250 ease-[cubic-bezier(0.23,1,0.32,1)]'>
                                  <EyeOutlined className='text-[11px]' />
                                  {t.projectShowcase.viewLarger}
                                </span>
                              </span>
                            </button>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </BrowserFrame>
        </div>
      </div>

      {/* Smooth Click Preview Modal */}
      <div
        role='dialog'
        aria-modal='true'
        aria-label={t.projectShowcase.previewTitle}
        aria-hidden={!isPreviewOpen}
        onClick={handleClosePreview}
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-450 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          isPreviewOpen ? 'opacity-100 pointer-events-auto visible' : 'opacity-0 pointer-events-none invisible'
        }`}>
        {/* Backdrop */}
        <div className='absolute inset-0 bg-gray-950/45 dark:bg-black/65 backdrop-blur-xs' />

        {/* Preview Card */}
        <div
          onClick={(e) => e.stopPropagation()}
          className={`relative w-full max-w-2xl rounded-2xl bg-white dark:bg-gray-900 border border-gray-950/10 dark:border-white/12 shadow-2xl p-5 transition-all duration-450 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            isPreviewOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-92 translate-y-4'
          }`}>
          <div className='flex items-center justify-between mb-3'>
            <span className='text-sm font-semibold text-gray-950 dark:text-white'>{t.projectShowcase.previewTitle}</span>
            <button
              type='button'
              onClick={handleClosePreview}
              aria-label={t.projectShowcase.closePreview}
              className='w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-700 dark:hover:text-white hover:bg-gray-950/5 dark:hover:bg-white/8 transition-colors cursor-pointer'>
              <CloseOutlined className='text-xs' />
            </button>
          </div>

          <div className='p-1.5 rounded-xl bg-gray-950/3 dark:bg-white/3 border border-gray-950/8 dark:border-white/10'>
            <img
              src={previewSrc ?? lastPreviewSrc}
              alt={t.projectShowcase.previewAlt}
              className='w-full max-h-[65vh] object-contain rounded-lg bg-gray-100 dark:bg-gray-950'
            />
          </div>

          <div className='flex items-center justify-between mt-4 pt-1'>
            <span className='font-mono text-xs text-gray-500 dark:text-slate-400'>Generated by ThisCover</span>
            <a
              href={primaryButtonLink}
              target='_blank'
              rel='noreferrer'
              className='inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white text-xs font-medium transition-colors'>
              {t.projectShowcase.createSimilar}
              <ArrowRightOutlined className='-rotate-45 text-[11px]' />
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}
