const express = require('express')
const cors = require('cors')
const path = require('path')

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Mock User Database (In-memory for prototype)
const users = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@company.com',
    password: 'admin123', // In production, this should be hashed
    role: 'admin',
    isActive: true,
  },
  {
    id: '2',
    name: 'John Doe',
    email: 'user@company.com',
    password: 'user123', // In production, this should be hashed
    role: 'user',
    isActive: true,
  },
]

// Simple token storage (In production, use JWT properly)
const tokens = new Map()

// Authentication Routes
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' })
  }

  const user = users.find(
    (u) => u.email === email && u.password === password && u.isActive
  )

  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password' })
  }

  // Generate simple token (In production, use JWT)
  const token = `token_${Date.now()}_${user.id}`
  tokens.set(token, { userId: user.id, expiresAt: Date.now() + 24 * 60 * 60 * 1000 })

  // Return user without password
  const { password: _, ...userWithoutPassword } = user

  res.json({
    token,
    user: userWithoutPassword,
  })
})

app.post('/api/auth/logout', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  if (token) {
    tokens.delete(token)
  }
  res.json({ message: 'Logged out successfully' })
})

app.get('/api/auth/me', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')

  if (!token || !tokens.has(token)) {
    return res.status(401).json({ message: 'Unauthorized' })
  }

  const tokenData = tokens.get(token)
  if (tokenData.expiresAt < Date.now()) {
    tokens.delete(token)
    return res.status(401).json({ message: 'Token expired' })
  }

  const user = users.find((u) => u.id === tokenData.userId)
  if (!user) {
    return res.status(404).json({ message: 'User not found' })
  }

  const { password: _, ...userWithoutPassword } = user
  res.json({ user: userWithoutPassword })
})

// Chat Routes
app.post('/api/chat', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')

  if (!token || !tokens.has(token)) {
    return res.status(401).json({ message: 'Unauthorized' })
  }

  const { message } = req.body

  if (!message) {
    return res.status(400).json({ message: 'Message is required' })
  }

  // Mock response (In production, this will call the LLM service)
  const mockResponses = [
    'This is a prototype response. The AI integration is coming soon!',
    'I understand you said: "' + message + '". This is a mock response for the prototype.',
    'Thank you for your message. The enterprise LLM backend is under development.',
  ]

  const reply = mockResponses[Math.floor(Math.random() * mockResponses.length)]

  // Simulate some delay
  setTimeout(() => {
    res.json({
      reply,
      timestamp: new Date().toISOString(),
    })
  }, 500)
})

app.get('/api/chat/conversations', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')

  if (!token || !tokens.has(token)) {
    return res.status(401).json({ message: 'Unauthorized' })
  }

  // Mock conversations (In production, fetch from database)
  res.json({
    conversations: [],
  })
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
  console.log(`📝 Test credentials:`)
  console.log(`   Admin: admin@company.com / admin123`)
  console.log(`   User:  user@company.com / user123`)
})

