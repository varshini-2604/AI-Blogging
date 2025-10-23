import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import DashboardPage from './pages/DashboardPage'
import PostEditorPage from './pages/PostEditorPage'
import PostDetailPage from './pages/PostDetailPage'

function Protected({ children }) {
  const { token } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col bg-white text-gray-900">
        <Navbar />
        <main className="flex-1 container mx-auto p-4 mt-20">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/" element={<DashboardPage />} />
            <Route path="/posts/:id" element={<PostDetailPage />} />
            <Route path="/create" element={<Protected><PostEditorPage /></Protected>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  )
}
