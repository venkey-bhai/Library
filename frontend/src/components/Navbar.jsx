import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar({ user, onLogout }) {
  const location = useLocation()

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Libra Library</Link>
      </div>
      <div className="navbar-menu">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
          Dashboard
        </Link>
        <Link to="/books" className={location.pathname === '/books' ? 'active' : ''}>
          Books
        </Link>
        <Link to="/students" className={location.pathname === '/students' ? 'active' : ''}>
          Students
        </Link>
        <Link to="/staff" className={location.pathname === '/staff' ? 'active' : ''}>
          Staff
        </Link>
        <Link to="/issue-records" className={location.pathname === '/issue-records' ? 'active' : ''}>
          Issue Records
        </Link>
        <Link to="/departments" className={location.pathname === '/departments' ? 'active' : ''}>
          Departments
        </Link>
        <Link to="/slides" className={location.pathname === '/slides' ? 'active' : ''}>
          Slides
        </Link>
      </div>
      <div className="navbar-user">
        <span>Welcome, {user?.username}</span>
        <button onClick={onLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  )
}