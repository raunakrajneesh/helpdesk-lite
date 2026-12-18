import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ApiError, getTicket } from '../api'
import { useAuth } from '../context/useAuth'

function formatDate(value) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? 'Date unavailable' : new Intl.DateTimeFormat(undefined, { dateStyle: 'long', timeStyle: 'short' }).format(date)
}

export default function TicketDetails() {
  const { id } = useParams()
  const { token, logout } = useAuth()
  const [ticket, setTicket] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    getTicket(token, id)
      .then((result) => { if (active) setTicket(result) })
      .catch((err) => {
        if (!active) return
        if (err instanceof ApiError && err.status === 401) logout()
        setError(err instanceof ApiError ? err.message : 'Could not load this ticket.')
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [token, id, logout])

  return (
    <div className="app-shell">
      <main className="page-content form-page">
        <Link to="/" className="back-link">← Back to tickets</Link>
        <section className="form-panel detail-panel">
          {loading ? <div className="state-box"><span className="spinner" /> Loading ticket…</div> : error ? <div className="alert alert-error" role="alert">{error}</div> : ticket && (
            <>
              <p className="eyebrow">TICKET DETAILS</p>
              <h1>{ticket.title}</h1>
              <div className="detail-badges">
                <span className={`badge priority-${ticket.priority}`}>{ticket.priority} priority</span>
                <span className={`badge status-badge status-${ticket.status}`}>{ticket.status.replace('-', ' ')}</span>
              </div>
              <p className="detail-description">{ticket.description}</p>
              <p className="ticket-date">Created {formatDate(ticket.createdAt)}</p>
            </>
          )}
        </section>
      </main>
    </div>
  )
}
