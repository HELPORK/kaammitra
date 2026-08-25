import { Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import BottomNav from './components/BottomNav'

import Home from './pages/Home'
import Search from './pages/Search'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import WorkerProfile from './pages/WorkerProfile'

const HIDE_NAV = ['/login']

export default function App() {
  const { pathname } = useLocation()
  const showNav = !HIDE_NAV.includes(pathname)

  return (
    <AuthProvider>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#18100A',
            color: 'white',
            fontFamily: "'Noto Sans', sans-serif",
            fontSize: '.82rem',
            fontWeight: '600',
            borderRadius: '12px',
            padding: '12px 18px',
          },
          duration: 2500,
        }}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/worker/:id" element={<WorkerProfile />} />
      </Routes>

      {showNav && <BottomNav />}
    </AuthProvider>
  )
}
