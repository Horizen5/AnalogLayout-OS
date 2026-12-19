<script setup>
import { useData, useRoute } from 'vitepress'
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

const route = useRoute()
const { lang: vpLang } = useData()
const isEn = computed(() => vpLang.value.startsWith('en') || route.path.includes('/en/') || route.path.endsWith('/en'))

const MAX_PULL = 26
const TRIGGER_PULL = 6
const DAMPING_SCALE = 36

const visible = ref(false)
const centerX = ref(null)

let rawPull = 0
let springTimer = null
let hideTimer = null
let clearTransformTimer = null
let touchStartY = 0
let touchLastY = 0
let touching = false

function isModalOrMenuOpen() {
  return Boolean(
    document.querySelector('.VPLocalSearchBox') ||
      document.querySelector('.VPLocalNavOutlineDropdown button.open') ||
      document.querySelector('.VPSidebar.open')
  )
}

function isAtBottom() {
  const doc = document.documentElement
  const scrollTop = window.scrollY || doc.scrollTop || 0
  const maxScroll = doc.scrollHeight - window.innerHeight
  if (maxScroll <= 16) return false
  return maxScroll - scrollTop <= 2
}

function updateCenterX() {
  const target =
    document.querySelector('#VPContent .VPDoc .content-container') ||
    document.querySelector('#VPContent .VPDoc') ||
    document.querySelector('#VPContent')
  if (!target) {
    centerX.value = null
    return
  }
  const rect = target.getBoundingClientRect()
  if (rect.width > 0) {
    centerX.value = Math.round(rect.left + rect.width / 2)
  }
}

function getLiftTargets() {
  return [
    document.getElementById('VPContent'),
    document.querySelector('.VPFooter'),
  ].filter(Boolean)
}

function applyPullOffset(px, animate) {
  const targets = getLiftTargets()
  if (clearTransformTimer) {
    clearTimeout(clearTransformTimer)
    clearTransformTimer = null
  }

  for (const el of targets) {
    if (animate) {
      el.style.transition = 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)'
    } else {
      el.style.transition = 'none'
    }
    el.style.transform = px > 0.2 ? `translate3d(0, ${-px.toFixed(2)}px, 0)` : ''
  }

  if (animate && px === 0) {
    clearTransformTimer = setTimeout(() => {
      for (const el of getLiftTargets()) {
        el.style.transition = ''
        el.style.transform = ''
      }
      clearTransformTimer = null
    }, 440)
  }
}

function dampedDistance(raw) {
  if (raw <= 0) return 0
  return MAX_PULL * (1 - Math.exp(-raw / DAMPING_SCALE))
}

function showIndicator() {
  updateCenterX()
  visible.value = true
  if (hideTimer) clearTimeout(hideTimer)
  hideTimer = setTimeout(() => {
    visible.value = false
    hideTimer = null
  }, 1500)
}

function releasePull() {
  rawPull = 0
  applyPullOffset(0, true)
}

function scheduleSpringBack() {
  if (springTimer) clearTimeout(springTimer)
  springTimer = setTimeout(() => {
    releasePull()
    springTimer = null
  }, 140)
}

function onWheel(e) {
  if (e.deltaY <= 0 || isModalOrMenuOpen() || !isAtBottom()) {
    if (e.deltaY < -4 && visible.value) {
      visible.value = false
    }
    return
  }

  rawPull = Math.min(rawPull + Math.min(e.deltaY * 0.25, 18), 110)
  const lift = dampedDistance(rawPull)
  applyPullOffset(lift, false)
  if (lift >= TRIGGER_PULL) {
    showIndicator()
  }
  scheduleSpringBack()
}

function onTouchStart(e) {
  if (e.touches.length !== 1) return
  touching = true
  touchStartY = e.touches[0].clientY
  touchLastY = touchStartY
  if (springTimer) {
    clearTimeout(springTimer)
    springTimer = null
  }
}

function onTouchMove(e) {
  if (!touching || e.touches.length !== 1 || isModalOrMenuOpen()) return

  const currentY = e.touches[0].clientY
  const stepDelta = touchLastY - currentY
  touchLastY = currentY

  if (stepDelta < -6 && visible.value) {
    visible.value = false
  }

  if (!isAtBottom()) {
    if (rawPull > 0) releasePull()
    return
  }

  if (stepDelta > 0 || rawPull > 0) {
    rawPull = Math.max(0, Math.min(rawPull + stepDelta * 0.45, 120))
    const lift = dampedDistance(rawPull)
    applyPullOffset(lift, false)
    if (lift >= TRIGGER_PULL) {
      showIndicator()
    }
  }
}

function onTouchEnd() {
  if (!touching) return
  touching = false
  if (rawPull > 0) {
    releasePull()
  }
}

function onScroll() {
  if (!isAtBottom() && visible.value) {
    const doc = document.documentElement
    const scrollTop = window.scrollY || doc.scrollTop || 0
    const maxScroll = doc.scrollHeight - window.innerHeight
    if (maxScroll - scrollTop > 24) {
      visible.value = false
    }
  }
}

onMounted(() => {
  updateCenterX()
  window.addEventListener('wheel', onWheel, { passive: true })
  window.addEventListener('touchstart', onTouchStart, { passive: true })
  window.addEventListener('touchmove', onTouchMove, { passive: true })
  window.addEventListener('touchend', onTouchEnd, { passive: true })
  window.addEventListener('touchcancel', onTouchEnd, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', updateCenterX, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('wheel', onWheel)
  window.removeEventListener('touchstart', onTouchStart)
  window.removeEventListener('touchmove', onTouchMove)
  window.removeEventListener('touchend', onTouchEnd)
  window.removeEventListener('touchcancel', onTouchEnd)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', updateCenterX)
  if (springTimer) clearTimeout(springTimer)
  if (hideTimer) clearTimeout(hideTimer)
  if (clearTransformTimer) clearTimeout(clearTransformTimer)
  applyPullOffset(0, false)
})

watch(
  () => route.path,
  () => {
    visible.value = false
    rawPull = 0
    applyPullOffset(0, false)
    setTimeout(updateCenterX, 80)
  }
)
</script>

<template>
  <Transition name="vp-bottom-overscroll">
    <div
      v-show="visible"
      class="vp-bottom-overscroll"
      :style="centerX !== null ? { left: `${centerX}px` } : undefined"
      role="status"
      aria-live="polite"
    >
      <span class="vp-bottom-overscroll-rule" aria-hidden="true" />
      <svg
        class="vp-bottom-overscroll-icon"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M8 2.5v8" />
        <path d="m5 8 3 3 3-3" />
        <path d="M3 13.5h10" />
      </svg>
      <span class="vp-bottom-overscroll-text">{{ isEn ? 'End of page' : '已至本页底部' }}</span>
      <span class="vp-bottom-overscroll-rule" aria-hidden="true" />
    </div>
  </Transition>
</template>

<style scoped>
.vp-bottom-overscroll {
  position: fixed;
  left: 50%;
  bottom: 24px;
  z-index: 17;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background-color: color-mix(in srgb, var(--vp-c-bg-elv) 86%, transparent);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.06em;
  white-space: nowrap;
  box-shadow: var(--vp-shadow-2);
  pointer-events: none;
  transform: translate3d(-50%, 0, 0);
}

.vp-bottom-overscroll-rule {
  width: 12px;
  height: 1px;
  background-color: var(--vp-c-divider);
}

.vp-bottom-overscroll-icon {
  width: 13px;
  height: 13px;
  color: var(--vp-c-text-3);
  flex-shrink: 0;
}

.vp-bottom-overscroll-text {
  line-height: 1;
}

@media (max-width: 959px) {
  .vp-bottom-overscroll {
    left: 50% !important;
    bottom: calc(20px + env(safe-area-inset-bottom, 0px));
    padding: 6px 12px;
    font-size: 11.5px;
  }
}

.vp-bottom-overscroll-enter-active {
  transition: opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
}

.vp-bottom-overscroll-leave-active {
  transition: opacity 0.36s ease, transform 0.36s ease;
}

.vp-bottom-overscroll-enter-from {
  opacity: 0;
  transform: translate3d(-50%, 14px, 0) scale(0.96);
}

.vp-bottom-overscroll-leave-to {
  opacity: 0;
  transform: translate3d(-50%, 8px, 0) scale(0.98);
}
</style>
