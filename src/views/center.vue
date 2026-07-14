<template>
  <div class="center-page">
    <div class="center-header">
      <img class="center-avatar" :src="avatar" alt="头像" />
      <div class="center-name">{{ nickname }}</div>
      <div class="center-role">{{ role }}</div>
    </div>
    <div class="menu-list">
      <div class="menu-item" @click="$router.push('/kecheng')">
        <span class="menu-text">📚 课程信息</span>
        <span class="menu-arrow">›</span>
      </div>
      <div class="menu-item" @click="$router.push('/news')">
        <span class="menu-text">📢 公告管理</span>
        <span class="menu-arrow">›</span>
      </div>
      <div class="menu-item" @click="$router.push('/qingjia')">
        <span class="menu-text">📝 请假信息</span>
        <span class="menu-arrow">›</span>
      </div>
      <div class="menu-item" @click="$router.push('/chengji')">
        <span class="menu-text">📊 学生成绩</span>
        <span class="menu-arrow">›</span>
      </div>
      <div class="menu-item" @click="$router.push('/jiaoshi')">
        <span class="menu-text">👨‍🏫 教师信息</span>
        <span class="menu-arrow">›</span>
      </div>
      <div class="menu-item" @click="$router.push('/userinfo')">
        <span class="menu-text">👤 个人信息</span>
        <span class="menu-arrow">›</span>
      </div>
    </div>
    <button class="btn-primary logout-btn" @click="onLogout">退出登录</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { yonghuList } from '@/mock/data'

const router = useRouter()
const nickname = ref(localStorage.getItem('nickname') || '未登录')
const role = ref(localStorage.getItem('role') || '用户')
const avatar = ref(yonghuList[0].yonghuPhoto)

const onLogout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('role')
  localStorage.removeItem('nowTable')
  localStorage.removeItem('nickname')
  router.push('/login')
}
</script>

<style scoped>
.center-page {
  background: #f5f5f5;
  min-height: 100vh;
}
.center-header {
  background: linear-gradient(135deg, #8E2DE2, #A27DE3);
  padding: 30px 20px 25px;
  text-align: center;
}
.center-avatar {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  border: 3px solid rgba(255,255,255,0.5);
  object-fit: cover;
}
.center-name {
  color: #fff;
  font-size: 18px;
  font-weight: 500;
  margin-top: 10px;
}
.center-role {
  color: rgba(255,255,255,0.8);
  font-size: 13px;
  margin-top: 4px;
}
.logout-btn {
  margin: 30px 12px;
  background: #ff4d4f;
}
</style>
