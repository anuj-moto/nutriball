const API_BASE = '/api'

export async function submitContactForm({ name, email, message }) {
  const response = await fetch(`${API_BASE}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, message }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Something went wrong' }))
    throw new Error(error.message || 'Failed to send message')
  }

  return response.json()
}
