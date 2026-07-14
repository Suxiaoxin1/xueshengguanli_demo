<template>
  <div class="index-page">
    <div class="index-header">
      <span class="header-title">学生管理系统</span>
    </div>
    <div class="swiper">
      <img class="swiper-img" :src="banners[currentBanner]?.value" alt="banner" />
      <div class="swiper-dots">
        <div class="dot" v-for="(b, i) in banners" :key="b.id" :class="{ active: i === currentBanner }"></div>
      </div>
    </div>
    <div class="section-header">
      <span>公告展示</span>
      <span class="section-more" @click="$router.push('/news')">查看更多 ›</span>
    </div>
    <div class="news-section">
      <div class="list-card" v-for="item in topNews" :key="item.id" @click="$router.push('/news/' + item.id)">
        <img class="list-card-img" :src="item.newsPhoto" :alt="item.newsName" />
        <div class="list-card-info">
          <div class="list-card-title">{{ item.newsName }}</div>
          <div class="list-card-desc">{{ item.insertTime }}</div>
        </div>
      </div>
    </div>
    <div class="section-header">
      <span>课程信息展示</span>
      <span class="section-more" @click="$router.push('/kecheng')">查看更多 ›</span>
    </div>
    <div class="grid-list">
      <div class="grid-item" v-for="item in topKecheng" :key="item.id" @click="$router.push('/kecheng/' + item.id)">
        <img class="grid-item-img" :src="item.kechengPhoto" :alt="item.kechengName" />
        <div class="grid-item-title">{{ item.kechengName }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { configList, newsList, kechengList } from '@/mock/data'

const banners = ref(configList)
const currentBanner = ref(0)
const topNews = ref(newsList.slice(0, 3))
const topKecheng = ref(kechengList.slice(0, 4))

let timer = null
onMounted(() => {
  timer = setInterval(() => {
    currentBanner.value = (currentBanner.value + 1) % banners.value.length
  }, 3000)
})
onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.index-page {
  background: #f5f5f5;
  padding-bottom: 10px;
}
.index-header {
  height: 50px;
  background: linear-gradient(135deg, #8E2DE2, #A27DE3);
  display: flex;
  align-items: center;
  justify-content: center;
}
.header-title {
  color: #fff;
  font-size: 18px;
  font-weight: 600;
}
.news-section {
  background: #eee;
  padding-bottom: 4px;
}
</style>
