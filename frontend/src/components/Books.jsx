import React, { useState, useEffect } from 'react'

export default function Books() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingBook, setEditingBook] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    publicationYear: '',
    genre: '',
    availableCopies: 1
  })

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    try {
      // In a real app, this would fetch from your API
      // For now, using placeholder data
      const mockBooks = [
        { id: 1, title: 'Introduction to Algorithms', author: 'Cormen et al.', isbn: '978-0262033848', publicationYear: 2009, genre: 'Computer Science', availableCopies: 5 },
        { id: 2, title: 'Clean Code', author: 'Robert C. Martin', isbn: '978-0132350884', publicationYear: 2008, genre: 'Programming', availableCopies: 3 },
        { id: 3, title: 'The Pragmatic Programmer', author: 'Hunt and Thomas', isbn: '978-0201616224', publicationYear: 1999, genre: 'Programming', availableCopies: 2 }
      ]
      setBooks(mockBooks)
    } catch (error) {
      console.error('Failed to fetch books:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingBook) {
        // Update existing book
        setBooks(books.map(book =>
          book.id === editingBook.id ? { ...book, ...formData } : book
        ))
      } else {
        // Add new book
        const newBook = {
          id: Date.now(),
          ...formData
        }
        setBooks([...books, newBook])
      }
      resetForm()
    } catch (error) {
      console.error('Failed to save book:', error)
    }
  }

  const handleEdit = (book) => {
    setEditingBook(book)
    setFormData({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      publicationYear: book.publicationYear,
      genre: book.genre,
      availableCopies: book.availableCopies
    })
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        setBooks(books.filter(book => book.id !== id))
      } catch (error) {
        console.error('Failed to delete book:', error)
      }
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      author: '',
      isbn: '',
      publicationYear: '',
      genre: '',
      availableCopies: 1
    })
    setEditingBook(null)
    setShowForm(false)
  }

  if (loading) {
    return <div className="loading">Loading books...</div>
  }

  return (
    <div className="books">
      <div className="header">
        <h1>Books Management</h1>
        <button onClick={() => setShowForm(true)} className="add-btn">
          Add New Book
        </button>
      </div>

      {showForm && (
        <div className="modal">
          <div className="modal-content">
            <h2>{editingBook ? 'Edit Book' : 'Add New Book'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Title:</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Author:</label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({...formData, author: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>ISBN:</label>
                  <input
                    type="text"
                    value={formData.isbn}
                    onChange={(e) => setFormData({...formData, isbn: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Publication Year:</label>
                  <input
                    type="number"
                    value={formData.publicationYear}
                    onChange={(e) => setFormData({...formData, publicationYear: parseInt(e.target.value)})}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Genre:</label>
                  <input
                    type="text"
                    value={formData.genre}
                    onChange={(e) => setFormData({...formData, genre: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Available Copies:</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.availableCopies}
                    onChange={(e) => setFormData({...formData, availableCopies: parseInt(e.target.value)})}
                    required
                  />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit">{editingBook ? 'Update' : 'Add'} Book</button>
                <button type="button" onClick={resetForm}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="books-table">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>ISBN</th>
              <th>Genre</th>
              <th>Available Copies</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map(book => (
              <tr key={book.id}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.isbn}</td>
                <td>{book.genre}</td>
                <td>{book.availableCopies}</td>
                <td>
                  <button onClick={() => handleEdit(book)} className="edit-btn">Edit</button>
                  <button onClick={() => handleDelete(book.id)} className="delete-btn">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}