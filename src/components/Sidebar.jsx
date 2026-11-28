function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <span className="logo-icon">🐾</span>
        <span>PetHealth</span>
      </div>

      <nav className="sidebar-nav">

        <p className="nav-title">MAIN MENU</p>

        <a href="#" className="nav-item active">
          <span>🏠</span>
          <span>Dashboard</span>
        </a>

        <a href="#" className="nav-item">
          <span>🐶</span>
          <span>My Pets</span>
        </a>

        <a href="#" className="nav-item">
          <span>🩺</span>
          <span>Health Records</span>
        </a>

        <a href="#" className="nav-item">
          <span>💊</span>
          <span>Medicines</span>
        </a>

        <a href="#" className="nav-item">
          <span>📅</span>
          <span>Reminders</span>
        </a>

        <p className="nav-title bottom-title">OTHER</p>

        <a href="#" className="nav-item">
          <span>⚙️</span>
          <span>Settings</span>
        </a>

      </nav>

      <div className="sidebar-footer">

        <div className="help-box">
          <span className="help-icon">💚</span>

          <div>
            <strong>Need help?</strong>
            <p>We're here for you.</p>
          </div>
        </div>

        <button className="logout-btn">
          <span>↪</span>
          <span>Logout</span>
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;