import { useState, Suspense, lazy } from 'react'
import { Avatar, Button, Drawer, Dropdown, Spin, type MenuProps } from 'antd'
import { GithubOutlined, MailOutlined, MenuOutlined, ReadOutlined, CloseOutlined, SunOutlined, MoonOutlined, ArrowRightOutlined } from '@ant-design/icons'
import type { Article } from '../types/article'
import { config } from '../config'
import { useI18n, type Locale } from './I18nProvider'
import { useTheme } from './ThemeProvider'
import { HeroTerminal } from './HeroTerminal'

const Recommended = lazy(() => import('./Recommended').then((m) => ({ default: m.Recommended })))
const ProjectShowcase = lazy(() => import('./ProjectShowcase').then((m) => ({ default: m.ProjectShowcase })))
const NoteShowcase = lazy(() => import('./NoteShowcase').then((m) => ({ default: m.NoteShowcase })))
const BlogArticles = lazy(() => import('./BlogArticles').then((m) => ({ default: m.BlogArticles })))
const About = lazy(() => import('./About').then((m) => ({ default: m.About })))
const Footer = lazy(() => import('./Footer').then((m) => ({ default: m.Footer })))

interface PersonalHomepageProps {
  articles?: Article[]
}

export function PersonalHomepage({ articles = [] }: PersonalHomepageProps) {
  const { locale, t, setLocale, toggleLocale } = useI18n()
  const navItems = [
    { title: t.nav.recommend, id: 'recommend' },
    { title: t.nav.article, id: 'article' },
    { title: t.nav.about, id: 'about' }
  ]

  const languageMenuItems: MenuProps['items'] = [
    { key: 'zh', label: '中文' },
    { key: 'en', label: 'English' }
  ]

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { resolvedTheme, toggleTheme } = useTheme()

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div id='home' className='min-h-screen bg-white dark:bg-gray-950 text-gray-950 dark:text-slate-50'>
      {/* Sticky Top Navbar */}
      <header className='sticky top-0 z-50 w-full bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-gray-950/6 dark:border-white/8'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between'>
          {/* Brand + Mono Path */}
          <button type='button' onClick={() => scrollTo('home')} className='flex items-center gap-2.5 cursor-pointer group text-left'>
            <Avatar size={32} src={config.social.avatar} className=' group-hover:scale-105 transition-transform' />
            <span className='font-semibold text-base tracking-tight text-gray-950 dark:text-white'>weizwz</span>
            <span className='text-gray-300 dark:text-slate-700 font-mono text-sm select-none'>/</span>
            <span className='font-mono text-xs text-gray-500 dark:text-slate-400 hidden sm:inline'>home</span>
          </button>

          {/* Desktop Navigation */}
          <div className='flex items-center gap-2 sm:gap-4'>
            <nav className='hidden md:flex items-center gap-1'>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type='button'
                  onClick={() => scrollTo(item.id)}
                  className='px-3 py-1.5 rounded-lg text-sm font-medium text-gray-600 dark:text-slate-300 hover:text-gray-950 dark:hover:text-white hover:bg-gray-950/4 dark:hover:bg-white/6 transition-colors cursor-pointer'>
                  {item.title}
                </button>
              ))}
            </nav>

            <span className='hidden md:inline-block h-4 w-px bg-gray-950/10 dark:bg-white/10' />

            {/* Language Dropdown */}
            <Dropdown
              menu={{
                items: languageMenuItems,
                selectable: true,
                selectedKeys: [locale],
                onClick: ({ key }) => setLocale(key as Locale)
              }}
              placement='bottom'
              trigger={['hover', 'click']}>
              <Button
                type='text'
                aria-label={t.nav.toggleLanguage}
                className='flex! items-center gap-1.5 font-mono text-xs! font-medium text-gray-700! dark:text-slate-200! px-2.5! rounded-lg!'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='24'
                  height='24'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className='w-3.5 h-3.5'
                  aria-hidden='true'>
                  <path d='m5 8 6 6' />
                  <path d='m4 14 6-6 2-3' />
                  <path d='M2 5h12' />
                  <path d='M7 2h1' />
                  <path d='m22 22-5-10-5 10' />
                  <path d='M14 18h6' />
                </svg>
                <span className='hidden sm:inline'>{locale === 'zh' ? 'ZH' : 'EN'}</span>
              </Button>
            </Dropdown>

            {/* Theme Toggle */}
            <Button
              type='text'
              icon={resolvedTheme === 'dark' ? <SunOutlined /> : <MoonOutlined />}
              onClick={toggleTheme}
              aria-label={t.nav.toggleTheme}
              className='flex! items-center justify-center text-gray-600 dark:text-slate-300'
            />

            {/* Blog CTA */}
            <Button type='primary' href={config.blog.url} target='_blank' className='hidden sm:inline-flex items-center font-medium'>
              {t.nav.blog}
            </Button>

            {/* Mobile Menu Trigger */}
            <Button
              type='text'
              icon={<MenuOutlined />}
              onClick={() => setMobileMenuOpen(true)}
              className='md:hidden! flex! items-center justify-center'
              aria-label={t.nav.openMenu}
            />
          </div>
        </div>

        {/* Mobile Drawer */}
        <Drawer placement='right' onClose={() => setMobileMenuOpen(false)} open={mobileMenuOpen} closable={false} width={280}>
          <div className='flex flex-col h-full'>
            <div className='flex justify-between items-center pb-4 mb-4 border-b border-gray-950/8 dark:border-white/10'>
              <div className='flex items-center gap-2.5'>
                <Avatar size={32} src={config.social.avatar} />
                <span className='font-semibold text-base'>weizwz</span>
                <span className='font-mono text-xs text-gray-400'>/ home</span>
              </div>
              <Button type='text' icon={<CloseOutlined />} onClick={() => setMobileMenuOpen(false)} aria-label={t.nav.closeMenu} />
            </div>

            <div className='flex flex-col gap-1'>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type='button'
                  className='text-left px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-950/4 dark:hover:bg-white/6 transition-colors cursor-pointer'
                  onClick={() => {
                    scrollTo(item.id)
                    setMobileMenuOpen(false)
                  }}>
                  {item.title}
                </button>
              ))}
            </div>

            <div className='mt-6 pt-4 border-t border-gray-950/8 dark:border-white/10 flex flex-col gap-2.5'>
              <Button type='primary' icon={<ReadOutlined />} href={config.blog.url} target='_blank' block>
                {t.nav.visitBlog}
              </Button>
              <Button icon={<MailOutlined />} href={config.social.email} block>
                {t.nav.sendEmail}
              </Button>
              <Button onClick={toggleLocale} block className='font-mono text-xs'>
                {locale === 'zh' ? 'Switch to English' : '切换为中文'}
              </Button>
            </div>
          </div>
        </Drawer>
      </header>

      {/* Main Content Wrapper with Side Hatch Rails */}
      <div className='relative overflow-x-clip'>
        {/* Side Vertical Hatch Stripes (visible on xl+ screens, flanking max-w-7xl) */}
        <div aria-hidden='true' className='pointer-events-none hidden xl:flex justify-between absolute inset-y-0 left-1/2 -translate-x-1/2 w-340 z-20'>
          <div className='w-10 h-full blueprint-hatch border-x border-gray-950/6 dark:border-white/8' />
          <div className='w-10 h-full blueprint-hatch border-x border-gray-950/6 dark:border-white/8' />
        </div>

        {/* Hero Section (Asymmetric Dual-Column: Left Copy + Right High-Contrast Terminal) */}
        <section className='relative overflow-hidden border-b border-gray-950/6 dark:border-white/8 hero-spotlight'>
          {/* Masked Dot Grid Background */}
          <div aria-hidden='true' className='pointer-events-none absolute inset-0 blueprint-dots-masked' />

          <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 md:py-22 lg:py-26'>
            {/* Corner Crosshair Anchors (+) */}
            <span
              aria-hidden='true'
              className='hidden xl:block absolute top-3 left-3 font-mono text-xs leading-none text-gray-300 dark:text-slate-700 select-none'>
              +
            </span>
            <span
              aria-hidden='true'
              className='hidden xl:block absolute top-3 right-3 font-mono text-xs leading-none text-gray-300 dark:text-slate-700 select-none'>
              +
            </span>

            <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center'>
              {/* Left Column: Brand Headline & Actions */}
              <div className='lg:col-span-6 text-left'>
                <div className='animate-hero-enter flex flex-wrap items-center gap-2.5 mb-7'>
                  <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/90 dark:bg-blue-500/12 border border-blue-200/80 dark:border-blue-400/25 shadow-2xs'>
                    <span className='relative flex h-2 w-2 shrink-0'>
                      <span className='animate-dot-breathe absolute inline-flex h-full w-full rounded-full bg-blue-500 dark:bg-blue-400' />
                      <span className='relative inline-flex rounded-full h-2 w-2 bg-blue-600 dark:bg-blue-400' />
                    </span>
                    <span className='font-mono text-xs font-medium tracking-wider uppercase text-blue-700 dark:text-blue-300'>FULL-STACK DEVELOPER</span>
                  </div>
                  <span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/80 dark:bg-gray-900/70 border border-gray-950/8 dark:border-white/10 font-mono text-xs text-gray-600 dark:text-slate-300'>
                    <span className='w-1.5 h-1.5 rounded-full bg-emerald-500' />
                    REACT / VUE / NODE
                  </span>
                </div>

                <h1 className='animate-hero-enter hero-delay-1 text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-bold tracking-tighter leading-[1.06] text-balance'>
                  <span className='block'>
                    <span className='text-gray-950 dark:text-white'>SHARE </span>
                    <span className='text-gray-400 dark:text-slate-500'>AI WORLD</span>
                  </span>
                  <span className='block mt-1'>
                    <span className='text-gray-950 dark:text-white'>EMBRACE </span>
                    <span className='bg-linear-to-r from-blue-600 via-sky-500 to-indigo-600 dark:from-blue-400 dark:via-sky-300 dark:to-indigo-400 text-transparent bg-clip-text animate-gradient-flow'>
                      FUTURE
                    </span>
                  </span>
                </h1>

                <p className='animate-hero-enter hero-delay-2 mt-6 text-base sm:text-lg font-medium text-gray-600 dark:text-slate-300 max-w-lg leading-relaxed'>
                  {t.hero.subtitleLeft}
                  <span className='mx-2.5 text-blue-500/60 dark:text-blue-400/60'>/</span>
                  <span className='text-gray-500 dark:text-slate-400'>{t.hero.subtitleRight}</span>
                </p>

                <div className='animate-hero-enter hero-delay-3 mt-8 flex flex-wrap items-center gap-3'>
                  <Button
                    type='primary'
                    size='large'
                    onClick={() => scrollTo('about')}
                    icon={<ArrowRightOutlined />}
                    iconPlacement='end'
                    className='font-medium shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/25 active:scale-[0.98] transition-all'>
                    {t.hero.aboutBtn}
                  </Button>
                  <Button
                    size='large'
                    icon={<GithubOutlined />}
                    href={config.social.github + '/weiz-home'}
                    target='_blank'
                    aria-label='GitHub'
                    className='active:scale-[0.98] transition-transform'>
                    GitHub
                  </Button>
                  <Button
                    size='large'
                    icon={<MailOutlined />}
                    href={config.social.email}
                    aria-label='Email'
                    className='active:scale-[0.98] transition-transform'>
                    Email
                  </Button>
                </div>
              </div>

              {/* Right Column: Interactive Dark Terminal Card */}
              <div className='lg:col-span-6 animate-hero-enter hero-delay-2'>
                <HeroTerminal />
              </div>
            </div>
          </div>
        </section>

        {/* Lazy Loaded Sections */}
        <Suspense
          fallback={
            <div className='flex justify-center items-center py-20'>
              <Spin size='large' />
            </div>
          }>
          <Recommended />
          <ProjectShowcase />
          <NoteShowcase />
          <BlogArticles articles={articles} />
          <About />
          <Footer />
        </Suspense>
      </div>
    </div>
  )
}
