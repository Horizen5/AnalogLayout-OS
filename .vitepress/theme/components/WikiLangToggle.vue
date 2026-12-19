<script setup>
import { useData, useRoute, useRouter } from 'vitepress'
import { computed, onMounted, watch } from 'vue'

defineProps({
  mobile: {
    type: Boolean,
    default: false,
  },
})

const LANG_KEY = 'horizen5-lang'
const route = useRoute()
const router = useRouter()
const { lang: vpLang } = useData()

const isEn = computed(() => vpLang.value.startsWith('en') || route.path.includes('/en/') || route.path.endsWith('/en'))

function mapToTargetPath(toEn) {
  // 去掉 base 前缀 /AnalogLayout-OS，规范化后切换 /en/
  const base = '/AnalogLayout-OS'
  const raw = route.path || '/'
  let sub = raw.startsWith(base) ? raw.slice(base.length) : raw
  if (!sub.startsWith('/')) sub = '/' + sub

  if (toEn) {
    if (sub === '/en' || sub.startsWith('/en/')) return base + sub
    return `${base}/en${sub}`
  }
  if (sub === '/en' || sub === '/en/') return `${base}/`
  if (sub.startsWith('/en/')) return `${base}${sub.slice(3)}`
  return `${base}${sub}`
}

function toggleLang() {
  const nextEn = !isEn.value
  try {
    localStorage.setItem(LANG_KEY, nextEn ? 'en' : 'zh')
  } catch {}
  const target = mapToTargetPath(nextEn)
  router.go(target)
}

function maybeSyncFromMainSite() {
  if (typeof window === 'undefined') return
  try {
    const saved = localStorage.getItem(LANG_KEY)
    if (saved === 'en' && !isEn.value) {
      router.go(mapToTargetPath(true))
    }
  } catch {}
}

onMounted(() => {
  try {
    localStorage.setItem(LANG_KEY, isEn.value ? 'en' : 'zh')
  } catch {}
})

watch(
  () => route.path,
  () => {
    try {
      localStorage.setItem(LANG_KEY, isEn.value ? 'en' : 'zh')
    } catch {}
  }
)
</script>

<template>
  <button
    class="lang-toggle"
    :class="{ 'is-mobile': mobile }"
    type="button"
    :data-lang="isEn ? 'en' : 'zh'"
    :aria-pressed="isEn"
    :aria-label="isEn ? 'Switch language to Chinese' : '切换语言 / Switch Language'"
    @click="toggleLang"
  >
    <span data-lang-opt="zh">中</span><span class="lang-sep">/</span><span data-lang-opt="en">EN</span>
  </button>
</template>

<style scoped>
/* 隐藏 VitePress 默认多语言下拉菜单，统一使用与主站同款的 中 / EN 胶囊按钮 */
:global(.VPNavBarTranslations),
:global(.VPNavScreenTranslations) {
  display: none !important;
}

.lang-toggle {
  height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 0 12px;
  margin-left: 12px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-3);
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: transform 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.lang-toggle:hover {
  transform: translateY(-1px);
  border-color: rgba(183, 156, 255, 0.65);
}

.lang-toggle .lang-sep {
  opacity: 0.45;
  font-weight: 400;
}

.lang-toggle[data-lang='zh'] [data-lang-opt='zh'],
.lang-toggle[data-lang='en'] [data-lang-opt='en'] {
  color: var(--vp-c-text-1);
  font-weight: 700;
}

.lang-toggle.is-mobile {
  width: 100%;
  height: 38px;
  margin: 0 0 14px;
}

@media (max-width: 767px) {
  .lang-toggle:not(.is-mobile) {
    display: none;
  }
}
</style>
