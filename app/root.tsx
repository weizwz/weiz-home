import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'

import type { Route } from './+types/root'
import { I18nProvider } from './components/I18nProvider'
import { ThemeProvider } from './components/ThemeProvider'
import './app.css'

export const links: Route.LinksFunction = () => []

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('weiz-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = saved === 'dark' || ((!saved || saved === 'system') && prefersDark);
    if (isDark) document.documentElement.classList.add('dark');
    var savedLocale = localStorage.getItem('weiz-locale');
    var navLang = (navigator.language || '').toLowerCase();
    var locale = (savedLocale === 'zh' || savedLocale === 'en') ? savedLocale : (navLang.indexOf('zh') === 0 ? 'zh' : 'en');
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
  } catch (e) {}
})();
`

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='zh-CN' suppressHydrationWarning>
      <head>
        <meta charSet='utf-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Meta />
        <Links />
      </head>
      <body className='bg-white dark:bg-gray-950 text-gray-950 dark:text-slate-50 antialiased selection:bg-blue-500/20 selection:text-blue-600 dark:selection:text-blue-400'>
        <I18nProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </I18nProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

export { ErrorBoundary } from './components/ErrorBoundary'
