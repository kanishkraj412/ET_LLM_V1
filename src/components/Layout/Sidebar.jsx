const Sidebar = () => {
  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <button className="nav-item active">
          <span className="nav-icon">💬</span>
          <span className="nav-label">Chat</span>
        </button>
        <button className="nav-item" disabled>
          <span className="nav-icon">📄</span>
          <span className="nav-label">Documents</span>
          <span className="nav-badge">Soon</span>
        </button>
        <button className="nav-item" disabled>
          <span className="nav-icon">⚙️</span>
          <span className="nav-label">Settings</span>
          <span className="nav-badge">Soon</span>
        </button>
      </nav>
    </aside>
  )
}

export default Sidebar

