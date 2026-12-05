export interface IconConfig {
  icon?: string
  color?: string
  class?: string
  url?: string // 支持在线 SVG URL
}

export const iconMap: Record<string, IconConfig> = {
  // Common
  right: { icon: 'mdi:arrow-right' },
  left: { icon: 'lucide:chevron-left' },
  prev: { icon: 'lucide:chevron-left' },
  next: { icon: 'lucide:chevron-right' },
  random: { icon: 'mdi:shuffle' },
  post: { icon: 'mdi:file-document' },
  count: { icon: 'ri:bar-chart-line' },
  plane: { icon: 'pepicons-print:paper-plane' },
  date: { icon: 'mdi:calendar' },
  rss: { icon: 'mdi:rss' },

  // Social
  home: { icon: 'pepicons-pop:house-circle-filled' },
  github1: { icon: 'simple-icons:github' },
  gitee: { icon: 'simple-icons:gitee' },
  cnblog: { icon: 'streamline:rss-square-solid' },

  // Tags
  ai: { icon: 'ri:ai', color: '#9200ff' },
  app: { icon: 'carbon:app', color: '#2085f6', class: 'scale-125 right-0' },
  应用: { icon: 'carbon:app', color: '#2085f6', class: 'scale-125 right-0' },
  apple: { icon: 'ri:apple-fill', color: '#61748d' },
  browser: { icon: 'famicons:logo-chrome', color: '#1f73e8' },
  浏览器: { icon: 'famicons:logo-chrome', color: '#1f73e8' },
  cloudflare: { icon: 'logos:cloudflare-icon', color: '#f38021' },
  chart: { icon: 'solar:chart-bold', color: '#f72c5b' },
  图表: { icon: 'solar:chart-bold', color: '#f72c5b' },
  command: { icon: 'mdi:console', color: '#4a4a4a' },
  css: { icon: 'fa6-brands:css', color: '#7e57c2' },
  design: { icon: 'fluent:design-ideas-24-filled', color: '#f45729' },
  设计: { icon: 'fluent:design-ideas-24-filled', color: '#f45729' },
  element: { icon: 'logos:element', color: '#409eff' },
  font: { icon: 'file-icons:font-outline', color: '#ff5252' },
  字体: { icon: 'file-icons:font-outline', color: '#ff5252' },
  git: { icon: 'material-icon-theme:git', color: '#f54d28' },
  github: { icon: 'formkit:github' },
  hexo: { icon: 'simple-icons:hexo', color: '#0e83cd' },
  http: { icon: 'carbon:http', color: '#0f93e9', class: 'scale-125 right-0' },
  icon: { icon: 'material-symbols:shapes-outline', color: '#F45729' },
  图标: { icon: 'material-symbols:shapes-outline', color: '#F45729' },
  image: { icon: 'ep:picture-filled', color: '#1aaeff' },
  图片: { icon: 'ep:picture-filled', color: '#1aaeff' },
  javascript: { icon: 'ion:logo-javascript', color: '#f0b100' },
  js: { icon: 'ion:logo-javascript', color: '#f0b100' },
  macos: { icon: 'ri:apple-fill', color: '#61748d' },
  markdown: { icon: 'simple-icons:markdown', color: '#444444' },
  nextjs: { icon: 'simple-icons:nextdotjs' },
  'next.js': { icon: 'simple-icons:nextdotjs' },
  nginx: { icon: 'material-icon-theme:nginx', color: '#43a047' },
  node: { icon: 'devicon:nodejs', color: '#3f873f' },
  nodejs: { icon: 'devicon:nodejs', color: '#3f873f' },
  npm: { icon: 'file-icons:npm', color: '#c12126' },
  obsidian: { icon: 'simple-icons:obsidian', color: '#a88bfa' },
  oppo: { icon: 'thesvg:oppo', color: '#1d8348', class: 'scale-150 right-0' },
  pina: { icon: 'mdi:pine-tree', color: '#28dcaa' },
  pinia: { icon: 'logos:pinia', color: '#fed85c' },
  ps: { icon: 'icon-park-solid:adobe-photoshop', color: '#30a0f3' },
  python: { icon: 'logos:python', color: '#366e9e' },
  react: { icon: 'logos:react', color: '#00d8ff' },
  reactjs: { icon: 'logos:react', color: '#00d8ff' },
  router: { icon: 'iconmind:agent-router-duotone-regular', color: '#1b7ff9' },
  路由: { icon: 'iconmind:agent-router-duotone-regular', color: '#1b7ff9' },
  sass: { icon: 'logos:sass', color: '#cc6699' },
  skill: { icon: 'ix:ai-skill', color: '#9200ff' },
  ssr: { icon: 'iconoven:server-star-sharp', color: '#8a0194' },
  state: { icon: 'iconmind:state-machine-agent-duotone-regular', color: '#28dcaa' },
  状态管理: { icon: 'iconmind:state-machine-agent-duotone-regular', color: '#28dcaa' },
  svg: { icon: 'material-icon-theme:svg', color: '#ffb13b' },
  tailwind: { icon: 'logos:tailwindcss-icon', color: '#38bdf8' },
  tailwindcss: { icon: 'devicon:tailwindcss', color: '#38bdf8' },
  terminal: { icon: 'ion:terminal', color: '#4a4a4a' },
  终端: { icon: 'ion:terminal', color: '#4a4a4a' },
  terminology: { icon: 'boxicons:book-filled', color: '#61748d' },
  tencent: { icon: 'tdesign:logo-wechat-workdocs-filled', color: '#1f53d9' },
  术语: { icon: 'boxicons:book-bookmark-filled', color: '#61748d' },
  ts: { icon: 'logos:typescript-icon', color: '#3178c6' },
  typescript: { icon: 'vscode-icons:file-type-typescript-official', color: '#3178c6' },
  'uni-app': { url: 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/uni.png', color: '#2c9939' },
  vercel: { icon: 'ri:vercel-fill', color: '#000000' },
  vite: { icon: 'material-icon-theme:vite', color: '#646cff' },
  vitepress: { icon: 'simple-icons:vitepress', color: '#8875fe' },
  vscode: { icon: 'material-icon-theme:vscode', color: '#2196f3' },
  vue: { icon: 'logos:vue', color: '#41b883' },
  vuejs: { icon: 'logos:vue', color: '#41b883' },
  webpack: { icon: 'devicon:webpack', color: '#1b78c0' },
  website: { icon: 'mdi:web', color: '#51a2ff' },
  网站: { icon: 'mdi:web', color: '#51a2ff' },
  windows: { icon: 'uim:windows', color: '#14adef' },

  // Meta
  created: { icon: 'fluent:calendar-24-filled' },
  updated: { icon: 'iconamoon:clock-fill' },
  word: { icon: 'icon-park-solid:word' },
  user: { icon: 'mdi:user-circle' },
  link: { icon: 'material-symbols:screen-share-rounded' },
  copyright: { icon: 'boxicons:copyright-filled' },
  exclamation: { icon: 'mage:exclamation-circle-fill' },

  // Navigation
  backtop: { icon: 'fa:arrow-up' },
  comment: { icon: 'mdi:comment-text-multiple' }
}

export const defaultIcon: IconConfig = {
  icon: 'mdi:tag-outline'
}

export const normalizeTag = (tag?: string): string => {
  if (!tag) return ''
  return tag.toLocaleLowerCase().replace(/\./g, '')
}

export const getIconConfig = (tag?: string): IconConfig | undefined => {
  if (!tag) return undefined
  if (tag.includes(':')) return { icon: tag }
  const normalized = normalizeTag(tag)
  return normalized ? iconMap[normalized] : undefined
}

export const getIconOptions = (tag?: string): IconConfig => {
  return getIconConfig(tag) ?? defaultIcon
}
