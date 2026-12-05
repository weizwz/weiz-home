import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className = '', hover = true }: CardProps) {
  return (
    <div
      className={`rounded-2xl bg-white dark:bg-gray-900/75 border border-gray-950/10 dark:border-white/10 ${
        hover
          ? 'hover:border-blue-500/40 dark:hover:border-blue-400/40 hover:shadow-sm transition-all duration-200'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
