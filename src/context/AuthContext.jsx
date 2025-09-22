import React, { createContext, useState, useEffect } from 'react'
export const AuthContext = createContext()
export function AuthProvider({ children }) {
const [user, setUser] = useState(() => {
try {
return JSON.parse(localStorage.getItem('petadopt_user')) || null
} catch { return null }
})


useEffect(() => {
localStorage.setItem('petadopt_user', JSON.stringify(user))
}, [user])


const login = (email, name) => setUser({ email, name })
const signup = (email, name) => setUser({ email, name })
const logout = () => setUser(null)


return (
<AuthContext.Provider value={{ user, login, signup, logout }}>
{children}
</AuthContext.Provider>
)
}