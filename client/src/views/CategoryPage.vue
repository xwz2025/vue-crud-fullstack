<template>
  <div class="category-page">
    <h2 class="page-title"><i class="el-icon-s-operation"></i> 分类管理</h2>

    <!-- 操作栏 -->
    <el-card shadow="never" class="toolbar-card">
      <el-row>
        <el-col :span="24" style="text-align:right">
          <el-button type="primary" icon="el-icon-plus" @click="openAdd">新增分类</el-button>
        </el-col>
      </el-row>
    </el-card>

    <!-- 表格 -->
    <el-card shadow="never" class="table-card">
      <el-table
        :data="list"
        border
        stripe
        v-loading="loading"
        empty-text="暂无数据"
        style="width:100%"
      >
        <el-table-column label="ID" prop="id" width="80" align="center"></el-table-column>
        <el-table-column label="分类名称" prop="name" min-width="300"></el-table-column>
        <el-table-column label="操作" width="250" align="center">
          <template #default="{ row }">
            <el-button size="mini" type="primary" icon="el-icon-edit" @click="openEdit(row)">编辑</el-button>
            <el-button size="mini" type="danger" icon="el-icon-delete" @click="del(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 新增/编辑弹窗 -->
    <el-dialog
      :visible.sync="dialogVisible"
      :title="form.id ? '编辑分类' : '新增分类'"
      width="450px"
      :close-on-click-modal="false"
    >
      <el-form :model="form" @submit.native.prevent="save">
        <el-form-item label="分类名称" label-width="80px">
          <el-input v-model="form.name" placeholder="请输入分类名称" @keyup.enter.native="save" />
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="saving" @click="save">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import request from '@/utils/request'

export default {
  name: 'CategoryPage',
  data() {
    return {
      list: [],
      loading: false,
      saving: false,
      dialogVisible: false,
      form: { name: '', id: 0 }
    }
  },
  created() {
    this.getList()
  },
  methods: {
    async getList() {
      this.loading = true
      try {
        const res = await request.get('/categories')
        this.list = res
      } catch {
        this.$message.error('加载分类列表失败')
      } finally {
        this.loading = false
      }
    },

    openAdd() {
      this.form = { name: '', id: 0 }
      this.dialogVisible = true
    },

    openEdit(row) {
      this.form = { ...row }
      this.dialogVisible = true
    },

    async save() {
      if (!this.form.name.trim()) {
        return this.$message.warning('请输入分类名称')
      }
      this.saving = true
      try {
        if (this.form.id) {
          await request.put(`/categories/${this.form.id}`, this.form)
          this.$message.success('修改成功')
        } else {
          await request.post('/categories', this.form)
          this.$message.success('新增成功')
        }
        this.dialogVisible = false
        this.getList()
      } catch {
        this.$message.error('操作失败')
      } finally {
        this.saving = false
      }
    },

    async del(id) {
      try {
        await this.$confirm('确定删除该分类吗？已分类的文章将变为"未分类"。', '提示', {
          confirmButtonText: '确定删除',
          cancelButtonText: '取消',
          type: 'warning'
        })
        await request.delete(`/categories/${id}`)
        this.$message.success('已删除')
        this.getList()
      } catch (err) {
        if (err !== 'cancel') {
          this.$message.error('删除失败')
        }
      }
    }
  }
}
</script>

<style scoped>
.category-page {
  padding: 20px;
}
.page-title {
  font-size: 20px;
  color: #303133;
  margin: 0 0 16px;
}
.page-title i {
  margin-right: 6px;
}
.toolbar-card {
  margin-bottom: 16px;
}
.table-card {
  min-height: 300px;
}
</style>
