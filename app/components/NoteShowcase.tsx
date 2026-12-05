import { Button } from 'antd'
import { config } from '../config'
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

export function NoteShowcase({
  title = '唯知笔记',
  subtitle = '个人博客',
  description = '基于现代 Web 技术栈构建的个人博客平台，专注于技术文章分享和知识沉淀。支持本地搜索、代码高亮、标签分类等功能。采用响应式设计，提供优秀的阅读体验。',
  primaryButtonText = '立即访问',
  secondaryButtonText = '站点日志',
  primaryButtonLink = config.blog.url,
  secondaryButtonLink = config.blog.logsUrl,
}: NoteShowcaseProps) {
  const techStack = ['VitePress', 'Vue3', 'Cloudflare', 'Favicon API']

  return (
    <Section className='bg-gray-50/60 dark:bg-gray-950' maxWidth='max-w-7xl'>
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center'>
        {/* Left Column: Visual (Browser Frame) */}
        <div className='relative lg:col-span-7 order-last lg:order-first'>
          <BrowserFrame url={primaryButtonLink}>
            <div className='relative h-auto overflow-hidden bg-white dark:bg-gray-900 group'>
              <img
                src='https://p.weizwz.com/siteshot_note.webp'
                alt='Blog Preview'
                className='w-full object-top transition-transform duration-700 group-hover:scale-[1.02]'
              />
            </div>
          </BrowserFrame>
        </div>

        {/* Right Column: Content */}
        <div className='text-left space-y-6 lg:col-span-5'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200/60 dark:border-blue-500/20 text-blue-700 dark:text-blue-300 font-mono text-xs font-medium'>
            <span className='w-1.5 h-1.5 rounded-full bg-blue-500' />
            {subtitle}
          </div>

          <h2 className='text-3xl md:text-5xl font-bold text-gray-950 dark:text-white tracking-tight leading-tight'>
            {title}
          </h2>

          <p className='text-base md:text-lg text-gray-600 dark:text-slate-400 leading-relaxed'>
            {description}
          </p>

          <TechStack items={techStack} />

          <div className='flex flex-wrap gap-3 pt-2'>
            <Button
              type='primary'
              size='large'
              href={primaryButtonLink}
              target='_blank'
              className='w-full sm:w-auto font-medium'
            >
              {primaryButtonText}
            </Button>
            <Button
              size='large'
              href={secondaryButtonLink}
              target='_blank'
              className='w-full sm:w-auto font-medium'
            >
              {secondaryButtonText}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  )
}
