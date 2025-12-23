import Header from './Header'
import Sidebar from './Sidebar'

const Layout = ({ children, user, onLogout }) => {
  return (
    <div className="layout">
      <Header user={user} onLogout={onLogout} />
      <div className="layout-body">
        <Sidebar />
        <main className="main-content">{children}</main>
      </div>
    </div>
  )
}

export default Layout

