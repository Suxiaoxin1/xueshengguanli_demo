<template>
  <div class="kecheng-detail">
    <div class="navbar">
      <span class="navbar-back" @click="$router.back()">←</span>
      <span class="navbar-title">课程详情</span>
    </div>
    <div class="detail-img-wrap" v-if="detail">
      <img class="detail-img" :src="detail.kechengPhoto" :alt="detail.kechengName" />
    </div>
    <div class="card" v-if="detail">
      <div class="detail-row">
        <span class="detail-label">课程名称</span>
        <span class="detail-value">{{ detail.kechengName }}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">课程类型</span>
        <span class="detail-value">{{ getDictLabel('kecheng_types', detail.kechengTypes) }}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">班级</span>
        <span class="detail-value">{{ getDictLabel('banji_types', detail.banjiTypes) }}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">上课时间</span>
        <span class="detail-value">{{ detail.shangkeTime }} - {{ detail.xiakeshijian }}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">授课教师</span>
        <span class="detail-value">{{ teacherName }}</span>
      </div>
    </div>
    <div class="card" v-if="detail">
      <h3 class="content-title">课程介绍</h3>
      <div class="rich-text" v-html="detail.kechengContent"></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { kechengList, jiaoshiList, getDictLabel } from '@/mock/data'

const route = useRoute()
const id = Number(route.params.id)

const detail = computed(() => kechengList.find(i => i.id === id))
const teacherName = computed(() => {
  if (!detail.value) return ''
  const t = jiaoshiList.find(j => j.id === detail.value.jiaoshiId)
  return t ? t.jiaoshiName : ''
})
</script>

<style scoped>
.kecheng-detail {
  background: #f5f5f5;
  min-height: 100vh;
}
.detail-img-wrap {
  width: 100%;
  height: 220px;
  overflow: hidden;
}
.detail-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.content-title {
  font-size: 16px;
  color: #8E2DE2;
  margin-bottom: 10px;
}
</style>
