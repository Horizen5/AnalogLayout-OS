<script setup>
import DefaultTheme from 'vitepress/theme'
import BackToTop from './components/BackToTop.vue'
import SidebarToggle from './components/SidebarToggle.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #sidebar-nav-before>
      <SidebarToggle />
    </template>
    <template #layout-bottom>
      <BackToTop />
    </template>
  </Layout>
</template>