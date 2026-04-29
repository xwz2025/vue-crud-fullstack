<template>
  <div class="home-page">
    <div class="welcome-bar">
      <el-avatar :size="52" :src="avatarUrl">
        <i class="el-icon-user-solid" style="font-size:28px"></i>
      </el-avatar>
      <div class="welcome-text">
        <h2 class="page-title">控制台</h2>
        <p>你好，<b>{{ displayName }}</b>，欢迎回来！</p>
      </div>
    </div>

    <!-- 统计卡片 -->
    <el-row :gutter="20" style="margin-top:20px">
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card stat-blue">
          <div class="stat-body">
            <div>
              <p class="stat-num">{{ stats.posts }}</p>
              <p class="stat-label">文章总数</p>
            </div>
            <i class="el-icon-document stat-icon"></i>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card stat-green">
          <div class="stat-body">
            <div>
              <p class="stat-num">{{ stats.today }}</p>
              <p class="stat-label">今日新增</p>
            </div>
            <i class="el-icon-edit-outline stat-icon"></i>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card stat-orange">
          <div class="stat-body">
            <div>
              <p class="stat-num">{{ stats.visits }}</p>
              <p class="stat-label">访问量</p>
            </div>
            <i class="el-icon-view stat-icon"></i>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card stat-purple">
          <div class="stat-body">
            <div>
              <p class="stat-num">{{ stats.likes }}</p>
              <p class="stat-label">获赞数</p>
            </div>
            <i class="el-icon-star-on stat-icon"></i>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 快捷操作 -->
    <el-row :gutter="20" style="margin-top:20px">
      <el-col :span="12">
        <el-card shadow="hover">
          <div slot="header" class="card-title">
            <i class="el-icon-menu"></i> 快捷操作
          </div>
          <el-row :gutter="12">
            <el-col :span="8" v-for="item in quickActions" :key="item.label">
              <div class="quick-btn" @click="item.handler">
                <i :class="item.icon" :style="{ color: item.color }"></i>
                <span>{{ item.label }}</span>
              </div>
            </el-col>
          </el-row>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="hover">
          <div slot="header" class="card-title">
            <i class="el-icon-data-line"></i> 最近活动
          </div>
          <el-timeline>
            <el-timeline-item
              v-for="(item, index) in activities"
              :key="index"
              :timestamp="item.time"
              :color="item.color"
            >
              {{ item.content }}
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: 'HomePage',
  data() {
    return {
      avatarUrl: '',
      displayName: '管理员',
      stats: {
        posts: 128,
        today: 5,
        visits: 3860,
        likes: 172
      },
      quickActions: [
        { label: '新增文章', icon: 'el-icon-plus', color: '#409eff', handler: this.goList },
        { label: '列表管理', icon: 'el-icon-s-grid', color: '#67c23a', handler: this.goList },
        { label: '个人设置', icon: 'el-icon-setting', color: '#e6a23c', handler: this.goProfile }
      ],
      activities: [
        { content: '新增文章《Vue 3 新特性速览》', time: '10分钟前', color: '#409eff' },
        { content: '编辑了文章《Element UI 组件用法》', time: '1小时前', color: '#67c23a' },
        { content: '登录系统', time: '3小时前', color: '#909399' },
        { content: '删除了一条文章记录', time: '昨天', color: '#f56c6c' }
      ]
    }
  },
  created() {
    this.avatarUrl = localStorage.getItem('avatar') || ''
    try {
      const profile = JSON.parse(localStorage.getItem('profile'))
      if (profile && profile.nickname) {
        this.displayName = profile.nickname
      } else {
        this.displayName = this.$store.getters.getUsername || '管理员'
      }
    } catch {
      this.displayName = this.$store.getters.getUsername || '管理员'
    }
  },
  methods: {
    goList() {
      this.$router.push('/list')
    },
    goProfile() {
      this.$router.push('/profile')
    }
  }
}
</script>

<style scoped>
.home-page {
  padding: 20px;
}
.welcome-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}
.welcome-text .page-title {
  font-size: 20px;
  color: #303133;
  margin: 0 0 4px;
}
.welcome-text p {
  color: #909399;
  font-size: 14px;
  margin: 0;
}
.welcome-text b {
  color: #303133;
}
.stat-card {
  cursor: default;
}
.stat-body {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.stat-num {
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 4px;
}
.stat-label {
  font-size: 13px;
  color: #909399;
  margin: 0;
}
.stat-icon {
  font-size: 42px;
  opacity: 0.3;
}
.stat-blue .stat-num,
.stat-blue .stat-icon { color: #409eff; }
.stat-green .stat-num,
.stat-green .stat-icon { color: #67c23a; }
.stat-orange .stat-num,
.stat-orange .stat-icon { color: #e6a23c; }
.stat-purple .stat-num,
.stat-purple .stat-icon { color: #9b59b6; }

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
}
.card-title i {
  margin-right: 4px;
}
.quick-btn {
  text-align: center;
  padding: 16px 0;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.2s;
}
.quick-btn:hover {
  background: #f5f7fa;
  transform: translateY(-2px);
}
.quick-btn i {
  display: block;
  font-size: 28px;
  margin-bottom: 6px;
}
.quick-btn span {
  font-size: 13px;
  color: #606266;
}
</style>
