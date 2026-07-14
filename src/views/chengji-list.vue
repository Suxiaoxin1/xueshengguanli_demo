<template>
  <div class="chengji-page">
    <div class="navbar">
      <span class="navbar-back" @click="$router.back()">←</span>
      <span class="navbar-title">学生成绩</span>
    </div>
    <div v-if="xueshengchengjiList.length">
      <div class="chengji-card" v-for="item in xueshengchengjiList" :key="item.id" @click="$router.push('/chengji/' + item.id)">
        <div class="chengji-name">{{ item.xueshengchengjiName }}</div>
        <div class="chengji-info">
          <span>课程：{{ getKechengName(item.kechengId) }}</span>
        </div>
        <div class="chengji-info">
          <span>教师：{{ getJiaoshiName(item.jiaoshiId) }}</span>
        </div>
        <div class="chengji-score" :class="getScoreClass(item.xueshengchengjiChengji)">
          {{ item.xueshengchengjiChengji }}分
        </div>
      </div>
    </div>
    <div class="empty" v-else>暂无成绩信息</div>
  </div>
</template>

<script setup>
import { xueshengchengjiList, kechengList, jiaoshiList } from '@/mock/data'

const getKechengName = (id) => {
  const item = kechengList.find(i => i.id === id)
  return item ? item.kechengName : ''
}
const getJiaoshiName = (id) => {
  const item = jiaoshiList.find(i => i.id === id)
  return item ? item.jiaoshiName : ''
}
const getScoreClass = (score) => {
  if (score >= 90) return 'score-excellent'
  if (score >= 80) return 'score-good'
  if (score >= 60) return 'score-pass'
  return 'score-fail'
}
</script>

<style scoped>
.chengji-page {
  background: #f5f5f5;
  min-height: 100vh;
}
.chengji-card {
  background: #fff;
  margin: 8px 12px;
  padding: 14px 15px;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
  cursor: pointer;
  transition: transform 0.2s;
  border-left: 4px solid #A27DE3;
  position: relative;
}
.chengji-card:active { transform: scale(0.98); }
.chengji-name {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin-bottom: 6px;
}
.chengji-info {
  font-size: 13px;
  color: #999;
  margin-top: 3px;
}
.chengji-score {
  position: absolute;
  top: 14px;
  right: 15px;
  font-size: 20px;
  font-weight: 700;
}
.score-excellent { color: #52c41a; }
.score-good { color: #1890ff; }
.score-pass { color: #fa8c16; }
.score-fail { color: #f5222d; }
</style>
