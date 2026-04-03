import React, { useState, useEffect } from 'react'

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalStudents: 0,
    totalStaff: 0,
    activeIssues: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      // In a real app, you'd have API endpoints for these stats
      // For now, we'll use placeholder data
      setStats({
        totalBooks: 150,
        totalStudents: 500,
        totalStaff: 20,
        activeIssues: 45
      })
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading dashboard...</div>
  }

  return (
    <div className="dashboard">
      <h1>Library Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Books</h3>
          <div className="stat-number">{stats.totalBooks}</div>
        </div>
        <div className="stat-card">
          <h3>Total Students</h3>
          <div className="stat-number">{stats.totalStudents}</div>
        </div>
        <div className="stat-card">
          <h3>Staff Members</h3>
          <div className="stat-number">{stats.totalStaff}</div>
        </div>
        <div className="stat-card">
          <h3>Active Issues</h3>
          <div className="stat-number">{stats.activeIssues}</div>
        </div>
      </div>

      <div className="recent-activity">
        <h2>Recent Activity</h2>
        <div className="activity-list">
          <div className="activity-item">
            <span className="activity-time">2 hours ago</span>
            <span className="activity-desc">Book "Introduction to Algorithms" was issued to John Doe</span>
          </div>
          <div className="activity-item">
            <span className="activity-time">4 hours ago</span>
            <span className="activity-desc">Book "Data Structures" was returned by Jane Smith</span>
          </div>
          <div className="activity-item">
            <span className="activity-time">1 day ago</span>
            <span className="activity-desc">New book "Machine Learning Basics" was added to the library</span>
          </div>
        </div>
      </div>
    </div>
  )
}