import type { ReactNode } from 'react'

interface BrowserFrameProps {
  children: ReactNode
  className?: string
  url?: string
  headerClassName?: string
}

export function BrowserFrame({
  children,
  className = '',
  url,
  headerClassName = 'bg-gray-50/80 dark:bg-gray-900/90',
}: BrowserFrameProps) {
  return (
    <div
      className={`p-1.5 rounded-2xl bg-gray-950/[0.03] dark:bg-white/[0.03] border border-gray-950/8 dark:border-white/10 relative z-10 ${className}`}
    >
      <div className='rounded-xl overflow-hidden border border-gray-950/8 dark:border-white/10 bg-white dark:bg-gray-950'>
        {/* Browser Header */}
        <div
          className={`${headerClassName} px-3.5 py-2.5 border-b border-gray-950/8 dark:border-white/10 flex items-center gap-2`}
        >
          <div className='flex items-center gap-1.5'>
            <span className='w-2.5 h-2.5 rounded-full bg-red-400/80 dark:bg-red-400/70' />
            <span className='w-2.5 h-2.5 rounded-full bg-amber-400/80 dark:bg-amber-400/70' />
            <span className='w-2.5 h-2.5 rounded-full bg-emerald-400/80 dark:bg-emerald-400/70' />
          </div>
          {url && (
            <div className='ml-2 px-2.5 py-0.5 flex-1 bg-white dark:bg-gray-950 rounded-md border border-gray-950/8 dark:border-white/10 text-gray-500 dark:text-slate-400 font-mono text-xs truncate'>
              {url}
            </div>
          )}
        </div>

        {/* Browser Content */}
        {children}
      </div>
    </div>
  )
}
