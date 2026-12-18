import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePets } from '../context/PetContext';
import { DEFAULT_IMAGES, SPECIES, addDays } from '../utils/helpers';

export default function AddPet() {
  const { addPet } = usePets();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    species: 'Dog',
    breed: '',
    age: '',
    gender: 'Male',
    weight: '',
    nextCheckup: addDays(30),
    image: '',
  });
  const [customSpecies, setCustomSpecies] = useState('');
  const [error, setError] = useState('');

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) return setError('Please enter your pet\'s name.');
    if (form.species === 'Other' && !customSpecies.trim()) {
      return setError('Please enter the pet type.');
    }
    if (form.age === '' || Number(form.age) < 0) return setError('Please enter a valid age.');
    if (form.weight === '' || Number(form.weight) <= 0) return setError('Please enter a valid weight.');

    const id = addPet({
      ...form,
      name: form.name.trim(),
      species: form.species === 'Other' ? customSpecies.trim() : form.species,
      age: Number(form.age),
      weight: Number(form.weight),
      image: form.image.trim() || DEFAULT_IMAGES[form.species] || '',
    });

    navigate(`/pets/${id}`);
  };

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <span className="section-label">NEW MEMBER</span>
          <h1>Add New Pet 🐾</h1>
        </div>
        <Link to="/my-pets" className="ghost-btn">
          ← Back
        </Link>
      </div>

      <form className="panel" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label className="form-field">
            <span>Pet name *</span>
            <input value={form.name} onChange={set('name')} placeholder="e.g. Bruno" />
          </label>

          <label className="form-field">
            <span>Type</span>
            <select value={form.species} onChange={(e) => {
              set('species')(e);
              if (e.target.value !== 'Other') setCustomSpecies('');
            }}>
              {SPECIES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>

          {form.species === 'Other' && (
            <label className="form-field">
              <span>Custom pet type *</span>
              <input
                value={customSpecies}
                onChange={(e) => setCustomSpecies(e.target.value)}
                placeholder="e.g. Hamster"
              />
            </label>
          )}

          <label className="form-field">
            <span>Breed</span>
            <input value={form.breed} onChange={set('breed')} placeholder="e.g. Golden Retriever" />
          </label>

          <label className="form-field">
            <span>Age (years) *</span>
            <input type="number" min="0" step="0.5" value={form.age} onChange={set('age')} />
          </label>

          <label className="form-field">
            <span>Gender</span>
            <select value={form.gender} onChange={set('gender')}>
              <option>Male</option>
              <option>Female</option>
            </select>
          </label>

          <label className="form-field">
            <span>Weight (kg) *</span>
            <input type="number" min="0" step="0.1" value={form.weight} onChange={set('weight')} />
          </label>

          <label className="form-field">
            <span>Next checkup</span>
            <input type="date" value={form.nextCheckup} onChange={set('nextCheckup')} />
          </label>

          <label className="form-field">
            <span>Photo link (optional)</span>
            <input value={form.image} onChange={set('image')} placeholder="https://..." />
          </label>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <button type="submit" className="primary-btn">
            Save Pet
          </button>
          <Link to="/my-pets" className="ghost-btn">
            Cancel
          </Link>
        </div>
      </form>
    </main>
  );
}