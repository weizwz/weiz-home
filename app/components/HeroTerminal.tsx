import { useState } from 'react'
import { CheckOutlined, CopyOutlined, ExportOutlined } from '@ant-design/icons'
import { config } from '../config'
import { useI18n } from './I18nProvider'

type TabKey = 'profile' | 'stack' | 'links'

interface TabItem {
  key: TabKey
  label: string
  copyText: string
}

export function HeroTerminal() {
  const { t } = useI18n()
  const [activeTab, setActiveTab] = useState<TabKey>('profile')
  const [copied, setCopied] = useState(false)

  const tabs: TabItem[] = [
    {
      key: 'profile',
      label: 'profile.ts',
      copyText: `export const developer = {
  name: "weizwz",
  role: "Full-Stack Developer",
  focus: ["Web Architecture", "UI Engineering", "DX"],
  motto: "${t.hero.terminal.motto}",
  blog: "${config.blog.url}",
}`,
    },
    {
      key: 'stack',
      label: 'stack.json',
      copyText: `{
  "frontend": ["React 19", "Vue 3", "Next.js", "Tailwind v4"],
  "ui": ["Ant Design 6", "Iconify"],
  "backend": ["Node.js", "TypeScript", "Cloudflare Workers"],
  "status": "Open to interesting ideas"
}`,
    },
    {
      key: 'links',
      label: 'links.sh',
      copyText: `# Quick access
open ${config.blog.url}          ${t.hero.terminal.noteComment}
open https://cover.weizwz.com    # ThisCover
open ${config.social.github}     # GitHub`,
    },
  ]

  const currentTab = tabs.find((tab) => tab.key === activeTab) ?? tabs[0]

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentTab.copyText)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard permission errors
    }
  }

  return (
    <div className='relative p-1.5 rounded-2xl bg-gray-950/[0.04] dark:bg-white/[0.05] border border-gray-950/10 dark:border-white/12 shadow-xl shadow-gray-950/8 dark:shadow-blue-950/30'>
      {/* Terminal Window (Always High-Contrast Dark Surface) */}
      <div className='rounded-xl overflow-hidden bg-[#0b1120] border border-slate-800/90 text-slate-200'>
        {/* Top Bar: Window Dots + File Tabs + Copy */}
        <div className='flex items-center justify-between px-3.5 py-2.5 bg-[#0f172a] border-b border-slate-800/90 gap-2'>
          <div className='flex items-center gap-3 min-w-0'>
            <div className='flex items-center gap-1.5 shrink-0'>
              <span className='w-2.5 h-2.5 rounded-full bg-rose-400/85' />
              <span className='w-2.5 h-2.5 rounded-full bg-amber-400/85' />
              <span className='w-2.5 h-2.5 rounded-full bg-emerald-400/85' />
            </div>

            <div className='flex items-center gap-1 overflow-x-auto no-scrollbar' role='tablist' aria-label={t.hero.terminal.tabListLabel}>
              {tabs.map((tab) => {
                const isActive = tab.key === activeTab
                return (
                  <button
                    key={tab.key}
                    type='button'
                    role='tab'
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-2.5 py-1 rounded-md font-mono text-xs transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-blue-500/15 text-blue-300 border border-blue-400/30'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          <button
            type='button'
            onClick={handleCopy}
            aria-label={t.hero.terminal.copyCode}
            className='inline-flex items-center gap-1.5 px-2 py-1 rounded-md font-mono text-[11px] text-slate-400 hover:text-white hover:bg-white/8 transition-colors cursor-pointer shrink-0'
          >
            {copied ? (
              <>
                <CheckOutlined className='text-emerald-400' />
                <span className='text-emerald-400 hidden sm:inline'>Copied</span>
              </>
            ) : (
              <>
                <CopyOutlined />
                <span className='hidden sm:inline'>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Code Body */}
        <div
          key={activeTab}
          className='p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto animate-hero-enter'
          style={{ animationDuration: '200ms' }}
        >
          {activeTab === 'profile' && (
            <div className='space-y-0.5 min-w-[340px]'>
              <Line num={1}>
                <span className='text-purple-400'>export const</span>{' '}
                <span className='text-sky-300'>developer</span>{' '}
                <span className='text-slate-400'>= {'{'}</span>
              </Line>
              <Line num={2}>
                <span className='pl-4 text-slate-300'>name:</span>{' '}
                <span className='text-emerald-300'>&quot;weizwz&quot;</span>
                <span className='text-slate-500'>,</span>
              </Line>
              <Line num={3}>
                <span className='pl-4 text-slate-300'>role:</span>{' '}
                <span className='text-emerald-300'>&quot;Full-Stack Developer&quot;</span>
                <span className='text-slate-500'>,</span>
              </Line>
              <Line num={4}>
                <span className='pl-4 text-slate-300'>focus:</span>{' '}
                <span className='text-slate-400'>[</span>
                <span className='text-amber-300'>&quot;Architecture&quot;</span>
                <span className='text-slate-500'>, </span>
                <span className='text-amber-300'>&quot;UI Craft&quot;</span>
                <span className='text-slate-500'>, </span>
                <span className='text-amber-300'>&quot;DX&quot;</span>
                <span className='text-slate-400'>]</span>
                <span className='text-slate-500'>,</span>
              </Line>
              <Line num={5}>
                <span className='pl-4 text-slate-300'>blog:</span>{' '}
                <a
                  href={config.blog.url}
                  target='_blank'
                  rel='noreferrer'
                  className='text-blue-400 hover:text-blue-300 underline decoration-blue-400/40 underline-offset-4 inline-flex items-center gap-1'
                >
                  &quot;{config.blog.url}&quot;
                  <ExportOutlined className='text-[10px]' />
                </a>
                <span className='text-slate-500'>,</span>
              </Line>
              <Line num={6}>
                <span className='pl-4 text-slate-300'>status:</span>{' '}
                <span className='inline-flex items-center gap-1.5 text-emerald-400'>
                  <span className='w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block' />
                  &quot;Building &amp; Sharing&quot;
                </span>
              </Line>
              <Line num={7}>
                <span className='text-slate-400'>{'}'}</span>
              </Line>
            </div>
          )}

          {activeTab === 'stack' && (
            <div className='space-y-0.5 min-w-[340px]'>
              <Line num={1}>
                <span className='text-slate-400'>{'{'}</span>
              </Line>
              <Line num={2}>
                <span className='pl-4 text-sky-300'>&quot;frontend&quot;</span>
                <span className='text-slate-400'>: [</span>
                <span className='text-emerald-300'>&quot;React 19&quot;</span>
                <span className='text-slate-500'>, </span>
                <span className='text-emerald-300'>&quot;Vue 3&quot;</span>
                <span className='text-slate-500'>, </span>
                <span className='text-emerald-300'>&quot;Next.js&quot;</span>
                <span className='text-slate-400'>],</span>
              </Line>
              <Line num={3}>
                <span className='pl-4 text-sky-300'>&quot;styling&quot;</span>
                <span className='text-slate-400'>: [</span>
                <span className='text-emerald-300'>&quot;Tailwind CSS v4&quot;</span>
                <span className='text-slate-500'>, </span>
                <span className='text-emerald-300'>&quot;Ant Design 6&quot;</span>
                <span className='text-slate-400'>],</span>
              </Line>
              <Line num={4}>
                <span className='pl-4 text-sky-300'>&quot;runtime&quot;</span>
                <span className='text-slate-400'>: [</span>
                <span className='text-amber-300'>&quot;Node.js&quot;</span>
                <span className='text-slate-500'>, </span>
                <span className='text-amber-300'>&quot;TypeScript&quot;</span>
                <span className='text-slate-400'>],</span>
              </Line>
              <Line num={5}>
                <span className='pl-4 text-sky-300'>&quot;edge&quot;</span>
                <span className='text-slate-400'>: [</span>
                <span className='text-purple-300'>&quot;Cloudflare Pages&quot;</span>
                <span className='text-slate-500'>, </span>
                <span className='text-purple-300'>&quot;Vercel&quot;</span>
                <span className='text-slate-400'>]</span>
              </Line>
              <Line num={6}>
                <span className='text-slate-400'>{'}'}</span>
              </Line>
            </div>
          )}

          {activeTab === 'links' && (
            <div className='space-y-1 min-w-[340px]'>
              <Line num={1}>
                <span className='text-slate-500'>{t.hero.terminal.linksComment}</span>
              </Line>
              <Line num={2}>
                <span className='text-emerald-400'>$</span>{' '}
                <span className='text-slate-300'>open</span>{' '}
                <a
                  href={config.blog.url}
                  target='_blank'
                  rel='noreferrer'
                  className='text-blue-400 hover:text-blue-300 underline decoration-blue-400/40 underline-offset-4 inline-flex items-center gap-1'
                >
                  note.weizwz.com
                  <ExportOutlined className='text-[10px]' />
                </a>
                <span className='text-slate-500 ml-2'>{t.hero.terminal.noteComment}</span>
              </Line>
              <Line num={3}>
                <span className='text-emerald-400'>$</span>{' '}
                <span className='text-slate-300'>open</span>{' '}
                <a
                  href='https://cover.weizwz.com/'
                  target='_blank'
                  rel='noreferrer'
                  className='text-blue-400 hover:text-blue-300 underline decoration-blue-400/40 underline-offset-4 inline-flex items-center gap-1'
                >
                  cover.weizwz.com
                  <ExportOutlined className='text-[10px]' />
                </a>
                <span className='text-slate-500 ml-2'># ThisCover</span>
              </Line>
              <Line num={4}>
                <span className='text-emerald-400'>$</span>{' '}
                <span className='text-slate-300'>open</span>{' '}
                <a
                  href={config.social.github}
                  target='_blank'
                  rel='noreferrer'
                  className='text-blue-400 hover:text-blue-300 underline decoration-blue-400/40 underline-offset-4 inline-flex items-center gap-1'
                >
                  github.com/weizwz
                  <ExportOutlined className='text-[10px]' />
                </a>
                <span className='text-slate-500 ml-2'># GitHub</span>
              </Line>
              <Line num={5}>
                <span className='text-emerald-400'>$</span>{' '}
                <span className='text-slate-300'>mail</span>{' '}
                <a
                  href={config.social.email}
                  className='text-sky-300 hover:text-sky-200 underline decoration-sky-400/40 underline-offset-4'
                >
                  weizwz@foxmail.com
                </a>
              </Line>
            </div>
          )}
        </div>

        {/* Bottom Status Strip */}
        <div className='px-4 py-2 bg-[#0f172a]/80 border-t border-slate-800/90 flex items-center justify-between font-mono text-[11px] text-slate-400'>
          <span className='inline-flex items-center gap-1.5'>
            <span className='w-1.5 h-1.5 rounded-full bg-blue-400' />
            UTF-8 · TypeScript
          </span>
          <span>weiz-home v3.0</span>
        </div>
      </div>
    </div>
  )
}

function Line({ num, children }: { num: number; children: React.ReactNode }) {
  return (
    <div className='flex items-baseline gap-4 hover:bg-white/[0.03] px-1 rounded'>
      <span className='w-4 text-right select-none text-slate-600 shrink-0'>{num}</span>
      <span className='whitespace-pre'>{children}</span>
    </div>
  )
}
