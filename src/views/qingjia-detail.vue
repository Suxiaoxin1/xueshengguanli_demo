<template>
  <div class="qingjia-detail">
    <div class="navbar">
      <span class="navbar-back" @click="$router.back()">←</span>
      <span class="navbar-title">请假详情</span>
    </div>
    <div class="card" v-if="detail">
      <div class="status-bar" :class="'status-' + detail.shenheTypes">
        {{ getDictLabel('shenhe_types', detail.shenheTypes) }}
      </div>
      <div class="detail-row">
        <span class="detail-label">请假事由</span>
        <span class="detail-value">{{ detail.qingjiaName }}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">请假类型</span>
        <span class="detail-value">{{ getDictLabel('qingjia_types', detail.qingjiaTypes) }}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">请假天数</span>
        <span class="detail-value">{{ detail.qingjiaTianshu }}天</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">请假日期</span>
        <span class="detail-value">{{ detail.qingjiaTime }}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">请假说明</span>
        <span class="detail-value">{{ detail.qingjiaContent }}</span>
      </div>
      <div class="detail-row" v-if="detail.shenheContent">
        <span class="detail-label">审核意见</span>
        <span class="detail-value">{{ detail.shenheContent }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { qingjiaList, getDictLabel } from '@/mock/data'

const route = useRoute()
const id = Number(route.params.id)
const detail = computed(() => qingjiaList.find(i => i.id === id))
</script>

<style scoped>
.qingjia-detail {
  background: #f5f5f5;
  min-height: 100vh;
}
.status-bar {
  text-align: center;
  padding: 8px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 12px;
}
.status-1 { background: #fff7e6; color: #fa8c16; }
.status-2 { background: #f6ffed; color: #52c41a; }
.status-3 { background: #fff1f0; color: #f5222d; }
</style>
