<template>
  <div class="forget-page">
    <div class="navbar">
      <span class="navbar-back" @click="$router.back()">←</span>
      <span class="navbar-title">忘记密码</span>
    </div>
    <div class="forget-form">
      <div class="forget-icon">🔑</div>
      <p class="forget-desc">请输入您的账号信息，系统将为您重置密码</p>
      <div class="form-group">
        <label class="form-label">账号</label>
        <input class="form-input" v-model="username" placeholder="请输入账号" />
      </div>
      <div class="form-group">
        <label class="form-label">角色</label>
        <select class="form-input" v-model="role" style="appearance: auto; padding-left: 8px;">
          <option value="yonghu">用户</option>
          <option value="admin">管理员</option>
        </select>
      </div>
      <div style="height: 20px;"></div>
      <button class="btn-primary" @click="onReset">重置密码</button>
      <div class="forget-link" @click="$router.push('/login')">返回登录</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const username = ref('')
const role = ref('yonghu')

const onReset = () => {
  if (!username.value) { alert('请输入账号'); return }
  alert('密码已重置为123456，请使用新密码登录')
  router.push('/login')
}
</script>

<style scoped>
.forget-page {
  min-height: 100vh;
  background: #f5f5f5;
}
.forget-form {
  padding: 30px 20px;
  background: #fff;
  margin: 15px 12px;
  border-radius: 10px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}
.forget-icon {
  text-align: center;
  font-size: 50px;
  margin-bottom: 10px;
}
.forget-desc {
  text-align: center;
  color: #999;
  font-size: 13px;
  margin-bottom: 20px;
}
.forget-form .form-input {
  background: #f9f9f9;
  border-bottom: 2px solid #A27DE3;
  border-radius: 0;
}
.forget-link {
  text-align: center;
  margin-top: 20px;
  color: #A27DE3;
  font-size: 14px;
  cursor: pointer;
}
</style>
