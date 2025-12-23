import { useState, useEffect, useRef } from 'react'
import { authService } from '../../services/api'

const UserSettingsModal = ({ user, isOpen, onClose, onLogout }) => {
  const [activeTab, setActiveTab] = useState('profile')
  const [formData, setFormData] = useState({
    name: user.name || '',
    email: user.email || '',
    department: user.department || '',
    phone: user.phone || '',
    timezone: user.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
    bio: user.bio || '',
    jobTitle: user.jobTitle || '',
  })
  const [preferences, setPreferences] = useState(() => {
    const saved = localStorage.getItem('userPreferences')
    return saved ? JSON.parse(saved) : {
      theme: 'light',
      language: 'en',
      notifications: true,
      emailNotifications: true,
      soundEnabled: false,
      autoSave: true,
      compactMode: false,
      showTimestamps: true,
      messagePreview: true,
    }
  })
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [showPasswordChange, setShowPasswordChange] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const [apiKeys, setApiKeys] = useState([
    { id: '1', name: 'Production Key', key: 'sk_live_••••••••••••••••••••••••', created: '30 days ago', lastUsed: '2 hours ago' },
    { id: '2', name: 'Development Key', key: 'sk_dev_••••••••••••••••••••••••', created: '5 days ago', lastUsed: '1 day ago' },
  ])
  const [sessions, setSessions] = useState([
    { id: '1', device: '🖥️ Windows - Chrome', location: 'New York, USA', time: 'Current session', active: true },
    { id: '2', device: '📱 iPhone - Safari', location: 'New York, USA', time: '2 hours ago', active: false },
  ])
  const modalRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  useEffect(() => {
    // Load user data when modal opens
    if (isOpen) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        department: user.department || '',
        phone: user.phone || '',
        timezone: user.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
        bio: user.bio || '',
        jobTitle: user.jobTitle || '',
      })
    }
  }, [isOpen, user])

  useEffect(() => {
    // Save preferences to localStorage
    localStorage.setItem('userPreferences', JSON.stringify(preferences))
  }, [preferences])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePreferenceChange = (key, value) => {
    setPreferences((prev) => {
      const updated = { ...prev, [key]: value }
      return updated
    })
  }

  const showMessage = (type, text) => {
    setMessage({ type, text })
    setTimeout(() => setMessage({ type: '', text: '' }), 5000)
  }

  const handleSaveProfile = async () => {
    setLoading(true)
    try {
      // TODO: Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 500)) // Simulate API call
      showMessage('success', 'Profile updated successfully!')
      // Update localStorage
      const updatedUser = { ...user, ...formData }
      localStorage.setItem('user', JSON.stringify(updatedUser))
    } catch (error) {
      showMessage('error', 'Failed to update profile. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      showMessage('error', 'New passwords do not match')
      return
    }
    if (passwordData.newPassword.length < 8) {
      showMessage('error', 'Password must be at least 8 characters long')
      return
    }
    
    setLoading(true)
    try {
      // TODO: Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 500))
      showMessage('success', 'Password changed successfully!')
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
      setShowPasswordChange(false)
    } catch (error) {
      showMessage('error', 'Failed to change password. Please check your current password.')
    } finally {
      setLoading(false)
    }
  }

  const handleExportData = () => {
    const data = {
      profile: formData,
      preferences: preferences,
      exportDate: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `user-data-${user.email}-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
    showMessage('success', 'Data exported successfully!')
  }

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      // TODO: Implement account deletion
      showMessage('error', 'Account deletion is not available in prototype')
    }
  }

  const handleRevokeSession = (sessionId) => {
    setSessions(sessions.filter(s => s.id !== sessionId))
    showMessage('success', 'Session revoked successfully')
  }

  const handleCreateApiKey = () => {
    const newKey = {
      id: Date.now().toString(),
      name: `API Key ${apiKeys.length + 1}`,
      key: `sk_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`,
      created: 'Just now',
      lastUsed: 'Never',
    }
    setApiKeys([...apiKeys, newKey])
    showMessage('success', 'API key created successfully!')
  }

  const handleCopyApiKey = (key) => {
    navigator.clipboard.writeText(key)
    showMessage('success', 'API key copied to clipboard!')
  }

  const handleRevokeApiKey = (keyId) => {
    if (window.confirm('Are you sure you want to revoke this API key?')) {
      setApiKeys(apiKeys.filter(k => k.id !== keyId))
      showMessage('success', 'API key revoked successfully')
    }
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="user-settings-modal" ref={modalRef}>
        <div className="modal-header">
          <div className="modal-header-content">
            <h2>User Settings</h2>
            <span className="modal-subtitle">Manage your account and preferences</span>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        {message.text && (
          <div className={`message-banner ${message.type}`}>
            <span>{message.text}</span>
            <button onClick={() => setMessage({ type: '', text: '' })}>×</button>
          </div>
        )}

        <div className="modal-body">
          <div className="settings-sidebar">
            <button
              className={`settings-tab ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <span className="tab-icon">👤</span>
              <span>Profile</span>
            </button>
            <button
              className={`settings-tab ${activeTab === 'account' ? 'active' : ''}`}
              onClick={() => setActiveTab('account')}
            >
              <span className="tab-icon">⚙️</span>
              <span>Account</span>
            </button>
            <button
              className={`settings-tab ${activeTab === 'preferences' ? 'active' : ''}`}
              onClick={() => setActiveTab('preferences')}
            >
              <span className="tab-icon">🎨</span>
              <span>Preferences</span>
            </button>
            <button
              className={`settings-tab ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              <span className="tab-icon">🔒</span>
              <span>Security</span>
            </button>
            <button
              className={`settings-tab ${activeTab === 'activity' ? 'active' : ''}`}
              onClick={() => setActiveTab('activity')}
            >
              <span className="tab-icon">📊</span>
              <span>Activity</span>
            </button>
            <button
              className={`settings-tab ${activeTab === 'api' ? 'active' : ''}`}
              onClick={() => setActiveTab('api')}
            >
              <span className="tab-icon">🔑</span>
              <span>API Keys</span>
            </button>
          </div>

          <div className="settings-content">
            {activeTab === 'profile' && (
              <div className="settings-section">
                <h3>Profile Information</h3>
                <div className="profile-avatar-section">
                  <div className="profile-avatar-large">
                    {user.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <button className="btn-secondary">Change Avatar</button>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@company.com"
                      disabled
                    />
                    <small>Email cannot be changed</small>
                  </div>

                  <div className="form-group">
                    <label>Department</label>
                    <input
                      type="text"
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      placeholder="e.g., Engineering, Sales"
                    />
                  </div>

                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  <div className="form-group">
                    <label>Role</label>
                    <div className="role-display">
                      <span className="role-badge-large">{user.role || 'user'}</span>
                      <small>Contact administrator to change role</small>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Job Title</label>
                    <input
                      type="text"
                      name="jobTitle"
                      value={formData.jobTitle}
                      onChange={handleInputChange}
                      placeholder="e.g., Software Engineer, Product Manager"
                    />
                  </div>

                  <div className="form-group full-width">
                    <label>Bio</label>
                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleInputChange}
                      placeholder="Tell us about yourself..."
                      rows={3}
                      maxLength={500}
                    />
                    <small>{formData.bio.length}/500 characters</small>
                  </div>

                  <div className="form-group">
                    <label>Timezone</label>
                    <select
                      name="timezone"
                      value={formData.timezone}
                      onChange={handleInputChange}
                    >
                      <option value="UTC">UTC</option>
                      <option value="America/New_York">Eastern Time (ET)</option>
                      <option value="America/Chicago">Central Time (CT)</option>
                      <option value="America/Denver">Mountain Time (MT)</option>
                      <option value="America/Los_Angeles">Pacific Time (PT)</option>
                      <option value="Europe/London">London (GMT)</option>
                      <option value="Asia/Kolkata">India (IST)</option>
                      <option value="Asia/Tokyo">Tokyo (JST)</option>
                      <option value="Europe/Paris">Paris (CET)</option>
                      <option value="Australia/Sydney">Sydney (AEST)</option>
                    </select>
                  </div>
                </div>

                <div className="form-actions">
                  <button 
                    className="btn-primary" 
                    onClick={handleSaveProfile}
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button 
                    className="btn-secondary" 
                    onClick={() => setFormData({
                      name: user.name || '',
                      email: user.email || '',
                      department: user.department || '',
                      phone: user.phone || '',
                      timezone: user.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
                      bio: user.bio || '',
                      jobTitle: user.jobTitle || '',
                    })}
                    disabled={loading}
                  >
                    Reset
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'account' && (
              <div className="settings-section">
                <h3>Account Settings</h3>

                <div className="info-card">
                  <div className="info-item">
                    <span className="info-label">Account Status</span>
                    <span className="info-value status-active">
                      <span className="status-dot"></span>
                      Active
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Member Since</span>
                    <span className="info-value">
                      {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Last Login</span>
                    <span className="info-value">Just now</span>
                  </div>
                </div>

                <div className="settings-group">
                  <h4>Data & Privacy</h4>
                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-title">Export My Data</span>
                      <span className="setting-description">
                        Download all your data in JSON format
                      </span>
                    </div>
                    <button className="btn-secondary" onClick={handleExportData}>Export</button>
                  </div>
                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-title">Delete Account</span>
                      <span className="setting-description">
                        Permanently delete your account and all data. This action cannot be undone.
                      </span>
                    </div>
                    <button className="btn-danger" onClick={handleDeleteAccount}>Delete Account</button>
                  </div>
                </div>

                <div className="settings-group">
                  <h4>Organization</h4>
                  <div className="info-card">
                    <div className="info-item">
                      <span className="info-label">Organization</span>
                      <span className="info-value">Your Company</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Plan</span>
                      <span className="info-value">Enterprise</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="settings-section">
                <h3>Preferences</h3>

                <div className="settings-group">
                  <h4>Appearance</h4>
                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-title">Theme</span>
                      <span className="setting-description">Choose your preferred theme</span>
                    </div>
                    <div className="theme-selector">
                      <button
                        className={`theme-option ${preferences.theme === 'light' ? 'active' : ''}`}
                        onClick={() => handlePreferenceChange('theme', 'light')}
                      >
                        ☀️ Light
                      </button>
                      <button
                        className={`theme-option ${preferences.theme === 'dark' ? 'active' : ''}`}
                        onClick={() => handlePreferenceChange('theme', 'dark')}
                      >
                        🌙 Dark
                      </button>
                      <button
                        className={`theme-option ${preferences.theme === 'auto' ? 'active' : ''}`}
                        onClick={() => handlePreferenceChange('theme', 'auto')}
                      >
                        🔄 Auto
                      </button>
                    </div>
                  </div>
                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-title">Language</span>
                      <span className="setting-description">Select your preferred language</span>
                    </div>
                    <select
                      className="language-select"
                      value={preferences.language}
                      onChange={(e) => handlePreferenceChange('language', e.target.value)}
                    >
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                      <option value="zh">Chinese</option>
                      <option value="ja">Japanese</option>
                      <option value="hi">Hindi</option>
                    </select>
                  </div>
                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-title">Compact Mode</span>
                      <span className="setting-description">Use a more compact interface</span>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={preferences.compactMode}
                        onChange={(e) => handlePreferenceChange('compactMode', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>

                <div className="settings-group">
                  <h4>Notifications</h4>
                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-title">Enable Notifications</span>
                      <span className="setting-description">
                        Receive browser notifications
                      </span>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={preferences.notifications}
                        onChange={(e) => handlePreferenceChange('notifications', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-title">Email Notifications</span>
                      <span className="setting-description">
                        Receive email updates
                      </span>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={preferences.emailNotifications}
                        onChange={(e) => handlePreferenceChange('emailNotifications', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>

                <div className="settings-group">
                  <h4>Chat Settings</h4>
                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-title">Sound Effects</span>
                      <span className="setting-description">
                        Play sound when receiving messages
                      </span>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={preferences.soundEnabled}
                        onChange={(e) => handlePreferenceChange('soundEnabled', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-title">Auto-save Conversations</span>
                      <span className="setting-description">
                        Automatically save chat history
                      </span>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={preferences.autoSave}
                        onChange={(e) => handlePreferenceChange('autoSave', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-title">Show Timestamps</span>
                      <span className="setting-description">
                        Display message timestamps in chat
                      </span>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={preferences.showTimestamps}
                        onChange={(e) => handlePreferenceChange('showTimestamps', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-title">Message Preview</span>
                      <span className="setting-description">
                        Show message preview in notifications
                      </span>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={preferences.messagePreview}
                        onChange={(e) => handlePreferenceChange('messagePreview', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="settings-section">
                <h3>Security Settings</h3>

                <div className="settings-group">
                  <h4>Password</h4>
                  {!showPasswordChange ? (
                    <div className="setting-item">
                      <div className="setting-info">
                        <span className="setting-title">Change Password</span>
                        <span className="setting-description">
                          Update your password to keep your account secure
                        </span>
                      </div>
                      <button 
                        className="btn-primary"
                        onClick={() => setShowPasswordChange(true)}
                      >
                        Change Password
                      </button>
                    </div>
                  ) : (
                    <div className="password-change-form">
                      <div className="form-group">
                        <label>Current Password</label>
                        <input
                          type="password"
                          name="currentPassword"
                          value={passwordData.currentPassword}
                          onChange={handlePasswordChange}
                          placeholder="Enter current password"
                        />
                      </div>
                      <div className="form-group">
                        <label>New Password</label>
                        <input
                          type="password"
                          name="newPassword"
                          value={passwordData.newPassword}
                          onChange={handlePasswordChange}
                          placeholder="Enter new password (min 8 characters)"
                        />
                      </div>
                      <div className="form-group">
                        <label>Confirm New Password</label>
                        <input
                          type="password"
                          name="confirmPassword"
                          value={passwordData.confirmPassword}
                          onChange={handlePasswordChange}
                          placeholder="Confirm new password"
                        />
                      </div>
                      <div className="form-actions">
                        <button 
                          className="btn-primary"
                          onClick={handleChangePassword}
                          disabled={loading || !passwordData.currentPassword || !passwordData.newPassword}
                        >
                          {loading ? 'Changing...' : 'Update Password'}
                        </button>
                        <button 
                          className="btn-secondary"
                          onClick={() => {
                            setShowPasswordChange(false)
                            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="settings-group">
                  <h4>Two-Factor Authentication</h4>
                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-title">2FA Status</span>
                      <span className="setting-description">
                        Add an extra layer of security to your account
                      </span>
                    </div>
                    <div className="status-badge">
                      <span className="status-text">Not Enabled</span>
                      <button className="btn-secondary">Enable 2FA</button>
                    </div>
                  </div>
                </div>

                <div className="settings-group">
                  <h4>Active Sessions</h4>
                  <div className="sessions-list">
                    {sessions.map((session) => (
                      <div key={session.id} className="session-item">
                        <div className="session-info">
                          <span className="session-device">{session.device}</span>
                          <span className="session-location">{session.location}</span>
                          <span className="session-time">{session.time}</span>
                        </div>
                        {session.active ? (
                          <span className="session-status active">Active</span>
                        ) : (
                          <button 
                            className="btn-text-danger"
                            onClick={() => handleRevokeSession(session.id)}
                          >
                            Revoke
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'activity' && (
              <div className="settings-section">
                <h3>Activity & Usage</h3>

                <div className="stats-grid">
                  <div className="stat-card">
                    <span className="stat-label">Total Queries</span>
                    <span className="stat-value">1,234</span>
                    <span className="stat-change">+12% this month</span>
                  </div>
                  <div className="stat-card">
                    <span className="stat-label">Documents Processed</span>
                    <span className="stat-value">45</span>
                    <span className="stat-change">+5 this week</span>
                  </div>
                  <div className="stat-card">
                    <span className="stat-label">Tokens Used</span>
                    <span className="stat-value">125K</span>
                    <span className="stat-change">This month</span>
                  </div>
                  <div className="stat-card">
                    <span className="stat-label">Avg Response Time</span>
                    <span className="stat-value">1.2s</span>
                    <span className="stat-change">Fast</span>
                  </div>
                </div>

                <div className="settings-group">
                  <h4>Recent Activity</h4>
                  <div className="activity-list">
                    <div className="activity-item">
                      <span className="activity-icon">💬</span>
                      <div className="activity-content">
                        <span className="activity-text">Started new conversation</span>
                        <span className="activity-time">5 minutes ago</span>
                      </div>
                    </div>
                    <div className="activity-item">
                      <span className="activity-icon">📄</span>
                      <div className="activity-content">
                        <span className="activity-text">Uploaded document: "Company Policy.pdf"</span>
                        <span className="activity-time">2 hours ago</span>
                      </div>
                    </div>
                    <div className="activity-item">
                      <span className="activity-icon">⚙️</span>
                      <div className="activity-content">
                        <span className="activity-text">Updated profile settings</span>
                        <span className="activity-time">1 day ago</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'api' && (
              <div className="settings-section">
                <h3>API Keys</h3>
                <p className="section-description">
                  Manage your API keys for programmatic access to the Enterprise LLM platform.
                </p>

                <div className="settings-group">
                  <div className="api-key-list">
                    {apiKeys.map((apiKey) => (
                      <div key={apiKey.id} className="api-key-item">
                        <div className="api-key-info">
                          <span className="api-key-name">{apiKey.name}</span>
                          <span className="api-key-value">{apiKey.key}</span>
                          <span className="api-key-meta">Created {apiKey.created} • Last used {apiKey.lastUsed}</span>
                        </div>
                        <div className="api-key-actions">
                          <button 
                            className="btn-secondary"
                            onClick={() => handleCopyApiKey(apiKey.key)}
                          >
                            Copy
                          </button>
                          <button 
                            className="btn-secondary"
                            onClick={() => {
                              const newKey = `sk_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`
                              setApiKeys(apiKeys.map(k => k.id === apiKey.id ? { ...k, key: newKey, lastUsed: 'Just now' } : k))
                              showMessage('success', 'API key regenerated!')
                            }}
                          >
                            Regenerate
                          </button>
                          <button 
                            className="btn-text-danger"
                            onClick={() => handleRevokeApiKey(apiKey.id)}
                          >
                            Revoke
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="btn-primary" onClick={handleCreateApiKey}>
                    Create New API Key
                  </button>
                </div>

                <div className="info-box">
                  <strong>⚠️ Security Notice:</strong>
                  <p>
                    Keep your API keys secure. Never share them publicly or commit them to version control.
                    If you suspect a key has been compromised, revoke it immediately.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>
            Close
          </button>
          <button className="btn-danger" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}

export default UserSettingsModal

