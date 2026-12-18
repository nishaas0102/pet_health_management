import { Link } from 'react-router-dom';

export default function AuthShell({ title, subtitle, children }) {
  return (
    <main className="auth-page">
      <div className="auth-orb orb-green" aria-hidden="true" />
      <div className="auth-orb orb-pink" aria-hidden="true" />
      <div className="auth-orb orb-purple" aria-hidden="true" />

      <section className="auth-card auth-card-featured">
        <aside className="auth-feature">
          <Link to="/" className="auth-logo">🐾 <span>PetHealth</span></Link>

          <div className="auth-feature-content">
            <span className="auth-badge">✨ Smart care for your pets</span>
            <h2>Care for every <em>little heartbeat.</em></h2>
            <p>Keep pets, vaccines, medicines and appointments organized in one friendly place.</p>

            <div className="auth-pets" aria-hidden="true">
              <div className="auth-pet-card pet-a">
                <span className="auth-pet-avatar">🐶</span>
                <div><strong>Buddy</strong><small>Vaccine due in 3 days</small></div>
              </div>
              <div className="auth-pet-card pet-b">
                <span className="auth-pet-avatar">🐱</span>
                <div><strong>Luna</strong><small>Health score 96%</small></div>
              </div>
              <div className="auth-pet-card pet-c">
                <span className="auth-pet-avatar">🐰</span>
                <div><strong>Coco</strong><small>Checkup booked</small></div>
              </div>
            </div>

            <div className="auth-stats">
              <div><b>24/7</b><span>Pet care</span></div>
              <div><b>100%</b><span>Organized</span></div>
              <div><b>3+</b><span>Smart tools</span></div>
            </div>
          </div>
        </aside>

        <div className="auth-form-side">
          <h1>{title}</h1>
          <p className="auth-subtitle">{subtitle}</p>
          {children}
        </div>
      </section>
    </main>
  );
}