<script setup>
import { useRoute } from 'vitepress'
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'

const route = useRoute()
const hasCollapsible = ref(false)
const isAllExpanded = ref(false)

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
      :title="isAllExpanded ? '收起全部目录分组' : '展开全部目录分组'"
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
      <span>{{ isAllExpanded ? '全部收起' : '全部展开' }}</span>
    </button>
  </div>
</template>

<style scoped>
.vp-sidebar-toggle-wrap {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 4px 0 10px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.vp-sidebar-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  cursor: pointer;
  transition: color 0.2s, background-color 0.2s, border-color 0.2s;
  -webkit-tap-highlight-color: transparent;
}

.vp-sidebar-toggle-btn:hover {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  background-color: var(--vp-c-bg-elv);
}

.vp-sidebar-toggle-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}
</style>