<template>
  <div id="app-container">
    <div class="page-content" :class="{ 'has-tabbar': showTabbar }">
      <router-view />
    </div>
    <div class="tabbar" v-if="showTabbar">
      <div class="tabbar-item" v-for="tab in tabs" :key="tab.path" :class="{ active: isActive(tab.path) }" @click="switchTab(tab.path)">
        <div class="tabbar-icon">{{ tab.icon }}</div>
        <div class="tabbar-text">{{ tab.text }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const tabs = [
  { path: '/index', icon: '🏠', text: '首页' },
  { path: '/kecheng', icon: '📚', text: '课程信息' },
  { path: '/news', icon: '📢', text: '公告' },
  { path: '/center', icon: '👤', text: '我的' }
]

const showTabbar = computed(() => {
  const hiddenRoutes = ['/login', '/register', '/forget']
  return !hiddenRoutes.includes(route.path)
})

const isActive = (path) => route.path.startsWith(path)

const switchTab = (path) => {
  router.push(path)
}
</script>
