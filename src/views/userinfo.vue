<template>
  <div class="userinfo-page">
    <div class="navbar">
      <span class="navbar-back" @click="$router.back()">←</span>
      <span class="navbar-title">个人信息</span>
    </div>
    <div class="avatar-section">
      <img class="user-avatar" :src="form.yonghuPhoto || defaultAvatar" alt="头像" />
    </div>
    <div class="card">
      <div class="form-group">
        <label class="form-label">账号</label>
        <input class="form-input" v-model="form.yonghuUuidNumber" placeholder="账号" readonly />
      </div>
      <div class="form-group">
        <label class="form-label">姓名</label>
        <input class="form-input" v-model="form.yonghuName" placeholder="请输入姓名" />
      </div>
      <div class="form-group">
        <label class="form-label">性别</label>
        <select class="form-input" v-model="form.sexTypes" style="appearance: auto; padding-left: 8px;">
          <option :value="1">男</option>
          <option :value="2">女</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">班级</label>
        <select class="form-input" v-model="form.banjiTypes" style="appearance: auto; padding-left: 8px;">
          <option v-for="b in banjiOptions" :key="b.codeIndex" :value="b.codeIndex">{{ b.indexName }}</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">手机号</label>
        <input class="form-input" v-model="form.yonghuPhone" placeholder="请输入手机号" />
      </div>
      <div class="form-group">
        <label class="form-label">身份证号</label>
        <input class="form-input" v-model="form.yonghuIdNumber" placeholder="请输入身份证号" />
      </div>
      <div class="form-group">
        <label class="form-label">邮箱</label>
        <input class="form-input" v-model="form.yonghuEmail" placeholder="请输入邮箱" />
      </div>
    </div>
    <button class="btn-primary save-btn" @click="onSave">保存修改</button>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { yonghuList, dictionaryMap } from '@/mock/data'

const router = useRouter()
const defaultAvatar = yonghuList[0].yonghuPhoto
const banjiOptions = dictionaryMap.banji_types

const savedData = localStorage.getItem('userInfo')
const savedObj = savedData ? JSON.parse(savedData) : null

const form = reactive(savedObj || {
  yonghuUuidNumber: localStorage.getItem('nickname') || 'S2024001',
  yonghuName: localStorage.getItem('nickname') || '陈明',
  yonghuPhoto: yonghuList[0].yonghuPhoto,
  yonghuPhone: '13900001001',
  yonghuEmail: 'chenming@student.edu.cn',
  sexTypes: 1,
  banjiTypes: 1,
  yonghuIdNumber: '110101200301010011'
})

const onSave = () => {
  localStorage.setItem('userInfo', JSON.stringify(form))
  localStorage.setItem('nickname', form.yonghuName)
  alert('保存成功')
}
</script>

<style scoped>
.userinfo-page {
  background: #f5f5f5;
  min-height: 100vh;
}
.avatar-section {
  text-align: center;
  padding: 20px 0;
  background: linear-gradient(135deg, #8E2DE2, #A27DE3);
}
.user-avatar {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  border: 3px solid rgba(255,255,255,0.5);
  object-fit: cover;
}
.userinfo-page .form-input {
  background: #f9f9f9;
  border-bottom: 1px solid #e0e0e0;
}
.save-btn {
  margin: 20px 12px;
}
</style>
