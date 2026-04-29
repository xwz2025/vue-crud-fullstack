<template>
  <div class="login-container">
    <div class="login-card">
      <div class="brand">
        <i class="el-icon-platform-eleme" style="font-size:48px;color:#409eff"></i>
        <h1>Vue CRUD 后台</h1>
        <p>欢迎回来，请登录你的账号</p>
      </div>
      <el-form @submit.native.prevent="handleLogin" :model="form" ref="loginForm">
        <el-form-item>
          <el-input
            v-model="form.username"
            placeholder="用户名"
            prefix-icon="el-icon-user"
            size="medium"
          />
        </el-form-item>
        <el-form-item>
          <el-input
            v-model="form.password"
            placeholder="密码"
            type="password"
            prefix-icon="el-icon-lock"
            size="medium"
            @keyup.enter.native="handleLogin"
          />
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            native-type="submit"
            :loading="loading"
            size="medium"
            style="width:100%"
          >
            {{ loading ? '登录中...' : '登 录' }}
          </el-button>
        </el-form-item>
      </el-form>
      <p class="hint">测试账号：admin / 123456</p>
    </div>
  </div>
</template>

<script>
import { mapMutations } from 'vuex'
import { setToken } from '@/utils/auth'
export default {
  name: 'LoginPage',
  data() {
    return {
      loading: false,
      form: { username: 'admin', password: '123456' }
    }
  },
  methods: {
    ...mapMutations(['SER_USER', 'SET_TOKEN']),
    async handleLogin() {
      if (!this.form.username || !this.form.password) {
        return this.$message.warning('请输入用户名和密码')
      }
      this.loading = true
      try {
        await this.$store.dispatch('login', this.form)
        setToken(this.$store.state.token)
        this.$message.success('登录成功')
        // 跳转到登录前访问的页面
        const redirect = this.$route.query.redirect
        this.$router.push(redirect || '/')
      } catch (err) {
        this.$alert(err, '登录失败', {
          confirmButtonText: '知道了',
          type: 'warning',
          center: true
        })
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
.login-card {
  width: 420px;
  padding: 40px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
}
.brand {
  text-align: center;
  margin-bottom: 30px;
}
.brand h1 {
  font-size: 22px;
  color: #303133;
  margin: 8px 0 6px;
}
.brand p {
  font-size: 13px;
  color: #909399;
}
.hint {
  text-align: center;
  font-size: 12px;
  color: #c0c4cc;
  margin-top: 16px;
}
</style>
