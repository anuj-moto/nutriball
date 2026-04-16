import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { submitContactForm } from '@/utils/api'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)
  const [statusMessage, setStatusMessage] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const data = await submitContactForm(form)
      setStatus('success')
      setStatusMessage(data.message || 'Message sent successfully!')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setStatus('error')
      setStatusMessage(err.message || 'Something went wrong.')
    }

    setTimeout(() => setStatus(null), 5000)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <div className="space-y-3">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          maxLength={100}
          placeholder="Your name"
        />
      </div>

      <div className="space-y-3">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
          placeholder="your@email.com"
        />
      </div>

      <div className="space-y-3">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          maxLength={1000}
          rows={4}
          placeholder="How can we help?"
        />
      </div>

      <div className="pt-2">
        <Button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Sending...' : 'Send Message'}
        </Button>
      </div>

      {status && status !== 'loading' && (
        <p className={`text-[13px] ${status === 'success' ? 'text-turmeric-deep' : 'text-laddu'}`}>
          {statusMessage}
        </p>
      )}
    </form>
  )
}
