const express = require('express')
const cors = require('cors')
const authRoutes = require('./routes/auth')
const postsRoutes = require('./routes/posts')
const categoriesRoutes = require('./routes/categories')

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api', authRoutes)
app.use('/api/posts', postsRoutes)
app.use('/api/categories', categoriesRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
