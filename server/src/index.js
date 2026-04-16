const express = require('express')
const cors = require('cors')
const path = require('path')
const { PORT, NODE_ENV } = require('./config')

const contactRoutes = require('./routes/contact')
const healthRoutes = require('./routes/health')

const app = express()

app.use(cors())
app.use(express.json({ limit: '1mb' }))

// API routes
app.use('/api/contact', contactRoutes)
app.use('/api/health', healthRoutes)

// Serve React build in production
if (NODE_ENV === 'production') {
  const clientBuild = path.join(__dirname, '../../client/dist')
  app.use(express.static(clientBuild))

  // SPA fallback — serve index.html for all non-API routes
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientBuild, 'index.html'))
  })
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT} (${NODE_ENV})`)
})
