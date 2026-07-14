<template>
  <div class="news-detail">
    <div class="navbar">
      <span class="navbar-back" @click="$router.back()">←</span>
      <span class="navbar-title">公告详情</span>
    </div>
    <div class="detail-img-wrap" v-if="detail">
      <img class="detail-img" :src="detail.newsPhoto" :alt="detail.newsName" />
    </div>
    <div class="card" v-if="detail">
      <h2 class="detail-title">{{ detail.newsName }}</h2>
      <div class="detail-meta">
        <span>{{ getDictLabel('news_types', detail.newsTypes) }}</span>
        <span style="margin-left: 15px;">{{ detail.insertTime }}</span>
      </div>
    </div>
    <div class="card" v-if="detail">
      <div class="rich-text" v-html="detail.newsContent"></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { newsList, getDictLabel } from '@/mock/data'

const route = useRoute()
const id = Number(route.params.id)
const detail = computed(() => newsList.find(i => i.id === id))
</script>

<style scoped>
.news-detail {
  background: #f5f5f5;
  min-height: 100vh;
}
.detail-img-wrap {
  width: 100%;
  height: 200px;
  overflow: hidden;
}
.detail-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.detail-title {
  font-size: 18px;
  color: #333;
  line-height: 1.4;
}
.detail-meta {
  margin-top: 10px;
  font-size: 12px;
  color: #999;
}
</style>
