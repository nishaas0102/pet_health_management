import { Link } from 'react-router-dom';
import './petauth.css';

// Optional: put real pet photo paths here, e.g. '/pets/buddy.jpg'
// Leave as null to use the emoji avatars.
const PET_PHOTOS = { dog: null, cat: null, rabbit: null };

const Avatar = ({ emoji, src }) =>
  src ? <img src={src} alt="" /> : <>{emoji}</>;

export default function PetAuthLayout({ title, subtitle, children }) {
  return (
    <main className="pa-page">
      <div className="pa-orb pa-orb-green" aria-hidden="true" />
      <div className="pa-orb pa-orb-pink" aria-hidden="true" />
      <div className="pa-orb pa-orb-purple" aria-hidden="true" />

      <section className="pa-card">
        <aside className="pa-feature">
          <Link to="/" className="pa-logo">🐾 <span>PetParadise</span></Link>

          <div className="pa-feature-body">
            <span className="pa-badge">✨ Smart care for your pets</span>
            <h2>Care for every <em>little heartbeat.</em></h2>
            <p>Keep pets, vaccines, medicines and appointments organized in one friendly place.</p>

            <svg className="pa-pulse" viewBox="0 0 300 40" aria-hidden="true">
              <path d="M0 20 H90 L105 4 L125 36 L140 14 L152 20 H300" />
            </svg>

            <div className="pa-pets" aria-hidden="true">
              <div className="pa-pet pa-pet-1">
                <span className="pa-avatar"><Avatar emoji="🐶" src={PET_PHOTOS.dog} /></span>
                <div><strong>Buddy</strong><small>Vaccine due in 3 days</small></div>
              </div>
              <div className="pa-pet pa-pet-2">
                <span className="pa-avatar"><Avatar emoji="🐱" src={PET_PHOTOS.cat} /></span>
                <div><strong>Luna</strong><small>Health score 96%</small></div>
              </div>
              <div className="pa-pet pa-pet-3">
                <span className="pa-avatar"><Avatar emoji="🐰" src={PET_PHOTOS.rabbit} /></span>
                <div><strong>Coco</strong><small>Checkup completed ✓</small></div>
              </div>
            </div>
          </div>

          <div className="pa-stats">
            <div><b>10k+</b><span>Happy pets</span></div>
            <div><b>50k+</b><span>Reminders sent</span></div>
            <div><b>100%</b><span>Free to start</span></div>
          </div>
        </aside>

        <div className="pa-form-side">
          <h1>{title}</h1>
          <p className="pa-subtitle">{subtitle}</p>
          {children}
        </div>
      </section>
    </main>
  );
}