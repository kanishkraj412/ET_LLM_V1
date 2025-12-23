import { useState } from 'react'
import { authService } from '../services/api'
import LoginForm from '../components/Auth/LoginForm'

const Login = ({ onLogin }) => {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (email, password) => {
    setError('')
    setLoading(true)

    try {
      const response = await authService.login(email, password)
      onLogin(response.token, response.user)
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>Enterprise Private LLM</h1>
          <p>Secure AI Assistant for Your Organization</p>
        </div>
        <LoginForm onSubmit={handleSubmit} error={error} loading={loading} />
      </div>
    </div>
  )
}

export default Login

