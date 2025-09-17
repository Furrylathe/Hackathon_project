import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { Toaster } from 'react-hot-toast'


const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user, logout } = useAuth()
    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            <header className="bg-white shadow">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link to="/" className="text-xl font-bold">Alumni Job Connect</Link>
                    <nav className="flex items-center gap-4">
                        <Link to="/jobs" className="text-sm">Jobs</Link>
                        {user ? (
                            <>
                                <Link to="/alumni/dashboard" className="text-sm">Dashboard</Link>
                                <button onClick={logout} className="text-sm">Logout</button>
                            </>
                        ) : (
                            <Link to="/login" className="text-sm">Sign in</Link>
                        )}
                    </nav>
                </div>
            </header>
            <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
            <Toaster position="top-right" />
        </div>
    )
}


export default AppShell