import { Link } from 'react-router-dom';
import { usePets } from '../context/PetContext';
import PetCard from '../components/PetCard';
import RemainderCard from '../components/RemainderCard';
import StartCard from '../components/StartCard';
import {
  DEFAULT_IMAGES,
  REMINDER_ICONS,
  THEMES,
  daysUntil,
  dueLabel,
  getPetStatus,
  greeting,
  speciesEmoji,
} from '../utils/helpers';

export default function Dashboard() {
  const { pets, records, reminders, owner } = usePets();

  const pending = reminders
    .filter((r) => !r.done)
    .sort((a, b) => a.date.localeCompare(b.date));

  const dueSoon = pending.filter((r) => daysUntil(r.date) <= 7).length;
  const overdue = pending.filter((r) => daysUntil(r.date) < 0).length;
  const vaccinations = records.filter((r) => r.type === 'Vaccination').length;
  const vetVisits = records.filter((r) => r.type === 'Vet Visit').length;
  const healthyCount = pets.filter((p) => getPetStatus(p) === 'Healthy').length;

  const score = Math.max(40, 100 - (pets.length - healthyCount) * 8 - overdue * 4);
  const scoreText =
    score >= 90 ? 'Your pets are doing great!' : score >= 70 ? 'Some pets need attention' : 'Please check pending care';
  const scoreNote =
    score >= 90 ? 'Excellent overall health' : score >= 70 ? 'Good, but a few things are due' : 'Needs attention';

  const nextUp = pending[0];
  const heroImage = pets[0]?.image || DEFAULT_IMAGES.Dog;

  return (
    <main className="dashboard">
      {/* ================= HERO ================= */}
      <section className="hero-card">
        <div className="hero-content">
          <div className="hero-badge">✦ PETHEALTH AI</div>

          <p className="hero-small">
            {greeting()}, {owner.name} 👋
          </p>

          <h1>
            Take better care
            <br />
            of your <span>best friends.</span>
          </h1>

          <p className="hero-description">
            Manage your pets' health, medicines, vaccinations, appointments and daily care — all in
            one place.
          </p>

          <div className="hero-buttons">
            <Link to="/add-pet" className="primary-btn link-btn">
              + Add New Pet
            </Link>
            <Link to="/health-records" className="secondary-btn link-btn">
              View Health Records
            </Link>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img src={heroImage} alt="Happy pet" className="hero-image" />

          <Link to="/reminders" className="floating-card vaccine-card">
            <span>{nextUp ? REMINDER_ICONS[nextUp.type] || '🔔' : '🔔'}</span>
            <div>
              <strong>{nextUp ? nextUp.title : 'No reminders'}</strong>
              <small>{nextUp ? dueLabel(nextUp.date) : 'You are all caught up'}</small>
            </div>
          </Link>

          <Link to="/my-pets" className="floating-card health-card">
            <span>💚</span>
            <div>
              <strong>
                {pets.length === 0
                  ? 'No pets yet'
                  : healthyCount === pets.length
                  ? 'All Healthy'
                  : `${healthyCount} of ${pets.length} Healthy`}
              </strong>
              <small>{pets.length} pets checked</small>
            </div>
          </Link>
        </div>
      </section>

      {/* ================= STATISTICS ================= */}
      <section className="stats-grid">
        <StartCard icon="🐾" label="Total Pets" value={pets.length} note={`${healthyCount} healthy`} theme="green" to="/my-pets" />
        <StartCard icon="💉" label="Vaccinations" value={vaccinations} note="View vaccination records" theme="purple" to="/health-records" />
        <StartCard icon="🩺" label="Vet Visits" value={vetVisits} note="View vet history" theme="pink" to="/health-records" />
        <StartCard icon="🔔" label="Reminders" value={pending.length} note={`${dueSoon} due soon`} theme="orange" to="/reminders" />
      </section>

      {/* ================= PETS ================= */}
      <div className="section-title">
        <div>
          <span className="section-label">YOUR FAMILY</span>
          <h2>My Pets 🐾</h2>
        </div>
        <Link to="/my-pets" className="text-button">
          View all →
        </Link>
      </div>

      <section className="pet-grid">
        {pets.length === 0 && (
          <p className="empty-note">
            No pets yet. <Link to="/add-pet">Add your first pet →</Link>
          </p>
        )}
        {pets.slice(0, 3).map((pet, i) => (
          <PetCard key={pet.id} pet={pet} theme={THEMES[i % THEMES.length]} />
        ))}
      </section>

      {/* ================= BOTTOM ================= */}
      <section className="bottom-grid">
        <div className="reminders-panel">
          <div className="panel-header">
            <div>
              <span className="section-label">STAY ON TRACK</span>
              <h2>Upcoming Reminders</h2>
            </div>
            <Link to="/reminders" className="text-button">
              See all →
            </Link>
          </div>

          <div className="reminder-grid">
            {pending.length === 0 && (
              <p className="empty-note">
                No upcoming reminders. <Link to="/reminders">Add one →</Link>
              </p>
            )}
            {pending.slice(0, 3).map((r, i) => (
              <RemainderCard key={r.id} reminder={r} theme={THEMES[i % THEMES.length]} />
            ))}
          </div>
        </div>

        <Link to="/health-records" className="health-score">
          <div className="score-glow"></div>
          <span className="section-label">PETHEALTH SCORE</span>
          <h2>{score}%</h2>
          <p>{scoreText}</p>
          <div className="score-bar">
            <div style={{ width: `${score}%` }}></div>
          </div>
          <small>{scoreNote}</small>
          <div className="mini-pets">{pets.map((p) => speciesEmoji(p.species)).join(' ')}</div>
        </Link>
      </section>
    </main>
  );
}