import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Logs from './pages/Logs'
import UploadLog from './pages/UploadLog'
import LogDetails from './pages/LogDetails'
import Analysis from './pages/Analysis'
import Recommendations from './pages/Recommendations'
import Admin from './pages/Admin'
import ProtectedRoute from './routes/ProtectedRoute'
import AnalysisDetail from './pages/AnalysisDetail'
import ErrorBoundary from './components/ErrorBoundary'

export default function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="container mx-auto px-4 py-6 flex-1">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/analysis/log/:logId" element={<ProtectedRoute><AnalysisDetail/></ProtectedRoute>} />

            <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/logs" element={<ProtectedRoute><Logs /></ProtectedRoute>} />
            <Route path="/upload" element={<ProtectedRoute><UploadLog /></ProtectedRoute>} />
            <Route path="/logs/:id" element={<ProtectedRoute><LogDetails /></ProtectedRoute>} />
            <Route path="/analysis" element={<ProtectedRoute><Analysis /></ProtectedRoute>} />
            <Route path="/recommendations/:logId" element={<ProtectedRoute><Recommendations /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
          </Routes>
        </main>
      </div>
    </ErrorBoundary>
  )
}