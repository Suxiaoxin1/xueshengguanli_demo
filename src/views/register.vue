<template>
  <div class="register-page">
    <div class="navbar">
      <span class="navbar-back" @click="$router.back()">←</span>
      <span class="navbar-title">用户注册</span>
    </div>
    <div class="register-form">
      <div class="form-group">
        <label class="form-label">账号</label>
        <input class="form-input" v-model="form.yonghuUuidNumber" placeholder="请输入账号" />
      </div>
      <div class="form-group">
        <label class="form-label">姓名</label>
        <input class="form-input" v-model="form.yonghuName" placeholder="请输入姓名" />
      </div>
      <div class="form-group">
        <label class="form-label">密码</label>
        <input class="form-input" type="password" v-model="form.password" placeholder="请输入密码" />
      </div>
      <div class="form-group">
        <label class="form-label">确认密码</label>
        <input class="form-input" type="password" v-model="form.confirmPassword" placeholder="请再次输入密码" />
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
        <label class="form-label">性别</label>
        <select class="form-input" v-model="form.sexTypes" style="appearance: auto; padding-left: 8px;">
          <option :value="1">男</option>
          <option :value="2">女</option>
        </select>
      </div>
      <div style="height: 20px;"></div>
      <button class="btn-primary" @click="onRegister">注 册</button>
      <div class="register-link" @click="$router.push('/login')">已有账号？去登录</div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const form = reactive({
  yonghuUuidNumber: '',
  yonghuName: '',
  password: '',
  confirmPassword: '',
  yonghuPhone: '',
  yonghuIdNumber: '',
  sexTypes: 1
})

const onRegister = () => {
  if (!form.yonghuUuidNumber) { alert('请输入账号'); return }
  if (!form.yonghuName) { alert('请输入姓名'); return }
  if (!form.password) { alert('请输入密码'); return }
  if (form.password !== form.confirmPassword) { alert('两次密码输入不一致'); return }
  alert('注册成功！')
  router.push('/login')
}
</script>

<style scoped>
.register-page {
  min-height: 100vh;
  background: #f5f5f5;
}
.register-form {
  padding: 20px 20px 30px;
  background: #fff;
  margin: 15px 12px;
  border-radius: 10px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}
.register-form .form-input {
  background: #f9f9f9;
  border-bottom: 2px solid #A27DE3;
  border-radius: 0;
}
.register-link {
  text-align: center;
  margin-top: 20px;
  color: #A27DE3;
  font-size: 14px;
  cursor: pointer;
}
</style>
