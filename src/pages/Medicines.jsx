import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePets } from '../context/PetContext';
import { longDate, todayISO, addDays } from '../utils/helpers';

const FREQUENCIES = ['Once daily', 'Twice daily', 'Weekly', 'Monthly', 'As needed'];

export default function Medicines() {
  const { pets, medicines, addMedicine, deleteMedicine } = usePets();

  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    petId: '',
    name: '',
    dosage: '',
    frequency: 'Once daily',
    startDate: todayISO(),
    endDate: addDays(14),
    notes: '',
  });

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const petName = (id) => pets.find((p) => p.id === id)?.name || 'Unknown';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError('Please enter the medicine name.');

    addMedicine({ ...form, petId: form.petId || pets[0]?.id, name: form.name.trim() });
    setForm({ ...form, name: '', dosage: '', notes: '' });
    setError('');
    setShowForm(false);
  };

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <span className="section-label">DAILY CARE</span>
          <h1>Medicines 💊</h1>
        </div>
        {pets.length > 0 && (
          <button className="primary-btn" onClick={() => setShowForm(!showForm)}>
            {showForm ? '✕ Close' : '+ Add Medicine'}
          </button>
        )}
      </div>

      {pets.length === 0 && (
        <div className="panel empty-state">
          <h2>Add a pet first</h2>
          <p>Medicines belong to a pet.</p>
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
              <span>Medicine name *</span>
              <input value={form.name} onChange={set('name')} placeholder="e.g. Probiotic paste" />
            </label>

            <label className="form-field">
              <span>Dosage</span>
              <input value={form.dosage} onChange={set('dosage')} placeholder="e.g. 5 ml" />
            </label>

            <label className="form-field">
              <span>How often</span>
              <select value={form.frequency} onChange={set('frequency')}>
                {FREQUENCIES.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Start date</span>
              <input type="date" value={form.startDate} onChange={set('startDate')} />
            </label>

            <label className="form-field">
              <span>End date</span>
              <input type="date" value={form.endDate} onChange={set('endDate')} />
            </label>

            <label className="form-field full">
              <span>Notes</span>
              <textarea rows="3" value={form.notes} onChange={set('notes')} />
            </label>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              Save Medicine
            </button>
          </div>
        </form>
      )}

      {pets.length > 0 && medicines.length === 0 && (
        <p className="empty-note">No medicines added yet.</p>
      )}

      <section className="med-grid">
        {medicines.map((m) => (
          <div className="panel med-card" key={m.id}>
            <div className="med-top">
              <span className="med-icon">💊</span>
              <div>
                <h3>{m.name}</h3>
                <Link to={`/pets/${m.petId}`} className="inline-link">
                  For {petName(m.petId)}
                </Link>
              </div>
            </div>

            <div className="list-row">
              <p>Dosage</p>
              <strong>{m.dosage || '—'}</strong>
            </div>
            <div className="list-row">
              <p>How often</p>
              <strong>{m.frequency}</strong>
            </div>
            <div className="list-row">
              <p>Start</p>
              <strong>{longDate(m.startDate)}</strong>
            </div>
            <div className="list-row">
              <p>End</p>
              <strong>{longDate(m.endDate)}</strong>
            </div>
            {m.notes && <p className="muted">{m.notes}</p>}

            <button
              className="small-btn"
              onClick={() => window.confirm('Remove this medicine?') && deleteMedicine(m.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </section>
    </main>
  );
}