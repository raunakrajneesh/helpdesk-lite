import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export default function Navbar() {
  const { user, logout } = useAuth()

  return (
    <header className="topbar">
      <Link className="brand" to="/" aria-label="HelpDesk home">
        <span className="brand-mark">H</span>
        <span>HelpDesk<span className="brand-light"> Lite</span></span>
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/" end>Tickets</NavLink>
        <NavLink className="new-ticket-link" to="/tickets/new">New ticket</NavLink>
      </nav>
      <div className="account">
        <div className="account-copy">
          <strong>{user?.name}</strong>
          <span>{user?.role === 'admin' ? 'Administrator' : 'Support portal'}</span>
        </div>
        <button className="button button-quiet button-small" type="button" onClick={logout}>Sign out</button>
      </div>
    </header>
  )
}
