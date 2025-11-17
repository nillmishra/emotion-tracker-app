import React from 'react'

const WelcomeCard = ({ user }) => {
  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-6 mb-6">
      <h1 className="text-2xl font-bold mb-2">
        Welcome back, {user?.name || 'Friend'}! 👋
      </h1>
      <p className="text-blue-100">
        How are you feeling today? Let's check in on your mental wellness.
      </p>
    </div>
  )
}

export default WelcomeCard