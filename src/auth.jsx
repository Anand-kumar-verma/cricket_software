import { createContext, useContext, useState } from 'react'
import { DEMO_USER } from './data/mock'

// Static UI only: "login" stores the demo user in localStorage.
const AuthCtx = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'))
  const loginDemo = () => { localStorage.setItem('user', JSON.stringify(DEMO_USER)); setUser(DEMO_USER) }
  const logout = () => { localStorage.removeItem('user'); setUser(null) }
  return <AuthCtx.Provider value={{ user, loginDemo, logout }}>{children}</AuthCtx.Provider>
}

export const useAuth = () => useContext(AuthCtx)
