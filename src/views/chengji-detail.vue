<template>
  <div class="chengji-detail">
    <div class="navbar">
      <span class="navbar-back" @click="$router.back()">←</span>
      <span class="navbar-title">成绩详情</span>
    </div>
    <div class="score-display" v-if="detail">
      <div class="score-number" :class="getScoreClass(detail.xueshengchengjiChengji)">
        {{ detail.xueshengchengjiChengji }}
      </div>
      <div class="score-label">分</div>
    </div>
    <div class="card" v-if="detail">
      <div class="detail-row">
        <span class="detail-label">考试名称</span>
        <span class="detail-value">{{ detail.xueshengchengjiName }}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">课程</span>
        <span class="detail-value">{{ getKechengName(detail.kechengId) }}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">授课教师</span>
        <span class="detail-value">{{ getJiaoshiName(detail.jiaoshiId) }}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">成绩</span>
        <span class="detail-value">{{ detail.xueshengchengjiChengji }}分</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">评语</span>
        <span class="detail-value">{{ detail.xueshengchengjiContent }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { xueshengchengjiList, kechengList, jiaoshiList } from '@/mock/data'

const route = useRoute()
const id = Number(route.params.id)
const detail = computed(() => xueshengchengjiList.find(i => i.id === id))

const getKechengName = (kechengId) => {
  const item = kechengList.find(i => i.id === kechengId)
  return item ? item.kechengName : ''
}
const getJiaoshiName = (jiaoshiId) => {
  const item = jiaoshiList.find(i => i.id === jiaoshiId)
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
.chengji-detail {
  background: #f5f5f5;
  min-height: 100vh;
}
.score-display {
  text-align: center;
  padding: 30px 20px;
  background: linear-gradient(135deg, #8E2DE2, #A27DE3);
}
.score-number {
  font-size: 56px;
  font-weight: 700;
  color: #fff;
}
.score-label {
  font-size: 16px;
  color: rgba(255,255,255,0.8);
  margin-top: 5px;
}
</style>
