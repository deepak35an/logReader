import React, { createContext, useState, useEffect } from 'react'
import { jwtDecode } from 'jwt-decode'   // <-- FIXED

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('bt_token')
    if (token) {
      try {
        const decoded = jwtDecode(token) || {}
        setUser({ token, ...decoded })
      } catch (e) {
        setUser({ token })
      }
    }
    setLoading(false)
  }, [])

  const login = (token) => {
    localStorage.setItem('bt_token', token)
    try {
      const decoded = jwtDecode(token) || {}
      setUser({ token, ...decoded })
    } catch (e) {
      setUser({ token })
    }
  }

  const logout = () => {
    localStorage.removeItem('bt_token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}
