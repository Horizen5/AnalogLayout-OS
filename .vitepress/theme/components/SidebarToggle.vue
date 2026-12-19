<script setup>
import { useData, useRoute } from 'vitepress'
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'

const route = useRoute()
const { lang: vpLang } = useData()
const hasCollapsible = ref(false)
const isAllExpanded = ref(false)
const lang = computed(() => (vpLang.value.startsWith('en') || route.path.includes('/en/') || route.path.endsWith('/en') ? 'en' : 'zh'))

let observer = null

function syncState() {
  const nav = document.getElementById('VPSidebarNav')
  if (!nav) {
    hasCollapsible.value = false
    return
  }
  const allGroups = nav.querySelectorAll('.VPSidebarItem.collapsible')
  hasCollapsible.value = allGroups.length > 0
  if (!allGroups.length) {
    isAllExpanded.value = false
    return
  }
  const collapsedCount = nav.querySelectorAll('.VPSidebarItem.collapsible.collapsed').length
  isAllExpanded.value = collapsedCount === 0
}

function toggleAll() {
  const nav = document.getElementById('VPSidebarNav')
  if (!nav) return

  const expandTarget = !isAllExpanded.value
  const groups = nav.querySelectorAll('.VPSidebarItem.collapsible')

  groups.forEach((group) => {
    const isCollapsed = group.classList.contains('collapsed')
    if ((expandTarget && isCollapsed) || (!expandTarget && !isCollapsed)) {
      const trigger = group.classList.contains('is-link')
        ? group.querySelector(':scope > .item > .caret')
        : group.querySelector(':scope > .item')
      if (trigger instanceof HTMLElement) {
        trigger.click()
      }
    }
  })

  nextTick(syncState)
}

onMounted(() => {
  syncState()
  const nav = document.getElementById('VPSidebarNav')
  if (nav && typeof MutationObserver !== 'undefined') {
    observer = new MutationObserver(syncState)
    observer.observe(nav, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['class'],
    })
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
    observer = null
  }
})

watch(
  () => route.path,
  () => {
    nextTick(() => {
      setTimeout(syncState, 50)
    })
  }
)
</script>

<template>
  <div v-if="hasCollapsible" class="vp-sidebar-toggle-wrap">
    <button
      type="button"
      class="vp-sidebar-toggle-btn"
      :aria-expanded="isAllExpanded"
      :title="
        lang === 'en'
          ? (isAllExpanded ? 'Collapse all sidebar groups' : 'Expand all sidebar groups')
          : (isAllExpanded ? '收起全部目录分组' : '展开全部目录分组')
      "
      @click="toggleAll"
    >
      <svg
        v-if="!isAllExpanded"
        class="vp-sidebar-toggle-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m7 15 5 5 5-5" />
        <path d="m7 9 5-5 5 5" />
      </svg>
      <svg
        v-else
        class="vp-sidebar-toggle-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m7 20 5-5 5 5" />
        <path d="m7 4 5 5 5-5" />
      </svg>
      <span>{{
        lang === 'en'
          ? (isAllExpanded ? 'Collapse All' : 'Expand All')
          : (isAllExpanded ? '全部收起' : '全部展开')
      }}</span>
    </button>
  </div>
</template>

<style scoped>
/* 吸顶固定在左侧边栏顶部，确保往下滚动目录时不会滚出视口消失 */
.vp-sidebar-toggle-wrap {
  position: sticky;
  top: -32px;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  width: calc(100% + 8px);
  margin: -12px -4px 4px;
  padding: 12px 4px;
  background-color: var(--vp-sidebar-bg-color);
  border-bottom: 1px solid var(--vp-c-divider);
}

@media (min-width: 960px) {
  .vp-sidebar-toggle-wrap {
    top: 0;
    width: calc(var(--vp-sidebar-width) - 56px);
    margin: 0 -4px 4px;
    padding: 12px 4px;
  }
}

.vp-sidebar-toggle-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  height: 32px;
  padding: 0 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  transition: color 0.2s, background-color 0.2s, border-color 0.2s;
  -webkit-tap-highlight-color: transparent;
}

.vp-sidebar-toggle-btn:hover {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  background-color: var(--vp-c-bg-elv);
}

.vp-sidebar-toggle-btn:focus {
  outline: none;
}

.vp-sidebar-toggle-btn:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.vp-sidebar-toggle-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}
</style>
