import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

const mainMenu = [
  { to: '/', label: 'Dashboard', icon: '🏠', exact: true },
  { to: '/my-pets', label: 'My Pets', icon: '🐶', also: ['/pets/', '/add-pet'] },
  { to: '/health-records', label: 'Health Records', icon: '🩺' },
  { to: '/medicines', label: 'Medicines', icon: '💊' },
  { to: '/reminders', label: 'Reminders', icon: '📅' },
];

const otherMenu = [{ to: '/settings', label: 'Settings', icon: '⚙️' }];

export default function Sidebar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const isActive = (item) =>
    item.exact
      ? pathname === item.to
      : [item.to, ...(item.also || [])].some((p) => pathname.startsWith(p));

  const renderItem = (item) => (
    <Link
      key={item.to}
      to={item.to}
      className={`nav-item ${isActive(item) ? 'active' : ''}`}
    >
      <span>{item.icon}</span>
      <span>{item.label}</span>
    </Link>
  );

  const handleLogout = () => {
    if (window.confirm('Do you want to log out?')) {
      logout();
      navigate('/login', { replace: true });
    }
  };

  return (
    <aside className="sidebar">
      <Link to="/" className="sidebar-logo">
        <span className="logo-icon">🐾</span>
        <span>PetParadise</span>
      </Link>

      <nav className="sidebar-nav">
        <div className="nav-title">MAIN MENU</div>
        {mainMenu.map(renderItem)}

        <div className="nav-title bottom-title">OTHER</div>
        {otherMenu.map(renderItem)}
        {user?.role === 'Admin' && (
          <Link
            to="/admin"
            className={`nav-item ${isActive({ to: '/admin' }) ? 'active' : ''}`}
          >
            <span>👑</span>
            <span>Admin Dashboard</span>
          </Link>
        )}
      </nav>

      <div className="sidebar-footer">
        <Link to="/ai-assistant" className="help-box ai-assistant-box">
          <span className="help-icon">✦</span>
          <div>
            <strong>Pet Assistant</strong>
            <p>Ask me about pets</p>
          </div>
        </Link>

        <button className="logout-btn" onClick={handleLogout}>
          <span>↩</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}