import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ApiError, createTicket } from '../api'
import { useAuth } from '../context/useAuth'

export default function NewTicket() {
  const { token, logout } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: '', description: '', priority: 'medium' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [busy, setBusy] = useState(false)

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSuccess('')
    if (!form.title.trim() || !form.description.trim()) {
      setError('Add a title and description before submitting.')
      return
    }

    setBusy(true)
    try {
      await createTicket(token, { ...form, title: form.title.trim(), description: form.description.trim() })
      setSuccess('Your ticket has been created.')
      window.setTimeout(() => navigate('/', { replace: true }), 700)
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        logout()
        return
      }
      setError(err instanceof ApiError ? err.message : 'Could not create ticket. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="app-shell">
      <main className="page-content form-page">
        <Link to="/" className="back-link">← Back to tickets</Link>
        <section className="form-panel">
          <p className="eyebrow">SUPPORT REQUEST</p>
          <h1>Create a ticket</h1>
          <p className="page-subtitle">Tell us what you need help with and we’ll take it from here.</p>
          {error && <div className="alert alert-error" role="alert">{error}</div>}
          {success && <div className="alert alert-success" role="status">{success}</div>}
          <form className="form-stack ticket-form" onSubmit={handleSubmit}>
            <label htmlFor="title">Title</label>
            <input id="title" name="title" maxLength={160} value={form.title} onChange={updateField} placeholder="Briefly describe the issue" required />
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" rows={6} maxLength={5000} value={form.description} onChange={updateField} placeholder="Share any details that will help us understand the request" required />
            <label htmlFor="priority">Priority</label>
            <select id="priority" name="priority" value={form.priority} onChange={updateField}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <div className="form-actions">
              <Link className="button button-secondary" to="/">Cancel</Link>
              <button className="button button-primary" type="submit" disabled={busy || Boolean(success)}>{busy ? 'Submitting…' : success ? 'Created' : 'Submit ticket'}</button>
            </div>
          </form>
        </section>
      </main>
    </div>
  )
}
