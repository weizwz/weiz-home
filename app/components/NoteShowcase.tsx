import { useState } from 'react'
import { Button } from 'antd'
import { DesktopOutlined, MobileOutlined, TabletOutlined } from '@ant-design/icons'
import { config } from '../config'
import { useI18n } from './I18nProvider'
import { Section } from './common/Section'
import { BrowserFrame } from './common/BrowserFrame'
import { TechStack } from './common/TechStack'

interface NoteShowcaseProps {
  title?: string
  subtitle?: string
  description?: string
  primaryButtonText?: string
  secondaryButtonText?: string
  primaryButtonLink?: string
  secondaryButtonLink?: string
}

type ViewportKey = 'desktop' | 'tablet' | 'mobile'

const VIEWPORTS: { key: ViewportKey; label: string; widthClass: string; ruler: string; icon: React.ReactNode }[] = [
  { key: 'desktop', label: 'Desktop', widthClass: 'max-w-full', ruler: '1920px', icon: <DesktopOutlined /> },
  { key: 'tablet', label: 'md', widthClass: 'max-w-[84%]', ruler: '1080px', icon: <TabletOutlined /> },
  { key: 'mobile', label: 'sm', widthClass: 'max-w-[340px]', ruler: '440px', icon: <MobileOutlined /> }
]

const VIEWIMGS = [
  'https://p.weizwz.com/note.weizwz.com_20261205201654_616115ff76db66d0.webp',
  'https://p.weizwz.com/siteshot_note.webp',
  'https://p.weizwz.com/note.weizwz.com_mobile_d5167b4e5c4c9f25.webp'
]

export function NoteShowcase({
  title,
  subtitle,
  description,
  primaryButtonText,
  secondaryButtonText,
  primaryButtonLink = config.blog.url,
  secondaryButtonLink = config.blog.logsUrl
}: NoteShowcaseProps) {
  const { t } = useI18n()
  const [viewport, setViewport] = useState<ViewportKey>('desktop')
  const activeIndex = Math.max(
    0,
    VIEWPORTS.findIndex((v) => v.key === viewport)
  )
  const activeViewport = VIEWPORTS[activeIndex]
  const activeImage = VIEWIMGS[activeIndex] ?? VIEWIMGS[0]
  const techStack = ['VitePress', 'Vue3', 'Cloudflare', 'Favicon API']

  return (
    <Section className='bg-gray-50/50 dark:bg-gray-950' maxWidth='max-w-7xl'>
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center'>
        {/* Left Column: Responsive Breakpoint Ruler Sandbox */}
        <div className='relative lg:col-span-7 order-last lg:order-first'>
          {/* Breakpoint Switcher */}
          <div className='mb-3 flex flex-wrap items-center justify-between gap-2 px-1'>
            <div className='inline-flex items-center p-1 rounded-lg bg-gray-950/4 dark:bg-white/6 border border-gray-950/8 dark:border-white/10'>
              {VIEWPORTS.map((vp) => {
                const active = vp.key === viewport
                return (
                  <button
                    key={vp.key}
                    type='button'
                    onClick={() => setViewport(vp.key)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-xs transition-all cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-gray-800 text-gray-950 dark:text-white shadow-2xs ring-1 ring-gray-950/8 dark:ring-white/15'
                        : 'text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-200'
                    }`}>
                    {vp.icon}
                    <span>{vp.label}</span>
                  </button>
                )
              })}
            </div>
            <span className='font-mono text-xs text-gray-400 dark:text-slate-500'>viewport · {activeViewport.ruler}</span>
          </div>

          <div className='p-3 rounded-2xl border border-gray-950/8 dark:border-white/10 bg-white/60 dark:bg-gray-900/40 blueprint-dots h-108 sm:min-h-128 flex items-center justify-center'>
            <div className={`w-full mx-auto transition-all duration-300 ease-out ${activeViewport.widthClass}`}>
              <BrowserFrame url={primaryButtonLink}>
                <div className='relative max-h-90 sm:max-h-110 overflow-hidden bg-white dark:bg-gray-900 group'>
                  <img
                    src={activeImage}
                    alt={`Blog Preview (${activeViewport.ruler})`}
                    className='w-full h-auto block object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]'
                  />
                </div>
              </BrowserFrame>
            </div>
          </div>
        </div>

        {/* Right Column: Content */}
        <div className='text-left space-y-6 lg:col-span-5'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200/60 dark:border-blue-500/20 text-blue-700 dark:text-blue-300 font-mono text-xs font-medium'>
            <span className='w-1.5 h-1.5 rounded-full bg-blue-500' />
            {subtitle ?? t.noteShowcase.subtitle}
          </div>

          <h2 className='text-3xl md:text-4xl font-bold text-gray-950 dark:text-white tracking-tight leading-tight'>{title ?? t.noteShowcase.title}</h2>

          <p className='text-base md:text-lg text-gray-600 dark:text-slate-400 leading-relaxed'>{description ?? t.noteShowcase.description}</p>

          <TechStack items={techStack} />

          <div className='flex flex-wrap gap-3 pt-2'>
            <Button type='primary' size='large' href={primaryButtonLink} target='_blank' className='w-full sm:w-auto font-medium'>
              {primaryButtonText ?? t.noteShowcase.primaryButtonText}
            </Button>
            <Button size='large' href={secondaryButtonLink} target='_blank' className='w-full sm:w-auto font-medium'>
              {secondaryButtonText ?? t.noteShowcase.secondaryButtonText}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  )
}
