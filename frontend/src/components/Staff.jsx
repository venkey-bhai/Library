import React, { useState, useEffect } from 'react'

export default function Staff() {
  const [staff, setStaff] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStaff()
  }, [])

  const fetchStaff = async () => {
    try {
      const mockStaff = [
        { id: 1, name: 'Alice Wilson', email: 'alice.wilson@library.edu', role: 'Librarian', phone: '123-456-7893' },
        { id: 2, name: 'Charlie Brown', email: 'charlie.brown@library.edu', role: 'Assistant Librarian', phone: '123-456-7894' }
      ]
      setStaff(mockStaff)
    } catch (error) {
      console.error('Failed to fetch staff:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading staff...</div>
  }

  return (
    <div className="staff">
      <h1>Staff Management</h1>
      <div className="staff-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Phone</th>
            </tr>
          </thead>
          <tbody>
            {staff.map(member => (
              <tr key={member.id}>
                <td>{member.name}</td>
                <td>{member.email}</td>
                <td>{member.role}</td>
                <td>{member.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}