import { Link } from 'react-router-dom';

// theme: 'green' | 'purple' | 'pink' | 'orange'
export default function StartCard({ icon, label, value, note, theme, to }) {
  return (
    <Link to={to} className={`stat-card ${theme}-card`}>
      <div className="stat-top">
        <div className="stat-icon">{icon}</div>
        <span className="stat-arrow">↗</span>
      </div>

      <p>{label}</p>
      <h2>{value}</h2>
      <small>{note}</small>
    </Link>
  );
}