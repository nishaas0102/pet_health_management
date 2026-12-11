import { Link } from 'react-router-dom';
import { REMINDER_ICONS, dueLabel } from '../utils/helpers';

// theme: 'green' | 'purple' | 'orange'
export default function RemainderCard({ reminder, theme = 'green' }) {
  return (
    <Link to="/reminders" className={`reminder-card ${theme}-reminder`}>
      <div className="reminder-icon">{REMINDER_ICONS[reminder.type] || '🔔'}</div>

      <div>
        <h3>{reminder.title}</h3>
        <p>{reminder.note}</p>
      </div>

      <span>{dueLabel(reminder.date)}</span>
    </Link>
  );
}