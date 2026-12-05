import type { ReactNode } from 'react'

interface SectionProps {
  id?: string
  className?: string
  maxWidth?: string
  children: ReactNode
  noPadding?: boolean
  withRails?: boolean
}

export function Section({
  id,
  className = '',
  maxWidth = 'max-w-7xl',
  children,
  noPadding = false,
  withRails = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative border-b border-gray-950/6 dark:border-white/8 ${className}`}
    >
      <div
        className={`${maxWidth} mx-auto ${
          withRails ? 'border-x border-gray-950/6 dark:border-white/8' : ''
        } ${noPadding ? '' : 'px-4 sm:px-6 lg:px-10 py-16 md:py-24'}`}
      >
        {children}
      </div>
    </section>
  )
}
