<script setup>
import DefaultTheme from 'vitepress/theme'
import BackToMainSite from './components/BackToMainSite.vue'
import BackToTop from './components/BackToTop.vue'
import BottomOverscroll from './components/BottomOverscroll.vue'
import SidebarToggle from './components/SidebarToggle.vue'
import WikiLangToggle from './components/WikiLangToggle.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #nav-bar-title-before>
      <BackToMainSite />
    </template>
    <template #nav-bar-content-after>
      <WikiLangToggle />
    </template>
    <template #nav-screen-content-before>
      <BackToMainSite mobile />
      <WikiLangToggle mobile />
    </template>
    <template #sidebar-nav-before>
      <SidebarToggle />
    </template>
    <template #layout-bottom>
      <BottomOverscroll />
      <BackToTop />
    </template>
  </Layout>
</template>