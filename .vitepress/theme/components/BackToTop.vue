<script setup>
import { useData, useRoute } from 'vitepress'
import { computed, onMounted, onUnmounted, ref } from 'vue'

const route = useRoute()
const { lang: vpLang } = useData()
const isEn = computed(() => vpLang.value.startsWith('en') || route.path.includes('/en/') || route.path.endsWith('/en'))

const THRESHOLD = 200
const RADIUS = 20
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const scrollY = ref(0)
const progress = ref(0)
const show = computed(() => scrollY.value > THRESHOLD)

const dashOffset = computed(() => {
  const clamped = Math.max(0, Math.min(progress.value, 100))
  return CIRCUMFERENCE * (1 - clamped / 100)
})

let rafId = null
let resizeObserver = null

function measure() {
  rafId = null
  const y = window.scrollY || document.documentElement.scrollTop || 0
  scrollY.value = y
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  progress.value = maxScroll > 0 ? Math.max(0, Math.min((y / maxScroll) * 100, 100)) : 0
}

function scheduleMeasure() {
  if (rafId !== null) return
  rafId = window.requestAnimationFrame(measure)
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  measure()
  window.addEventListener('scroll', scheduleMeasure, { passive: true })
  window.addEventListener('resize', scheduleMeasure, { passive: true })
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(scheduleMeasure)
    resizeObserver.observe(document.body)
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', scheduleMeasure)
  window.removeEventListener('resize', scheduleMeasure)
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }
})
</script>

<template>
  <Transition name="vp-btt-fade">
    <button
      v-show="show"
      type="button"
      class="vp-back-to-top"
      :aria-label="isEn ? 'Back to top' : '回到顶部'"
      :title="isEn ? 'Back to top' : '回到顶部'"
      @click="scrollToTop"
    >
      <svg class="vp-back-to-top-ring" viewBox="0 0 44 44" aria-hidden="true">
        <circle
          class="vp-back-to-top-track"
          cx="22"
          cy="22"
          :r="RADIUS"
          fill="none"
          stroke-width="2.5"
        />
        <circle
          class="vp-back-to-top-progress"
          cx="22"
          cy="22"
          :r="RADIUS"
          fill="none"
          stroke-width="2.5"
          stroke-linecap="round"
          :stroke-dasharray="CIRCUMFERENCE"
          :stroke-dashoffset="dashOffset"
        />
      </svg>
      <svg
        class="vp-back-to-top-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  </Transition>
</template>

<style scoped>
.vp-back-to-top {
  position: fixed;
  right: 24px;
  bottom: 32px;
  z-index: 18;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background-color: var(--vp-c-bg-elv);
  color: var(--vp-c-text-1);
  box-shadow: var(--vp-shadow-3);
  cursor: pointer;
  transition: transform 0.2s ease, color 0.2s ease, background-color 0.2s ease;
  -webkit-tap-highlight-color: transparent;
}

.vp-back-to-top:hover {
  color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.vp-back-to-top:active {
  transform: scale(0.94);
}

.vp-back-to-top-ring {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
  pointer-events: none;
}

.vp-back-to-top-track {
  stroke: var(--vp-c-divider);
}

.vp-back-to-top-progress {
  stroke: var(--vp-c-brand-1);
  transition: stroke-dashoffset 0.1s linear;
}

.vp-back-to-top-icon {
  position: relative;
  width: 18px;
  height: 18px;
}

@media (max-width: 959px) {
  .vp-back-to-top {
    right: 16px;
    bottom: calc(20px + env(safe-area-inset-bottom, 0px));
    width: 40px;
    height: 40px;
  }

  .vp-back-to-top-icon {
    width: 16px;
    height: 16px;
  }
}

@media print {
  .vp-back-to-top {
    display: none;
  }
}

.vp-btt-fade-enter-active,
.vp-btt-fade-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.vp-btt-fade-enter-from,
.vp-btt-fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>