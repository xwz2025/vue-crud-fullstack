// In-memory data store seeded with sample posts
const categories = [
  { id: 1, name: '前端' },
  { id: 2, name: '后端' },
  { id: 3, name: '教程' },
]

let nextCategoryId = 4

const posts = [
  { id: 1, title: 'Vue 2 入门教程', categoryId: 1 },
  { id: 2, title: 'Element UI 组件用法', categoryId: 1 },
  { id: 3, title: 'Vuex 状态管理', categoryId: 1 },
  { id: 4, title: 'Vue Router 路由配置', categoryId: 1 },
  { id: 5, title: 'Axios 请求封装', categoryId: 1 },
  { id: 6, title: 'JWT 认证实践', categoryId: 2 },
  { id: 7, title: 'Express 后端开发', categoryId: 2 },
  { id: 8, title: 'RESTful API 设计', categoryId: 2 },
]

let nextPostId = 9

// ---- Categories ----

function getAllCategories() {
  return categories
}

function getCategoryById(id) {
  return categories.find((c) => c.id === id)
}

function createCategory(data) {
  const cat = { id: nextCategoryId++, name: data.name }
  categories.push(cat)
  return cat
}

function updateCategory(id, data) {
  const index = categories.findIndex((c) => c.id === id)
  if (index === -1) return null
  categories[index] = { ...categories[index], ...data, id }
  return categories[index]
}

function removeCategory(id) {
  const index = categories.findIndex((c) => c.id === id)
  if (index === -1) return false
  // 将该分类下的文章置为未分类 (categoryId = 0)
  posts.forEach((p) => {
    if (p.categoryId === id) p.categoryId = 0
  })
  categories.splice(index, 1)
  return true
}

// ---- Posts ----

function getAll() {
  return posts
}

function searchByCategory(categoryId) {
  if (!categoryId || categoryId === '0') return posts
  return posts.filter((p) => p.categoryId === Number(categoryId))
}

function search(keyword) {
  if (!keyword) return posts
  return posts.filter((p) => p.title.includes(keyword))
}

function getById(id) {
  return posts.find((p) => p.id === id)
}

function create(data) {
  const post = { id: nextPostId++, title: data.title, categoryId: data.categoryId || 0 }
  posts.push(post)
  return post
}

function update(id, data) {
  const index = posts.findIndex((p) => p.id === id)
  if (index === -1) return null
  posts[index] = { ...posts[index], ...data, id }
  return posts[index]
}

function remove(id) {
  const index = posts.findIndex((p) => p.id === id)
  if (index === -1) return false
  posts.splice(index, 1)
  return true
}

module.exports = {
  getAll,
  search,
  searchByCategory,
  getById,
  create,
  update,
  remove,
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  removeCategory,
}
