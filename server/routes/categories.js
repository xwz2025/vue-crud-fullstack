const express = require('express')
const db = require('../data')
const { authMiddleware } = require('../middleware/auth')

const router = express.Router()

router.use(authMiddleware)

// GET /api/categories
router.get('/', (req, res) => {
  res.json(db.getAllCategories())
})

// POST /api/categories
router.post('/', (req, res) => {
  const { name } = req.body
  if (!name) {
    return res.status(400).json({ message: 'name 不能为空' })
  }
  const cat = db.createCategory({ name })
  res.status(201).json(cat)
})

// PUT /api/categories/:id
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const cat = db.updateCategory(id, req.body)
  if (!cat) {
    return res.status(404).json({ message: '分类不存在' })
  }
  res.json(cat)
})

// DELETE /api/categories/:id
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const ok = db.removeCategory(id)
  if (!ok) {
    return res.status(404).json({ message: '分类不存在' })
  }
  res.json({ message: '删除成功' })
})

module.exports = router
