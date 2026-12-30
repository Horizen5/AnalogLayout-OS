<script setup>
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { BINDKEYS, BINDKEY_CONTEXTS } from '../data/bindkeys.js'

const { lang } = useData()
const isEn = computed(() => (lang.value || '').startsWith('en'))

const query = ref('')
const activeCtx = ref('all')
const copiedKey = ref('')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return BINDKEYS.filter((item) => {
    if (activeCtx.value === 'conflict' && item.tag !== 'conflict') return false
    if (activeCtx.value !== 'all' && activeCtx.value !== 'conflict' && item.ctx !== activeCtx.value) return false
    if (!q) return true
    return [item.key, item.raw, item.cmd, item.zh, item.en, item.ctx, item.cat]
      .join(' ')
      .toLowerCase()
      .includes(q)
  })
})

const stats = computed(() => ({
  total: BINDKEYS.length,
  shown: filtered.value.length,
  conflicts: BINDKEYS.filter((i) => i.tag === 'conflict').length,
}))

function badgeText(tag) {
  if (tag === 'conflict') return isEn.value ? 'Conflict' : '冲突预警'
  if (tag === 'custom') return isEn.value ? 'Custom' : '实战推荐'
  if (tag === 'ext') return isEn.value ? 'Ext SKILL' : '外部依赖'
  return isEn.value ? 'Default' : '官方默认'
}

function buildSnippet(item) {
  const target = item.ctx === 'all' ? 'Layout' : item.ctx
  const escapedCmd = item.cmd.replace(/\\/g, '\\\\').replace(/"/g, '\\"')
  return `hiSetBindKey("${target}" "${item.raw}" "${escapedCmd}")`
}

async function copyCmd(item, mode = 'skill') {
  const text = mode === 'skill' ? buildSnippet(item) : item.cmd
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = `${item.ctx}:${item.key}:${mode}`
    setTimeout(() => {
      if (copiedKey.value === `${item.ctx}:${item.key}:${mode}`) {
        copiedKey.value = ''
      }
    }, 1400)
  } catch {}
}
</script>

<template>
  <div class="bk-explorer">
    <div class="bk-head">
      <div class="bk-search-wrap">
        <input
          v-model="query"
          type="search"
          class="bk-search"
          :placeholder="isEn ? 'Search key, action, or SKILL command (e.g. Shift+S, markNet, chop)...' : '搜索按键、功能或 SKILL 命令（如 Shift+S、markNet、chop）...'"
        />
      </div>
      <div class="bk-stats">
        <span>{{ stats.shown }} / {{ stats.total }}</span>
        <span class="bk-stat-warn">⚠ {{ stats.conflicts }} {{ isEn ? 'conflicts' : '冲突' }}</span>
      </div>
    </div>

    <div class="bk-tabs" role="tablist">
      <button
        v-for="c in BINDKEY_CONTEXTS"
        :key="c.id"
        type="button"
        role="tab"
        :aria-selected="activeCtx === c.id"
        :class="['bk-tab', { active: activeCtx === c.id }]"
        @click="activeCtx = c.id"
      >
        {{ isEn ? c.en : c.zh }}
      </button>
    </div>

    <div class="bk-table-wrap">
      <table class="bk-table">
        <thead>
          <tr>
            <th>{{ isEn ? 'Context' : '窗口' }}</th>
            <th>{{ isEn ? 'Key' : '按键' }}</th>
            <th>{{ isEn ? 'Action' : '功能说明' }}</th>
            <th>{{ isEn ? 'SKILL Command' : 'SKILL 命令' }}</th>
            <th>{{ isEn ? 'Copy' : '复制' }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in filtered" :key="item.ctx + ':' + item.key + ':' + item.raw" :class="'row-' + item.tag">
            <td><span class="bk-ctx">{{ item.ctx }}</span></td>
            <td>
              <kbd class="bk-kbd">{{ item.key }}</kbd>
              <span :class="['bk-badge', 'badge-' + item.tag]">{{ badgeText(item.tag) }}</span>
            </td>
            <td class="bk-desc">{{ isEn ? item.en : item.zh }}</td>
            <td><code class="bk-cmd">{{ item.cmd }}</code></td>
            <td class="bk-actions">
              <button type="button" class="bk-copy" @click="copyCmd(item, 'skill')">
                {{ copiedKey === `${item.ctx}:${item.key}:skill` ? (isEn ? 'Copied!' : '已复制') : 'hiSetBindKey' }}
              </button>
            </td>
          </tr>
          <tr v-if="filtered.length === 0">
            <td colspan="5" class="bk-empty">
              {{ isEn ? 'No matching bindkeys found.' : '未找到匹配的快捷键，换个关键词试试。' }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.bk-explorer {
  margin: 1.2rem 0 1.6rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  padding: 14px;
}
.bk-head {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}
.bk-search-wrap {
  flex: 1 1 280px;
}
.bk-search {
  width: 100%;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.9rem;
  outline: none;
}
.bk-search:focus {
  border-color: var(--vp-c-brand-1);
}
.bk-stats {
  display: flex;
  gap: 10px;
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
}
.bk-stat-warn {
  color: var(--vp-c-warning-1);
  font-weight: 600;
}
.bk-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}
.bk-tab {
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.15s ease;
}
.bk-tab:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}
.bk-tab.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #fff;
  font-weight: 600;
}
.bk-table-wrap {
  overflow-x: auto;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}
.bk-table {
  width: 100%;
  border-collapse: collapse;
  margin: 0 !important;
  display: table !important;
  font-size: 0.84rem;
}
.bk-table th,
.bk-table td {
  padding: 8px 10px;
  border: none;
  border-bottom: 1px solid var(--vp-c-divider);
  text-align: left;
  vertical-align: middle;
}
.bk-table th {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-weight: 600;
  white-space: nowrap;
}
.bk-table tr:last-child td {
  border-bottom: none;
}
.bk-table tr.row-conflict {
  background: color-mix(in srgb, var(--vp-c-warning-soft) 45%, transparent);
}
.bk-ctx {
  display: inline-block;
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--vp-c-default-soft);
  font-family: var(--vp-font-family-mono);
  font-size: 0.74rem;
  white-space: nowrap;
}
.bk-kbd {
  display: inline-block;
  padding: 2px 6px;
  margin-right: 6px;
  border-radius: 5px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;
}
.bk-badge {
  display: inline-block;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 600;
  white-space: nowrap;
}
.badge-default {
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
}
.badge-custom {
  background: var(--vp-c-tip-soft);
  color: var(--vp-c-tip-1);
}
.badge-conflict {
  background: var(--vp-c-warning-soft);
  color: var(--vp-c-warning-1);
}
.badge-ext {
  background: var(--vp-c-danger-soft);
  color: var(--vp-c-danger-1);
}
.bk-desc {
  min-width: 190px;
}
.bk-cmd {
  display: inline-block;
  max-width: 300px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.76rem;
  padding: 2px 6px;
}
.bk-copy {
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 0.72rem;
  cursor: pointer;
  white-space: nowrap;
}
.bk-copy:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
.bk-empty {
  text-align: center !important;
  color: var(--vp-c-text-3);
  padding: 20px !important;
}
</style>
