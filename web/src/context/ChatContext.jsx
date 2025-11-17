import React, { createContext, useState, useContext } from 'react'

const ChatContext = createContext()

export const useChat = () => {
  const context = useContext(ChatContext)
  if (!context) {
    return { conversations: [], currentConversation: null }
  }
  return context
}

export const ChatProvider = ({ children }) => {
  const [conversations, setConversations] = useState([])
  const [currentConversation, setCurrentConversation] = useState(null)

  return (
    <ChatContext.Provider value={{ conversations, currentConversation }}>
      {children}
    </ChatContext.Provider>
  )
}