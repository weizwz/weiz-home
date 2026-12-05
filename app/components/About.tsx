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
    { name: 'Vue.js', dot: 'bg-emerald-500' },
    { name: 'React', dot: 'bg-sky-500' },
    { name: 'Node.js', dot: 'bg-green-500' },
    { name: 'Next.js', dot: 'bg-gray-900 dark:bg-white' },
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
      value: 'weizwz.com/links',
      href: config.blog.linksUrl,
      icon: <MessageOutlined className='text-blue-600 dark:text-blue-400' />,
      external: true,
    },
  ]

  return (
    <Section id='about' className='bg-gray-50/60 dark:bg-gray-950' maxWidth='max-w-7xl'>
      <div className='max-w-4xl mx-auto'>
        <Card className='p-8 md:p-12 text-center mb-10 blueprint-dots' hover={false}>
          <span className='font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400'>
            03 / About Me
          </span>
          <h2 className='text-3xl md:text-4xl font-bold text-gray-950 dark:text-white mt-2 mb-6'>
            {title}
          </h2>
          <p className='text-gray-600 dark:text-slate-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8'>
            一名充满热情的前端开发工程师，专注于构建高质量的 Web 应用和用户体验。拥有丰富的前端开发经验，熟练掌握现代 Web 技术栈，致力于通过技术创新解决实际问题，为用户创造价值。
          </p>

          <div className='flex flex-wrap justify-center gap-2.5'>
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
        </Card>

        <div className='text-center'>
          <p className='text-gray-600 dark:text-slate-400 text-sm md:text-base mb-6'>
            如果您有有趣的项目想法或合作机会，欢迎与我联系
          </p>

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
        </div>
      </div>
    </Section>
  )
}
