import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Signup from './pages/Signup.jsx'
import Signin from './pages/Signin.jsx'
import Tasks from './pages/Tasks.jsx'

function App() {
  const [isAuthed, setIsAuthed] = useState(false)

  useEffect(() => {
    // naive check: call /api/tasks to see if cookie is valid
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/health`).then(() => {})
  }, [])

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: 16 }}>
      <nav style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <Link to="/">Tasks</Link>
        <Link to="/signin">Sign In</Link>
        <Link to="/signup">Sign Up</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Tasks />} />
        <Route path="/signin" element={<Signin onAuthed={() => setIsAuthed(true)} />} />
        <Route path="/signup" element={<Signup onAuthed={() => setIsAuthed(true)} />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  )
}

export default App


