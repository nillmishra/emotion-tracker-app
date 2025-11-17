import React from 'react'

const RecentActivity = () => {
  const activities = [
    { id: 1, type: 'mood', description: 'Logged mood as Happy', time: '2 hours ago' },
    { id: 2, type: 'chat', description: 'Chat session completed', time: '5 hours ago' },
    { id: 3, type: 'resource', description: 'Read anxiety management guide', time: '1 day ago' },
  ]

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
      <div className="space-y-3">
        {activities.map(activity => (
          <div key={activity.id} className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-gray-900">{activity.description}</p>
              <p className="text-xs text-gray-500">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RecentActivity