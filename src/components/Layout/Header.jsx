import { useState, useEffect, useRef } from 'react'
import UserSettingsModal from './UserSettingsModal'

const Header = ({ user, onLogout }) => {
  const [showDropdown, setShowDropdown] = useState(false)
  const [showSettingsModal, setShowSettingsModal] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false)
      }
    }

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showDropdown])

  return (
    <>
      <header className="header">
        <div className="header-left">
          <h2 className="logo">Enterprise LLM</h2>
        </div>
        <div className="header-right">
          <div className="user-menu">
            <button
              className="user-button"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <div className="user-avatar">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <span className="user-name">{user.name || 'User'}</span>
              <span className="user-role">{user.role || 'user'}</span>
            </button>
            {showDropdown && (
              <div className="dropdown-menu">
                <div className="dropdown-item user-info">
                  <div className="user-info-avatar">
                    {user.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div className="user-info-details">
                    <strong>{user.name || 'User'}</strong>
                    <span>{user.email || 'user@company.com'}</span>
                  </div>
                </div>
                <div className="dropdown-divider"></div>
                <button 
                  className="dropdown-item" 
                  onClick={() => {
                    setShowSettingsModal(true)
                    setShowDropdown(false)
                  }}
                >
                  <span className="dropdown-icon">⚙️</span>
                  Settings
                </button>
                <button 
                  className="dropdown-item"
                  onClick={() => {
                    setShowDropdown(false)
                    // TODO: Navigate to help/docs
                  }}
                >
                  <span className="dropdown-icon">❓</span>
                  Help & Support
                </button>
                <div className="dropdown-divider"></div>
                <button className="dropdown-item logout-btn" onClick={onLogout}>
                  <span className="dropdown-icon">🚪</span>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
      <UserSettingsModal
        user={user}
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        onLogout={onLogout}
      />
    </>
  )
}

export default Header

