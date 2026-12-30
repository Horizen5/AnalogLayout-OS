import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const MODULE_DIRS = [
  ['01_Virtuoso_Operations', '01 · Virtuoso 操作体系', '01 · Virtuoso Operations'],
  ['02_Project_And_Version_Management', '02 · 项目与版本管理', '02 · Project & Versioning'],
  ['03_Linux_Workflow', '03 · Linux 工作流', '03 · Linux Workflow'],
  ['04_Layout_Optimization', '04 · 版图优化与匹配', '04 · Layout & Matching'],
  ['05_Routing_System', '05 · 布线系统', '05 · Routing System'],
  ['06_Power_And_High_Current', '06 · 电源与高电流', '06 · Power & High Current'],
  ['07_Physical_Verification', '07 · 物理验证 (DRC/LVS)', '07 · Physical Verification'],
  ['08_SKILL_And_AI_Automation', '08 · SKILL 与自动化', '08 · SKILL & Automation'],
  ['09_PDK_And_Technology', '09 · PDK 与工艺', '09 · PDK & Process'],
  ['10_AI_Knowledge_Assistant', '10 · AI 知识助手', '10 · AI Assistant'],
  ['11_Project_Logs', '11 · 项目实战日志', '11 · Project Logs'],
  ['12_Learning_Backlog', '12 · 学习与待办清单', '12 · Learning Backlog'],
  ['13_TOP_Integration', '13 · 芯片级顶层集成', '13 · Top-Level Integration'],
]

function buildRewrites() {
  const map = {
    'docs/home.md': 'index.md',
    'INDEX.md': 'catalog.md',
    'README.md': 'about.md',
    'en/docs/home.md': 'en/index.md',
    'en/INDEX.md': 'en/catalog.md',
    'en/README.md': 'en/about.md',
  }
  for (const [dir] of MODULE_DIRS) {
    if (fs.existsSync(path.join(ROOT, dir, 'README.md'))) {
      map[`${dir}/README.md`] = `${dir}/index.md`
    }
    if (fs.existsSync(path.join(ROOT, 'en', dir, 'README.md'))) {
      map[`en/${dir}/README.md`] = `en/${dir}/index.md`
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

function buildSidebar(isEn = false) {
  const baseRoot = isEn ? path.join(ROOT, 'en') : ROOT
  const pfx = isEn ? '/en' : ''

  const groups = [
    {
      text: isEn ? 'Overview & Index' : '总览与索引',
      collapsed: false,
      items: [
        { text: isEn ? 'Master Index (INDEX)' : '知识总索引 (INDEX)', link: `${pfx}/catalog` },
        { text: isEn ? 'Case Index (CASES)' : '实战案例索引 (CASES)', link: `${pfx}/CASES` },
        { text: isEn ? 'Glossary (TERMS)' : '中英文术语表 (GLOSSARY)', link: `${pfx}/GLOSSARY` },
        { text: isEn ? 'Roadmap (L0 → L5)' : '能力成长路线 (ROADMAP)', link: `${pfx}/ROADMAP` },
        { text: isEn ? 'Open Questions' : '待确认问题账本', link: `${pfx}/OPEN_QUESTIONS` },
        { text: isEn ? 'About & Conventions' : '项目定位与规范 (README)', link: `${pfx}/about` },
        { text: isEn ? 'Entry Template' : '条目编写模板', link: `${pfx}/docs/KNOWLEDGE_TEMPLATE` },
      ],
    },
  ]

  const casesItems = collectMarkdown(path.join(baseRoot, 'cases'), `${pfx}/cases`)
  if (casesItems.length) {
    groups.push({
      text: isEn ? 'Case Studies (cases)' : '实战案例详情 (cases)',
      collapsed: false,
      items: casesItems,
    })
  }

  for (const [dir, zhLabel, enLabel] of MODULE_DIRS) {
    const dirAbs = path.join(baseRoot, dir)
    if (!fs.existsSync(dirAbs)) continue
    const subItems = []
    if (fs.existsSync(path.join(dirAbs, 'README.md'))) {
      subItems.push({ text: isEn ? 'Module Overview' : '模块概览', link: `${pfx}/${dir}/` })
    }
    subItems.push(...collectMarkdown(dirAbs, `${pfx}/${dir}`))
    if (subItems.length) {
      groups.push({
        text: isEn ? enLabel : zhLabel,
        collapsed: subItems.length <= 1,
        items: subItems,
      })
    }
  }

  return groups
}

export default defineConfig({
  title: 'AnalogLayout OS',
  base: '/AnalogLayout-OS/',
  srcDir: '.',
  srcExclude: [
    '**/node_modules/**',
    'NIGHTLY_REPORT.md',
    'CONTRIBUTING.md',
    '11_Project_Logs/_TEMPLATE/**',
    'en/NIGHTLY_REPORT.md',
    'en/CONTRIBUTING.md',
    'en/11_Project_Logs/_TEMPLATE/**',
  ],
  rewrites: buildRewrites(),
  cleanUrls: true,
  ignoreDeadLinks: true,
  lastUpdated: true,

  markdown: {
    languageAlias: {
      skill: 'lisp',
      conf: 'ini',
      csh: 'bash',
    },
  },

  locales: {
    root: {
      label: '中',
      lang: 'zh-CN',
      description: '模拟 IC 版图工程笔记与文档 — Virtuoso / Calibre / 匹配与隔离 / 案例库',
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
        sidebar: buildSidebar(false),
        outline: { level: [2, 3], label: '本页目录' },
        docFooter: { prev: '上一篇', next: '下一篇' },
        sidebarMenuLabel: '目录菜单',
        returnToTopLabel: '回到顶部',
        darkModeSwitchLabel: '外观主题',
        lastUpdated: { text: '最后更新于' },
        footer: {
          message: '基于 CC BY 4.0 协议开源 · 已做工艺与厂商信息脱敏处理',
          copyright: 'AnalogLayout OS',
        },
      },
    },
    en: {
      label: 'EN',
      lang: 'en',
      link: '/en/',
      description: 'Analog IC Layout Notes & Documentation — Virtuoso / Calibre / Matching & Isolation / Cases',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Index', link: '/en/catalog' },
          {
            text: 'Core Topics',
            items: [
              { text: '01 · Virtuoso Operations', link: '/en/01_Virtuoso_Operations/' },
              { text: '04 · Matching & Isolation', link: '/en/04_Layout_Optimization/' },
              { text: '05 · Routing System', link: '/en/05_Routing_System/' },
              { text: '07 · Verification (DRC/LVS)', link: '/en/07_Physical_Verification/' },
              { text: '13 · Top Integration', link: '/en/13_TOP_Integration/' },
            ],
          },
          { text: 'Cases', link: '/en/CASES' },
          {
            text: 'Reference',
            items: [
              { text: 'Glossary', link: '/en/GLOSSARY' },
              { text: 'Roadmap L0->L5', link: '/en/ROADMAP' },
              { text: 'Open Questions', link: '/en/OPEN_QUESTIONS' },
              { text: 'Project README', link: '/en/about' },
            ],
          },
        ],
        sidebar: buildSidebar(true),
        outline: { level: [2, 3], label: 'On this page' },
        docFooter: { prev: 'Previous page', next: 'Next page' },
        sidebarMenuLabel: 'Menu',
        returnToTopLabel: 'Back to top',
        darkModeSwitchLabel: 'Appearance',
        lastUpdated: { text: 'Last updated' },
        footer: {
          message: 'Licensed under CC BY 4.0 · Sanitized of foundry & vendor confidential data',
          copyright: 'AnalogLayout OS',
        },
      },
    },
  },

  themeConfig: {
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到相关条目',
            resetButtonTitle: '清空搜索',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
        locales: {
          en: {
            translations: {
              button: { buttonText: 'Search Docs', buttonAriaLabel: 'Search Docs' },
              modal: {
                noResultsText: 'No results found',
                resetButtonTitle: 'Reset search',
                footer: { selectText: 'Select', navigateText: 'Navigate', closeText: 'Close' },
              },
            },
          },
        },
      },
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Horizen5/AnalogLayout-OS' },
    ],
  },
})
