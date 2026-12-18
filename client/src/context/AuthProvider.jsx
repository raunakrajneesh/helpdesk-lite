import { useCallback, useMemo, useState } from 'react'
import { login as loginRequest, register as registerRequest } from '../api'
import { AuthContext } from './auth-context'

const TOKEN_KEY = 'helpdesk-token'
const USER_KEY = 'helpdesk-user'

function readStoredUser() {
  try {
    const user = JSON.parse(localStorage.getItem(USER_KEY))
    return user && typeof user.role === 'string' ? user : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY))
  const [user, setUser] = useState(readStoredUser)

  const saveSession = useCallback(({ token: nextToken, user: nextUser }) => {
    localStorage.setItem(TOKEN_KEY, nextToken)
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser))
    setToken(nextToken)
    setUser(nextUser)
  }, [])

  const login = useCallback(async (credentials) => {
    const session = await loginRequest(credentials)
    saveSession(session)
    return session.user
  }, [saveSession])

  const register = useCallback(async (details) => {
    const session = await registerRequest(details)
    saveSession(session)
    return session.user
  }, [saveSession])

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    setToken(null)
    setUser(null)
  }, [])

  const value = useMemo(() => ({
    token,
    user,
    isAdmin: user?.role === 'admin',
    login,
    register,
    logout,
  }), [token, user, login, register, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
