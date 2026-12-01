import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePets } from '../context/PetContext';

export default function Navbar() {
  const navigate = useNavigate();
  const { owner, reminders } = usePets();
  const [query, setQuery] = useState('');

  const pending = reminders.filter((r) => !r.done).length;

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/my-pets?q=${encodeURIComponent(q)}` : '/my-pets');
  };

  return (
    <header className="navbar">
      <form className="navbar-search" onSubmit={handleSearch}>
        <span>🔍</span>
        <input
          type="text"
          placeholder="Search pets, records..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>

      <div className="navbar-right">
        <button
          className="notification-btn"
          aria-label="Reminders"
          onClick={() => navigate('/reminders')}
        >
          🔔
          {pending > 0 && <span className="notification-dot"></span>}
        </button>

        <Link to="/settings" className="profile">
          <div className="profile-avatar">🙂</div>
          <div className="profile-info">
            <strong>{owner.name}</strong>
            <span>{owner.role}</span>
          </div>
          <span className="profile-arrow">⌄</span>
        </Link>
      </div>
    </header>
  );
}