import React from 'react'
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'

// Import all pages
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import ChatBot from './pages/ChatBot'
import MoodJournal from './pages/MoodJournal'
import Resources from './pages/Resources'
import Profile from './pages/Profile'
import Emergency from './pages/Emergency'
import NotFound from './pages/NotFound'
import Header from './components/common/Header'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}

// Routes Component
function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/emergency" element={<Emergency />} />
      
      {/* Protected Routes */}
      <Route path="/dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
      <Route path="/chat" element={<PrivateRoute><ChatBot /></PrivateRoute>} />
      <Route path="/mood-journal" element={<PrivateRoute><MoodJournal /></PrivateRoute>} />
      <Route path="/resources" element={<PrivateRoute><Resources /></PrivateRoute>} />
      <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
      
      {/* 404 Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

// Private Route Component
function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

// Dashboard Page Component (kept here for now)
function DashboardPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-2xl mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome, {user?.name}! 👋</h1>
          <p className="text-blue-100 text-lg">How are you feeling today?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="text-3xl mb-2">❤️</div>
            <p className="text-gray-600 text-sm">Mood Score</p>
            <p className="text-3xl font-bold text-blue-600">7.5</p>
            <p className="text-sm text-green-600">+0.5 this week</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="text-3xl mb-2">💬</div>
            <p className="text-gray-600 text-sm">Chat Sessions</p>
            <p className="text-3xl font-bold text-purple-600">12</p>
            <p className="text-sm text-gray-500">This month</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="text-3xl mb-2">🔥</div>
            <p className="text-gray-600 text-sm">Streak</p>
            <p className="text-3xl font-bold text-orange-600">5</p>
            <p className="text-sm text-gray-500">Days</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="text-3xl mb-2">📚</div>
            <p className="text-gray-600 text-sm">Resources</p>
            <p className="text-3xl font-bold text-green-600">8</p>
            <p className="text-sm text-gray-500">Completed</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button 
            onClick={() => navigate('/chat')}
            className="bg-blue-50 p-8 rounded-xl border-2 border-blue-100 hover:border-blue-300 transition-all text-left"
          >
            <div className="text-4xl mb-3">💬</div>
            <h3 className="text-xl font-bold mb-2 text-gray-800">Start Chat Session</h3>
            <p className="text-gray-600">Talk to your AI companion</p>
          </button>
          <button 
            onClick={() => navigate('/mood-journal')}
            className="bg-purple-50 p-8 rounded-xl border-2 border-purple-100 hover:border-purple-300 transition-all text-left"
          >
            <div className="text-4xl mb-3">📊</div>
            <h3 className="text-xl font-bold mb-2 text-gray-800">Track Your Mood</h3>
            <p className="text-gray-600">Log how you're feeling today</p>
          </button>
        </div>
      </div>
    </div>
  )
}

export default App