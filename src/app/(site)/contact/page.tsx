'use client'

import { useState } from 'react'
import { toast } from 'sonner'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Invalid email address'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) {
        toast.error(data.error || 'Something went wrong.')
        return
      }

      toast.success("Message sent! I'll get back to you soon.")
      setFormData({ name: '', email: '', company: '', message: '' })
      setErrors({})
    } catch {
      toast.error('Something went wrong. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev }
        delete copy[field]
        return copy
      })
    }
  }

  return (
    <div className="aihero-page">
      <div className="detail-header">
        <p className="detail-eyebrow">Contact</p>
        <h1 className="detail-title">Get in Touch</h1>
        <p className="detail-excerpt">
          Have a project in mind or want to collaborate? Send a message.
        </p>
      </div>

      <div className="contact-info">
        <div className="contact-info-row">
          <span>✉</span>
          <a href="mailto:vishaldhateria@gmail.com" style={{ color: '#c0c0c0', textDecoration: 'none' }}>
            vishaldhateria@gmail.com
          </a>
        </div>
        <div className="contact-info-row" style={{ marginBottom: 0 }}>
          <span>⏱</span>
          <span>Typically responds within 24 hours</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-field">
          <label className="form-label" htmlFor="name">
            Name <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            id="name"
            className={`form-input${errors.name ? ' error' : ''}`}
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="email">
            Email <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            id="email"
            type="email"
            className={`form-input${errors.email ? ' error' : ''}`}
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="company">
            Company
          </label>
          <input
            id="company"
            className="form-input"
            placeholder="Your company (optional)"
            value={formData.company}
            onChange={(e) => handleChange('company', e.target.value)}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="message">
            Message <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <textarea
            id="message"
            className={`form-textarea${errors.message ? ' error' : ''}`}
            placeholder="Tell me about your project or question..."
            value={formData.message}
            onChange={(e) => handleChange('message', e.target.value)}
          />
          {errors.message && <span className="form-error">{errors.message}</span>}
        </div>

        <button type="submit" disabled={loading} className="form-submit">
          {loading ? 'Sending…' : 'Send Message'}
        </button>
      </form>
    </div>
  )
}
