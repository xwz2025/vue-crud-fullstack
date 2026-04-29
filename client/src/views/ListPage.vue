<template>
  <div class="list-page">
    <h2 class="page-title"><i class="el-icon-s-grid"></i> 列表管理</h2>

    <!-- 操作栏 -->
    <el-card shadow="never" class="toolbar-card">
      <el-row :gutter="12">
        <el-col :span="6">
          <el-input
            v-model="query.keyword"
            placeholder="搜索名称"
            prefix-icon="el-icon-search"
            clearable
            @keyup.enter.native="getList"
            @clear="getList"
          />
        </el-col>
        <el-col :span="4">
          <el-select
            v-model="query.categoryId"
            placeholder="全部分类"
            clearable
            @change="getList"
            style="width:100%"
          >
            <el-option
              v-for="c in categories"
              :key="c.id"
              :label="c.name"
              :value="c.id"
            />
          </el-select>
        </el-col>
        <el-col :span="4">
          <el-button type="primary" icon="el-icon-search" @click="getList">搜索</el-button>
          <el-button icon="el-icon-s-operation" @click="categoryDialogVisible = true">分类</el-button>
        </el-col>
        <el-col :span="10" style="text-align:right">
          <el-button type="primary" icon="el-icon-plus" @click="openAdd">新增</el-button>
        </el-col>
      </el-row>
    </el-card>

    <!-- 表格 -->
    <el-card shadow="never" class="table-card">
      <el-table
        :data="pagedList"
        border
        stripe
        v-loading="loading"
        empty-text="暂无数据"
        style="width:100%"
      >
        <el-table-column label="ID" prop="id" width="80" align="center"></el-table-column>
        <el-table-column label="名称" prop="title" min-width="300"></el-table-column>
        <el-table-column label="分类" width="180" align="center">
          <template #default="{ row }">
            <el-tag
              :type="row.categoryId ? '' : 'info'"
              size="small"
              closable
              :disable-transitions="true"
              @close="removeCategory(row)"
            >
              {{ getCategoryName(row.categoryId) || '未分类' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center">
          <template #default="{ row }">
            <el-button size="mini" type="primary" icon="el-icon-edit" @click="openEdit(row)">编辑</el-button>
            <el-button size="mini" type="danger" icon="el-icon-delete" @click="del(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handlePageChange"
        :current-page="query.page"
        :page-size="query.size"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        style="margin-top:20px;text-align:right;"
      />
    </el-card>

    <!-- 新增/编辑弹窗 -->
    <el-dialog
      :visible.sync="dialogVisible"
      :title="form.id ? '编辑信息' : '新增信息'"
      width="500px"
      :close-on-click-modal="false"
    >
      <el-form :model="form" @submit.native.prevent="save">
        <el-form-item label="名称" label-width="60px">
          <el-input v-model="form.title" placeholder="请输入名称" @keyup.enter.native="save" />
        </el-form-item>
        <el-form-item label="分类" label-width="60px">
          <el-select v-model="form.categoryId" placeholder="选择分类" clearable style="width:100%">
            <el-option
              v-for="c in categories"
              :key="c.id"
              :label="c.name"
              :value="c.id"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="saving" @click="save">确定</el-button>
      </div>
    </el-dialog>

    <!-- 分类管理弹窗 -->
    <el-dialog
      :visible.sync="categoryDialogVisible"
      title="分类管理"
      width="500px"
      :close-on-click-modal="false"
    >
      <div style="margin-bottom:16px;display:flex;gap:8px">
        <el-input
          v-model="newCategoryName"
          placeholder="输入分类名称"
          size="small"
          @keyup.enter.native="addCategory"
        />
        <el-button type="primary" size="small" icon="el-icon-plus" @click="addCategory">新增</el-button>
      </div>
      <el-table :data="categories" border stripe empty-text="暂无分类" style="width:100%">
        <el-table-column label="ID" prop="id" width="60" align="center"></el-table-column>
        <el-table-column label="分类名称" prop="name" min-width="200"></el-table-column>
        <el-table-column label="操作" width="120" align="center">
          <template #default="{ row }">
            <el-button size="mini" type="danger" icon="el-icon-delete" @click="delCategory(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer">
        <el-button @click="categoryDialogVisible = false">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import request from '@/utils/request'

export default {
  name: 'ListPage',
  data() {
    return {
      rawData: [],
      categories: [],
      loading: false,
      saving: false,
      query: {
        keyword: '',
        categoryId: '',
        page: 1,
        size: 10
      },
      dialogVisible: false,
      form: { title: '', id: 0, categoryId: '' },
      categoryDialogVisible: false,
      newCategoryName: ''
    }
  },
  computed: {
    filteredData() {
      const kw = this.query.keyword.trim().toLowerCase()
      if (!kw) return this.rawData
      return this.rawData.filter((item) => item.title.toLowerCase().includes(kw))
    },
    pagedList() {
      const start = (this.query.page - 1) * this.query.size
      return this.filteredData.slice(start, start + this.query.size)
    },
    total() {
      return this.filteredData.length
    }
  },
  created() {
    this.getList()
    this.getCategories()
  },
  watch: {
    'query.keyword'() {
      this.query.page = 1
    }
  },
  methods: {
    async getList() {
      this.loading = true
      try {
        const params = {}
        if (this.query.keyword) params.keyword = this.query.keyword
        if (this.query.categoryId) params.categoryId = this.query.categoryId
        const res = await request.get('/posts', { params })
        this.rawData = res
        this.query.page = 1
      } catch {
        this.$message.error('加载列表失败')
      } finally {
        this.loading = false
      }
    },

    async getCategories() {
      try {
        const res = await request.get('/categories')
        this.categories = res
      } catch {
        // categories 加载失败不影响主列表
      }
    },

    getCategoryName(id) {
      if (!id) return ''
      const c = this.categories.find((c) => c.id === id)
      return c ? c.name : ''
    },

    async addCategory() {
      const name = this.newCategoryName.trim()
      if (!name) return this.$message.warning('请输入分类名称')
      try {
        await request.post('/categories', { name })
        this.$message.success('分类已添加')
        this.newCategoryName = ''
        this.getCategories()
      } catch {
        this.$message.error('添加分类失败')
      }
    },

    async delCategory(row) {
      try {
        await this.$confirm(`确定删除分类"${row.name}"吗？已分类的文章将变为"未分类"。`, '提示', {
          confirmButtonText: '确定删除',
          cancelButtonText: '取消',
          type: 'warning'
        })
        await request.delete(`/categories/${row.id}`)
        this.$message.success('分类已删除')
        this.getCategories()
        this.getList()
      } catch (err) {
        if (err !== 'cancel') {
          this.$message.error('删除失败')
        }
      }
    },

    async removeCategory(row) {
      try {
        await request.put(`/posts/${row.id}`, { categoryId: 0 })
        this.$message.success('已移除分类')
        this.getList()
      } catch {
        this.$message.error('操作失败')
      }
    },

    handlePageChange(page) {
      this.query.page = page
    },

    handleSizeChange(size) {
      this.query.size = size
      this.query.page = 1
    },

    openAdd() {
      this.form = { title: '', id: 0, categoryId: '' }
      this.dialogVisible = true
    },

    openEdit(row) {
      this.form = { ...row }
      this.dialogVisible = true
    },

    async save() {
      if (!this.form.title.trim()) {
        return this.$message.warning('请输入名称')
      }
      this.saving = true
      try {
        const payload = {
          title: this.form.title,
          categoryId: this.form.categoryId || 0
        }
        if (this.form.id) {
          await request.put(`/posts/${this.form.id}`, payload)
          this.$message.success('修改成功')
        } else {
          await request.post('/posts', payload)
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
        await this.$confirm('确定删除该条记录吗？', '提示', {
          confirmButtonText: '确定删除',
          cancelButtonText: '取消',
          type: 'warning'
        })
        await request.delete(`/posts/${id}`)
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
.list-page {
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
