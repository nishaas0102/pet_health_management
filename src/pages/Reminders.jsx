import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePets } from '../context/PetContext';
import { REMINDER_ICONS, daysUntil, dueLabel, todayISO, addDays } from '../utils/helpers';

const TYPES = ['vaccination', 'checkup', 'medicine', 'grooming', 'other'];

export default function Reminders() {
  const { pets, reminders, addReminder, deleteReminder, toggleReminder } = usePets();

  const [tab, setTab] = useState('upcoming');
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [customType, setCustomType] = useState('');
  const [form, setForm] = useState({
    petId: '',
    type: 'vaccination',
    title: '',
    note: '',
    date: addDays(1),
  });

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const petName = (id) => pets.find((p) => p.id === id)?.name || 'Unknown';

  const list = reminders
    .filter((r) => (tab === 'upcoming' ? !r.done : r.done))
    .sort((a, b) => a.date.localeCompare(b.date));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError('Please enter a title.');
    if (form.type === 'other' && !customType.trim()) {
      return setError('Please enter the reminder type.');
    }
    if (form.date < todayISO()) return setError('Please choose today or a future date.');

    addReminder({
      ...form,
      petId: form.petId || pets[0]?.id,
      type: form.type === 'other' ? customType.trim().toLowerCase() : form.type,
      title: form.title.trim(),
    });
    setForm({ ...form, title: '', note: '' });
    setCustomType('');
    setError('');
    setShowForm(false);
    setTab('upcoming');
  };

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <span className="section-label">STAY ON TRACK</span>
          <h1>Reminders 🔔</h1>
        </div>
        {pets.length > 0 && (
          <button className="primary-btn" onClick={() => setShowForm(!showForm)}>
            {showForm ? '✕ Close' : '+ Add Reminder'}
          </button>
        )}
      </div>

      {pets.length === 0 && (
        <div className="panel empty-state">
          <h2>Add a pet first</h2>
          <p>Reminders belong to a pet.</p>
          <Link to="/add-pet" className="primary-btn link-btn">
            + Add New Pet
          </Link>
        </div>
      )}

      {showForm && pets.length > 0 && (
        <form className="panel form-panel" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label className="form-field">
              <span>Pet</span>
              <select value={form.petId || pets[0].id} onChange={set('petId')}>
                {pets.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Type</span>
              <select value={form.type} onChange={(e) => {
                set('type')(e);
                if (e.target.value !== 'other') setCustomType('');
              }}>
                {TYPES.map((t) => (
                  <option key={t} value={t}>
                    {REMINDER_ICONS[t]} {t[0].toUpperCase() + t.slice(1)}
                  </option>
                ))}
              </select>
            </label>

            {form.type === 'other' && (
              <label className="form-field">
                <span>Custom reminder type *</span>
                <input
                  value={customType}
                  onChange={(e) => setCustomType(e.target.value)}
                  placeholder="e.g. Grooming"
                />
              </label>
            )}

            <label className="form-field">
              <span>Title *</span>
              <input value={form.title} onChange={set('title')} placeholder="e.g. Bruno's deworming" />
            </label>

            <label className="form-field">
              <span>Date</span>
              <input type="date" value={form.date} onChange={set('date')} />
            </label>

            <label className="form-field full">
              <span>Note</span>
              <input value={form.note} onChange={set('note')} placeholder="Optional details" />
            </label>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              Save Reminder
            </button>
          </div>
        </form>
      )}

      {pets.length > 0 && (
        <>
          <div className="tabs">
            <button className={`tab ${tab === 'upcoming' ? 'active' : ''}`} onClick={() => setTab('upcoming')}>
              Upcoming
            </button>
            <button className={`tab ${tab === 'done' ? 'active' : ''}`} onClick={() => setTab('done')}>
              Completed
            </button>
          </div>

          <div className="reminder-list">
            {list.length === 0 && (
              <p className="empty-note">
                {tab === 'upcoming' ? 'Nothing coming up. 🎉' : 'No completed reminders yet.'}
              </p>
            )}

            {list.map((r) => {
              const late = !r.done && daysUntil(r.date) < 0;
              return (
                <div className={`panel reminder-row ${r.done ? 'is-done' : ''}`} key={r.id}>
                  <input
                    type="checkbox"
                    className="check"
                    checked={r.done}
                    onChange={() => {
                      toggleReminder(r.id);
                      setTab(r.done ? 'upcoming' : 'done');
                    }}
                    aria-label={r.done ? 'Move to upcoming' : 'Mark as completed'}
                  />
                  <span className="reminder-row-icon">{REMINDER_ICONS[r.type] || '🔔'}</span>

                  <div className="reminder-row-text">
                    <strong>{r.title}</strong>
                    <p>
                      {petName(r.petId)}
                      {r.note ? ` · ${r.note}` : ''}
                    </p>
                  </div>

                  <span className={late ? 'tag tag-orange' : 'tag tag-green'}>{dueLabel(r.date)}</span>

                  <button
                    className="small-btn"
                    onClick={() => window.confirm('Delete this reminder?') && deleteReminder(r.id)}
                  >
                    Delete
                  </button>
                </div>
              );
            })}
          </div>
        </>
      )}
    </main>
  );
}