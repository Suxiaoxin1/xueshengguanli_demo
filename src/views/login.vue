<template>
  <div class="login-page">
    <div class="login-header">
      <div class="login-logo">🎓</div>
      <h2 class="login-title">学生管理系统</h2>
    </div>
    <div class="login-form">
      <div class="form-group">
        <input class="form-input" v-model="username" placeholder="请输入账号" />
      </div>
      <div class="form-group">
        <input class="form-input" type="password" v-model="password" placeholder="请输入密码" />
      </div>
      <div class="form-group">
        <select class="form-input" v-model="role" style="appearance: auto; padding-left: 8px;">
          <option value="yonghu">用户</option>
          <option value="admin">管理员</option>
        </select>
      </div>
      <div class="login-tips">
        <p>演示账号：任意账号</p>
        <p>演示密码：任意密码</p>
      </div>
      <button class="btn-primary" @click="onLogin">登 录</button>
      <div class="login-links">
        <span @click="$router.push('/register')">注册用户</span>
        <span>|</span>
        <span @click="$router.push('/forget')">忘记密码？</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const username = ref('')
const password = ref('')
const role = ref('yonghu')

const onLogin = () => {
  if (!username.value) { alert('请输入账号'); return }
  if (!password.value) { alert('请输入密码'); return }
  localStorage.setItem('token', 'mock-token-' + Date.now())
  localStorage.setItem('role', role.value === 'admin' ? '管理员' : '用户')
  localStorage.setItem('nowTable', role.value)
  localStorage.setItem('nickname', username.value)
  router.push('/index')
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 40px;
}
.login-header {
  text-align: center;
  padding-top: 80px;
  margin-bottom: 40px;
}
.login-logo { font-size: 60px; margin-bottom: 15px; }
.login-title { color: #fff; font-size: 22px; font-weight: 500; }
.login-form { width: 100%; }
.login-form .form-input {
  background: rgba(255,255,255,0.95);
  border: none;
  border-bottom: 2px solid #A27DE3;
  border-radius: 0;
  color: #333;
}
.login-links {
  text-align: center;
  margin-top: 20px;
  color: rgba(255,255,255,0.8);
  font-size: 13px;
  span { cursor: pointer; margin: 0 8px; &:hover { color: #fff; } }
}
.login-tips {
  width: 100%;
  margin-bottom: 15px;
  padding: 10px 12px;
  background: rgba(255,255,255,0.15);
  border-radius: 8px;
  border: 1px dashed rgba(255,255,255,0.4);
  p {
    color: #fff;
    font-size: 13px;
    line-height: 1.6;
    margin: 0;
  }
}
</style>
