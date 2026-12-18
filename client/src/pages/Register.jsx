import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ApiError } from '../api'
import { useAuth } from '../context/useAuth'

export default function Register() {
  const { register, token } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (token) return <Navigate to="/" replace />

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setError('Complete all fields to create your account.')
      return
    }
    if (Array.from(form.password).length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (new TextEncoder().encode(form.password).length > 72) {
      setError('Password must not exceed 72 UTF-8 bytes.')
      return
    }

    setBusy(true)
    try {
      await register({ ...form, name: form.name.trim(), email: form.email.trim() })
      navigate('/', { replace: true })
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to create your account. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link className="brand auth-brand" to="/"><span className="brand-mark">H</span><span>HelpDesk<span className="brand-light"> Lite</span></span></Link>
        <p className="eyebrow">GET STARTED</p>
        <h1>Create an account</h1>
        <p className="auth-intro">Join your team’s support workspace.</p>
        {error && <div className="alert alert-error" role="alert">{error}</div>}
        <form className="form-stack" onSubmit={handleSubmit}>
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={updateField} required />
          <label htmlFor="email">Work email</label>
          <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={updateField} required />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="new-password" minLength={6} value={form.password} onChange={updateField} required />
          <span className="field-hint">Use at least 6 characters.</span>
          <button className="button button-primary button-wide" type="submit" disabled={busy}>{busy ? 'Creating account…' : 'Create account'}</button>
        </form>
        <p className="auth-foot">Already have an account? <Link to="/login">Sign in</Link></p>
      </section>
      <p className="auth-caption">A clearer way to keep support moving.</p>
    </main>
  )
}
