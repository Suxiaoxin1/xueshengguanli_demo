<template>
  <div class="jiaoshi-page">
    <div class="navbar">
      <span class="navbar-back" @click="$router.back()">←</span>
      <span class="navbar-title">教师信息</span>
    </div>
    <div class="search-bar">
      <input class="search-input" v-model="searchText" placeholder="搜索教师姓名" />
      <button class="search-btn" @click="() => {}">搜索</button>
    </div>
    <div v-if="filteredList.length">
      <div class="teacher-card" v-for="item in filteredList" :key="item.id" @click="$router.push('/jiaoshi/' + item.id)">
        <img class="teacher-avatar" :src="item.jiaoshiPhoto" :alt="item.jiaoshiName" />
        <div class="teacher-info">
          <div class="teacher-name">{{ item.jiaoshiName }}</div>
          <div class="teacher-detail">📱 {{ item.jiaoshiPhone }}</div>
          <div class="teacher-detail">📧 {{ item.jiaoshiEmail }}</div>
        </div>
      </div>
    </div>
    <div class="empty" v-else>暂无教师信息</div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { jiaoshiList } from '@/mock/data'

const searchText = ref('')
const filteredList = computed(() => {
  if (!searchText.value) return jiaoshiList
  return jiaoshiList.filter(i => i.jiaoshiName.includes(searchText.value))
})
</script>

<style scoped>
.jiaoshi-page {
  background: #f5f5f5;
  min-height: 100vh;
}
.teacher-card {
  display: flex;
  align-items: center;
  background: #fff;
  margin: 8px 12px;
  padding: 12px 15px;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
  cursor: pointer;
  transition: transform 0.2s;
  border-left: 4px solid #A27DE3;
}
.teacher-card:active { transform: scale(0.98); }
.teacher-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}
.teacher-info {
  flex: 1;
  margin-left: 12px;
}
.teacher-name {
  font-size: 16px;
  font-weight: 500;
  color: #333;
}
.teacher-detail {
  font-size: 13px;
  color: #999;
  margin-top: 4px;
}
</style>
