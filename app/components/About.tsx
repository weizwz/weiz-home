import { GithubOutlined, MailOutlined, MessageOutlined, ArrowRightOutlined } from '@ant-design/icons'
import { config } from '../config'
import { Section } from './common/Section'
import { Card } from './common/Card'

interface AboutProps {
  title?: string
}

export function About({ title = '你好，我是 weizwz' }: AboutProps) {
  const techStack = [
    { name: 'JavaScript', dot: 'bg-amber-400' },
    { name: 'TypeScript', dot: 'bg-blue-500' },
    { name: 'Vue.js', dot: 'bg-emerald-500' },
    { name: 'React', dot: 'bg-sky-500' },
    { name: 'Node.js', dot: 'bg-green-500' },
    { name: 'Next.js', dot: 'bg-gray-900 dark:bg-white' },
    { name: 'Tailwind CSS', dot: 'bg-cyan-500' },
    { name: 'uni-app', dot: 'bg-rose-500' },
  ]

  const contacts = [
    {
      label: 'MAIL',
      value: 'weizwz@foxmail.com',
      href: config.social.email,
      icon: <MailOutlined className='text-blue-600 dark:text-blue-400' />,
      external: false,
    },
    {
      label: 'GITHUB',
      value: 'github.com/weizwz',
      href: config.social.github,
      icon: <GithubOutlined className='text-blue-600 dark:text-blue-400' />,
      external: true,
    },
    {
      label: 'LINKS',
      value: 'note.weizwz.com/pages/links',
      href: config.blog.linksUrl,
      icon: <MessageOutlined className='text-blue-600 dark:text-blue-400' />,
      external: true,
    },
  ]

  return (
    <Section id='about' className='bg-gray-50/50 dark:bg-gray-950' maxWidth='max-w-7xl'>
      <div className='mb-8'>
        <span className='font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400'>
          03 / About Me
        </span>
        <h2 className='text-3xl md:text-4xl font-bold text-gray-950 dark:text-white mt-2'>
          {title}
        </h2>
      </div>

      {/* Asymmetric Bento Grid: Left Bio + Right High-Contrast Dark Status Card */}
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-4 mb-4'>
        <Card className='lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between blueprint-dots' hover={false}>
          <div>
            <p className='text-gray-600 dark:text-slate-300 text-base md:text-lg leading-relaxed mb-8'>
              一名充满热情的全栈开发工程师，同时也是一位热爱分享的自媒体博主。专注于构建高质量的 Web 应用、开发者工具与现代交互体验，并持续分享最新的 AI 教程、实用软件与精选资源。
            </p>
          </div>

          <div>
            <div className='font-mono text-[11px] uppercase tracking-wider text-gray-400 dark:text-slate-500 mb-3'>
              Core Stack
            </div>
            <div className='flex flex-wrap gap-2'>
              {techStack.map((tech) => (
                <span
                  key={tech.name}
                  className='inline-flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono text-xs font-medium bg-white dark:bg-gray-950 border border-gray-950/10 dark:border-white/10 text-gray-700 dark:text-slate-200'
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${tech.dot}`} />
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        </Card>

        {/* High-Contrast Dark Engineering Card */}
        <div className='lg:col-span-5 p-1.5 rounded-2xl bg-gray-950/[0.04] dark:bg-white/[0.04] border border-gray-950/10 dark:border-white/12'>
          <div className='h-full rounded-xl bg-[#0b1120] border border-slate-800/90 p-6 sm:p-7 flex flex-col justify-between text-slate-200'>
            <div className='flex items-center justify-between border-b border-slate-800 pb-4 mb-5'>
              <span className='font-mono text-xs text-slate-400'>// developer.metrics</span>
              <span className='inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400'>
                <span className='w-1.5 h-1.5 rounded-full bg-emerald-400' />
                AVAILABLE
              </span>
            </div>

            <div className='space-y-4 font-mono text-xs sm:text-sm'>
              <div className='flex items-center justify-between'>
                <span className='text-slate-400'>Focus</span>
                <span className='text-white'>Web Apps · UI Craft · Tools</span>
              </div>
              <div className='flex items-center justify-between'>
                <span className='text-slate-400'>Philosophy</span>
                <span className='text-sky-300'>Keep It Simple &amp; Useful</span>
              </div>
              <div className='flex items-center justify-between'>
                <span className='text-slate-400'>Workspace</span>
                <span className='text-slate-200'>weizwz.com</span>
              </div>
            </div>

            <div className='mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400'>
              如果您有有趣的项目想法或合作机会，欢迎通过下方方式与我联系。
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Contact Channels */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        {contacts.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noreferrer' : undefined}
            className='p-4 rounded-xl bg-white dark:bg-gray-900/75 border border-gray-950/10 dark:border-white/10 hover:border-blue-500/40 dark:hover:border-blue-400/40 transition-all flex items-center justify-between gap-3 group text-left'
          >
            <div className='flex items-center gap-3 min-w-0'>
              <span className='w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-500/10 border border-blue-200/60 dark:border-blue-500/20 flex items-center justify-center shrink-0'>
                {item.icon}
              </span>
              <div className='min-w-0'>
                <div className='font-mono text-[10px] tracking-wider text-gray-400 dark:text-slate-500'>
                  {item.label}
                </div>
                <div className='text-sm font-medium text-gray-800 dark:text-slate-200 truncate'>
                  {item.value}
                </div>
              </div>
            </div>
            <ArrowRightOutlined className='text-xs text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all shrink-0' />
          </a>
        ))}
      </div>
    </Section>
  )
}
