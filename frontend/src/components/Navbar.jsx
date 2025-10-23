import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-40">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-indigo-600 rounded-md flex items-center justify-center text-white font-bold">AI</div>
          <Link to="/" className="font-semibold text-lg">AI Blog</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/" className="text-sm text-gray-700 hover:text-indigo-600">Home</Link>
          <Link to="/create" className="text-sm text-gray-700 hover:text-indigo-600">Create</Link>
          {user ? (
            <button className="text-sm text-gray-700 hover:text-indigo-600" onClick={() => { logout(); nav('/login'); }}>Logout</button>
          ) : (
            <div className="flex gap-2">
              <Link to="/login" className="text-sm text-gray-700 hover:text-indigo-600">Login</Link>
              <Link to="/signup" className="text-sm text-gray-700 hover:text-indigo-600">Sign up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
