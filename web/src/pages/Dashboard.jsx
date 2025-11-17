import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Dashboard() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Simple Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🧠</span>
            <span className="text-xl font-bold">MindfulBot</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/dashboard" className="px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">Dashboard</Link>
            <Link to="/chat" className="px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">Chat</Link>
            <Link to="/mood-journal" className="px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">Mood</Link>
            <Link to="/resources" className="px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">Resources</Link>
            <Link to="/profile" className="px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">Profile</Link>
            <button onClick={logout} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Card */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-8 mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}! 👋</h1>
          <p className="text-blue-100">How are you feeling today?</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl mb-2">❤️</div>
            <p className="text-sm text-gray-600">Mood Score</p>
            <p className="text-3xl font-bold text-blue-600">7.5</p>
            <p className="text-sm text-green-600">+0.5 from last week</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl mb-2">💬</div>
            <p className="text-sm text-gray-600">Sessions</p>
            <p className="text-3xl font-bold text-purple-600">12</p>
            <p className="text-sm text-gray-500">This month</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl mb-2">🔥</div>
            <p className="text-sm text-gray-600">Streak</p>
            <p className="text-3xl font-bold text-orange-600">5</p>
            <p className="text-sm text-gray-500">Days</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl mb-2">📚</div>
            <p className="text-sm text-gray-600">Resources</p>
            <p className="text-3xl font-bold text-green-600">8</p>
            <p className="text-sm text-gray-500">Completed</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link to="/chat" className="bg-blue-50 p-8 rounded-lg hover:bg-blue-100 border-2 border-blue-100">
            <div className="text-4xl mb-3">💬</div>
            <h3 className="font-bold text-xl mb-2">Start Chat Session</h3>
            <p className="text-gray-600">Talk to your AI companion</p>
          </Link>
          <Link to="/mood-journal" className="bg-purple-50 p-8 rounded-lg hover:bg-purple-100 border-2 border-purple-100">
            <div className="text-4xl mb-3">📊</div>
            <h3 className="font-bold text-xl mb-2">Track Your Mood</h3>
            <p className="text-gray-600">Log how you're feeling today</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard