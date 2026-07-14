import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: () => import('@/views/login.vue') },
  { path: '/register', component: () => import('@/views/register.vue') },
  { path: '/forget', component: () => import('@/views/forget.vue') },
  { path: '/index', component: () => import('@/views/index.vue') },
  { path: '/kecheng', component: () => import('@/views/kecheng-list.vue') },
  { path: '/kecheng/:id', component: () => import('@/views/kecheng-detail.vue') },
  { path: '/news', component: () => import('@/views/news-list.vue') },
  { path: '/news/:id', component: () => import('@/views/news-detail.vue') },
  { path: '/center', component: () => import('@/views/center.vue') },
  { path: '/userinfo', component: () => import('@/views/userinfo.vue') },
  { path: '/jiaoshi', component: () => import('@/views/jiaoshi-list.vue') },
  { path: '/jiaoshi/:id', component: () => import('@/views/jiaoshi-detail.vue') },
  { path: '/qingjia', component: () => import('@/views/qingjia-list.vue') },
  { path: '/qingjia/:id', component: () => import('@/views/qingjia-detail.vue') },
  { path: '/chengji', component: () => import('@/views/chengji-list.vue') },
  { path: '/chengji/:id', component: () => import('@/views/chengji-detail.vue') },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
