import React, { createContext, useContext, useState, useEffect } from 'react'
import type { Alumni } from '../types'


interface AuthContextType {
user: Alumni | null
setUser: (u: Alumni | null) => void
logout: () => void
}


const AuthContext = createContext<AuthContextType | undefined>(undefined)


export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
const [user, setUser] = useState<Alumni | null>(() => {
const raw = localStorage.getItem('alumni_user')
return raw ? JSON.parse(raw) : null
})


useEffect(() => {
if (user) localStorage.setItem('alumni_user', JSON.stringify(user))
else localStorage.removeItem('alumni_user')
}, [user])


const logout = () => {
setUser(null)
localStorage.removeItem('alumni_user')
}


return <AuthContext.Provider value={{ user, setUser, logout }}>{children}</AuthContext.Provider>
}


export const useAuth = () => {
const ctx = useContext(AuthContext)
if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
return ctx
}