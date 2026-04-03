import React, { useState, useEffect } from 'react'

export default function Slides() {
  const [slides, setSlides] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSlides()
  }, [])

  const fetchSlides = async () => {
    try {
      const mockSlides = [
        { id: 1, title: 'Library Orientation', presenter: 'Alice Wilson', date: '2024-01-20', duration: '30 min', attendees: 45 },
        { id: 2, title: 'Research Methods Workshop', presenter: 'Dr. Smith', date: '2024-01-25', duration: '60 min', attendees: 32 }
      ]
      setSlides(mockSlides)
    } catch (error) {
      console.error('Failed to fetch slides:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading slides...</div>
  }

  return (
    <div className="slides">
      <h1>Slides & Presentations</h1>
      <div className="slides-table">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Presenter</th>
              <th>Date</th>
              <th>Duration</th>
              <th>Attendees</th>
            </tr>
          </thead>
          <tbody>
            {slides.map(slide => (
              <tr key={slide.id}>
                <td>{slide.title}</td>
                <td>{slide.presenter}</td>
                <td>{slide.date}</td>
                <td>{slide.duration}</td>
                <td>{slide.attendees}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}