function validateContact(req, res, next) {
  const { name, email, message } = req.body

  if (!name || typeof name !== 'string' || name.trim().length === 0 || name.length > 100) {
    return res.status(400).json({ message: 'Name is required (max 100 characters).' })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!email || !emailRegex.test(email)) {
    return res.status(400).json({ message: 'A valid email is required.' })
  }

  if (!message || typeof message !== 'string' || message.trim().length === 0 || message.length > 1000) {
    return res.status(400).json({ message: 'Message is required (max 1000 characters).' })
  }

  req.body.name = name.trim()
  req.body.email = email.trim().toLowerCase()
  req.body.message = message.trim()

  next()
}

module.exports = { validateContact }
