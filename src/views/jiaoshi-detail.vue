<template>
  <div class="jiaoshi-detail">
    <div class="navbar">
      <span class="navbar-back" @click="$router.back()">←</span>
      <span class="navbar-title">教师详情</span>
    </div>
    <div class="detail-header" v-if="detail">
      <img class="detail-avatar" :src="detail.jiaoshiPhoto" :alt="detail.jiaoshiName" />
      <div class="detail-name">{{ detail.jiaoshiName }}</div>
    </div>
    <div class="card" v-if="detail">
      <div class="detail-row">
        <span class="detail-label">工号</span>
        <span class="detail-value">{{ detail.jiaoshiUuidNumber }}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">性别</span>
        <span class="detail-value">{{ getDictLabel('sex_types', detail.sexTypes) }}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">手机号</span>
        <span class="detail-value">{{ detail.jiaoshiPhone }}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">邮箱</span>
        <span class="detail-value">{{ detail.jiaoshiEmail }}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">简介</span>
        <span class="detail-value">{{ detail.jiaoshiContent }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { jiaoshiList, getDictLabel } from '@/mock/data'

const route = useRoute()
const id = Number(route.params.id)
const detail = computed(() => jiaoshiList.find(i => i.id === id))
</script>

<style scoped>
.jiaoshi-detail {
  background: #f5f5f5;
  min-height: 100vh;
}
.detail-header {
  text-align: center;
  padding: 25px 20px;
  background: linear-gradient(135deg, #8E2DE2, #A27DE3);
}
.detail-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 3px solid rgba(255,255,255,0.5);
  object-fit: cover;
}
.detail-name {
  color: #fff;
  font-size: 18px;
  font-weight: 500;
  margin-top: 10px;
}
</style>
