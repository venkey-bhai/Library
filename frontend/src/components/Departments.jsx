import React, { useState, useEffect } from 'react'

export default function Departments() {
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDepartments()
  }, [])

  const fetchDepartments = async () => {
    try {
      const mockDepartments = [
        { id: 1, name: 'Computer Science', code: 'CS', head: 'Dr. Smith', studentCount: 150 },
        { id: 2, name: 'Mathematics', code: 'MATH', head: 'Dr. Johnson', studentCount: 120 },
        { id: 3, name: 'Physics', code: 'PHYS', head: 'Dr. Williams', studentCount: 100 }
      ]
      setDepartments(mockDepartments)
    } catch (error) {
      console.error('Failed to fetch departments:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading departments...</div>
  }

  return (
    <div className="departments">
      <h1>Departments</h1>
      <div className="departments-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Code</th>
              <th>Head</th>
              <th>Student Count</th>
            </tr>
          </thead>
          <tbody>
            {departments.map(dept => (
              <tr key={dept.id}>
                <td>{dept.name}</td>
                <td>{dept.code}</td>
                <td>{dept.head}</td>
                <td>{dept.studentCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}