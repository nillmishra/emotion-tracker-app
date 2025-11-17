import React from 'react'
import { Link } from 'react-router-dom'

function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-4">🧠 MindfulBot</h1>
        <p className="text-xl text-gray-700 mb-8">Your Mental Health Companion</p>
        <div className="space-x-4">
          <Link to="/login" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Login
          </Link>
          <Link to="/register" className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
            Register
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Landing