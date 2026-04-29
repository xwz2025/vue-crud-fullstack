const express = require('express')
const jwt = require('jsonwebtoken')
const { SECRET } = require('../middleware/auth')

const router = express.Router()

// POST /api/login
router.post('/login', (req, res) => {
  const { username, password } = req.body

  if (username !== 'admin' || password !== '123456') {
    return res.status(401).json({ message: '用户名或密码错误' })
  }

  const token = jwt.sign({ username }, SECRET, { expiresIn: '24h' })

  res.json({ token, username })
})

module.exports = router
