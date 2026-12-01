import { useState } from 'react';
import { usePets } from '../context/PetContext';

export default function Settings() {
  const { owner, updateOwner, resetData, clearData } = usePets();
  const [name, setName] = useState(owner.name);
  const [role, setRole] = useState(owner.role);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateOwner({ name: name.trim() || 'Pet Parent', role: role.trim() || 'Pet Owner' });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <span className="section-label">PREFERENCES</span>
          <h1>Settings ⚙️</h1>
        </div>
      </div>

      <form className="panel form-panel" onSubmit={handleSave}>
        <h2>Your profile</h2>
        <div className="form-grid">
          <label className="form-field">
            <span>Your name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="form-field">
            <span>Role</span>
            <input value={role} onChange={(e) => setRole(e.target.value)} />
          </label>
        </div>
        <div className="form-actions">
          <button type="submit" className="primary-btn">
            Save Changes
          </button>
          {saved && <span className="saved-note">✓ Saved</span>}
        </div>
      </form>

      <section className="panel form-panel">
        <h2>Your data</h2>
        <p className="muted">
          Everything is stored in this browser. You can restore the sample pets or remove everything.
        </p>
        <div className="form-actions">
          <button
            className="ghost-btn"
            onClick={() => window.confirm('Replace your data with the sample pets?') && resetData()}
          >
            Restore sample data
          </button>
          <button
            className="danger-btn"
            onClick={() => window.confirm('Delete ALL pets, records and reminders?') && clearData()}
          >
            Remove all data
          </button>
        </div>
      </section>

      <section className="panel form-panel" id="help">
        <h2>💚 Need help?</h2>
        <p className="muted">
          Add a pet from the dashboard, then use Health Records, Medicines and Reminders to keep
          their care on track. Replace this text with your own support contact.
        </p>
      </section>
    </main>
  );
}