import React, { createContext, useContext, useState } from 'react'
import { MOCK_CURRENT_USER } from '../data/mockUsers'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(MOCK_CURRENT_USER)
  const [isAuthenticated, setIsAuthenticated] = useState(true)

  const login = (user) => {
    setCurrentUser(user)
    setIsAuthenticated(true)
  }

  const logout = () => {
    setCurrentUser(null)
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ currentUser, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}