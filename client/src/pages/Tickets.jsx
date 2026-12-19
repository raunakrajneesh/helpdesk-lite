import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ApiError, getTickets, updateTicketStatus } from '../api'
import { useAuth } from '../context/useAuth'

const STATUSES = ['open', 'in-progress', 'resolved']

function formatLabel(value) {
  return value.replace('-', ' ')
}

function formatDate(value) {
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? 'Date unavailable'
    : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date)
}

export default function Tickets() {
  const { token, user, isAdmin, logout } = useAuth()
  const [statusFilter, setStatusFilter] = useState('')
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updating, setUpdating] = useState('')
  const [notice, setNotice] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let active = true
    getTickets(token)
      .then((result) => {
        if (!active) return
        setTickets(result)
        setError('')
      })
      .catch((err) => {
        if (!active) return
        if (err instanceof ApiError && err.status === 401) {
          logout()
          return
        }
        setError(err instanceof ApiError ? err.message : 'Could not load tickets.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [token, refreshKey, logout])

  const visibleTickets = statusFilter
    ? tickets.filter((ticket) => ticket.status === statusFilter)
    : tickets

  function retryLoading() {
    setError('')
    setLoading(true)
    setRefreshKey((current) => current + 1)
  }

  function changeStatusFilter(event) {
    setStatusFilter(event.target.value)
    setError('')
  }

  async function handleStatusChange(ticket, status) {
    setUpdating(ticket._id)
    setNotice('')
    setError('')
    try {
      const updated = await updateTicketStatus(token, ticket._id, status)
      setTickets((current) => current.map((item) => item._id === updated._id ? updated : item))
      setNotice('Ticket status updated.')
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        logout()
        return
      }
      setError(err instanceof ApiError ? err.message : 'Could not update ticket status.')
    } finally {
      setUpdating('')
    }
  }

  return (
    <div className="app-shell">
      <main className="page-content">
        <div className="page-heading">
          <div>
            <p className="eyebrow">SUPPORT WORKSPACE</p>
            <h1>{isAdmin ? 'All tickets' : `Hello, ${user?.name?.split(' ')[0] || 'there'}`}</h1>
            <p className="page-subtitle">{isAdmin ? 'Review and manage requests across your team.' : 'Here’s what’s happening with your support requests.'}</p>
          </div>
          <Link className="button button-primary" to="/tickets/new"><span aria-hidden="true">＋</span> New ticket</Link>
        </div>

        <section className="summary-row" aria-label="Ticket overview">
          <div className="summary-card">
            <span className="summary-icon summary-icon-blue">▤</span>
            <div><span className="summary-label">Tickets shown</span><strong>{loading ? '—' : tickets.length}</strong></div>
          </div>
          <div className="summary-card">
            <span className="summary-icon summary-icon-amber">◷</span>
            <div><span className="summary-label">Open requests</span><strong>{loading ? '—' : tickets.filter((ticket) => ticket.status === 'open' || ticket.status === 'in-progress').length}</strong></div>
          </div>
          <div className="summary-note"><span className="online-dot" /> Your support workspace is up to date</div>
        </section>

        <section className="tickets-panel">
          <div className="panel-heading">
            <div><h2>Recent tickets</h2><p>Track progress and stay in the loop.</p></div>
            <label className="filter-control" htmlFor="status-filter">
              <span>Status</span>
              <select id="status-filter" value={statusFilter} onChange={changeStatusFilter}>
                <option value="">All statuses</option>
                {STATUSES.map((status) => <option value={status} key={status}>{formatLabel(status)}</option>)}
              </select>
            </label>
          </div>

          {error && <div className="alert alert-error panel-alert" role="alert">{error}<button type="button" className="text-button" onClick={retryLoading}>Try again</button></div>}
          {notice && <div className="alert alert-success panel-alert" role="status">{notice}</div>}
          {loading ? (
            <div className="state-box"><span className="spinner" /> Loading tickets…</div>
          ) : !error && visibleTickets.length === 0 ? (
            <div className="state-box empty-state">
              <span className="empty-icon">▤</span>
              <strong>No tickets to show</strong>
              <span>{statusFilter ? 'Try another status filter.' : 'Create a ticket when you need a hand.'}</span>
              {!statusFilter && <Link to="/tickets/new" className="button button-secondary">Create your first ticket</Link>}
            </div>
          ) : (
            <div className="ticket-list">
              {visibleTickets.map((ticket) => (
                <article className="ticket-card" key={ticket._id}>
                  <div className="ticket-main">
                    <div className="ticket-title-row">
                      <Link className="ticket-title" to={`/tickets/${ticket._id}`}>{ticket.title}</Link>
                      <span className={`badge priority-${ticket.priority}`}>{ticket.priority} priority</span>
                    </div>
                    <p className="ticket-description">{ticket.description}</p>
                    <span className="ticket-date">Created {formatDate(ticket.createdAt)}</span>
                  </div>
                  <div className="ticket-actions">
                    {isAdmin ? (
                      <label className="sr-only" htmlFor={`status-${ticket._id}`}>Update status for {ticket.title}</label>
                    ) : null}
                    {isAdmin ? (
                      <select id={`status-${ticket._id}`} className={`status-select status-${ticket.status}`} value={ticket.status} disabled={updating === ticket._id} onChange={(event) => handleStatusChange(ticket, event.target.value)}>
                        {STATUSES.map((status) => <option value={status} key={status}>{formatLabel(status)}</option>)}
                      </select>
                    ) : (
                      <span className={`badge status-badge status-${ticket.status}`}>{formatLabel(ticket.status)}</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
        <footer className="page-footer">HelpDesk Lite <span>·</span> Making support feel simple.</footer>
      </main>
    </div>
  )
}
