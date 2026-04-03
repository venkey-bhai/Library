import React, { useState, useEffect } from 'react'

export default function IssueRecords() {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRecords()
  }, [])

  const fetchRecords = async () => {
    try {
      const mockRecords = [
        { id: 1, bookTitle: 'Introduction to Algorithms', studentName: 'John Doe', issueDate: '2024-01-15', dueDate: '2024-02-15', returnDate: null, status: 'Issued' },
        { id: 2, bookTitle: 'Clean Code', studentName: 'Jane Smith', issueDate: '2024-01-10', dueDate: '2024-02-10', returnDate: '2024-01-25', status: 'Returned' }
      ]
      setRecords(mockRecords)
    } catch (error) {
      console.error('Failed to fetch issue records:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading issue records...</div>
  }

  return (
    <div className="issue-records">
      <h1>Issue Records</h1>
      <div className="records-table">
        <table>
          <thead>
            <tr>
              <th>Book Title</th>
              <th>Student Name</th>
              <th>Issue Date</th>
              <th>Due Date</th>
              <th>Return Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map(record => (
              <tr key={record.id}>
                <td>{record.bookTitle}</td>
                <td>{record.studentName}</td>
                <td>{record.issueDate}</td>
                <td>{record.dueDate}</td>
                <td>{record.returnDate || '-'}</td>
                <td className={`status ${record.status.toLowerCase()}`}>{record.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}