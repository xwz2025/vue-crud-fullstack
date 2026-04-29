const express = require('express')
const db = require('../data')
const { authMiddleware } = require('../middleware/auth')

const router = express.Router()

// All posts routes require authentication
router.use(authMiddleware)

// GET /api/posts?keyword=&categoryId=
router.get('/', (req, res) => {
  const { keyword, categoryId } = req.query
  let list
  if (categoryId && categoryId !== '0' && categoryId !== '') {
    list = db.searchByCategory(categoryId)
  } else {
    list = keyword ? db.search(keyword) : db.getAll()
  }
  // keyword 二次过滤
  if (keyword && list.length > 0) {
    list = list.filter((p) => p.title.includes(keyword))
  }
  res.json(list)
})

// POST /api/posts
router.post('/', (req, res) => {
  const { title, categoryId } = req.body
  if (!title) {
    return res.status(400).json({ message: 'title 不能为空' })
  }
  const post = db.create({ title, categoryId })
  res.status(201).json(post)
})

// PUT /api/posts/:id
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const post = db.update(id, req.body)
  if (!post) {
    return res.status(404).json({ message: '记录不存在' })
  }
  res.json(post)
})

// DELETE /api/posts/:id
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const ok = db.remove(id)
  if (!ok) {
    return res.status(404).json({ message: '记录不存在' })
  }
  res.json({ message: '删除成功' })
})

module.exports = router
