<template>
  <div class="kecheng-page">
    <div class="search-bar">
      <input class="search-input" v-model="searchText" placeholder="搜索课程名称" @keyup.enter="onSearch" />
      <button class="search-btn" @click="onSearch">搜索</button>
    </div>
    <div class="category-tabs">
      <span class="tag" v-for="tab in tabs" :key="tab.value" :class="activeTab === tab.value ? 'tag-active' : 'tag-default'" @click="activeTab = tab.value">{{ tab.label }}</span>
    </div>
    <div class="grid-list" v-if="filteredList.length">
      <div class="grid-item" v-for="item in filteredList" :key="item.id" @click="$router.push('/kecheng/' + item.id)">
        <img class="grid-item-img" :src="item.kechengPhoto" :alt="item.kechengName" />
        <div class="grid-item-title">{{ item.kechengName }}</div>
      </div>
    </div>
    <div class="empty" v-else>暂无课程信息</div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { kechengList, getDictLabel } from '@/mock/data'

const searchText = ref('')
const activeTab = ref(0)
const tabs = [
  { label: '全部', value: 0 },
  { label: '必修课', value: 1 },
  { label: '选修课', value: 2 },
  { label: '实验课', value: 3 }
]

const filteredList = computed(() => {
  let list = kechengList
  if (activeTab.value) {
    list = list.filter(i => i.kechengTypes === activeTab.value)
  }
  if (searchText.value) {
    list = list.filter(i => i.kechengName.includes(searchText.value))
  }
  return list
})

const onSearch = () => {
  // reactive computed handles filtering
}
</script>

<style scoped>
.kecheng-page {
  background: #f5f5f5;
  min-height: 100vh;
}
</style>
