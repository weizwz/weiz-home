import { useMemo, useState } from 'react'
import { Button } from 'antd'
import { ArrowRightOutlined } from '@ant-design/icons'
import type { Article } from '../types/article'
import { useI18n } from './I18nProvider'
import { Section } from './common/Section'
import MyIcon from './common/Icon'

interface BlogArticlesProps {
  title?: string
  subtitle?: string
  articles?: Article[]
}

const ALL_CATEGORY = '__all__'

export function BlogArticles({ title, subtitle, articles = [] }: BlogArticlesProps) {
  const { locale, t } = useI18n()
  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORY)
  const [showAll, setShowAll] = useState(false)

  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    articles.forEach((a) => {
      counts.set(a.category, (counts.get(a.category) ?? 0) + 1)
    })
    return [
      { key: ALL_CATEGORY, label: t.blogArticles.allCategory, count: articles.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({
        key: name,
        label: t.blogArticles.categoryMap[name] ?? name,
        count
      }))
    ]
  }, [articles, t])

  const filteredArticles = useMemo(() => {
    if (activeCategory === ALL_CATEGORY) return articles
    return articles.filter((a) => a.category === activeCategory)
  }, [articles, activeCategory])

  const formatDisplayDate = (dateStr: string) => {
    if (locale === 'zh') return dateStr
    return dateStr.replace(/^(\d{4})年(\d{2})月(\d{2})日$/, '$1-$2-$3')
  }

  const visibleArticles = showAll ? filteredArticles : filteredArticles.slice(0, 6)

  if (articles.length === 0) {
    return null
  }

  const getCategoryDot = (category: string) => {
    switch (category) {
      case '资源':
        return 'bg-emerald-500'
      case '技术':
        return 'bg-blue-500'
      case '博客':
        return 'bg-purple-500'
      default:
        return 'bg-gray-400 dark:bg-slate-400'
    }
  }

  return (
    <Section id='article' className='bg-white dark:bg-gray-950 relative overflow-hidden' maxWidth='max-w-7xl'>
      <div className='relative z-10'>
        {/* Header + Category Filter Pills */}
        <div className='flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6'>
          <div>
            <span className='font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400'>02 / Latest Articles</span>
            <h2 className='text-3xl md:text-4xl font-bold tracking-tight text-gray-950 dark:text-white mt-2'>{title ?? t.blogArticles.title}</h2>
            <p className='text-gray-600 dark:text-slate-400 mt-2'>{subtitle ?? t.blogArticles.subtitle}</p>
          </div>

          {/* Filter Tabs (tools.weizwz.com style with count badge) */}
          <div className='flex flex-wrap items-center gap-2'>
            {categories.map((cat) => {
              const active = cat.key === activeCategory
              return (
                <button
                  key={cat.key}
                  type='button'
                  onClick={() => {
                    setActiveCategory(cat.key)
                    setShowAll(false)
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                    active
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-white dark:bg-gray-900/70 text-gray-600 dark:text-slate-300 border-gray-950/10 dark:border-white/10 hover:border-blue-500/40'
                  }`}>
                  <span>{cat.label}</span>
                  <span
                    className={`font-mono text-[11px] px-1.5 py-0.2 rounded-full ${
                      active ? 'bg-white/20 text-white' : 'bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-slate-400'
                    }`}>
                    {cat.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 3-Column Tailwind Hatch-Framed Grid */}
        <div className='blueprint-hatch border border-gray-950/10 dark:border-white/10 p-2.5 sm:p-3 rounded-2xl'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3'>
            {visibleArticles.map((article, index) => (
              <a
                key={article.id}
                href={article.link}
                target='_blank'
                rel='noreferrer'
                className='group h-full rounded-xl bg-white dark:bg-gray-950 hover:bg-gray-50 dark:hover:bg-gray-900 border border-gray-950/10 dark:border-white/10 hover:border-gray-950/20 dark:hover:border-white/20 p-5 sm:p-6 flex flex-col text-left transition-colors duration-150'>
                <div className='flex justify-between items-center mb-4'>
                  <span className='inline-flex items-center gap-2 font-mono text-xs text-gray-600 dark:text-slate-300'>
                    <span className={`w-1.5 h-1.5 rounded-full ${getCategoryDot(article.category)}`} />
                    <span className='text-gray-400 dark:text-slate-500'>{String(index + 1).padStart(2, '0')}</span>
                    <span className='text-gray-300 dark:text-slate-600'>/</span>
                    <span>{t.blogArticles.categoryMap[article.category] ?? article.category}</span>
                  </span>
                  <div className='w-8 h-8 rounded-lg bg-gray-950/2.5 dark:bg-white/4 border border-gray-950/8 dark:border-white/10 flex items-center justify-center shrink-0'>
                    <MyIcon tag={article.styleName} customClass='w-5 h-5' />
                  </div>
                </div>

                <div className='grow flex flex-col items-start mb-4'>
                  <h3 className='w-full text-base sm:text-lg font-semibold tracking-tight text-gray-950 dark:text-white mb-2 line-clamp-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors'>
                    {article.title}
                  </h3>
                  <p className='text-gray-600 dark:text-slate-400 text-sm leading-relaxed line-clamp-2 w-full'>{article.description}</p>
                </div>

                <div className='mt-auto pt-3 border-t border-gray-950/6 dark:border-white/8 w-full flex justify-between items-center'>
                  <span className='font-mono text-xs text-gray-400 dark:text-slate-500 tabular-nums'>{formatDisplayDate(article.date)}</span>
                  <span className='inline-flex items-center text-gray-900 dark:text-slate-200 font-medium text-xs group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors'>
                    {t.blogArticles.readArticle}
                    <ArrowRightOutlined className='ml-1.5 text-[10px] transform group-hover:translate-x-0.5 transition-transform' />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Expand / Collapse Toggle */}
        {filteredArticles.length > 6 && (
          <div className='mt-8 flex justify-center'>
            <Button onClick={() => setShowAll((prev) => !prev)}>
              {showAll ? t.blogArticles.showLess : `${t.blogArticles.viewAllPrefix}${filteredArticles.length}${t.blogArticles.viewAllSuffix}`}
            </Button>
          </div>
        )}
      </div>
    </Section>
  )
}
