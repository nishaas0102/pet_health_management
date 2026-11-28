function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-search">
        <span>🔍</span>
        <input
          type="text"
          placeholder="Search pets, records..."
        />
      </div>

      <div className="navbar-right">
        <button className="notification-btn">
          🔔
          <span className="notification-dot"></span>
        </button>

        <div className="profile">
          <div className="profile-avatar">
            👩
          </div>

          <div className="profile-info">
            <strong>Pet Parent</strong>
            <span>Pet Owner</span>
          </div>

          <span className="profile-arrow">⌄</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;