import { Link, NavLink, Outlet } from 'react-router-dom'
import './App.css'

export function Layout() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="wordmark" to="/">
            IndieGate
          </Link>
          <nav className="nav" aria-label="Primary">
            <Link to="/#platform">Platform</Link>
            <Link to="/#developers">Developers</Link>
            <Link to="/#players">Players</Link>
            <NavLink
              to="/browse"
              className={({ isActive }) => (isActive ? 'nav-link-active' : undefined)}
            >
              Browse
            </NavLink>
            <NavLink
              to="/submit"
              className={({ isActive }) => (isActive ? 'nav-link-active' : undefined)}
            >
              Submit
            </NavLink>
          </nav>
          <Link className="btn btn-ghost header-cta" to="/#early-access">
            Early access
          </Link>
        </div>
      </header>

      <Outlet />

      <footer className="site-footer">
        <div className="shell footer-inner">
          <Link className="wordmark wordmark-muted" to="/">
            IndieGate
          </Link>
          <p className="footer-tagline">
            Early playtests. Structured feedback. Indie-first.
          </p>
        </div>
      </footer>
    </div>
  )
}
