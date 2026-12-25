import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import axios from 'axios'

const API = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem('ku-access-token')
    if (!token) {
      setUser(null)
      setLoading(false)
      return
    }
    try {
      const { data } = await axios.get(`${API}/accounts/me/`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setUser(data)
    } catch {
      localStorage.removeItem('ku-access-token')
      localStorage.removeItem('ku-refresh-token')
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshUser()
  }, [refreshUser])

  const login = async (username, password) => {
    const { data } = await axios.post(`${API}/accounts/login/`, {
      username,
      password,
    })
    localStorage.setItem('ku-access-token', data.access)
    localStorage.setItem('ku-refresh-token', data.refresh)
    const me = await axios.get(`${API}/accounts/me/`, {
      headers: { Authorization: `Bearer ${data.access}` },
    })
    setUser(me.data)
    return me.data
  }

  const logout = () => {
    localStorage.removeItem('ku-access-token')
    localStorage.removeItem('ku-refresh-token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}