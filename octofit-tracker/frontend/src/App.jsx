import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import Activities from './components/Activities'
import Leaderboard from './components/Leaderboard'
import Teams from './components/Teams'
import Users from './components/Users'
import Workouts from './components/Workouts'
import { API_BASE_URL, codespaceName } from './lib/api'
import './App.css'

function App() {
  const links = [
    { to: '/users', label: 'Users' },
    { to: '/teams', label: 'Teams' },
    { to: '/activities', label: 'Activities' },
    { to: '/leaderboard', label: 'Leaderboard' },
    { to: '/workouts', label: 'Workouts' },
  ]

  return (
    <div className="app-shell">
      <header className="border-bottom bg-body-tertiary">
        <div className="container py-3 d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <h1 className="h3 m-0">Octofit Tracker</h1>
            <p className="text-secondary m-0">Presentation tier powered by React 19 + Vite</p>
          </div>
          <div className="small text-end">
            <div className="text-secondary">API base</div>
            <div className="fw-semibold">{API_BASE_URL}</div>
          </div>
        </div>
      </header>

      <main className="container py-4">
        {!codespaceName && (
          <div className="alert alert-warning" role="alert">
            <strong>VITE_CODESPACE_NAME is not set.</strong>{' '}
            Requests are using a safe fallback: <code>http://localhost:8000/api</code>.
            Define VITE_CODESPACE_NAME in .env.local to use the Codespaces URL format.
          </div>
        )}

        <nav className="nav nav-pills flex-wrap gap-2 mb-4">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `nav-link${isActive ? ' active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="content-panel">
          <Routes>
            <Route path="/" element={<Navigate to="/users" replace />} />
            <Route path="/users" element={<Users />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/workouts" element={<Workouts />} />
            <Route path="*" element={<Navigate to="/users" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

export default App
