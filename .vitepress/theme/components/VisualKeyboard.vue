<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useData } from 'vitepress'
import { BK_FULL_MAP } from '../data/bkFullMap.js'

const { lang } = useData()
const isEn = computed(() => (lang.value || '').startsWith('en'))

const ctx = ref('Layout')
const mod = ref('none')
const selectedKey = ref('S')
const isFullscreen = ref(false)
const customMap = ref(null)
const customFileName = ref('')
const copied = ref(false)
const fileInput = ref(null)

const activeMap = computed(() => customMap.value || BK_FULL_MAP)

const CONTEXTS = [
  { id: 'Layout', label: 'Layout', zh: '版图' },
  { id: 'Schematics', label: 'Schematics', zh: '原理图' },
  { id: 'Symbol', label: 'Symbol', zh: '符号' },
  { id: 'Palette', label: 'Palette', zh: '图层面板' },
  { id: 'vivaGraph', label: 'ViVA', zh: '波形' },
]

const MODS = [
  { id: 'none', zh: '无修饰', en: 'Base' },
  { id: 'shift', zh: 'Shift', en: 'Shift' },
  { id: 'ctrl', zh: 'Ctrl', en: 'Ctrl' },
  { id: 'cs', zh: 'Ctrl+Shift', en: 'Ctrl+Shift' },
]

// Physical keyboard layout rows
const KB_ROWS = [
  [
    { id: 'ESC', disp: 'Esc', w: 1 },
    { id: 'F1', disp: 'F1', w: 1 }, { id: 'F2', disp: 'F2', w: 1 }, { id: 'F3', disp: 'F3', w: 1 }, { id: 'F4', disp: 'F4', w: 1 },
    { id: 'F5', disp: 'F5', w: 1 }, { id: 'F6', disp: 'F6', w: 1 }, { id: 'F7', disp: 'F7', w: 1 }, { id: 'F8', disp: 'F8', w: 1 },
    { id: 'F9', disp: 'F9', w: 1 }, { id: 'F10', disp: 'F10', w: 1 }, { id: 'F11', disp: 'F11', w: 1 }, { id: 'F12', disp: 'F12', w: 1 },
    { id: 'DELETE', disp: 'Del', w: 1.25 },
  ],
  [
    { id: '`', disp: '`', w: 1 },
    { id: '1', disp: '1', w: 1 }, { id: '2', disp: '2', w: 1 }, { id: '3', disp: '3', w: 1 }, { id: '4', disp: '4', w: 1 },
    { id: '5', disp: '5', w: 1 }, { id: '6', disp: '6', w: 1 }, { id: '7', disp: '7', w: 1 }, { id: '8', disp: '8', w: 1 },
    { id: '9', disp: '9', w: 1 }, { id: '0', disp: '0', w: 1 }, { id: '-', disp: '-', w: 1 }, { id: '=', disp: '=', w: 1 },
    { id: 'BACKSPACE', disp: '⌫', w: 1.75 },
  ],
  [
    { id: 'TAB', disp: 'Tab', w: 1.45 },
    { id: 'Q', disp: 'Q', w: 1 }, { id: 'W', disp: 'W', w: 1 }, { id: 'E', disp: 'E', w: 1 }, { id: 'R', disp: 'R', w: 1 },
    { id: 'T', disp: 'T', w: 1 }, { id: 'Y', disp: 'Y', w: 1 }, { id: 'U', disp: 'U', w: 1 }, { id: 'I', disp: 'I', w: 1 },
    { id: 'O', disp: 'O', w: 1 }, { id: 'P', disp: 'P', w: 1 }, { id: '[', disp: '[', w: 1 }, { id: ']', disp: ']', w: 1 },
    { id: '\\', disp: '\\', w: 1.3 },
  ],
  [
    { id: 'CAPS', disp: 'Caps', w: 1.75, passive: true },
    { id: 'A', disp: 'A', w: 1 }, { id: 'S', disp: 'S', w: 1 }, { id: 'D', disp: 'D', w: 1 }, { id: 'F', disp: 'F', w: 1 },
    { id: 'G', disp: 'G', w: 1 }, { id: 'H', disp: 'H', w: 1 }, { id: 'J', disp: 'J', w: 1 }, { id: 'K', disp: 'K', w: 1 },
    { id: 'L', disp: 'L', w: 1 }, { id: ';', disp: ';', w: 1 }, { id: "'", disp: "'", w: 1 },
    { id: 'ENTER', disp: 'Enter', w: 2.0 },
  ],
  [
    { id: 'MOD_SHIFT', disp: 'Shift', w: 2.25, modBtn: 'shift' },
    { id: 'Z', disp: 'Z', w: 1 }, { id: 'X', disp: 'X', w: 1 }, { id: 'C', disp: 'C', w: 1 }, { id: 'V', disp: 'V', w: 1 },
    { id: 'B', disp: 'B', w: 1 }, { id: 'N', disp: 'N', w: 1 }, { id: 'M', disp: 'M', w: 1 },
    { id: ',', disp: ',', w: 1 }, { id: '.', disp: '.', w: 1 }, { id: '/', disp: '/', w: 1 },
    { id: 'UP', disp: '↑', w: 1.1 },
    { id: 'MOD_SHIFT_R', disp: 'Shift', w: 1.4, modBtn: 'shift' },
  ],
  [
    { id: 'MOD_CTRL', disp: 'Ctrl', w: 1.5, modBtn: 'ctrl' },
    { id: 'ALT', disp: 'Alt', w: 1.2, passive: true },
    { id: 'SPACE', disp: 'Space', w: 6.2 },
    { id: 'LEFT', disp: '←', w: 1.1 },
    { id: 'DOWN', disp: '↓', w: 1.1 },
    { id: 'RIGHT', disp: '→', w: 1.1 },
    { id: 'MOD_CTRL_R', disp: 'Ctrl', w: 1.55, modBtn: 'ctrl' },
  ],
]

function getEntry(c, m, keyId) {
  return activeMap.value?.[c]?.[m]?.[keyId] || null
}

const currentEntry = computed(() => getEntry(ctx.value, mod.value, selectedKey.value))

const allModsForSelected = computed(() =>
  MODS.map((m) => ({
    ...m,
    entry: getEntry(ctx.value, m.id, selectedKey.value),
  }))
)

const crossCtxForSelected = computed(() =>
  CONTEXTS.map((c) => ({
    ...c,
    entry: getEntry(c.id, mod.value, selectedKey.value),
  }))
)

const activeBindingCount = computed(() => {
  const m = activeMap.value?.[ctx.value]?.[mod.value] || {}
  return Object.keys(m).length
})

const selectedKeyDisplay = computed(() => {
  const prefix = mod.value === 'shift' ? 'Shift + ' : mod.value === 'ctrl' ? 'Ctrl + ' : mod.value === 'cs' ? 'Ctrl + Shift + ' : ''
  return `${prefix}${selectedKey.value}`
})

function keyClass(k) {
  if (k.modBtn) {
    const active = (k.modBtn === 'shift' && (mod.value === 'shift' || mod.value === 'cs')) ||
      (k.modBtn === 'ctrl' && (mod.value === 'ctrl' || mod.value === 'cs'))
    return ['vk-key', 'vk-mod', { 'is-mod-active': active }]
  }
  const e = getEntry(ctx.value, mod.value, k.id)
  return [
    'vk-key',
    {
      'is-passive': k.passive,
      'is-bound': !!e,
      'is-selected': selectedKey.value === k.id,
      [`tag-${e?.tag || 'none'}`]: !!e,
    },
  ]
}

function keyLabel(k) {
  if (k.modBtn || k.passive) return ''
  const e = getEntry(ctx.value, mod.value, k.id)
  if (!e) return ''
  return isEn.value ? (e.en || e.zh) : (e.zh || e.en)
}

function onKeyClick(k) {
  if (k.modBtn === 'shift') {
    mod.value = mod.value === 'none' ? 'shift' : mod.value === 'shift' ? 'none' : mod.value === 'ctrl' ? 'cs' : 'ctrl'
    return
  }
  if (k.modBtn === 'ctrl') {
    mod.value = mod.value === 'none' ? 'ctrl' : mod.value === 'ctrl' ? 'none' : mod.value === 'shift' ? 'cs' : 'shift'
    return
  }
  if (k.passive) return
  selectedKey.value = k.id
}

function tagLabel(tag) {
  if (tag === 'conflict') return isEn.value ? 'Conflict' : '冲突预警'
  if (tag === 'custom') return isEn.value ? 'Custom' : '自定义常用'
  if (tag === 'ext') return isEn.value ? 'Ext SKILL' : '外部脚本依赖'
  return isEn.value ? 'Default' : '官方默认'
}

function buildHiCmd(entry, targetCtx = ctx.value) {
  if (!entry) return ''
  return `hiSetBindKey("${targetCtx}" "${entry.raw}" "${entry.cmd.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}")`
}

async function copyCurrent() {
  if (!currentEntry.value) return
  try {
    await navigator.clipboard.writeText(buildHiCmd(currentEntry.value))
    copied.value = true
    setTimeout(() => { copied.value = false }, 1400)
  } catch {}
}

function toggleFullscreen() {
  isFullscreen.value = !isFullscreen.value
}

// Parse user-uploaded bk.il locally in browser
function parseBkIl(text) {
  const result = { Layout: { none: {}, shift: {}, ctrl: {}, cs: {} }, Schematics: { none: {}, shift: {}, ctrl: {}, cs: {} }, Symbol: { none: {}, shift: {}, ctrl: {}, cs: {} }, Palette: { none: {}, shift: {}, ctrl: {}, cs: {} }, vivaGraph: { none: {}, shift: {}, ctrl: {}, cs: {} } }
  const ensureCtx = (c) => { if (!result[c]) result[c] = { none: {}, shift: {}, ctrl: {}, cs: {} } }
  const reg = (c, raw, cmd) => {
    if (!cmd || raw.includes(' EF') || raw.includes('Btn') || raw.includes('Draw')) return
    let m = 'none'
    const hasC = raw.includes('Ctrl')
    const hasS = raw.includes('Shift')
    if (hasC && hasS) m = 'cs'
    else if (hasC) m = 'ctrl'
    else if (hasS) m = 'shift'
    const km = raw.match(/<Key>(.+)$/)
    let kid = (km ? km[1] : raw.replace(/\b(Ctrl|Shift|Alt|Meta)\b/g, '')).trim()
    const alias = { Escape: 'ESC', BackSpace: 'BACKSPACE', Delete: 'DELETE', Return: 'ENTER', Tab: 'TAB', space: 'SPACE', Up: 'UP', Down: 'DOWN', Left: 'LEFT', Right: 'RIGHT' }
    kid = alias[kid] || kid.toUpperCase()
    ensureCtx(c)
    // Preserve built-in Chinese label if same cmd exists
    const existing = BK_FULL_MAP?.[c]?.[m]?.[kid]
    const zh = existing && existing.cmd.split('(')[0] === cmd.split('(')[0] ? existing.zh : cmd.replace(/\(.*/, '').slice(0, 12)
    const en = existing && existing.cmd.split('(')[0] === cmd.split('(')[0] ? existing.en : cmd.replace(/\(.*/, '').slice(0, 14)
    result[c][m][kid] = { raw, cmd, zh, en, tag: 'custom' }
  }

  let idx = 0
  while (true) {
    const p = text.indexOf('hiSetBindKeys(', idx)
    if (p === -1) break
    const hm = text.slice(p).match(/^hiSetBindKeys\(\s*"([^"]+)"\s*list\(/)
    if (!hm) { idx = p + 14; continue }
    const app = hm[1]
    let pos = p + hm[0].length, depth = 1, inStr = false, esc = false
    const start = pos
    while (pos < text.length && depth > 0) {
      const ch = text[pos]
      if (inStr) {
        if (esc) esc = false
        else if (ch === '\\') esc = true
        else if (ch === '"') inStr = false
      } else {
        if (ch === ';') { const nl = text.indexOf('\n', pos); pos = nl === -1 ? text.length : nl; continue }
        if (ch === '"') inStr = true
        else if (ch === '(') depth++
        else if (ch === ')') depth--
      }
      pos++
    }
    const body = text.slice(start, pos - 1)
    const re = /list\(\s*"((?:\\.|[^"])*)"\s+"((?:\\.|[^"])*)"/g
    let em
    while ((em = re.exec(body)) !== null) {
      reg(app, em[1], em[2].replace(/\\"/g, '"').replace(/\\t/g, ' ').trim())
    }
    idx = pos
  }
  // Also support single hiSetBindKey("Layout" "Shift<Key>S" "leHiSearch()")
  const sRe = /hiSetBindKey\(\s*"([^"]+)"\s+"((?:\\.|[^"])*)"\s+"((?:\\.|[^"])*)"\s*\)/g
  let sm
  while ((sm = sRe.exec(text)) !== null) {
    reg(sm[1], sm[2], sm[3].replace(/\\"/g, '"').trim())
  }
  return result
}

function handleFileUpload(ev) {
  const f = ev.target.files?.[0]
  if (!f) return
  const reader = new FileReader()
  reader.onload = () => {
    try {
      customMap.value = parseBkIl(String(reader.result || ''))
      customFileName.value = f.name
    } catch {}
  }
  reader.readAsText(f)
}

function resetCustomBk() {
  customMap.value = null
  customFileName.value = ''
  if (fileInput.value) fileInput.value.value = ''
}

function onPhysicalKey(e) {
  if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return
  if (e.key === 'Escape' && isFullscreen.value) {
    isFullscreen.value = false
    return
  }
  if (!isFullscreen.value) return
  const kmap = { Escape: 'ESC', Backspace: 'BACKSPACE', Delete: 'DELETE', Enter: 'ENTER', Tab: 'TAB', ' ': 'SPACE', ArrowUp: 'UP', ArrowDown: 'DOWN', ArrowLeft: 'LEFT', ArrowRight: 'RIGHT' }
  const kid = kmap[e.key] || (e.key.length === 1 ? e.key.toUpperCase() : '')
  if (kid) {
    if (e.ctrlKey && e.shiftKey) mod.value = 'cs'
    else if (e.ctrlKey) mod.value = 'ctrl'
    else if (e.shiftKey) mod.value = 'shift'
    else mod.value = 'none'
    selectedKey.value = kid
  }
}

onMounted(() => window.addEventListener('keydown', onPhysicalKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onPhysicalKey))
</script>

<template>
  <div :class="['vk-shell', { 'is-fullscreen': isFullscreen }]">
    <div class="vk-topbar">
      <div class="vk-group">
        <button
          v-for="c in CONTEXTS"
          :key="c.id"
          type="button"
          :class="['vk-pill', { active: ctx === c.id }]"
          @click="ctx = c.id"
        >
          {{ isEn ? c.label : `${c.label} ${c.zh}` }}
        </button>
      </div>
      <div class="vk-group">
        <button
          v-for="m in MODS"
          :key="m.id"
          type="button"
          :class="['vk-pill vk-pill-mod', { active: mod === m.id }]"
          @click="mod = m.id"
        >
          {{ isEn ? m.en : m.zh }}
        </button>
      </div>
      <div class="vk-group vk-actions">
        <span class="vk-count">{{ activeBindingCount }} {{ isEn ? 'keys' : '键已绑' }}</span>
        <input ref="fileInput" type="file" accept=".il,.li,.txt" class="vk-file-hidden" @change="handleFileUpload" />
        <button type="button" class="vk-btn" @click="fileInput?.click()">
          {{ isEn ? 'Import bk.il' : '导入 bk.il' }}
        </button>
        <button v-if="customMap" type="button" class="vk-btn vk-btn-warn" @click="resetCustomBk">
          {{ isEn ? 'Reset' : '恢复内置' }}
        </button>
        <button type="button" class="vk-btn vk-btn-primary" @click="toggleFullscreen">
          {{ isFullscreen ? (isEn ? 'Exit Fullscreen (Esc)' : '退出全屏 (Esc)') : (isEn ? '⛶ Fullscreen Keyboard' : '⛶ 全屏键盘') }}
        </button>
      </div>
    </div>

    <div v-if="customFileName" class="vk-import-banner">
      {{ isEn ? `Loaded local file: ${customFileName} (parsed strictly in browser)` : `已本地载入你的快捷键文件：${customFileName}（纯浏览器解析，不上传）` }}
    </div>

    <div class="vk-body">
      <!-- Left: Keyboard + Bottom Popup -->
      <div class="vk-main">
        <div class="vk-legend">
          <span><i class="dot dot-default"></i>{{ isEn ? 'Default' : '官方默认' }}</span>
          <span><i class="dot dot-custom"></i>{{ isEn ? 'Custom/bk.il' : '实战自定义' }}</span>
          <span><i class="dot dot-conflict"></i>{{ isEn ? 'Conflict' : '跨窗口冲突' }}</span>
          <span><i class="dot dot-ext"></i>{{ isEn ? 'External SKILL' : '外部脚本依赖' }}</span>
          <span class="vk-tip">{{ isEn ? 'Click any key cap to inspect →' : '点击任意键帽查看下方与右侧详解 →' }}</span>
        </div>

        <div class="vk-board-scroll">
          <div class="vk-board">
            <div v-for="(row, rIdx) in KB_ROWS" :key="rIdx" class="vk-row">
              <button
                v-for="k in row"
                :key="k.id"
                type="button"
                :style="{ '--kw': k.w }"
                :class="keyClass(k)"
                @click="onKeyClick(k)"
              >
                <span class="vk-kcap">{{ k.disp }}</span>
                <span v-if="keyLabel(k)" class="vk-ksub">{{ keyLabel(k) }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Bottom Popup Card -->
        <div :class="['vk-bottom-popup', currentEntry ? `pop-${currentEntry.tag}` : 'pop-empty']">
          <div class="vk-pop-head">
            <kbd class="vk-pop-kbd">{{ selectedKeyDisplay }}</kbd>
            <span class="vk-pop-ctx">{{ ctx }}</span>
            <span v-if="currentEntry" :class="['vk-badge', `bd-${currentEntry.tag}`]">{{ tagLabel(currentEntry.tag) }}</span>
            <span v-else class="vk-badge bd-none">{{ isEn ? 'Unbound' : '未绑定' }}</span>
            <button v-if="currentEntry" type="button" class="vk-copy-btn" @click="copyCurrent">
              {{ copied ? (isEn ? 'Copied ✓' : '已复制 ✓') : (isEn ? 'Copy hiSetBindKey' : '复制 hiSetBindKey') }}
            </button>
          </div>
          <div v-if="currentEntry" class="vk-pop-content">
            <div class="vk-pop-desc">{{ isEn ? currentEntry.en : currentEntry.zh }}</div>
            <code class="vk-pop-cmd">{{ buildHiCmd(currentEntry) }}</code>
          </div>
          <div v-else class="vk-pop-content vk-pop-muted">
            {{ isEn ? 'No binding under the current context and modifier. Check the right panel for other combinations.' : '当前窗口与修饰键组合下未绑定命令，可在右侧窗口查看该键的其他组合或跨窗口用途。' }}
          </div>
        </div>
      </div>

      <!-- Right: Fixed Detail Panel -->
      <aside class="vk-aside">
        <div class="vk-aside-title">
          <span>{{ isEn ? 'Key Inspector' : '按键用途详情' }}</span>
          <kbd>{{ selectedKey }}</kbd>
        </div>

        <div class="vk-aside-sec">
          <h4>{{ isEn ? `All Modifiers in ${ctx}` : `${ctx} 下全部修饰组合` }}</h4>
          <div v-for="m in allModsForSelected" :key="m.id" :class="['vk-detail-item', { active: m.id === mod }]" @click="mod = m.id">
            <div class="vk-di-top">
              <span class="vk-di-mod">{{ isEn ? m.en : m.zh }} + {{ selectedKey }}</span>
              <span v-if="m.entry" :class="['vk-dot-tag', `dot-${m.entry.tag}`]">{{ tagLabel(m.entry.tag) }}</span>
            </div>
            <div v-if="m.entry" class="vk-di-desc">{{ isEn ? m.entry.en : m.entry.zh }}</div>
            <code v-if="m.entry" class="vk-di-cmd">{{ m.entry.cmd }}</code>
            <div v-else class="vk-di-empty">{{ isEn ? '— unbound —' : '— 未绑定 —' }}</div>
          </div>
        </div>

        <div class="vk-aside-sec">
          <h4>{{ isEn ? 'Cross-Context Comparison' : '跨窗口用途对比' }}</h4>
          <div v-for="c in crossCtxForSelected" :key="c.id" :class="['vk-detail-item', { active: c.id === ctx }]" @click="ctx = c.id">
            <div class="vk-di-top">
              <span class="vk-di-mod">{{ c.label }}</span>
              <span v-if="c.entry" :class="['vk-dot-tag', `dot-${c.entry.tag}`]">{{ tagLabel(c.entry.tag) }}</span>
            </div>
            <div v-if="c.entry" class="vk-di-desc">{{ isEn ? c.entry.en : c.entry.zh }}</div>
            <code v-if="c.entry" class="vk-di-cmd">{{ c.entry.cmd }}</code>
            <div v-else class="vk-di-empty">{{ isEn ? '— unbound —' : '— 未绑定 —' }}</div>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.vk-shell {
  margin: 1.2rem 0 1.8rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg-soft);
  padding: 16px;
}
.vk-shell.is-fullscreen {
  position: fixed;
  inset: 0;
  z-index: 9999;
  margin: 0;
  border-radius: 0;
  border: none;
  background: var(--vp-c-bg);
  padding: 20px 24px;
  overflow: auto;
  display: flex;
  flex-direction: column;
}
.vk-topbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.vk-group {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}
.vk-pill {
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}
.vk-pill:hover { border-color: var(--vp-c-brand-1); color: var(--vp-c-text-1); }
.vk-pill.active { background: var(--vp-c-brand-1); border-color: var(--vp-c-brand-1); color: #fff; }
.vk-pill-mod.active { background: #7c3aed; border-color: #7c3aed; color: #fff; }
.vk-count {
  font-size: 0.76rem;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  margin-right: 4px;
}
.vk-file-hidden { display: none; }
.vk-btn {
  padding: 5px 11px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}
.vk-btn:hover { border-color: var(--vp-c-brand-1); }
.vk-btn-primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #fff;
}
.vk-btn-warn { color: var(--vp-c-warning-1); border-color: var(--vp-c-warning-1); }
.vk-import-banner {
  margin-bottom: 10px;
  padding: 7px 12px;
  border-radius: 8px;
  background: var(--vp-c-tip-soft);
  color: var(--vp-c-tip-1);
  font-size: 0.78rem;
  font-weight: 600;
}
.vk-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 290px;
  gap: 16px;
  align-items: start;
  flex: 1;
}
.vk-shell.is-fullscreen .vk-body {
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 20px;
}
.vk-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  margin-bottom: 10px;
  font-size: 0.75rem;
  color: var(--vp-c-text-2);
}
.vk-legend span { display: inline-flex; align-items: center; gap: 5px; }
.vk-tip { margin-left: auto; color: var(--vp-c-text-3); }
.dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; }
.dot-default { background: #3b82f6; }
.dot-custom { background: #10b981; }
.dot-conflict { background: #f59e0b; }
.dot-ext { background: #ef4444; }
.vk-board-scroll {
  overflow-x: auto;
  padding: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg);
}
.vk-board {
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 720px;
}
.vk-shell.is-fullscreen .vk-board {
  gap: 9px;
}
.vk-row {
  display: flex;
  gap: 6px;
}
.vk-key {
  flex: var(--kw, 1) 0 0;
  min-width: 0;
  height: 52px;
  padding: 4px 3px;
  border-radius: 9px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  cursor: pointer;
  transition: transform 0.1s ease, border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
  box-shadow: 0 2px 0 var(--vp-c-divider);
}
.vk-shell.is-fullscreen .vk-key {
  height: 66px;
  border-radius: 11px;
}
.vk-key:hover:not(.is-passive) {
  transform: translateY(-2px);
  border-color: var(--vp-c-brand-1);
}
.vk-key.is-passive { opacity: 0.45; cursor: default; }
.vk-kcap {
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  font-weight: 700;
  line-height: 1;
  color: var(--vp-c-text-1);
}
.vk-ksub {
  font-size: 0.62rem;
  line-height: 1.1;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 0 2px;
  color: var(--vp-c-text-2);
}
.vk-shell.is-fullscreen .vk-ksub { font-size: 0.7rem; }
.vk-key.tag-default { background: color-mix(in srgb, #3b82f6 12%, var(--vp-c-bg)); border-color: color-mix(in srgb, #3b82f6 42%, var(--vp-c-divider)); }
.vk-key.tag-custom { background: color-mix(in srgb, #10b981 13%, var(--vp-c-bg)); border-color: color-mix(in srgb, #10b981 45%, var(--vp-c-divider)); }
.vk-key.tag-conflict { background: color-mix(in srgb, #f59e0b 16%, var(--vp-c-bg)); border-color: color-mix(in srgb, #f59e0b 58%, var(--vp-c-divider)); }
.vk-key.tag-ext { background: color-mix(in srgb, #ef4444 13%, var(--vp-c-bg)); border-color: color-mix(in srgb, #ef4444 48%, var(--vp-c-divider)); }
.vk-key.is-mod-active { background: #7c3aed; border-color: #7c3aed; }
.vk-key.is-mod-active .vk-kcap { color: #fff; }
.vk-key.is-selected {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 1px;
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--vp-c-brand-1) 22%, transparent);
  transform: translateY(-2px);
}

/* Bottom Popup */
.vk-bottom-popup {
  margin-top: 12px;
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}
.vk-bottom-popup.pop-conflict { border-color: #f59e0b; }
.vk-bottom-popup.pop-custom { border-color: #10b981; }
.vk-bottom-popup.pop-ext { border-color: #ef4444; }
.vk-pop-head {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin-bottom: 8px;
}
.vk-pop-kbd {
  padding: 3px 9px;
  border-radius: 7px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  font-family: var(--vp-font-family-mono);
  font-size: 0.9rem;
  font-weight: 700;
}
.vk-pop-ctx {
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
}
.vk-badge {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
}
.bd-default { background: color-mix(in srgb, #3b82f6 16%, transparent); color: #2563eb; }
.bd-custom { background: color-mix(in srgb, #10b981 18%, transparent); color: #059669; }
.bd-conflict { background: color-mix(in srgb, #f59e0b 20%, transparent); color: #d97706; }
.bd-ext { background: color-mix(in srgb, #ef4444 18%, transparent); color: #dc2626; }
.bd-none { background: var(--vp-c-default-soft); color: var(--vp-c-text-3); }
.vk-copy-btn {
  margin-left: auto;
  padding: 4px 10px;
  border-radius: 7px;
  border: 1px solid var(--vp-c-brand-1);
  background: transparent;
  color: var(--vp-c-brand-1);
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
}
.vk-copy-btn:hover { background: var(--vp-c-brand-1); color: #fff; }
.vk-pop-desc { font-size: 0.95rem; font-weight: 600; color: var(--vp-c-text-1); margin-bottom: 6px; }
.vk-pop-cmd {
  display: block;
  padding: 7px 10px;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  font-size: 0.78rem;
  overflow-x: auto;
  white-space: nowrap;
}
.vk-pop-muted { font-size: 0.84rem; color: var(--vp-c-text-3); }

/* Right Inspector */
.vk-aside {
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg);
  padding: 14px;
  max-height: 540px;
  overflow-y: auto;
}
.vk-shell.is-fullscreen .vk-aside { max-height: calc(100vh - 110px); }
.vk-aside-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 700;
  font-size: 0.9rem;
  padding-bottom: 10px;
  margin-bottom: 10px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.vk-aside-title kbd {
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-family-mono);
  font-size: 0.82rem;
}
.vk-aside-sec { margin-bottom: 14px; }
.vk-aside-sec h4 {
  font-size: 0.74rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--vp-c-text-3);
  margin: 0 0 6px !important;
}
.vk-detail-item {
  padding: 8px 9px;
  margin-bottom: 6px;
  border-radius: 9px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  cursor: pointer;
  transition: border-color 0.15s ease;
}
.vk-detail-item:hover { border-color: var(--vp-c-brand-1); }
.vk-detail-item.active {
  border-color: var(--vp-c-brand-1);
  background: color-mix(in srgb, var(--vp-c-brand-1) 8%, var(--vp-c-bg));
}
.vk-di-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-bottom: 3px;
}
.vk-di-mod { font-family: var(--vp-font-family-mono); font-size: 0.74rem; font-weight: 700; }
.vk-dot-tag { font-size: 0.66rem; font-weight: 600; padding: 1px 6px; border-radius: 999px; color: #fff; }
.vk-dot-tag.dot-default { background: #3b82f6; }
.vk-dot-tag.dot-custom { background: #10b981; }
.vk-dot-tag.dot-conflict { background: #f59e0b; }
.vk-dot-tag.dot-ext { background: #ef4444; }
.vk-di-desc { font-size: 0.78rem; font-weight: 600; color: var(--vp-c-text-1); }
.vk-di-cmd { display: block; margin-top: 3px; font-size: 0.68rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 0; background: none; }
.vk-di-empty { font-size: 0.72rem; color: var(--vp-c-text-3); }

@media (max-width: 1080px) {
  .vk-body,
  .vk-shell.is-fullscreen .vk-body {
    grid-template-columns: 1fr;
  }
  .vk-aside { max-height: none; }
}
</style>
