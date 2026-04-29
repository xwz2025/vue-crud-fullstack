<template>
  <div class="profile-page">
    <el-row :gutter="20">
      <!-- 左侧：头像卡片 -->
      <el-col :span="8">
        <el-card class="avatar-card">
          <div class="avatar-section">
            <el-avatar :size="100" :src="avatarUrl" @error="onAvatarError">
              <i class="el-icon-user-solid" style="font-size:48px"></i>
            </el-avatar>
            <h2>{{ form.nickname || '未设置昵称' }}</h2>
            <p class="role-tag">{{ form.role }}</p>
          </div>
          <el-divider></el-divider>
          <div class="info-summary">
            <p><i class="el-icon-message"></i> {{ form.email || '未填写' }}</p>
            <p><i class="el-icon-phone"></i> {{ form.phone || '未填写' }}</p>
            <p><i class="el-icon-date"></i> 注册时间：{{ form.createTime }}</p>
          </div>
        </el-card>
      </el-col>

      <!-- 右侧：编辑表单 -->
      <el-col :span="16">
        <el-card>
          <div slot="header" class="card-header">
            <span><i class="el-icon-edit"></i> 编辑资料</span>
          </div>
          <el-form
            ref="formRef"
            :model="form"
            :rules="rules"
            label-width="80px"
            size="medium"
          >
            <el-form-item label="头像">
              <el-upload
                class="avatar-uploader"
                action="#"
                :show-file-list="false"
                :before-upload="handleAvatarUpload"
              >
                <el-avatar :size="60" :src="avatarUrl">
                  <i class="el-icon-plus"></i>
                </el-avatar>
              </el-upload>
            </el-form-item>

            <el-form-item label="昵称" prop="nickname">
              <el-input v-model="form.nickname" placeholder="请输入昵称"></el-input>
            </el-form-item>

            <el-form-item label="角色">
              <el-input v-model="form.role" disabled></el-input>
            </el-form-item>

            <el-form-item label="邮箱" prop="email">
              <el-input v-model="form.email" placeholder="请输入邮箱"></el-input>
            </el-form-item>

            <el-form-item label="手机号" prop="phone">
              <el-input v-model="form.phone" placeholder="请输入手机号"></el-input>
            </el-form-item>

            <el-form-item label="个人简介">
              <el-input
                v-model="form.bio"
                type="textarea"
                :rows="4"
                placeholder="写点什么介绍自己..."
              ></el-input>
            </el-form-item>

            <el-form-item>
              <el-button type="primary" @click="handleSave" :loading="saving">
                保存修改
              </el-button>
              <el-button @click="resetForm">重置</el-button>
            </el-form-item>
          </el-form>
        </el-card>

        <!-- 账号安全 -->
        <el-card style="margin-top:20px">
          <div slot="header" class="card-header">
            <span><i class="el-icon-lock"></i> 修改密码</span>
          </div>
          <el-form :model="pwdForm" label-width="100px" size="medium">
            <el-form-item label="当前密码">
              <el-input v-model="pwdForm.oldPwd" type="password" show-password></el-input>
            </el-form-item>
            <el-form-item label="新密码">
              <el-input v-model="pwdForm.newPwd" type="password" show-password></el-input>
            </el-form-item>
            <el-form-item label="确认新密码">
              <el-input v-model="pwdForm.confirmPwd" type="password" show-password></el-input>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleChangePwd">修改密码</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: 'ProfilePage',
  data() {
    return {
      avatarUrl: '',
      saving: false,
      form: {
        nickname: '',
        role: '管理员',
        email: '',
        phone: '',
        bio: '',
        createTime: ''
      },
      rules: {
        nickname: [
          { required: true, message: '请输入昵称', trigger: 'blur' },
          { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' }
        ],
        email: [
          { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
        ],
        phone: [
          { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
        ]
      },
      pwdForm: {
        oldPwd: '',
        newPwd: '',
        confirmPwd: ''
      }
    }
  },
  created() {
    this.loadProfile()
  },
  methods: {
    loadProfile() {
      // 从 localStorage 读取用户信息
      const saved = localStorage.getItem('profile')
      if (saved) {
        const data = JSON.parse(saved)
        Object.assign(this.form, data)
      }
      if (!this.form.createTime) {
        this.form.createTime = new Date().toLocaleDateString()
      }
      this.avatarUrl = localStorage.getItem('avatar') || ''
    },
    handleAvatarUpload(file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        this.avatarUrl = e.target.result
        localStorage.setItem('avatar', e.target.result)
      }
      reader.readAsDataURL(file)
      return false
    },
    onAvatarError() {
      this.avatarUrl = ''
    },
    handleSave() {
      this.$refs.formRef.validate((valid) => {
        if (!valid) return
        this.saving = true
        setTimeout(() => {
          // 模拟保存
          const toSave = { ...this.form }
          delete toSave.role
          localStorage.setItem('profile', JSON.stringify(toSave))
          this.saving = false
          this.$message.success('个人信息已保存')
        }, 300)
      })
    },
    resetForm() {
      this.loadProfile()
      this.$message.info('已重置为上次保存的内容')
    },
    handleChangePwd() {
      const { oldPwd, newPwd, confirmPwd } = this.pwdForm
      if (!oldPwd || !newPwd || !confirmPwd) {
        return this.$message.warning('请填写完整密码信息')
      }
      if (newPwd !== confirmPwd) {
        return this.$message.error('两次输入的新密码不一致')
      }
      if (newPwd.length < 6) {
        return this.$message.warning('密码长度不能少于 6 位')
      }
      this.$message.success('密码修改成功（演示）')
      this.pwdForm = { oldPwd: '', newPwd: '', confirmPwd: '' }
    }
  }
}
</script>

<style scoped>
.profile-page {
  padding: 20px;
  max-width: 1100px;
}
.avatar-card {
  text-align: center;
}
.avatar-section {
  padding: 10px 0;
}
.avatar-section h2 {
  margin: 12px 0 4px;
  font-size: 20px;
  color: #303133;
}
.role-tag {
  color: #909399;
  font-size: 13px;
}
.info-summary {
  text-align: left;
  font-size: 14px;
  color: #606266;
}
.info-summary p {
  margin: 10px 0;
}
.info-summary i {
  margin-right: 6px;
  color: #409eff;
}
.card-header {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
}
.card-header i {
  margin-right: 4px;
}
.avatar-uploader .el-avatar {
  cursor: pointer;
}
.avatar-uploader .el-avatar:hover {
  opacity: 0.8;
}
</style>
