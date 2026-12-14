import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const MODULE_DIRS = [
  ['01_Virtuoso_Operations', '01 · Virtuoso 操作体系'],
  ['02_Project_And_Version_Management', '02 · 项目与版本管理'],
  ['03_Linux_Workflow', '03 · Linux 工作流'],
  ['04_Layout_Optimization', '04 · 版图优化与匹配'],
  ['05_Routing_System', '05 · 布线系统'],
  ['06_Power_And_High_Current', '06 · 电源与高电流'],
  ['07_Physical_Verification', '07 · 物理验证 (DRC/LVS)'],
  ['08_SKILL_And_AI_Automation', '08 · SKILL 与自动化'],
  ['09_PDK_And_Technology', '09 · PDK 与工艺'],
  ['10_AI_Knowledge_Assistant', '10 · AI 知识助手'],
  ['11_Project_Logs', '11 · 项目实战日志'],
  ['12_Learning_Backlog', '12 · 学习与待办清单'],
  ['13_TOP_Integration', '13 · 芯片级顶层集成'],
]

function buildRewrites() {
  const map = {
    'docs/home.md': 'index.md',
    'INDEX.md': 'catalog.md',
    'README.md': 'about.md',
  }
  for (const [dir] of MODULE_DIRS) {
    if (fs.existsSync(path.join(ROOT, dir, 'README.md'))) {
      map[`${dir}/README.md`] = `${dir}/index.md`
    }
  }
  return map
}

function readTitle(filePath, fallback) {
  try {
    const raw = fs.readFileSync(filePath, 'utf-8')
    const m = raw.match(/^#\s+(.+)$/m)
    if (m) {
      return m[1].replace(/[`*_]/g, '').trim()
    }
  } catch {}
  return fallback
}

function collectMarkdown(dirAbs, urlPrefix) {
  const items = []
  if (!fs.existsSync(dirAbs)) return items
  const entries = fs.readdirSync(dirAbs, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))
  for (const ent of entries) {
    if (ent.name.startsWith('.') || ent.name === '_TEMPLATE') continue
    const full = path.join(dirAbs, ent.name)
    if (ent.isDirectory()) {
      items.push(...collectMarkdown(full, `${urlPrefix}/${ent.name}`))
    } else if (ent.isFile() && ent.name.endsWith('.md') && ent.name !== 'README.md') {
      const slug = ent.name.slice(0, -3)
      items.push({
        text: readTitle(full, slug),
        link: `${urlPrefix}/${slug}`,
      })
    }
  }
  return items
}

function buildSidebar() {
  const groups = [
    {
      text: '总览与索引',
      collapsed: false,
      items: [
        { text: '知识总索引 (INDEX)', link: '/catalog' },
        { text: '实战案例索引 (CASES)', link: '/CASES' },
        { text: '中英文术语表 (GLOSSARY)', link: '/GLOSSARY' },
        { text: '能力成长路线 (ROADMAP)', link: '/ROADMAP' },
        { text: '待确认问题账本', link: '/OPEN_QUESTIONS' },
        { text: '项目定位与规范 (README)', link: '/about' },
        { text: '条目编写模板', link: '/docs/KNOWLEDGE_TEMPLATE' },
      ],
    },
  ]

  const casesItems = collectMarkdown(path.join(ROOT, 'cases'), '/cases')
  if (casesItems.length) {
    groups.push({
      text: '实战案例详情 (cases)',
      collapsed: false,
      items: casesItems,
    })
  }

  for (const [dir, label] of MODULE_DIRS) {
    const dirAbs = path.join(ROOT, dir)
    if (!fs.existsSync(dirAbs)) continue
    const subItems = []
    if (fs.existsSync(path.join(dirAbs, 'README.md'))) {
      subItems.push({ text: '模块概览', link: `/${dir}/` })
    }
    subItems.push(...collectMarkdown(dirAbs, `/${dir}`))
    if (subItems.length) {
      groups.push({
        text: label,
        collapsed: subItems.length <= 1,
        items: subItems,
      })
    }
  }

  return groups
}

export default defineConfig({
  lang: 'zh-CN',
  title: 'AnalogLayout OS',
  description: '模拟 IC 版图工程知识百科 — Virtuoso / Calibre / 匹配与隔离 / 案例库',
  base: '/AnalogLayout-OS/',
  srcDir: '.',
  srcExclude: [
    '**/node_modules/**',
    'NIGHTLY_REPORT.md',
    'CONTRIBUTING.md',
    '11_Project_Logs/_TEMPLATE/**',
  ],
  rewrites: buildRewrites(),
  cleanUrls: true,
  ignoreDeadLinks: true,
  lastUpdated: true,

  markdown: {
    languageAlias: {
      skill: 'lisp',
    },
  },

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '知识索引', link: '/catalog' },
      {
        text: '核心专题',
        items: [
          { text: '01 · Virtuoso 操作', link: '/01_Virtuoso_Operations/' },
          { text: '04 · 匹配与隔离优化', link: '/04_Layout_Optimization/' },
          { text: '05 · 布线系统', link: '/05_Routing_System/' },
          { text: '07 · 物理验证 (DRC/LVS)', link: '/07_Physical_Verification/' },
          { text: '13 · 芯片顶层集成', link: '/13_TOP_Integration/' },
        ],
      },
      { text: '案例库', link: '/CASES' },
      {
        text: '工具与词典',
        items: [
          { text: '中英文术语表', link: '/GLOSSARY' },
          { text: '成长路线 L0->L5', link: '/ROADMAP' },
          { text: '待确认问题清单', link: '/OPEN_QUESTIONS' },
          { text: '项目规范 README', link: '/about' },
        ],
      },
    ],

    sidebar: buildSidebar(),

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索百科', buttonAriaLabel: '搜索百科' },
          modal: {
            noResultsText: '没有找到相关条目',
            resetButtonTitle: '清空搜索',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },

    outline: {
      level: [2, 3],
      label: '本页目录',
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },

    sidebarMenuLabel: '目录菜单',
    returnToTopLabel: '回到顶部',
    darkModeSwitchLabel: '外观主题',

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Horizen5/AnalogLayout-OS' },
    ],

    footer: {
      message: '基于 CC BY 4.0 协议开源 · 已做工艺与厂商信息脱敏处理',
      copyright: 'AnalogLayout OS',
    },
  },
})