import { createContext, useContext, useState, useEffect } from 'react'
import api from '../api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('km_user')

    try {
      return saved ? JSON.parse(saved) : null
    } catch (error) {
      console.error('Invalid km_user in localStorage:', error)
      localStorage.removeItem('km_user')
      return null
    }
  })
  const [loading, setLoading] = useState(false)

  const login = async (phone, password) => {
    setLoading(true)
    try {
      const { data } = await api.post('/auth/login', { phone, password })
      localStorage.setItem('km_token', data.token)
      localStorage.setItem('km_user', JSON.stringify(data.user))
      setUser(data.user)
      return { success: true }
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Login failed' }
    } finally {
      setLoading(false)
    }
  }

  const register = async (formData) => {
    setLoading(true)
    try {
      const { data } = await api.post('/auth/register', formData)
      localStorage.setItem('km_token', data.token)
      localStorage.setItem('km_user', JSON.stringify(data.user))
      setUser(data.user)
      return { success: true }
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Registration failed' }
    } finally {
      setLoading(false)
    }
  }

  const updateProfile = async (updates) => {
    try {
      const { data } = await api.put('/auth/me', updates)
      localStorage.setItem('km_user', JSON.stringify(data))
      setUser(data)
      return { success: true }
    } catch (err) {
      return { success: false, message: err.response?.data?.message }
    }
  }

  const logout = () => {
    localStorage.removeItem('km_token')
    localStorage.removeItem('km_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
