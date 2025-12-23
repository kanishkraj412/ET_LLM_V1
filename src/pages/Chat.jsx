import { useState, useEffect } from 'react'
import Layout from '../components/Layout/Layout'
import ChatWindow from '../components/Chat/ChatWindow'
import { chatService } from '../services/api'

const Chat = ({ onLogout }) => {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const handleSendMessage = async (messageText) => {
    // Add user message immediately
    const userMessage = {
      id: Date.now(),
      sender: 'user',
      content: messageText,
      timestamp: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, userMessage])
    setLoading(true)

    try {
      const response = await chatService.sendMessage(messageText)
      const assistantMessage = {
        id: Date.now() + 1,
        sender: 'assistant',
        content: response.reply || 'This is a prototype response. AI integration coming soon.',
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, assistantMessage])
    } catch (err) {
      const errorMessage = {
        id: Date.now() + 1,
        sender: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout user={user} onLogout={onLogout}>
      <ChatWindow messages={messages} onSendMessage={handleSendMessage} loading={loading} />
    </Layout>
  )
}

export default Chat

