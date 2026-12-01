import { Link, useNavigate, useParams } from 'react-router-dom';
import { usePets } from '../context/PetContext';
import {
  REMINDER_ICONS,
  dueLabel,
  formatAge,
  getPetStatus,
  longDate,
  shortDate,
  speciesEmoji,
} from '../utils/helpers';

export default function PetProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pets, records, medicines, reminders, deletePet } = usePets();

  const pet = pets.find((p) => p.id === id);

  if (!pet) {
    return (
      <main className="page">
        <div className="panel empty-state">
          <h2>Pet not found</h2>
          <Link to="/my-pets" className="primary-btn link-btn">
            ← Back to My Pets
          </Link>
        </div>
      </main>
    );
  }

  const status = getPetStatus(pet);
  const petRecords = records
    .filter((r) => r.petId === pet.id)
    .sort((a, b) => b.date.localeCompare(a.date));
  const petMeds = medicines.filter((m) => m.petId === pet.id);
  const petReminders = reminders
    .filter((r) => r.petId === pet.id && !r.done)
    .sort((a, b) => a.date.localeCompare(b.date));

  const handleDelete = () => {
    if (window.confirm(`Remove ${pet.name} and all of their records?`)) {
      deletePet(pet.id);
      navigate('/my-pets');
    }
  };

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <span className="section-label">PET PROFILE</span>
          <h1>
            {pet.name} {speciesEmoji(pet.species)}
          </h1>
        </div>
        <Link to="/my-pets" className="ghost-btn">
          ← Back to My Pets
        </Link>
      </div>

      <section className="panel profile-hero">
        <div className="profile-photo">
          {pet.image ? (
            <img src={pet.image} alt={pet.name} />
          ) : (
            <div className="pet-photo-placeholder">{speciesEmoji(pet.species)}</div>
          )}
        </div>

        <div className="profile-details">
          <h2>{pet.name}</h2>
          <p className="muted">
            {pet.breed || pet.species} ·{' '}
            <span className={status === 'Healthy' ? 'tag tag-green' : 'tag tag-orange'}>
              ● {status}
            </span>
          </p>

          <div className="pet-info four">
            <div>
              <span>AGE</span>
              <strong>{formatAge(pet.age)}</strong>
            </div>
            <div>
              <span>GENDER</span>
              <strong>{pet.gender}</strong>
            </div>
            <div>
              <span>WEIGHT</span>
              <strong>{pet.weight} kg</strong>
            </div>
            <div>
              <span>NEXT CHECKUP</span>
              <strong>{longDate(pet.nextCheckup)}</strong>
            </div>
          </div>

          <div className="form-actions">
            <Link to="/health-records" className="primary-btn link-btn">
              + Add Record
            </Link>
            <button className="danger-btn" onClick={handleDelete}>
              Remove Pet
            </button>
          </div>
        </div>
      </section>

      <section className="panel-grid">
        <div className="panel">
          <div className="panel-title-row">
            <h2>🩺 Health Records</h2>
            <Link to="/health-records" className="text-button">
              Manage →
            </Link>
          </div>
          {petRecords.length === 0 && <p className="muted">No records yet.</p>}
          {petRecords.map((r) => (
            <div className="list-row" key={r.id}>
              <div>
                <strong>{r.title}</strong>
                <p>{r.type}</p>
              </div>
              <span>{shortDate(r.date)}</span>
            </div>
          ))}
        </div>

        <div className="panel">
          <div className="panel-title-row">
            <h2>💊 Medicines</h2>
            <Link to="/medicines" className="text-button">
              Manage →
            </Link>
          </div>
          {petMeds.length === 0 && <p className="muted">No medicines yet.</p>}
          {petMeds.map((m) => (
            <div className="list-row" key={m.id}>
              <div>
                <strong>{m.name}</strong>
                <p>
                  {m.dosage} · {m.frequency}
                </p>
              </div>
              <span>{shortDate(m.endDate)}</span>
            </div>
          ))}
        </div>

        <div className="panel">
          <div className="panel-title-row">
            <h2>🔔 Reminders</h2>
            <Link to="/reminders" className="text-button">
              Manage →
            </Link>
          </div>
          {petReminders.length === 0 && <p className="muted">No upcoming reminders.</p>}
          {petReminders.map((r) => (
            <div className="list-row" key={r.id}>
              <div>
                <strong>
                  {REMINDER_ICONS[r.type] || '🔔'} {r.title}
                </strong>
                <p>{r.note}</p>
              </div>
              <span>{dueLabel(r.date)}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}