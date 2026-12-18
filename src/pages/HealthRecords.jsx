import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePets } from '../context/PetContext';
import { longDate, todayISO } from '../utils/helpers';

const TYPES = ['Vaccination', 'Vet Visit', 'Checkup', 'Surgery', 'Other'];

export default function HealthRecords() {
  const { pets, records, addRecord, deleteRecord } = usePets();

  const [filter, setFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [customType, setCustomType] = useState('');
  const [form, setForm] = useState({
    petId: '',
    type: 'Vaccination',
    title: '',
    date: todayISO(),
    notes: '',
  });

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const petName = (id) => pets.find((p) => p.id === id)?.name || 'Unknown';

  const list = records
    .filter((r) => filter === 'All' || r.type === filter)
    .sort((a, b) => b.date.localeCompare(a.date));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError('Please enter a title.');
    if (form.type === 'Other' && !customType.trim()) {
      return setError('Please enter the record type.');
    }

    addRecord({
      ...form,
      petId: form.petId || pets[0]?.id,
      type: form.type === 'Other' ? customType.trim() : form.type,
      title: form.title.trim(),
    });
    setForm({ ...form, title: '', notes: '' });
    setCustomType('');
    setError('');
    setShowForm(false);
  };

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <span className="section-label">MEDICAL HISTORY</span>
          <h1>Health Records 🩺</h1>
        </div>
        {pets.length > 0 && (
          <button className="primary-btn" onClick={() => setShowForm(!showForm)}>
            {showForm ? '✕ Close' : '+ Add Record'}
          </button>
        )}
      </div>

      {pets.length === 0 && (
        <div className="panel empty-state">
          <h2>Add a pet first</h2>
          <p>Health records belong to a pet.</p>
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
                if (e.target.value !== 'Other') setCustomType('');
              }}>
                {TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>

            {form.type === 'Other' && (
              <label className="form-field">
                <span>Custom record type *</span>
                <input
                  value={customType}
                  onChange={(e) => setCustomType(e.target.value)}
                  placeholder="e.g. Dental"
                />
              </label>
            )}

            <label className="form-field">
              <span>Title *</span>
              <input value={form.title} onChange={set('title')} placeholder="e.g. Rabies vaccine" />
            </label>

            <label className="form-field">
              <span>Date</span>
              <input type="date" value={form.date} onChange={set('date')} />
            </label>

            <label className="form-field full">
              <span>Notes</span>
              <textarea rows="3" value={form.notes} onChange={set('notes')} />
            </label>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              Save Record
            </button>
          </div>
        </form>
      )}

      {pets.length > 0 && (
        <>
          <div className="tabs">
            {['All', ...TYPES].map((t) => (
              <button key={t} className={`tab ${filter === t ? 'active' : ''}`} onClick={() => setFilter(t)}>
                {t}
              </button>
            ))}
          </div>

          <div className="panel table-wrap">
            {list.length === 0 ? (
              <p className="muted">No records found.</p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>DATE</th>
                    <th>PET</th>
                    <th>TYPE</th>
                    <th>TITLE</th>
                    <th>NOTES</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((r) => (
                    <tr key={r.id}>
                      <td>{longDate(r.date)}</td>
                      <td>
                        <Link to={`/pets/${r.petId}`} className="inline-link">
                          {petName(r.petId)}
                        </Link>
                      </td>
                      <td>
                        <span className="tag tag-purple">{r.type}</span>
                      </td>
                      <td>{r.title}</td>
                      <td className="muted-cell">{r.notes || '—'}</td>
                      <td>
                        <button
                          className="small-btn"
                          onClick={() => window.confirm('Delete this record?') && deleteRecord(r.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </main>
  );
}