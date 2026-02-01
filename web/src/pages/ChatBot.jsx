// src/pages/ChatBot.jsx
import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { chatService } from '../services/chatService'

function ChatBot() {
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      text: "Hello! I'm MindfulBot. How are you feeling today? 💜", 
      sender: 'bot', 
      timestamp: new Date()
    }
  ])
  const [conversationId, setConversationId] = useState(null)
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [error, setError] = useState(null)
  const endRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async () => {
    if (!inputMessage.trim() || isTyping) return

    const userMsg = { 
      id: Date.now(), 
      text: inputMessage, 
      sender: 'user', 
      timestamp: new Date() 
    }
    
    setMessages(prev => [...prev, userMsg])
    setInputMessage('')
    setIsTyping(true)
    setError(null)

    try {
      const res = await chatService.sendMessage(userMsg.text, conversationId)
      
      if (!res.success) {
        throw new Error(res.message || 'Failed to get response')
      }

      if (res.conversationId) {
        setConversationId(res.conversationId)
      }

      const botMsg = {
        id: Date.now() + 1,
        text: res.message,
        sender: 'bot',
        timestamp: new Date(),
        suggestedActions: res.suggestedActions || [],
        needsCrisisSupport: res.needsCrisisSupport || false,
        crisisResources: res.crisisResources || null,
        model: res.model
      }
      
      setMessages(prev => [...prev, botMsg])

    } catch (err) {
      console.error('Chat error:', err)
      
      const status = err?.response?.status
      const errorMsg = err?.response?.data?.message || err.message

      if (status === 401) {
        setError('Please login to continue')
        navigate('/login')
        return
      }

      // Show error message
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: `Sorry, I encountered an error: ${errorMsg}. Please try again.`,
        sender: 'bot',
        timestamp: new Date(),
        isError: true
      }])
      
      setError(errorMsg)
    } finally {
      setIsTyping(false)
    }
  }

  const handleSuggestedAction = (action) => {
    setInputMessage(action)
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const lastBotMessage = [...messages].reverse().find(m => m.sender === 'bot' && !m.isError)

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="max-w-4xl mx-auto w-full p-4 flex-1 mt-10">
        <div className="bg-white rounded-lg shadow-lg h-[calc(100vh-160px)] flex flex-col">

          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-lg">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-semibold text-lg">MindfulBot</h2>
                <p className="text-sm text-blue-100">AI-Powered Mental Health Support</p>
              </div>
              <div className="flex items-center gap-2 text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                Online
              </div>
            </div>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="bg-red-50 border-b border-red-200 text-red-700 px-4 py-2 text-sm flex justify-between items-center">
              <span>⚠️ {error}</span>
              <button 
                onClick={() => setError(null)}
                className="text-red-500 hover:text-red-700"
              >
                ✕
              </button>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map(m => (
              <div key={m.id}>
                <div className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {/* Bot Avatar */}
                  {m.sender === 'bot' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm mr-2 flex-shrink-0">
                      🤖
                    </div>
                  )}
                  
                  <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                    m.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-sm'
                      : m.isError
                      ? 'bg-red-50 text-red-800 border border-red-200 rounded-bl-sm'
                      : m.needsCrisisSupport
                      ? 'bg-red-50 text-red-900 border border-red-300 rounded-bl-sm'
                      : 'bg-white text-gray-900 shadow-sm rounded-bl-sm'
                  }`}>
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{m.text}</p>
                    
                    {/* Model indicator */}
                    {m.sender === 'bot' && m.model && !m.isError && (
                      <div className="mt-2 pt-2 border-t border-gray-100">
                        <span className="text-xs text-green-600 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                          Powered by {m.model.replace('models/', '')}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* User Avatar */}
                  {m.sender === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm ml-2 flex-shrink-0">
                      👤
                    </div>
                  )}
                </div>

                {/* Crisis Resources */}
                {m.crisisResources && (
                  <div className="mt-3 ml-10 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="font-semibold text-red-800 mb-3">🆘 Immediate Help Available</p>
                    <div className="space-y-2 text-sm">
                      <a href="tel:988" className="flex items-center gap-2 text-red-700 hover:underline">
                        📞 Suicide Prevention: 988
                      </a>
                      <p className="text-red-700">📱 Crisis Text: Text HOME to 741741</p>
                      <a href="tel:911" className="flex items-center gap-2 text-red-700 hover:underline">
                        🚨 Emergency: 911
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm mr-2">
                  🤖
                </div>
                <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={endRef} />
          </div>

          {/* Suggested Actions */}
          {lastBotMessage?.suggestedActions?.length > 0 && !isTyping && (
            <div className="px-4 py-3 bg-gray-100 border-t flex flex-wrap gap-2">
              <span className="text-xs text-gray-500 w-full mb-1">Quick actions:</span>
              {lastBotMessage.suggestedActions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestedAction(action)}
                  className="text-sm px-3 py-1.5 bg-white border border-blue-200 text-blue-600 rounded-full hover:bg-blue-50 transition-colors"
                >
                  {action}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="border-t p-4 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-full text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={isTyping}
              />
              <button
                onClick={sendMessage}
                disabled={isTyping || !inputMessage.trim()}
                className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isTyping ? '...' : 'Send'}
              </button>
            </div>
          </div>

          {/* Return Home */}
          <div className="text-center py-3 border-t bg-gray-50 rounded-b-lg">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium"
            >
              ← Return to Dashboard
            </Link>
          </div>

        </div>
      </div>
    </div>
  )
}

export default ChatBot