interface TechStackProps {
  items: string[]
  className?: string
}

export function TechStack({ items, className = '' }: TechStackProps) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((tech) => (
        <span
          key={tech}
          className='px-2.5 py-1 rounded-md font-mono text-xs font-medium bg-gray-950/[0.04] dark:bg-white/[0.06] border border-gray-950/8 dark:border-white/10 text-gray-700 dark:text-slate-300'
        >
          {tech}
        </span>
      ))}
    </div>
  )
}
