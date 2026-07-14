<template>
  <div class="qingjia-page">
    <div class="navbar">
      <span class="navbar-back" @click="$router.back()">←</span>
      <span class="navbar-title">请假信息</span>
    </div>
    <div v-if="qingjiaList.length">
      <div class="qingjia-card" v-for="item in qingjiaList" :key="item.id" @click="$router.push('/qingjia/' + item.id)">
        <div class="qingjia-header">
          <span class="qingjia-name">{{ item.qingjiaName }}</span>
          <span class="qingjia-status" :class="'status-' + item.shenheTypes">{{ getDictLabel('shenhe_types', item.shenheTypes) }}</span>
        </div>
        <div class="qingjia-info">
          <span>类型：{{ getDictLabel('qingjia_types', item.qingjiaTypes) }}</span>
          <span style="margin-left: 15px;">天数：{{ item.qingjiaTianshu }}天</span>
        </div>
        <div class="qingjia-info">日期：{{ item.qingjiaTime }}</div>
      </div>
    </div>
    <div class="empty" v-else>暂无请假信息</div>
  </div>
</template>

<script setup>
import { qingjiaList, getDictLabel } from '@/mock/data'
</script>

<style scoped>
.qingjia-page {
  background: #f5f5f5;
  min-height: 100vh;
}
.qingjia-card {
  background: #fff;
  margin: 8px 12px;
  padding: 14px 15px;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
  cursor: pointer;
  transition: transform 0.2s;
  border-left: 4px solid #A27DE3;
}
.qingjia-card:active { transform: scale(0.98); }
.qingjia-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.qingjia-name {
  font-size: 16px;
  font-weight: 500;
  color: #333;
}
.qingjia-status {
  font-size: 12px;
  padding: 2px 10px;
  border-radius: 20px;
}
.status-1 { background: #fff7e6; color: #fa8c16; }
.status-2 { background: #f6ffed; color: #52c41a; }
.status-3 { background: #fff1f0; color: #f5222d; }
.qingjia-info {
  font-size: 13px;
  color: #999;
  margin-top: 4px;
}
</style>
