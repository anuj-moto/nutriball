const express = require('express')
const { PYTHON_SERVICE_URL } = require('../config')
const { contactLimiter } = require('../middleware/rateLimit')
const { validateContact } = require('../middleware/validation')

const router = express.Router()

router.post('/', contactLimiter, validateContact, async (req, res) => {
  try {
    const response = await fetch(`${PYTHON_SERVICE_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
    })

    const data = await response.json()

    if (!response.ok) {
      return res.status(response.status).json(data)
    }

    res.json(data)
  } catch (error) {
    console.error('Error proxying to Python service:', error.message)
    res.status(502).json({ message: 'Service temporarily unavailable. Please try again later.' })
  }
})

module.exports = router
