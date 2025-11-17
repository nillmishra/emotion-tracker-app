import React from 'react'
import { Link } from 'react-router-dom'
import { HiChat, HiHeart, HiBookOpen, HiChartBar } from 'react-icons/hi2'

const QuickActions = () => {
  const actions = [
    {
      title: 'Start Chat',
      description: 'Talk to MindfulBot',
      icon: HiChat,
      link: '/chat',
      color: 'blue'
    },
    {
      title: 'Track Mood',
      description: 'Log how you feel',
      icon: HiHeart,
      link: '/mood-journal',
      color: 'pink'
    },
    {
      title: 'Resources',
      description: 'Explore content',
      icon: HiBookOpen,
      link: '/resources',
      color: 'green'
    },
    {
      title: 'Analytics',
      description: 'View progress',
      icon: HiChartBar,
      link: '/mood-journal',
      color: 'purple'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {actions.map((action, index) => (
        <Link
          key={index}
          to={action.link}
          className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow"
        >
          <div className="flex items-start space-x-4">
            <div className={`p-3 bg-${action.color}-100 rounded-lg`}>
              <action.icon className={`w-6 h-6 text-${action.color}-600`} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">{action.title}</h3>
              <p className="text-sm text-gray-600">{action.description}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default QuickActions