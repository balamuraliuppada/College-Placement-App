import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { demoUsers, getStoredData, resetData, saveData } from '../data/mockData'
const AppContext = createContext(null)
export function AppProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('campusbridge_user') || 'null'))
  const [data, setData] = useState(getStoredData)
  useEffect(() => saveData(data), [data])
  const login = (email, password) => { const found = demoUsers.find(item => item.email === email && item.password === password); if (!found) return false; const safe = { ...found }; delete safe.password; setUser(safe); localStorage.setItem('campusbridge_user', JSON.stringify(safe)); return true }
  const logout = () => { setUser(null); localStorage.removeItem('campusbridge_user') }
  const resetDemo = () => setData(resetData())
  const value = useMemo(() => ({ user, data, setData, login, logout, resetDemo }), [user, data])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
export const useApp = () => useContext(AppContext)
