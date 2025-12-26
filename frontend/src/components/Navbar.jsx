import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'


export default function Navbar() {
    const { user, logout } = useContext(AuthContext)
    const nav = useNavigate()


    const handleLogout = () => { logout(); nav('/login') }


    return (
        <header className="bg-white shadow">
            <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                <Link to="/" className="text-xl font-semibold">BugTrace</Link>


                <nav className="flex items-center space-x-4">
                    <Link to="/" className="hover:underline">Dashboard</Link>
                    <Link to="/logs" className="hover:underline">Logs</Link>
                    <Link to="/upload" className="hover:underline">Upload</Link>
                    <Link to="/analysis" className="hover:underline">Analysis</Link>
                    {user ? (
                        <>
                            <span className="px-3 py-1 text-sm border border-gray-300 rounded">{user.email || user.sub}</span>
                            <button onClick={handleLogout} className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">Login</Link>
                            <Link to="/register" className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">Register</Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    )
}