import { Link } from 'react-router-dom';
import { formatAge, getPetStatus, shortDate, speciesEmoji } from '../utils/helpers';

const BADGE = { green: '', purple: 'purple-health', orange: 'warning-health' };
const ROW = { green: '', purple: 'purple-checkup', orange: 'orange-checkup' };

// theme: 'green' | 'purple' | 'orange'  (a pet that needs a checkup is always orange)
export default function PetCard({ pet, theme = 'green' }) {
  const due = getPetStatus(pet) === 'Checkup Due';
  const t = due ? 'orange' : theme;

  return (
    <div className="pet-card">
      <Link to={`/pets/${pet.id}`} className="pet-photo">
        {pet.image ? (
          <img src={pet.image} alt={pet.name} />
        ) : (
          <div className="pet-photo-placeholder">{speciesEmoji(pet.species)}</div>
        )}
        <span className={`health-badge ${BADGE[t]}`}>● {due ? 'Checkup Due' : 'Healthy'}</span>
      </Link>

      <div className="pet-content">
        <div className="pet-name-row">
          <div>
            <h3>{pet.name}</h3>
            <p>{pet.breed || pet.species}</p>
          </div>
          <span className="pet-emoji">{speciesEmoji(pet.species)}</span>
        </div>

        <div className="pet-info">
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
        </div>

        <div className={`checkup-row ${ROW[t]}`}>
          <span>{due ? '⚠ Checkup needed' : '🩺 Next checkup'}</span>
          <strong>{shortDate(pet.nextCheckup)}</strong>
        </div>

        <Link to={`/pets/${pet.id}`} className="pet-profile-btn">
          View {pet.name}'s Profile →
        </Link>
      </div>
    </div>
  );
}