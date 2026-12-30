import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import BindkeyExplorer from './components/BindkeyExplorer.vue'
import VisualKeyboard from './components/VisualKeyboard.vue'
import './custom.css'

function installOutlineScrollGuard() {
  if (typeof window === 'undefined' || window.__vpOutlineScrollGuardInstalled) {
    return
  }
  window.__vpOutlineScrollGuardInstalled = true

  let lastTouchY = 0

  document.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 1) {
        lastTouchY = e.touches[0].clientY
      }
    },
    { passive: true, capture: true }
  )

  document.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches.length !== 1) return

      const openBtn = document.querySelector('.VPLocalNavOutlineDropdown button.open')
      const itemsEl = document.querySelector('.VPLocalNavOutlineDropdown .items')
      if (!openBtn || !itemsEl) return

      const currentY = e.touches[0].clientY
      const deltaY = currentY - lastTouchY
      lastTouchY = currentY

      const target = e.target
      const insideDropdown = target instanceof Node && itemsEl.contains(target)

      if (!insideDropdown) {
        if (e.cancelable) e.preventDefault()
        return
      }

      const { scrollTop, scrollHeight, clientHeight } = itemsEl
      const canScroll = scrollHeight > clientHeight + 1
      if (!canScroll) {
        if (e.cancelable) e.preventDefault()
        return
      }

      const atTop = scrollTop <= 0 && deltaY > 0
      const atBottom = scrollTop + clientHeight >= scrollHeight - 1 && deltaY < 0
      if (atTop || atBottom) {
        if (e.cancelable) e.preventDefault()
      }
    },
    { passive: false, capture: true }
  )
}

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('BindkeyExplorer', BindkeyExplorer)
    app.component('VisualKeyboard', VisualKeyboard)
    installOutlineScrollGuard()
  },
}