<template>
  <div class="news-page">
    <div class="search-bar">
      <input class="search-input" v-model="searchText" placeholder="搜索公告标题" @keyup.enter="onSearch" />
      <button class="search-btn" @click="onSearch">搜索</button>
    </div>
    <div class="category-tabs">
      <span class="tag" v-for="tab in tabs" :key="tab.value" :class="activeTab === tab.value ? 'tag-active' : 'tag-default'" @click="activeTab = tab.value">{{ tab.label }}</span>
    </div>
    <div v-if="filteredList.length">
      <div class="list-card" v-for="item in filteredList" :key="item.id" @click="$router.push('/news/' + item.id)">
        <img class="list-card-img" :src="item.newsPhoto" :alt="item.newsName" />
        <div class="list-card-info">
          <div class="list-card-title">{{ item.newsName }}</div>
          <div class="list-card-desc">{{ getDictLabel('news_types', item.newsTypes) }} · {{ item.insertTime }}</div>
        </div>
      </div>
    </div>
    <div class="empty" v-else>暂无公告信息</div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { newsList, getDictLabel } from '@/mock/data'

const searchText = ref('')
const activeTab = ref(0)
const tabs = [
  { label: '全部', value: 0 },
  { label: '通知公告', value: 1 },
  { label: '活动公告', value: 2 },
  { label: '考试公告', value: 3 }
]

const filteredList = computed(() => {
  let list = newsList
  if (activeTab.value) {
    list = list.filter(i => i.newsTypes === activeTab.value)
  }
  if (searchText.value) {
    list = list.filter(i => i.newsName.includes(searchText.value))
  }
  return list
})

const onSearch = () => {
  // reactive computed handles filtering
}
</script>

<style scoped>
.news-page {
  background: #f5f5f5;
  min-height: 100vh;
  padding-bottom: 10px;
}
</style>
