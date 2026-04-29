const jwt = require('jsonwebtoken')
const SECRET = process.env.JWT_SECRET || 'vue-crud-secret-key-2024'

function authMiddleware(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.replace(/^Bearer\s+/i, '')

  if (!token) {
    return res.status(401).json({ message: '请先登录' })
  }

  try {
    req.user = jwt.verify(token, SECRET)
    next()
  } catch {
    return res.status(401).json({ message: 'token 无效或已过期' })
  }
}

module.exports = { authMiddleware, SECRET }
