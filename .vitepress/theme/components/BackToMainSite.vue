<script setup>
import { useData, useRoute } from 'vitepress'
import { computed } from 'vue'

defineProps({
  mobile: {
    type: Boolean,
    default: false,
  },
})

const route = useRoute()
const { lang: vpLang } = useData()
const isEn = computed(() => vpLang.value.startsWith('en') || route.path.includes('/en/') || route.path.endsWith('/en'))

function goMainSite() {
  window.location.assign('/')
}
</script>

<template>
  <a
    v-if="mobile"
    href="/"
    rel="external"
    class="h5-home-mobile"
    @click.prevent="goMainSite"
  >
    <span class="h5-mark" aria-hidden="true">
      <svg viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="16" fill="#0B1120" />
        <path d="M12 17H18.5V29H26.5V17H33V47H26.5V35H18.5V47H12V17Z" fill="#F8FAFC" />
        <path d="M37 17H52V23H43V28.5H48C50.7614 28.5 53 30.7386 53 33.5V38.5H46.5V34.5H37V17Z" fill="#F8FAFC" />
        <rect x="37" y="41.5" width="16" height="5.5" rx="2" fill="#00F0FF" />
      </svg>
    </span>
    <span>{{ isEn ? 'Back to Horizen5 Home' : '返回 Horizen5 主站' }}</span>
  </a>

  <span v-else class="h5-crumb">
    <span
      role="button"
      tabindex="0"
      class="h5-mark-btn"
      :title="isEn ? 'Back to Horizen5 Home' : '返回 Horizen5 主站'"
      :aria-label="isEn ? 'Back to Horizen5 Home' : '返回 Horizen5 主站'"
      @click.stop.prevent="goMainSite"
      @keydown.enter.stop.prevent="goMainSite"
      @keydown.space.stop.prevent="goMainSite"
    >
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#0B1120" />
        <path d="M12 17H18.5V29H26.5V17H33V47H26.5V35H18.5V47H12V17Z" fill="#F8FAFC" />
        <path d="M37 17H52V23H43V28.5H48C50.7614 28.5 53 30.7386 53 33.5V38.5H46.5V34.5H37V17Z" fill="#F8FAFC" />
        <rect x="37" y="41.5" width="16" height="5.5" rx="2" fill="#00F0FF" />
      </svg>
    </span>
    <span class="h5-slash" aria-hidden="true">/</span>
  </span>
</template>

<style scoped>
.h5-crumb {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-right: 8px;
  flex-shrink: 0;
}

.h5-mark-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 7px;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.h5-mark-btn svg {
  width: 26px;
  height: 26px;
  display: block;
}

.h5-mark-btn:hover {
  transform: translateY(-1px) scale(1.06);
  box-shadow: 0 0 0 2px rgba(0, 240, 255, 0.35);
}

.h5-mark-btn:focus-visible {
  outline: 2px solid #00f0ff;
  outline-offset: 2px;
}

.h5-slash {
  color: var(--vp-c-text-3);
  font-size: 14px;
  font-weight: 400;
  opacity: 0.7;
  user-select: none;
}

.h5-home-mobile {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  margin-bottom: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.h5-mark {
  display: inline-flex;
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}

.h5-mark svg {
  width: 24px;
  height: 24px;
  display: block;
}
</style>
