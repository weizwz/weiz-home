import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'

import type { Route } from './+types/root'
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
        <ThemeProvider>{children}</ThemeProvider>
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
