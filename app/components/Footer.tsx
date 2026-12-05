import { DesktopOutlined, MoonOutlined, SunOutlined } from '@ant-design/icons'
import { config } from '../config'
import { useTheme, type ThemeMode } from './ThemeProvider'

export function Footer() {
  const { themeMode, setThemeMode } = useTheme()

  const themeOptions: { value: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { value: 'system', label: '跟随系统', icon: <DesktopOutlined /> },
    { value: 'light', label: '浅色', icon: <SunOutlined /> },
    { value: 'dark', label: '深色', icon: <MoonOutlined /> },
  ]

  return (
    <footer className='w-full bg-white dark:bg-gray-950 border-t border-gray-950/8 dark:border-white/10'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 flex flex-col gap-6'>
        <div className='flex flex-col sm:flex-row items-center justify-between gap-4'>
          <p className='text-sm text-gray-500 dark:text-slate-400 flex items-center gap-2'>
            <span className='w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400' />
            <span>
              Copyright © 2025{new Date().getFullYear() === 2025 ? '' : `-${new Date().getFullYear()}`}
            </span>
            <a
              className='font-semibold text-gray-950 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors'
              target='_blank'
              rel='noreferrer'
              href='https://weizwz.com/'
            >
              weizwz
            </a>
          </p>

          {/* 3-State Theme Switcher (System / Light / Dark) */}
          <div
            role='radiogroup'
            aria-label='主题模式切换'
            className='inline-flex items-center p-1 rounded-full bg-gray-950/[0.04] dark:bg-white/[0.06] border border-gray-950/8 dark:border-white/10'
          >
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
                  }`}
                >
                  {opt.icon}
                </button>
              )
            })}
          </div>
        </div>

        <div className='pt-6 border-t border-gray-950/6 dark:border-white/8 flex flex-wrap items-center justify-center sm:justify-start gap-2'>
          <a target='_blank' rel='noreferrer' href='https://reactrouter.com/' title='React Router'>
            <img alt='React Router' src='https://img.shields.io/badge/Frame-React Router-CA4245?logo=reactrouter&logoColor=fff' />
          </a>
          <a target='_blank' rel='noreferrer' href='https://react.dev/' title='React'>
            <img alt='React' src='https://img.shields.io/badge/Language-React-61DAFB?logo=react&logoColor=fff' />
          </a>
          <a target='_blank' rel='noreferrer' href='https://tailwindcss.com/' title='Tailwind CSS 4'>
            <img alt='Tailwind CSS' src='https://img.shields.io/badge/CSS-Tailwind CSS-16BCFF?logo=tailwindcss&logoColor=fff' />
          </a>
          <a target='_blank' rel='noreferrer' href='https://ant.design/index-cn' title='Ant Design'>
            <img alt='Ant Design' src='https://img.shields.io/badge/UI-Ant Design-0170FE?logo=antdesign&logoColor=fff' />
          </a>
          <a target='_blank' rel='noreferrer' href='https://iconify.design/' title='iconify'>
            <img alt='iconify' src='https://img.shields.io/badge/Icon API-iconify-1769AA?logo=iconify&logoColor=fff' />
          </a>
          <a target='_blank' rel='noreferrer' href={config.social.github} title='Github'>
            <img alt='Github' src='https://img.shields.io/badge/Code-Github-432DD7?logo=github&logoColor=fff' />
          </a>
          <a target='_blank' rel='noreferrer' href='https://vercel.com/' title='Vercel'>
            <img alt='Vercel' src='https://img.shields.io/badge/Deploy-Vercel-000?logo=vercel&logoColor=fff' />
          </a>
        </div>
      </div>
    </footer>
  )
}
