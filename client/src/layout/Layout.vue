<template>
  <el-container style="height:100vh">
    <!-- 侧边栏 -->
    <el-aside width="220px" class="sidebar">
      <div class="logo">
        <i class="el-icon-platform-eleme"></i>
        <span>Vue CRUD 后台</span>
      </div>
      <el-menu
        :default-active="activeMenu"
        router
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409eff"
      >
        <el-menu-item index="/home">
          <i class="el-icon-s-home"></i>
          <span>首页</span>
        </el-menu-item>
        <el-menu-item index="/list">
          <i class="el-icon-s-grid"></i>
          <span>列表管理</span>
        </el-menu-item>
        <el-menu-item index="/profile">
          <i class="el-icon-user-solid"></i>
          <span>个人信息</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <!-- 右侧主体 -->
    <el-container>
      <!-- 顶部栏 -->
      <el-header class="topbar">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item :to="{ path: '/home' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item v-if="activeMenu !== '/home'">
            {{ breadcrumbText }}
          </el-breadcrumb-item>
        </el-breadcrumb>

        <el-dropdown trigger="click" class="user-dropdown">
          <span class="user-info">
            <el-avatar :size="32" icon="el-icon-user-solid"></el-avatar>
            <span class="username">{{ username }}</span>
            <i class="el-icon-arrow-down"></i>
          </span>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item icon="el-icon-user-solid" @click.native="$router.push('/profile')">
              个人信息
            </el-dropdown-item>
            <el-dropdown-item icon="el-icon-switch-button" divided @click.native="logout">
              退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </el-header>

      <!-- 内容区域 -->
      <el-main class="main-content">
        <router-view />
      </el-main>

      <!-- 底部 -->
      <el-footer class="footer">
        Vue CRUD Demo &copy; 2026
      </el-footer>
    </el-container>
  </el-container>
</template>

<script>
import { mapMutations } from 'vuex'
import { removeToken } from '@/utils/auth'

export default {
  name: 'AppLayout',
  computed: {
    username() {
      return this.$store.getters.getUsername
    },
    activeMenu() {
      return this.$route.path
    },
    breadcrumbText() {
      const map = {
        '/list': '列表管理',
        '/profile': '个人信息'
      }
      return map[this.$route.path] || ''
    }
  },
  methods: {
    ...mapMutations(['SET_TOKEN', 'SET_USER']),
    logout() {
      this.$confirm('确定要退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.SET_USER('')
        this.SET_TOKEN('')
        removeToken()
        localStorage.removeItem('avatar')
        this.$router.push('/login')
      }).catch(() => {})
    }
  }
}
</script>

<style scoped>
.sidebar {
  background: #304156;
  overflow-y: auto;
}
.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.logo i {
  font-size: 24px;
  margin-right: 8px;
  color: #409eff;
}
.el-menu {
  border-right: none;
}
.topbar {
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e6e6e6;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  padding: 0 20px;
}
.user-dropdown {
  cursor: pointer;
}
.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
}
.username {
  font-size: 13px;
  color: #606266;
}
.main-content {
  background: #f0f2f5;
  min-height: 0;
}
.footer {
  text-align: center;
  font-size: 12px;
  color: #c0c4cc;
  line-height: 40px;
  border-top: 1px solid #e6e6e6;
  background: #fff;
}
</style>
