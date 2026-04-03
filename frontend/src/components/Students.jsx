import React, { useState, useEffect } from 'react'

export default function Students() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingStudent, setEditingStudent] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    studentId: '',
    department: '',
    phone: '',
    address: ''
  })

  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      // Mock data for now
      const mockStudents = [
        { id: 1, name: 'John Doe', email: 'john.doe@university.edu', studentId: 'STU001', department: 'Computer Science', phone: '123-456-7890', address: '123 Main St' },
        { id: 2, name: 'Jane Smith', email: 'jane.smith@university.edu', studentId: 'STU002', department: 'Mathematics', phone: '123-456-7891', address: '456 Oak Ave' },
        { id: 3, name: 'Bob Johnson', email: 'bob.johnson@university.edu', studentId: 'STU003', department: 'Physics', phone: '123-456-7892', address: '789 Pine Rd' }
      ]
      setStudents(mockStudents)
    } catch (error) {
      console.error('Failed to fetch students:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingStudent) {
        setStudents(students.map(student =>
          student.id === editingStudent.id ? { ...student, ...formData } : student
        ))
      } else {
        const newStudent = {
          id: Date.now(),
          ...formData
        }
        setStudents([...students, newStudent])
      }
      resetForm()
    } catch (error) {
      console.error('Failed to save student:', error)
    }
  }

  const handleEdit = (student) => {
    setEditingStudent(student)
    setFormData({
      name: student.name,
      email: student.email,
      studentId: student.studentId,
      department: student.department,
      phone: student.phone,
      address: student.address
    })
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        setStudents(students.filter(student => student.id !== id))
      } catch (error) {
        console.error('Failed to delete student:', error)
      }
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      studentId: '',
      department: '',
      phone: '',
      address: ''
    })
    setEditingStudent(null)
    setShowForm(false)
  }

  if (loading) {
    return <div className="loading">Loading students...</div>
  }

  return (
    <div className="students">
      <div className="header">
        <h1>Students Management</h1>
        <button onClick={() => setShowForm(true)} className="add-btn">
          Add New Student
        </button>
      </div>

      {showForm && (
        <div className="modal">
          <div className="modal-content">
            <h2>{editingStudent ? 'Edit Student' : 'Add New Student'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Name:</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email:</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Student ID:</label>
                  <input
                    type="text"
                    value={formData.studentId}
                    onChange={(e) => setFormData({...formData, studentId: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Department:</label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({...formData, department: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Phone:</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Address:</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                  />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit">{editingStudent ? 'Update' : 'Add'} Student</button>
                <button type="button" onClick={resetForm}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="students-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Student ID</th>
              <th>Department</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.studentId}</td>
                <td>{student.department}</td>
                <td>{student.phone}</td>
                <td>
                  <button onClick={() => handleEdit(student)} className="edit-btn">Edit</button>
                  <button onClick={() => handleDelete(student.id)} className="delete-btn">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}