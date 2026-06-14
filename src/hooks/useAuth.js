// src/hooks/useAuth.js
import { useState, useCallback } from 'react'
import {
  getSession,
  loginUser,
  logoutUser,
  registerUser,
} from '../utils/auth'

export function useAuth() {
  const [session, setSession] = useState(() => getSession())

  const login = useCallback((username, password) => {
    const result = loginUser(username, password)
    if (result.success) {
      setSession(getSession())
    }
    return result
  }, [])

  const register = useCallback((username, password) => {
    return registerUser(username, password)
  }, [])

  const logout = useCallback(() => {
    logoutUser()
    setSession(null)
  }, [])

  return {
    session,
    isAuthenticated: !!session,
    login,
    register,
    logout,
  }
}