const express = require('express')
const { PYTHON_SERVICE_URL } = require('../config')

const router = express.Router()

router.get('/', async (req, res) => {
  let pythonStatus = 'unavailable'

  try {
    const response = await fetch(`${PYTHON_SERVICE_URL}/health`)
    if (response.ok) {
      pythonStatus = 'ok'
    }
  } catch {
    pythonStatus = 'unavailable'
  }

  res.json({
    node: 'ok',
    python: pythonStatus,
  })
})

module.exports = router
