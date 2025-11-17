import React from 'react'

const ChatSidebar = () => {
  return (
    <div className="bg-white border-r border-gray-200 p-4">
      <h3 className="font-semibold mb-4">Recent Conversations</h3>
      <div className="space-y-2">
        <div className="p-3 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200">
          <p className="text-sm font-medium">Today's Check-in</p>
          <p className="text-xs text-gray-500">2 hours ago</p>
        </div>
      </div>
    </div>
  )
}

export default ChatSidebar
