import React, { useContext, useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/ProfilePage'
import { Toaster } from 'react-hot-toast'
import { AuthContext } from '../context/AuthContext'

const App = () => {
  const { authUser } = useContext(AuthContext);

  useEffect(() => {
    // Check if the user has already visited the site in this session/browser
    const hasVisited = localStorage.getItem('hasVisited');

    if (!hasVisited) {
      // Send the notify request without blocking anything
      fetch(`${import.meta.env.VITE_BACKEND_URL}/api/auth/notify-visit`, { method: 'POST' })
        .then(() => {
          localStorage.setItem('hasVisited', 'true');
        })
        .catch(err => console.log('Notification failed:', err));
    }
  }, []);

  return (
    <div className="bg-[url('/bgImage.svg')] bg-no-repeat bg-center bg-cover min-h-screen">
      <Toaster />
      <Routes>
        <Route path="/" element={authUser ? <HomePage /> : <Navigate to={"/login"} />} />
        <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to={"/"} />} />
        <Route path="/profile" element={authUser ? <ProfilePage /> : <Navigate to={"/login"} />} />
      </Routes>
    </div>
  )
}

export default App