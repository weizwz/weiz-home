import { useMemo, useState } from 'react'
import { Button } from 'antd'
import { ArrowRightOutlined } from '@ant-design/icons'
import type { Article } from '../types/article'
import { Section } from './common/Section'
import { Card } from './common/Card'
import MyIcon from './common/Icon'

interface BlogArticlesProps {
  title?: string
  subtitle?: string
  articles?: Article[]
}

export function BlogArticles({ title = '最新文章', subtitle = '分享技术、探索AI，一起漫游科技未来与生活百态', articles = [] }: BlogArticlesProps) {
  const [activeCategory, setActiveCategory] = useState<string>('全部')
  const [showAll, setShowAll] = useState(false)

  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    articles.forEach((a) => {
      counts.set(a.category, (counts.get(a.category) ?? 0) + 1)
    })
    return [{ name: '全部', count: articles.length }, ...Array.from(counts.entries()).map(([name, count]) => ({ name, count }))]
  }, [articles])

  const filteredArticles = useMemo(() => {
    if (activeCategory === '全部') return articles
    return articles.filter((a) => a.category === activeCategory)
  }, [articles, activeCategory])

  const visibleArticles = showAll ? filteredArticles : filteredArticles.slice(0, 6)

  if (articles.length === 0) {
    return null
  }

  const getTagStyle = (category: string) => {
    switch (category) {
      case '资源':
        return 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-500/20'
      case '技术':
        return 'bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-200/70 dark:border-blue-500/20'
      case '博客':
        return 'bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-200/70 dark:border-purple-500/20'
      default:
        return 'bg-gray-100 dark:bg-white/[0.06] text-gray-600 dark:text-slate-300 border-gray-200/70 dark:border-white/10'
    }
  }

  return (
    <Section id='article' className='bg-white dark:bg-gray-950 relative overflow-hidden' maxWidth='max-w-7xl'>
      <div className='relative z-10'>
        {/* Header + Category Filter Pills */}
        <div className='flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6'>
          <div>
            <span className='font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400'>02 / Latest Articles</span>
            <h2 className='text-3xl md:text-4xl font-bold tracking-tight text-gray-950 dark:text-white mt-2'>{title}</h2>
            <p className='text-gray-600 dark:text-slate-400 mt-2'>{subtitle}</p>
          </div>

          {/* Filter Tabs (tools.weizwz.com style with count badge) */}
          <div className='flex flex-wrap items-center gap-2'>
            {categories.map((cat) => {
              const active = cat.name === activeCategory
              return (
                <button
                  key={cat.name}
                  type='button'
                  onClick={() => {
                    setActiveCategory(cat.name)
                    setShowAll(false)
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                    active
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-white dark:bg-gray-900/70 text-gray-600 dark:text-slate-300 border-gray-950/10 dark:border-white/10 hover:border-blue-500/40'
                  }`}>
                  <span>{cat.name}</span>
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

        {/* 3-Column Engineering Index Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {visibleArticles.map((article) => (
            <a key={article.id} href={article.link} target='_blank' rel='noreferrer' className='block group h-full'>
              <Card className='h-full p-6 flex flex-col text-left'>
                <div className='flex justify-between items-center mb-5'>
                  <span className={`px-2.5 py-0.5 rounded-md border text-xs font-medium ${getTagStyle(article.category)}`}>{article.category}</span>
                  <MyIcon tag={article.styleName} customClass='w-8 h-8' />
                </div>

                <div className='grow flex flex-col items-start mb-6'>
                  <h3 className='w-full text-lg font-semibold text-gray-950 dark:text-white mb-2.5 line-clamp-1 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors'>
                    {article.title}
                  </h3>
                  <p className='text-gray-600 dark:text-slate-400 text-sm leading-relaxed line-clamp-3 w-full'>{article.description}</p>
                </div>

                <div className='mt-auto pt-4 border-t border-gray-950/6 dark:border-white/8 w-full flex justify-between items-center'>
                  <span className='font-mono text-xs text-gray-400 dark:text-slate-500'>{article.date}</span>
                  <span className='inline-flex items-center text-gray-900 dark:text-slate-200 font-medium text-xs group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors'>
                    阅读文章
                    <ArrowRightOutlined className='ml-1.5 text-[10px] transform group-hover:translate-x-0.5 transition-transform' />
                  </span>
                </div>
              </Card>
            </a>
          ))}
        </div>

        {/* Expand / Collapse Toggle */}
        {filteredArticles.length > 6 && (
          <div className='mt-8 flex justify-center'>
            <Button onClick={() => setShowAll((prev) => !prev)}>{showAll ? '收起部分文章' : `查看全部 ${filteredArticles.length} 篇文章`}</Button>
          </div>
        )}
      </div>
    </Section>
  )
}
