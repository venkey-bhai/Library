import React, { useEffect, useState } from 'react'

export default function Example() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch('/api/hello')
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(() => setMessage('Could not reach API'))
  }, [])

  return (
    <div className="example">
      <p>API says: {message}</p>
    </div>
  )
}
