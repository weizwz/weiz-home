import { DesktopOutlined, MoonOutlined, SunOutlined } from '@ant-design/icons'
import { config } from '../config'
import { useI18n, type Locale } from './I18nProvider'
import { useTheme, type ThemeMode } from './ThemeProvider'

const STACK_LINKS = [
  { label: 'React Router', href: 'https://reactrouter.com/' },
  { label: 'React 19', href: 'https://react.dev/' },
  { label: 'Tailwind CSS v4', href: 'https://tailwindcss.com/' },
  { label: 'Ant Design v6', href: 'https://ant.design/index-cn' },
  { label: 'Iconify', href: 'https://iconify.design/' },
  { label: 'GitHub', href: config.social.github },
  { label: 'Vercel', href: 'https://vercel.com/' }
]

export function Footer() {
  const { themeMode, setThemeMode } = useTheme()
  const { locale, setLocale, t } = useI18n()

  const themeOptions: { value: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { value: 'system', label: t.footer.themeSystem, icon: <DesktopOutlined /> },
    { value: 'light', label: t.footer.themeLight, icon: <SunOutlined /> },
    { value: 'dark', label: t.footer.themeDark, icon: <MoonOutlined /> }
  ]

  const localeOptions: { value: Locale; label: string }[] = [
    { value: 'zh', label: '中' },
    { value: 'en', label: 'EN' }
  ]

  return (
    <footer className='w-full bg-white dark:bg-gray-950'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 flex flex-col gap-6'>
        <div className='flex flex-col sm:flex-row items-center justify-between gap-4'>
          <p className='text-sm text-gray-500 dark:text-slate-400 flex items-center gap-2'>
            <span className='relative flex h-2 w-2 shrink-0'>
              <span className='animate-dot-breathe absolute inline-flex h-full w-full rounded-full bg-blue-500 dark:bg-blue-400' />
              <span className='relative inline-flex rounded-full h-2 w-2 bg-blue-600 dark:bg-blue-400' />
            </span>
            <span>Copyright © 2025{new Date().getFullYear() === 2025 ? '' : `-${new Date().getFullYear()}`}</span>
            <a
              className='font-semibold text-gray-950 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors'
              target='_blank'
              rel='noreferrer'
              href='https://weizwz.com/'>
              weizwz
            </a>
          </p>

          <div className='flex items-center gap-2.5'>
            {/* Language Switcher (中 / EN) */}
            <div
              role='radiogroup'
              aria-label={t.footer.languageLabel}
              className='inline-flex items-center p-1 rounded-full bg-gray-950/4 dark:bg-white/6 border border-gray-950/8 dark:border-white/10'>
              {localeOptions.map((opt) => {
                const active = locale === opt.value
                return (
                  <button
                    key={opt.value}
                    type='button'
                    role='radio'
                    aria-checked={active}
                    onClick={() => setLocale(opt.value)}
                    className={`h-7 px-2.5 rounded-full flex items-center justify-center font-mono text-xs transition-all cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-gray-800 text-gray-950 dark:text-white shadow-xs ring-1 ring-gray-950/10 dark:ring-white/15'
                        : 'text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-200'
                    }`}>
                    {opt.label}
                  </button>
                )
              })}
            </div>

            {/* 3-State Theme Switcher (System / Light / Dark) */}
            <div
              role='radiogroup'
              aria-label={t.footer.themeLabel}
              className='inline-flex items-center p-1 rounded-full bg-gray-950/4 dark:bg-white/6 border border-gray-950/8 dark:border-white/10'>
              {themeOptions.map((opt) => {
                const active = themeMode === opt.value
                return (
                  <button
                    key={opt.value}
                    type='button'
                    role='radio'
                    aria-checked={active}
                    aria-label={opt.label}
                    title={opt.label}
                    onClick={() => setThemeMode(opt.value)}
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs transition-all cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-gray-800 text-gray-950 dark:text-white shadow-xs ring-1 ring-gray-950/10 dark:ring-white/15'
                        : 'text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-200'
                    }`}>
                    {opt.icon}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Minimalist Tech Stack Links */}
        <div className='pt-5 border-t border-gray-950/6 dark:border-white/8 flex flex-wrap items-center justify-center sm:justify-between gap-3'>
          <span className='font-mono text-xs text-gray-400 dark:text-slate-500'>Built with</span>
          <div className='flex flex-wrap items-center justify-center gap-x-4 gap-y-2'>
            {STACK_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target='_blank'
                rel='noreferrer'
                className='font-mono text-xs text-gray-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors'>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
