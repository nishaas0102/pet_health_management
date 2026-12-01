import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { usePets } from '../context/PetContext';
import PetCard from '../components/PetCard';
import { THEMES } from '../utils/helpers';

export default function MyPets() {
  const { pets } = usePets();
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');

  // keep the box in sync when the navbar search is used
  useEffect(() => {
    setQ(params.get('q') || '');
  }, [params]);

  const list = pets.filter((p) =>
    `${p.name} ${p.breed} ${p.species}`.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <span className="section-label">YOUR FAMILY</span>
          <h1>My Pets 🐾</h1>
        </div>
        <Link to="/add-pet" className="primary-btn link-btn">
          + Add New Pet
        </Link>
      </div>

      <input
        className="page-search"
        type="text"
        placeholder="Search by name, breed or type..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      <section className="pet-grid">
        {list.length === 0 && (
          <p className="empty-note">
            {pets.length === 0 ? 'No pets added yet.' : 'No pets match your search.'}{' '}
            <Link to="/add-pet">Add a pet →</Link>
          </p>
        )}
        {list.map((pet, i) => (
          <PetCard key={pet.id} pet={pet} theme={THEMES[i % THEMES.length]} />
        ))}
      </section>
    </main>
  );
}